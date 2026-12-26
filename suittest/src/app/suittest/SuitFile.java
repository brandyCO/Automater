package app.suittest;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.os.Build;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

/**
 * Reads a costume for {@link Suit}: the drawing and its film (src/ui/rig/pack.ts, `rig.bin`) and its pictures beside it
 * (`0.webp`, `1.webp`…), each decoded once at the size it will be seen (`px`: pixels a unit on the screen), off the main
 * thread. Kept apart from the player so the costume kit's own file can replace this reader without touching Suit.
 */
final class SuitFile {
    /** Where the files are: the app's assets, a folder on the phone, or anything else that hands over bytes by name. */
    interface Files { InputStream open(String name) throws IOException; }

    /** The film's own frame when the file does not say (the costume kit's bench/rig.ts default). */
    static final class Frame { float x = 16, y = 27, high = 480; int bg = 0xBFE3F2; }

    /** Pixels a unit for the costume's own frame (units: left, top, width, height), once it is known. */
    interface Fit { float px(float[] view); }

    static Suit read(Files files, float px, Frame frame) throws IOException, JSONException { return read(files, px, frame, null); }

    static Suit read(Files files, float px, Frame frame, Fit fit) throws IOException, JSONException {
        ByteBuffer b = ByteBuffer.wrap(bytes(files.open("rig.bin"))).order(ByteOrder.LITTLE_ENDIAN);
        int head = b.getInt(); byte[] text = new byte[head]; b.get(text);
        JSONObject o = new JSONObject(new String(text, StandardCharsets.UTF_8));
        float[] F = new float[o.getInt("floats")]; b.asFloatBuffer().get(F); b.position(b.position() + F.length * 4);
        JSONObject f = o.getJSONObject("film"); JSONArray L = f.getJSONArray("lines"), P = f.getJSONArray("params"), S = f.getJSONArray("steps");
        int moments = f.getInt("n"), fps = f.getInt("fps"), bones = f.getInt("bones"), back = f.optInt("back", 0); boolean loop = f.optBoolean("loop", true);
        int[] lineN = new int[L.length()]; int c = bones * 8;
        for (int i = 0; i < L.length(); i++) { lineN[i] = L.getJSONArray(i).getInt(1); c += lineN[i] * 2; }
        int params = c, channels = c + P.length(); float[] film = new float[channels * moments];
        HashMap<String, Integer> pi = new HashMap<>(); for (int i = 0; i < P.length(); i++) pi.put(P.getString(i), params + i);
        for (int j = 0; j < channels; j++) {
            int q = 0; float g = j >= params ? 1 / 256f : j < bones * 8 && j % 4 != 3 ? 1 / 4096f : 1 / 32f;
            for (int i = 0; i < moments; i++) { q += b.getShort(); film[i * channels + j] = q * g; }
        }
        int[] step = new int[S.length()]; for (int i = 0; i < step.length; i++) step[i] = param(pi, S.getString(i));
        int ns = 0; for (int k : step) if (k >= 0) ns++;
        int[] steps = new int[ns]; ns = 0; for (int k : step) if (k >= 0) steps[ns++] = k;
        byte[] B = new byte[o.getInt("bytes")]; b.get(B);

        JSONArray list = o.getJSONArray("parts"); Suit.Part[] parts = new Suit.Part[list.length()];
        HashMap<Integer, Future<Bitmap>> pics = new HashMap<>(); HashMap<Integer, float[]> boxes = new HashMap<>();
        for (int i = 0; i < parts.length; i++) {
            JSONObject q = list.getJSONObject(i); Suit.Part p = parts[i] = new Suit.Part(); JSONArray box = q.getJSONArray("box");
            p.name = q.optString("name"); p.skin = q.getString("kind").equals("skin"); p.cols = q.getInt("cols"); p.rows = q.getInt("rows"); p.points = (p.cols + 1) * (p.rows + 1);
            p.bx = (float) box.getDouble(0); p.by = (float) box.getDouble(1); p.bw = (float) box.getDouble(2); p.bh = (float) box.getDouble(3);
            boxes.put(q.getInt("pic"), new float[] { p.bw, p.bh });
            JSONObject w = q.optJSONObject("when");
            if (w != null) {
                p.when = param(pi, w.getString("by")); p.is = (float) w.getDouble("is"); p.spinPart = "spin".equals(w.getString("by"));
                JSONObject a = w.optJSONObject("and"); if (a != null) { p.and = param(pi, a.getString("by")); p.andIs = (float) a.getDouble("is"); }
            }
            p.always = q.optBoolean("always", false); p.plain = q.optBoolean("plain", false);
            if (q.has("fade") && !q.isNull("fade")) p.fade = param(pi, q.getString("fade"));
            JSONArray m = q.optJSONArray("morph");
            if (m != null) {
                p.morph = new Suit.Morph[m.length()];
                for (int k = 0; k < m.length(); k++) { Suit.Morph z = p.morph[k] = new Suit.Morph(); z.by = param(pi, m.getJSONObject(k).getString("by")); z.d = cut(F, m.getJSONObject(k).getInt("d"), p.points * (p.skin ? 3 : 2)); }
            }
            if (p.skin) {
                p.rest = cut(F, q.getInt("rest"), p.points * 3); p.share = cut(F, q.getInt("share"), p.points * 3); p.bone = new int[p.points * 3];
                int at = q.getInt("bone"); for (int k = 0; k < p.bone.length; k++) p.bone[k] = (B[at + k] & 255) * 8;
                JSONObject y = q.optJSONObject("keys");
                if (y != null) {
                    p.keysBy = param(pi, y.getString("by")); JSONArray ka = y.getJSONArray("at"), kr = y.getJSONArray("rest");
                    p.keysAt = new float[ka.length()]; p.keysRest = new float[ka.length()][];
                    for (int k = 0; k < ka.length(); k++) { p.keysAt[k] = (float) ka.getDouble(k); p.keysRest[k] = cut(F, kr.getInt(k), p.points * 3); }
                }
            } else {
                String line = q.getString("line"); p.line = -1;
                for (int k = 0; k < L.length(); k++) if (L.getJSONArray(k).getString(0).equals(line)) p.line = k;
                if (p.line < 0) throw new JSONException("no line " + line);
                JSONArray at = q.getJSONArray("at"); p.at = new float[at.length()]; for (int k = 0; k < at.length(); k++) p.at[k] = (float) at.getDouble(k);
                p.round = (float) q.optDouble("round", 0);
                if (q.has("other") && !q.isNull("other")) boxes.put(q.getInt("other"), new float[] { p.bw, p.bh });
                if (q.has("wide") && !q.isNull("wide")) { p.wide = cut(F, q.getInt("wide"), p.cols + 1); JSONArray bd = q.getJSONArray("band"); p.band = new float[] { (float) bd.getDouble(0), (float) bd.getDouble(1) }; }
                JSONObject h = q.optJSONObject("shade");
                if (h != null) {
                    JSONArray by = h.getJSONArray("by"), x = h.getJSONArray("x"), y = h.getJSONArray("y"), u = h.getJSONArray("u"), t = h.getJSONArray("tint");
                    p.shade = new float[] { (float) by.getDouble(0), (float) by.getDouble(1), (float) h.getDouble("op"), (float) x.getDouble(0), (float) x.getDouble(1), (float) x.getDouble(2), (float) y.getDouble(0), (float) y.getDouble(1), (float) u.getDouble(0), (float) u.getDouble(1) };
                    if (h.has("on") && !h.isNull("on")) p.shadeOn = param(pi, h.getString("on"));
                    p.tint = rgb((float) t.getDouble(0), (float) t.getDouble(1), (float) t.getDouble(2));
                }
            }
        }
        JSONObject fr = o.optJSONObject("frame");
        float fx = fr != null ? (float) fr.getJSONArray("at").getDouble(0) : frame.x, fy = fr != null ? (float) fr.getJSONArray("at").getDouble(1) : frame.y, high = fr != null ? (float) fr.optDouble("high", frame.high) : frame.high;
        int bg = fr != null && fr.has("bg") ? Integer.parseInt(fr.getString("bg"), 16) : frame.bg;
        float[] view = { fx - high / 2, fy - high / 2, high, high };
        final float at = fit != null ? fit.px(view) : px;
        // (the pictures, two at a time: each at the size it is seen, never larger than it was made)
        ExecutorService pool = Executors.newFixedThreadPool(2);
        try {
            for (java.util.Map.Entry<Integer, float[]> e : boxes.entrySet()) { int id = e.getKey(); float bw = e.getValue()[0]; pics.put(id, pool.submit(() -> picture(files, id + ".webp", bw, at))); }
            for (int i = 0; i < parts.length; i++) {
                JSONObject q = list.getJSONObject(i); Suit.Part p = parts[i];
                p.pic = pics.get(q.getInt("pic")).get();
                if (!p.skin && q.has("other") && !q.isNull("other")) p.other = pics.get(q.getInt("other")).get();
            }
        } catch (Exception e) { throw new IOException(e); } finally { pool.shutdownNow(); }

        int[] echo = new int[8]; for (int i = 0; i < echo.length; i++) echo[i] = param(pi, "echo" + (i + 1));
        JSONArray fl = o.optJSONArray("flat"); int[] colours = null;
        if (fl != null) { colours = new int[fl.length()]; for (int i = 0; i < colours.length; i++) colours[i] = Integer.parseInt(fl.getString(i).replace("#", ""), 16); }
        return new Suit(parts, film, fps, moments, loop, back, bones, lineN, params, steps,
            param(pi, "cut"), param(pi, "flat"), param(pi, "dye"), param(pi, "spin"), echo, colours, view, bg);
    }

