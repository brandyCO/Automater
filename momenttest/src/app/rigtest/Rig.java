package app.rigtest;

import android.content.res.AssetManager;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffColorFilter;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Plays a drawing on its bones (made by ayah-studio's src/ui/rig: mesh.ts, film.ts, pack.ts). Every picture is decoded once;
 * a frame reads between two kept moments of the film, works out where the points of each small grid are, and draws the
 * pictures on them with drawBitmapMesh. A frame allocates nothing.
 */
final class Rig {
  private static final class Morph { int by; float[] d; }
  private static final class Part {
    String name; boolean skin; int cols, rows, points; float bx, by, bw, bh; Bitmap pic, other; int when = -1; float is; Morph[] morph;
    float[] xy; int[] tone, tone2; boolean both;
    float[] rest, share; int[] bone; int keysBy = -1; float[] keysAt; float[][] keysRest;
    int line; float[] at; float round; float[] shade, wide, band; int shadeOn = -1; Paint paint;
  }
  private final Part[] parts; private final int moments, fps, bones, channels, params; private final int[] lineAt, lineN, step; private final float[] film, now;
  private final float[] C = new float[256], D = new float[256], V = new float[7]; private final Paint plain = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.ANTI_ALIAS_FLAG);

  Rig(AssetManager assets, String dir) throws IOException, JSONException {
    ByteBuffer b = ByteBuffer.wrap(read(assets.open(dir + "/rig.bin"))).order(ByteOrder.LITTLE_ENDIAN);
    int head = b.getInt(); byte[] text = new byte[head]; b.get(text); JSONObject o = new JSONObject(new String(text, StandardCharsets.UTF_8));
    float[] F = new float[o.getInt("floats")]; b.asFloatBuffer().get(F); b.position(b.position() + F.length * 4);
    JSONObject f = o.getJSONObject("film"); JSONArray L = f.getJSONArray("lines"), P = f.getJSONArray("params"), S = f.getJSONArray("steps");
    moments = f.getInt("n"); fps = f.getInt("fps"); bones = f.getInt("bones"); lineAt = new int[L.length()]; lineN = new int[L.length()];
    int c = bones * 8; for (int i = 0; i < L.length(); i++) { lineAt[i] = c; lineN[i] = L.getJSONArray(i).getInt(1); c += lineN[i] * 2; }
    params = c; channels = c + P.length(); film = new float[channels * moments]; now = new float[channels];
    for (int j = 0; j < channels; j++) { int q = 0; float g = j >= params ? 1 / 256f : j < bones * 8 && j % 4 != 3 ? 1 / 4096f : 1 / 32f; for (int i = 0; i < moments; i++) { q += b.getShort(); film[i * channels + j] = q * g; } }
    step = new int[S.length()]; for (int i = 0; i < step.length; i++) step[i] = param(P, S.getString(i));
    byte[] B = new byte[o.getInt("bytes")]; b.get(B);
    JSONArray list = o.getJSONArray("parts"); parts = new Part[list.length()]; java.util.HashMap<Integer, Bitmap> pics = new java.util.HashMap<>();
    for (int i = 0; i < parts.length; i++) {
      JSONObject q = list.getJSONObject(i); Part p = parts[i] = new Part(); JSONArray box = q.getJSONArray("box");
      p.name = q.getString("name"); p.skin = q.getString("kind").equals("skin"); p.cols = q.getInt("cols"); p.rows = q.getInt("rows"); p.points = (p.cols + 1) * (p.rows + 1); p.xy = new float[p.points * 2];
      p.bx = (float) box.getDouble(0); p.by = (float) box.getDouble(1); p.bw = (float) box.getDouble(2); p.bh = (float) box.getDouble(3); p.pic = pic(assets, dir, pics, q.getInt("pic")); p.paint = plain;
      if (q.has("when")) { p.when = param(P, q.getJSONObject("when").getString("by")); p.is = (float) q.getJSONObject("when").getDouble("is"); }
      JSONArray m = q.optJSONArray("morph"); p.morph = new Morph[m == null ? 0 : m.length()];
      for (int k = 0; k < p.morph.length; k++) { Morph w = p.morph[k] = new Morph(); w.by = param(P, m.getJSONObject(k).getString("by")); w.d = cut(F, m.getJSONObject(k).getInt("d"), p.points * (p.skin ? 3 : 2)); }
      if (p.skin) {
        p.rest = cut(F, q.getInt("rest"), p.points * 3); p.share = cut(F, q.getInt("share"), p.points * 3); p.bone = new int[p.points * 3]; for (int k = 0; k < p.bone.length; k++) p.bone[k] = (B[q.getInt("bone") + k] & 255) * 8;
        JSONObject y = q.optJSONObject("keys"); if (y != null) { p.keysBy = param(P, y.getString("by")); p.keysAt = floats(y.getJSONArray("at")); p.keysRest = new float[p.keysAt.length][]; for (int k = 0; k < p.keysAt.length; k++) p.keysRest[k] = cut(F, y.getJSONArray("rest").getInt(k), p.points * 3); }
      } else {
        for (int k = 0; k < L.length(); k++) if (L.getJSONArray(k).getString(0).equals(q.getString("line"))) p.line = k;
        p.at = floats(q.getJSONArray("at")); p.round = (float) q.getDouble("round"); if (q.has("other")) { p.other = pic(assets, dir, pics, q.getInt("other")); p.tone2 = new int[p.points]; }
        if (q.has("wide")) { p.wide = cut(F, q.getInt("wide"), p.cols + 1); p.band = floats(q.getJSONArray("band")); }
        JSONObject h = q.optJSONObject("shade");
        if (h != null) { JSONArray by = h.getJSONArray("by"), x = h.getJSONArray("x"), y = h.getJSONArray("y"), u = h.getJSONArray("u"), t = h.getJSONArray("tint"); p.tone = new int[p.points]; p.shade = new float[] { (float) by.getDouble(0), (float) by.getDouble(1), (float) h.getDouble("op"), (float) x.getDouble(0), (float) x.getDouble(1), (float) x.getDouble(2), (float) y.getDouble(0), (float) y.getDouble(1), (float) u.getDouble(0), (float) u.getDouble(1) }; if (h.has("on")) p.shadeOn = param(P, h.getString("on"));
          p.pic = tinted(p.pic, 0xFF000000 | (int) (t.getDouble(0) * 255) << 16 | (int) (t.getDouble(1) * 255) << 8 | (int) (t.getDouble(2) * 255)); }
      }
    }
  }
  int points() { int n = 0; for (Part p : parts) n += p.points; return n; }
  /** Bytes of the pictures in memory (each decoded picture once). */
  long bytes() { java.util.IdentityHashMap<Bitmap, Boolean> seen = new java.util.IdentityHashMap<>(); long n = 0; for (Part p : parts) for (Bitmap b : new Bitmap[] { p.pic, p.other }) if (b != null && seen.put(b, true) == null) n += b.getAllocationByteCount(); return n; }
  int size() { return parts.length; }
  float seconds() { return moments / (float) fps; }

  /** The scene at `t` seconds, going round: every point where it is then. */
  void to(float t) {
    float x = (t * fps) % moments; if (x < 0) x += moments; int i = Math.min(moments - 1, (int) x), c = channels; float u = x - i, u2 = u * u, u3 = u2 * u, A = (2 * u2 - u3 - u) / 2, B = (3 * u3 - 5 * u2 + 2) / 2, E = (4 * u2 - 3 * u3 + u) / 2, G = (u3 - u2) / 2;
    int a = (i + moments - 1) % moments * c, b = i * c, d = (i + 1) % moments * c, e = (i + 2) % moments * c; float[] v = film, q = now;
    for (int j = 0; j < c; j++) q[j] = v[a + j] * A + v[b + j] * B + v[d + j] * E + v[e + j] * G;
    for (int j : step) q[j] = Math.round(v[b + j]);
    for (Part p : parts) if (seen(p)) { if (p.skin) skin(p); else strip(p); }
  }
  void draw(Canvas g) {
    for (Part p : parts) if (seen(p)) { g.drawBitmapMesh(p.pic, p.cols, p.rows, p.xy, 0, p.tone, 0, p.paint); if (p.other != null && p.both) g.drawBitmapMesh(p.other, p.cols, p.rows, p.xy, 0, p.tone2, 0, plain); }
  }
  private boolean seen(Part p) { return p.when < 0 || now[p.when] == p.is; }

  private void skin(Part p) {
    float[] T = now, R = p.rest, R2 = R, S = p.share, o = p.xy; int[] N = p.bone; float h = 0;
    if (p.keysBy >= 0) { float v = T[p.keysBy]; float[] A = p.keysAt; int i = 0; while (i < A.length - 2 && v > A[i + 1]) i++; h = Math.max(0, Math.min(1, (v - A[i]) / (A[i + 1] - A[i]))); R = p.keysRest[i]; R2 = p.keysRest[i + 1]; }
    for (int i = 0, w = 0; i < p.points; i++, w += 3) {
      float x = R[w], y = R[w + 1], z = R[w + 2], X = 0, Y = 0;
      if (h != 0) { x += (R2[w] - x) * h; y += (R2[w + 1] - y) * h; z += (R2[w + 2] - z) * h; }
      for (Morph m : p.morph) { float v = T[m.by]; if (v != 0) { x += m.d[w] * v; y += m.d[w + 1] * v; z += m.d[w + 2] * v; } }
      for (int k = w; k < w + 3; k++) { float s = S[k]; if (s == 0) break; int b = N[k]; X += s * (T[b] * x + T[b + 1] * y + T[b + 2] * z + T[b + 3]); Y += s * (T[b + 4] * x + T[b + 5] * y + T[b + 6] * z + T[b + 7]); }
      o[i * 2] = X; o[i * 2 + 1] = Y;
    }
  }
  private void strip(Part p) {
    int m = p.cols + 1, L = lineAt[p.line], n = lineN[p.line]; float du = p.bw / p.cols; float[] h = p.shade; p.both = false;
    for (int k = -1; k <= m; k++) along(L, n, p.at, p.bx + du * k, p.round, (k + 1) * 2);
    for (int k = 0; k < m; k++) { float x = C[k * 2 + 4] - C[k * 2], y = C[k * 2 + 5] - C[k * 2 + 1], l = (float) Math.sqrt(x * x + y * y); if (l == 0) l = 1; D[k * 2] = x / l; D[k * 2 + 1] = y / l; }
    for (int k = 0; k < m; k++) {
      float u = p.bx + du * k, x = C[k * 2 + 2], y = C[k * 2 + 3], tx = D[k * 2], ty = D[k * 2 + 1]; int a = Math.max(0, k - 1) * 2, b = Math.min(m - 1, k + 1) * 2;
      float rx = C[b + 2] - C[a + 2], ry = C[b + 3] - C[a + 3], run = (float) Math.sqrt(rx * rx + ry * ry), turn = D[a] * D[b + 1] - D[a + 1] * D[b], far = 1.35f * run / Math.max(1e-4f, Math.abs(turn)), flat = h == null ? 0 : h[2] * (p.shadeOn < 0 ? 1 : now[p.shadeOn]) * soft((run / (du * (b - a) / 2) - 0.3f) / 0.35f), lit = -ty * 0.6f + tx * 0.8f, dark = soft(0.5f - lit * (p.wide != null ? 12 : 1.5f)); int side = p.other == null ? 0 : tone(dark); if (side != 0) p.both = true;
      if (p.wide != null) {
        int c = Math.max(0, k - 7) * 2, d = Math.min(m - 1, k + 7) * 2; float H = p.wide[k], fold = D[c] * D[d + 1] - D[c + 1] * D[d], q = soft((Math.abs(lit) - 0.05f) / 0.4f), s = p.band[1] * q, l = p.band[0] * q * (fold * lit < 0 ? 1 - soft(Math.abs(fold) / 0.5f) : 1), up = lit > 0 ? l : s, low = lit > 0 ? s : l;
        V[0] = -H - 6; V[1] = -H; V[2] = Math.min(0, up - H); V[3] = 0; V[4] = Math.max(0, H - low); V[5] = H; V[6] = H + 6;
      }
      for (int j = 0; j <= p.rows; j++) {
        int i = j * m + k; float w = p.wide != null ? V[j] : p.by + p.bh * j / p.rows, e = 0;
        for (Morph q : p.morph) { float v = now[q.by]; if (v != 0) { e += q.d[i * 2] * v; w += q.d[i * 2 + 1] * v; } }
        if (turn > 0 ? w > far : w < -far) w = turn > 0 ? far : -far;
        float X = x + tx * e - ty * w, Y = y + ty * e + tx * w; if (h != null) { X += h[0]; Y += h[1]; p.tone[i] = tone(flat * soft((X - h[3]) / h[5]) * soft((h[4] - X) / h[5]) * soft((h[6] - Y) / h[7]) * soft((h[8] - u) / h[9])); }
        p.xy[i * 2] = X; p.xy[i * 2 + 1] = Y; if (p.other != null) p.tone2[i] = side;
      }
    }
  }
  private void along(int L, int n, float[] at, float u, float r, int o) {
    float[] Q = now; int i = 0; while (i < n - 2 && u > at[i + 1]) i++; float k = (u - at[i]) / (at[i + 1] - at[i]); int a = L + i * 2, b = a + 2;
    if (r == 0) {
      float K = Math.max(0, Math.min(1, k)), X = k - K, K2 = K * K, K3 = K2 * K, h0 = 2 * K3 - 3 * K2 + 1, h1 = K3 - 2 * K2 + K, h2 = 3 * K2 - 2 * K3, h3 = K3 - K2;
      for (int j = 0; j < 2; j++) { float A = Q[a + j], B = Q[b + j], m1 = (B - (i > 0 ? Q[a - 2 + j] : 2 * A - B)) / 2, m2 = ((i < n - 2 ? Q[b + 2 + j] : 2 * B - A) - A) / 2; C[o + j] = h0 * A + h1 * m1 + h2 * B + h3 * m2 + X * (X < 0 ? m1 : m2); }
      return;
    }
    boolean next = k > 1 - r && i < n - 2, prev = k < r && i > 0;
    if (!next && !prev) { C[o] = Q[a] + (Q[b] - Q[a]) * k; C[o + 1] = Q[a + 1] + (Q[b + 1] - Q[a + 1]) * k; return; }
    int A = next ? a : a - 2, J = next ? b : a, B = next ? b + 2 : b; float t = next ? (k - 1 + r) / r / 2 : 0.5f + k / r / 2;
    for (int j = 0; j < 2; j++) { float x = Q[J + j] + (Q[A + j] - Q[J + j]) * r, y = Q[J + j] + (Q[B + j] - Q[J + j]) * r; C[o + j] = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * Q[J + j] + t * t * y; }
  }
  private static float soft(float t) { float u = t < 0 ? 0 : t > 1 ? 1 : t; return u * u * (3 - 2 * u); }
  private static int tone(float a) { return (int) (a * 255 + 0.5f) << 24 | 0xFFFFFF; }

  private static int param(JSONArray P, String k, int base) throws JSONException { for (int i = 0; i < P.length(); i++) if (P.getString(i).equals(k)) return base + i; throw new JSONException("no param " + k); }
  private int param(JSONArray P, String k) throws JSONException { return param(P, k, params); }
  private static float[] cut(float[] F, int at, int n) { return java.util.Arrays.copyOfRange(F, at, at + n); }
  private static float[] floats(JSONArray a) throws JSONException { float[] o = new float[a.length()]; for (int i = 0; i < o.length; i++) o[i] = (float) a.getDouble(i); return o; }
  private static Bitmap pic(AssetManager assets, String dir, java.util.HashMap<Integer, Bitmap> made, int i) throws IOException { Bitmap b = made.get(i); if (b == null) try (InputStream in = assets.open(dir + "/" + i + ".webp")) { made.put(i, b = BitmapFactory.decodeStream(in)); b.prepareToDraw(); } return b; }
  private static Bitmap tinted(Bitmap b, int c) { Bitmap o = Bitmap.createBitmap(b.getWidth(), b.getHeight(), Bitmap.Config.ARGB_8888); Paint p = new Paint(); p.setColorFilter(new PorterDuffColorFilter(c, PorterDuff.Mode.SRC_IN)); new Canvas(o).drawBitmap(b, 0, 0, p); return o; }
  private static byte[] read(InputStream in) throws IOException { try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); } }
}
