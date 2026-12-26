package app.suittest;

import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffColorFilter;

/**
 * A costume on its bones, played as the costume kit plays it on the web (src/ui/rig: mesh.ts lay / shows / solid,
 * film.ts Player, flat.ts passes; bench/rig.ts draw). Every picture is decoded once (SuitFile); a frame reads between
 * four kept moments of the film, works out where the points of each small grid are, and draws the pictures on them
 * with drawBitmapMesh. Nothing is drawn again, nothing is cut, and a frame allocates nothing.
 *
 * The data comes from a reader (SuitFile): it fills the fields below, with every param named by its channel in `now`
 * (or {@link #NO} when the film has no such param, {@link #NONE} when the part has no such rule).
 */
final class Suit {
    /** No colour laid over a pass: the parts keep their own. */
    static final int OWN = -1;
    /** A param the film does not have: a rule on it never holds (as `undefined` on the web). */
    static final int NO = -2;
    /** No rule. */
    static final int NONE = -1;

    static final class Morph { int by; float[] d; }
    static final Morph[] NO_MORPH = new Morph[0];

    static final class Part {
        String name; boolean skin; int cols, rows, points; float bx, by, bw, bh; Bitmap pic, other;
        /** Seen only while a param has this value, and (`and`) a second one this. */
        int when = NONE, and = NONE; float is, andIs; boolean spinPart;
        /** Seen while he spins too; keeps its own colours in a flat pass; a param that says how solid it is. */
        boolean always, plain; int fade = NONE;
        Morph[] morph = NO_MORPH;
        // A skin: its points as made (x, y, z), up to three bones each and their shares; or its points at several values of a param.
        float[] rest, share; int[] bone; int keysBy = NONE; float[] keysAt; float[][] keysRest;
        // A strip: the line it lies on, where along the picture each joint is, a corner's roundness; its half width per column
        // and how wide the light and shade are laid; laid as a shade (by x, y, op, x0, x1, x2, y0, y1, u0, u1) in `tint`.
        int line; float[] at; float round; float[] wide, band, shade; int shadeOn = NONE; int tint;
        // This frame: its points, how much shows at each (`a`, strips' shade) and of the other side (`b`).
        float[] xy, a, b; int[] col, col2; boolean seen, both; float solid;
    }

    final Part[] parts;
    final int fps, moments, back, bones, channels, params; final boolean loop;
    final int[] lineAt, lineN, step;
    final float[] film, now;
    /** Params of the passes (flat.ts): `cut`, `flat`, `dye`, `echo1`…; and `spin`. */
    final int cut, flat, dye, spin; final int[] echo;
    /** His colour as a cut-out and those of the ones behind him (flat.ts), or null. */
    final int[] colours;
    /** The film's own frame in units (left, top, width, height) and the paper behind it (0xRRGGBB). */
    final float[] view; final int bg;