    /** A picture `bw` units wide, made at some pixels a unit: decoded at `px` pixels a unit at most. */
    static Bitmap picture(Files files, String name, float bw, float px) throws IOException {
        byte[] d = bytes(files.open(name));
        BitmapFactory.Options o = new BitmapFactory.Options(); o.inJustDecodeBounds = true; BitmapFactory.decodeByteArray(d, 0, d.length, o);
        int W = o.outWidth, H = o.outHeight; float made = W / Math.max(1e-3f, bw), k = Math.min(1, px / made);
        int w = Math.max(1, Math.round(W * k)), h = Math.max(1, Math.round(H * k));
        Bitmap out;
        if (Build.VERSION.SDK_INT >= 28 && (w != W || h != H)) {
            android.graphics.ImageDecoder.Source s = android.graphics.ImageDecoder.createSource(ByteBuffer.wrap(d));
            out = android.graphics.ImageDecoder.decodeBitmap(s, (dec, info, src) -> { dec.setAllocator(android.graphics.ImageDecoder.ALLOCATOR_SOFTWARE); dec.setTargetSize(w, h); });
        } else {
            BitmapFactory.Options q = new BitmapFactory.Options(); int n = 1; while (W / (n * 2) >= w && H / (n * 2) >= h) n *= 2; q.inSampleSize = n;
            out = BitmapFactory.decodeByteArray(d, 0, d.length, q);
            if (out != null && (out.getWidth() > w * 1.15f)) { Bitmap s = Bitmap.createScaledBitmap(out, w, h, true); if (s != out) out.recycle(); out = s; }
        }
        if (out == null) throw new IOException("bad picture " + name);
        out.prepareToDraw();
        return out;
    }

    private static int param(HashMap<String, Integer> pi, String k) { Integer i = pi.get(k); return i == null ? Suit.NO : i; }
    private static float[] cut(float[] F, int at, int n) { return java.util.Arrays.copyOfRange(F, at, at + n); }
    private static int rgb(float r, float g, float b) { return (Math.round(r * 255) & 255) << 16 | (Math.round(g * 255) & 255) << 8 | (Math.round(b * 255) & 255); }
    static byte[] bytes(InputStream in) throws IOException {
        try (InputStream i = in) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; for (int n; (n = i.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); }
    }
}