    private final float[] C = new float[512], D = new float[512], V = new float[7];
    private final Paint plain = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.ANTI_ALIAS_FLAG);
    private final java.util.HashMap<Integer, Paint> tints = new java.util.HashMap<>();

    Suit(Part[] parts, float[] film, int fps, int moments, boolean loop, int back, int bones, int[] lineN, int params, int[] step,
         int cut, int flat, int dye, int spin, int[] echo, int[] colours, float[] view, int bg) {
        this.parts = parts; this.film = film; this.fps = fps; this.moments = moments; this.loop = loop; this.back = back; this.bones = bones;
        this.lineN = lineN; this.params = params; this.step = step; this.cut = cut; this.flat = flat; this.dye = dye; this.spin = spin;
        this.echo = echo; this.colours = colours; this.view = view; this.bg = bg;
        lineAt = new int[lineN.length]; int c = bones * 8;
        for (int i = 0; i < lineN.length; i++) { lineAt[i] = c; c += lineN[i] * 2; }
        channels = film.length / moments; now = new float[channels];
        for (Part p : parts) {
            p.xy = new float[p.points * 2]; p.a = new float[p.points]; java.util.Arrays.fill(p.a, 1);
            if (!p.skin && p.other != null) { p.b = new float[p.points]; p.col2 = new int[p.points]; }
            if (p.fade != NONE || (!p.skin && p.shade != null)) p.col = new int[p.points];
            if (!p.skin && p.shade != null) paint(p.tint);
        }
        if (colours != null) for (int k : colours) paint(k);
    }

    int points() { int n = 0; for (Part p : parts) n += p.points; return n; }
    /** How long it is, and when it starts going round. */
    float seconds() { return moments / (float) fps; }
    float opening() { return loop ? back / (float) fps : 0; }

    /** The scene at `t` seconds: every point of what shows, where it is then. */
    void to(double t) {
        final int n = moments, m = n - back, c = channels;
        double q = t * fps, x;
        if (!loop) x = Math.max(0, Math.min(n - 1, q));
        else if (back > 0 && q < n) x = Math.max(0, q);
        else { double r = (q - back) % m; if (r < 0) r += m; x = back + r; }
        int i = Math.min(n - 1, (int) Math.floor(x)); float u = (float) (x - i), u2 = u * u, u3 = u2 * u;
        // (a curve through the moments, so a fast swing keeps its round path)
        float A = (2 * u2 - u3 - u) / 2, B = (3 * u3 - 5 * u2 + 2) / 2, E = (4 * u2 - 3 * u3 + u) / 2, G = (u3 - u2) / 2;
        int a = of(i - 1), b = of(i), d = of(i + 1), e = of(i + 2); float[] v = film, o = now;
        for (int j = 0; j < c; j++) o[j] = v[a + j] * A + v[b + j] * B + v[d + j] * E + v[e + j] * G;
        for (int j : step) o[j] = Math.round(v[b + j]);
        for (Part p : parts) { p.seen = shows(p); if (p.seen) { if (p.skin) skin(p); else strip(p); } }
    }
    private int of(int k) {
        final int n = moments, m = n - back;
        return (loop && (back == 0 || k >= n) ? ((k - back + m) % m) + back : Math.max(0, Math.min(n - 1, k))) * channels;
    }
    private float p(int k) { return k < 0 ? 0 : now[k]; }

    /** Is it seen now, and how solid (mesh.ts shows / solid). While he spins, one whole drawing of him turned stands for all. */
    private boolean shows(Part p) {
        if (p.pic == null) return false;
        float s = p.fade == NONE ? 1 : p.fade == NO ? 0 : Math.max(0, Math.min(1, now[p.fade])); p.solid = s;
        if (s <= 0.004f) return false;
        if (p.when != NONE && (p.when == NO || now[p.when] != p.is)) return false;
        if (p.and != NONE && (p.and == NO || now[p.and] != p.andIs)) return false;
        return p.always || p.spinPart || spin < 0 || !(now[spin] >= 0);
    }

    private void skin(Part p) {
        final float[] T = now, S = p.share, o = p.xy; final int[] N = p.bone; float[] R = p.rest, R2 = R; float h = 0;
        if (p.keysBy != NONE) {
            float v = p(p.keysBy); float[] K = p.keysAt; int i = 0;
            while (i < K.length - 2 && v > K[i + 1]) i++;
            h = Math.max(0, Math.min(1, (v - K[i]) / (K[i + 1] - K[i]))); R = p.keysRest[i]; R2 = p.keysRest[i + 1];
        }
        final Morph[] M = p.morph;
        for (int i = 0, w = 0; i < p.points; i++, w += 3) {
            float x = R[w], y = R[w + 1], z = R[w + 2], X = 0, Y = 0;
            if (h != 0) { x += (R2[w] - x) * h; y += (R2[w + 1] - y) * h; z += (R2[w + 2] - z) * h; }
            for (Morph m : M) { float v = p(m.by); if (v != 0) { x += m.d[w] * v; y += m.d[w + 1] * v; z += m.d[w + 2] * v; } }
            for (int k = w; k < w + 3; k++) {
                float s = S[k]; if (s == 0) break; int b = N[k];
                X += s * (T[b] * x + T[b + 1] * y + T[b + 2] * z + T[b + 3]); Y += s * (T[b + 4] * x + T[b + 5] * y + T[b + 6] * z + T[b + 7]);
            }
            o[i * 2] = X; o[i * 2 + 1] = Y;
        }
    }

    private void strip(Part p) {
        final int m = p.cols + 1, L = lineAt[p.line], n = lineN[p.line]; final float du = p.bw / p.cols; final float[] h = p.shade, Wd = p.wide;
        boolean both = false;
        // (its middle line, one place beyond each end, and which way it runs there)
        for (int k = -1; k <= m; k++) along(L, n, p.at, p.bx + du * k, p.round, (k + 1) * 2);
        for (int k = 0; k < m; k++) {
            float x = C[k * 2 + 4] - C[k * 2], y = C[k * 2 + 5] - C[k * 2 + 1], l = (float) Math.sqrt(x * x + y * y);
            if (l == 0) l = 1; D[k * 2] = x / l; D[k * 2 + 1] = y / l;
        }
        for (int k = 0; k < m; k++) {
            final float u = p.bx + du * k, x = C[k * 2 + 2], y = C[k * 2 + 3], tx = D[k * 2], ty = D[k * 2 + 1];
            final int a = Math.max(0, k - 1) * 2, b = Math.min(m - 1, k + 1) * 2;
            // (inside a sharp bend the cloth is pressed together: a hair past its middle, so it closes)
            float rx = C[b + 2] - C[a + 2], ry = C[b + 3] - C[a + 3], run = (float) Math.sqrt(rx * rx + ry * ry),
                turn = D[a] * D[b + 1] - D[a + 1] * D[b], far = 1.35f * run / Math.max(1e-4f, Math.abs(turn));
            // (lit from the upper left: which of its sides is away from it)
            float lit = -ty * 0.6f + tx * 0.8f, H = Wd != null ? Wd[k] : 0, dark = soft(0.5f - lit * (H != 0 ? 12 : 1.5f));
            if (Wd != null) {
                int c2 = Math.max(0, k - 7) * 2, d2 = Math.min(m - 1, k + 7) * 2;
                float fold = D[c2] * D[d2 + 1] - D[c2 + 1] * D[d2], q = soft((Math.abs(lit) - 0.05f) / 0.4f),
                    // (the shade narrows in a fold away from the light; no light down in the fold of an elbow)
                    s = p.band[1] * q * (fold * lit > 0 ? 1 - 0.9f * soft(Math.abs(fold) / 0.9f) : 1),
                    l = p.band[0] * q * (fold * lit < 0 ? 1 - soft(Math.abs(fold) / 0.5f) : 1), up = lit > 0 ? l : s, low = lit > 0 ? s : l;
                V[0] = -H - 6; V[1] = -H; V[2] = Math.min(0, up - H); V[3] = 0; V[4] = Math.max(0, H - low); V[5] = H; V[6] = H + 6;
            }
            // (a sleeve that points at us throws no long shade)
            float flat = h == null ? 0 : h[2] * (p.shadeOn == NONE ? 1 : p(p.shadeOn)) * soft((run / (du * (b - a) / 2) - 0.3f) / 0.35f);
            if (p.b != null && dark > 0) both = true;
            for (int j = 0; j <= p.rows; j++) {
                int i = j * m + k; float w = Wd != null ? V[j] : p.by + p.bh * j / p.rows, e = 0;
                for (Morph q : p.morph) { float v = p(q.by); if (v != 0) { e += q.d[i * 2] * v; w += q.d[i * 2 + 1] * v; } }
                if (turn > 0 ? w > far : w < -far) w = turn > 0 ? far : -far;
                float X = x + tx * e - ty * w, Y = y + ty * e + tx * w;
                if (h != null) { X += h[0]; Y += h[1]; p.a[i] = flat * soft((X - h[3]) / h[5]) * soft((h[4] - X) / h[5]) * soft((h[6] - Y) / h[7]) * soft((h[8] - u) / h[9]); }
                p.xy[i * 2] = X; p.xy[i * 2 + 1] = Y; if (p.b != null) p.b[i] = dark;
            }
        }
        p.both = both;
    }

    /** A place `u` along the line of joints, into `C` at `o` (mesh.ts along). */
    private void along(int L, int n, float[] at, float u, float r, int o) {
        final float[] Q = now; int i = 0;
        while (i < n - 2 && u > at[i + 1]) i++;
        float k = (u - at[i]) / (at[i + 1] - at[i]); int a = L + i * 2, b = a + 2;
        if (r == 0) {
            // (past its ends it goes on as it was going)
            float K = Math.max(0, Math.min(1, k)), X = k - K, K2 = K * K, K3 = K2 * K, h0 = 2 * K3 - 3 * K2 + 1, h1 = K3 - 2 * K2 + K, h2 = 3 * K2 - 2 * K3, h3 = K3 - K2;
            for (int j = 0; j < 2; j++) {
                float A = Q[a + j], B = Q[b + j], m1 = (B - (i > 0 ? Q[a - 2 + j] : 2 * A - B)) / 2, m2 = ((i < n - 2 ? Q[b + 2 + j] : 2 * B - A) - A) / 2;
                C[o + j] = h0 * A + h1 * m1 + h2 * B + h3 * m2 + X * (X < 0 ? m1 : m2);
            }
            return;
        }
        boolean next = k > 1 - r && i < n - 2, prev = k < r && i > 0;
        if (!next && !prev) { C[o] = Q[a] + (Q[b] - Q[a]) * k; C[o + 1] = Q[a + 1] + (Q[b + 1] - Q[a + 1]) * k; return; }
        int A = next ? a : a - 2, J = next ? b : a, B = next ? b + 2 : b; float t = next ? (k - 1 + r) / r / 2 : 0.5f + k / r / 2;
        for (int j = 0; j < 2; j++) { float x = Q[J + j] + (Q[A + j] - Q[J + j]) * r, y = Q[J + j] + (Q[B + j] - Q[J + j]) * r; C[o + j] = (1 - t) * (1 - t) * x + 2 * t * (1 - t) * Q[J + j] + t * t * y; }
    }

    /** Draws what `to` laid, in the figure's units (the canvas already moved and scaled): every pass of flat.ts. */
    void draw(Canvas g) {
        if (colours == null) {
            float k = cut < 0 ? 99 : now[cut];
            if (k < 40) pass(g, 0, OWN, Float.NaN, Float.NaN, k * 10); else pass(g, 0, OWN, Float.NaN, Float.NaN, Float.NaN);
            return;
        }
        for (int i = colours.length - 1; i > 0; i--) { float dx = (i - 1 < echo.length ? p(echo[i - 1]) : 0) * 10; if (Math.abs(dx) > 0.5f) pass(g, dx, colours[i], Float.NaN, Float.NaN, Float.NaN); }
        if (flat < 0 || now[flat] != 1) { pass(g, 0, OWN, Float.NaN, Float.NaN, Float.NaN); return; }
        float y = (dye < 0 ? -99 : now[dye]) * 10;
        if (y > -300) pass(g, 0, OWN, Float.NaN, y, Float.NaN);
        pass(g, 0, colours[0], y > -300 ? y : Float.NaN, Float.NaN, Float.NaN);
    }

    /** One time through the parts: moved by `dx`, in `tint` (OWN: their own), only between two heights (NaN: no limit), and
     *  the parts that are not plain only above `cutAt`. */
    private void pass(Canvas g, float dx, int tint, float from, float to, float cutAt) {
        int sc = g.save();
        if (dx != 0) g.translate(dx, 0);
        boolean limits = !Float.isNaN(from) || !Float.isNaN(to) || !Float.isNaN(cutAt);
        float lo = Float.isNaN(from) ? -1e5f : from, hi = Float.isNaN(to) ? 1e5f : to; Boolean whole = null; int clip = -1;
        for (Part p : parts) {
            if (!p.seen) continue;
            if (limits && (whole == null || whole != p.plain)) {
                whole = p.plain;
                if (clip >= 0) g.restoreToCount(clip);
                clip = g.save(); g.clipRect(-1e5f, lo, 1e5f, whole || Float.isNaN(cutAt) ? hi : Math.min(hi, cutAt));
            }
            int k = p.plain ? OWN : tint;
            boolean shaded = !p.skin && p.shade != null;
            int[] col = null;
            if (p.col != null) { col = p.col; float s = p.solid; for (int i = 0; i < p.points; i++) col[i] = tone(p.a[i] * s); }
            g.drawBitmapMesh(p.pic, p.cols, p.rows, p.xy, 0, col, 0, k != OWN ? paint(k) : shaded ? paint(p.tint) : plain);
            if (p.both) {
                int[] c2 = p.col2; float s = p.solid; for (int i = 0; i < p.points; i++) c2[i] = tone(p.b[i] * s);
                g.drawBitmapMesh(p.other, p.cols, p.rows, p.xy, 0, c2, 0, k != OWN ? paint(k) : plain);
            }
        }
        g.restoreToCount(sc);
    }

    private Paint paint(int rgb) {
        Paint q = tints.get(rgb);
        if (q == null) { q = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.ANTI_ALIAS_FLAG); q.setColorFilter(new PorterDuffColorFilter(0xFF000000 | rgb, PorterDuff.Mode.SRC_IN)); tints.put(rgb, q); }
        return q;
    }

    static float soft(float t) { float u = t < 0 ? 0 : t > 1 ? 1 : t; return u * u * (3 - 2 * u); }
    private static int tone(float a) { return (int) (Math.max(0, Math.min(1, a)) * 255 + 0.5f) << 24 | 0xFFFFFF; }

    /** The pictures seen only while he turns in the opening (when.by = spin): about 40 % of his memory, given back once the
     *  opening is over. A host that plays the opening again reads the costume again. */
    void dropOpening() {
        java.util.HashSet<Bitmap> keep = new java.util.HashSet<>(), drop = new java.util.HashSet<>();
        for (Part p : parts) { if (p.pic == null) continue; (p.spinPart ? drop : keep).add(p.pic); if (p.other != null) (p.spinPart ? drop : keep).add(p.other); }
        drop.removeAll(keep);
        for (Part p : parts) if (p.spinPart) { p.pic = null; p.other = null; p.seen = false; }
        for (Bitmap b : drop) if (!b.isRecycled()) b.recycle();
    }
    boolean openingKept() { for (Part p : parts) if (p.spinPart && p.pic != null) return true; return false; }

    /** Lets go of its pictures. */
    void recycle() { java.util.HashSet<Bitmap> seen = new java.util.HashSet<>(); for (Part p : parts) { seen.add(p.pic); if (p.other != null) seen.add(p.other); } for (Bitmap b : seen) if (b != null && !b.isRecycled()) b.recycle(); }
}
