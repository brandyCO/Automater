package app.suittest;

import android.app.Activity;
import android.content.Context;
import android.graphics.Bitmap;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Picture;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.Choreographer;
import android.view.FrameMetrics;
import android.view.View;
import java.io.File;
import java.io.FileOutputStream;
import java.util.Arrays;

/**
 * The app's costume player (Suit.java, SuitPainter.java, copied in by sync.sh) on a phone. Extras:
 *   `frames` "0.5,2,…" + `px`: those moments drawn at px pixels a unit into PNGs (files/frames), to compare with the web;
 *   `hold` t: one moment on the screen, still (for a screenshot of what the phone's own drawing makes);
 *   `count`, `times` (a frame's own work done that many times over: a phone that many times slower), `secs`: the speed.
 * Results go to logcat, tag SUIT.
 */
public final class Main extends Activity {
    private Suit suit; private SuitPainter paint; private SuitPainter[] paints; private float px; private int bgc; private String name;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        name = getIntent().getStringExtra("suit"); if (name == null) name = "kurdish3";
        String frames = getIntent().getStringExtra("frames");
        int w = getResources().getDisplayMetrics().widthPixels, count = getIntent().getIntExtra("count", 1);
        try {
            long a = System.nanoTime(); byte[] file = bytes(name + ".suit"); suit = new Suit(file); double read = (System.nanoTime() - a) / 1e6;
            float[] v = suit.view; bgc = 0xFF000000 | Integer.parseInt(suit.paper.replace("#", ""), 16);
            px = frames != null ? getIntent().getFloatExtra("px", 1.15f) : Math.min(w / (count == 1 ? 1f : 3f) / v[2], w / (count == 1 ? 1f : 3f) / v[3]);
            paint = new SuitPainter(suit, px, frames == null); double load = (System.nanoTime() - a) / 1e6;
            // (each costume on screen is its own: its own points and pictures, as in the app)
            paints = new SuitPainter[count]; paints[0] = paint; for (int i = 1; i < count; i++) paints[i] = new SuitPainter(new Suit(file), px, frames == null); load = (System.nanoTime() - a) / 1e6;
            long open = 0, after = 0; for (SuitPainter q : paints) { open += q.memory(); after += q.memoryAfterOpening(); }
            int points = 0; for (Suit.Part p : suit.parts) points += p.points;
            Log.i("SUIT", String.format("{\"suit\":\"%s\",\"kb\":%d,\"read\":%.1f,\"load\":%.1f,\"parts\":%d,\"points\":%d,\"pictures\":%d,\"picMB\":%.2f,\"picMBafterOpening\":%.2f,\"px\":%.3f,\"count\":%d,\"api\":%d}", name, file.length / 1024, read, load, suit.parts.length, points, suit.picAt.length, open / 1048576.0, after / 1048576.0, px, count, Build.VERSION.SDK_INT));
            if (frames != null) { shoot(frames); return; }
            setContentView(new Stage(this));
        } catch (Exception e) { Log.e("SUIT", "failed", e); }
    }

    private byte[] bytes(String f) throws java.io.IOException {
        try (java.io.InputStream in = getAssets().open(f)) { java.io.ByteArrayOutputStream o = new java.io.ByteArrayOutputStream(); byte[] b = new byte[65536]; for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); }
    }

    /** Each moment into a PNG the size of the film's frame at px pixels a unit, as bench/rig.html?k=… draws it. */
    private void shoot(String list) throws Exception {
        float[] v = suit.view; File dir = new File(getExternalFilesDir(null), "frames"); dir.mkdirs();
        Bitmap bm = Bitmap.createBitmap(Math.round(v[2] * px), Math.round(v[3] * px), Bitmap.Config.ARGB_8888); Canvas g = new Canvas(bm);
        for (String s : list.split(",")) {
            float t = Float.parseFloat(s); g.drawColor(bgc);
            suit.to(t); paint.opened(t > suit.open + 0.5f); int sc = g.save(); g.translate(-v[0] * px, -v[1] * px); g.scale(px, px); paint.draw(g); g.restoreToCount(sc);
            try (FileOutputStream o = new FileOutputStream(new File(dir, s + ".png"))) { bm.compress(Bitmap.CompressFormat.PNG, 100, o); }
        }
        Log.i("SUIT", "{\"frames\":\"done\"}");
    }

    final class Stage extends View implements Choreographer.FrameCallback {
        private final int count, times, frames; private final float hold; private int n; private long last; private final double[] own, gap, whole; private int seen; private double cold;
        private final Paint bg = new Paint();
        Stage(Context c) {
            super(c);
            hold = getIntent().getFloatExtra("hold", -1); count = getIntent().getIntExtra("count", 1); times = getIntent().getIntExtra("times", 1); frames = getIntent().getIntExtra("secs", 8) * 60;
            own = new double[frames]; gap = new double[frames]; whole = new double[frames * 2]; bg.setColor(bgc); setBackgroundColor(0xFFFFFFFF);
            if (hold < 0) {
                if (Build.VERSION.SDK_INT >= 24) Main.this.getWindow().addOnFrameMetricsAvailableListener((w, m, d) -> { if (seen < whole.length) whole[seen++] = m.getMetric(FrameMetrics.TOTAL_DURATION) / 1e6; }, new android.os.Handler(android.os.Looper.getMainLooper()));
                Choreographer.getInstance().postFrameCallback(this);
            }
        }
        @Override public void doFrame(long t) {
            if (last != 0 && n > 0 && n <= frames) gap[n - 1] = (t - last) / 1e6; last = t; invalidate();
            if (n < frames) Choreographer.getInstance().postFrameCallback(this); else report();
        }
        private void one(Canvas q, double t, float w, float h, int i) {
            float side = count == 1 ? w : w / 3, x0 = count == 1 ? 0 : side * (i % 3), y0 = count == 1 ? (h - side) / 2 : side * 0.3f + (i / 3) * side, k = Math.min(side / suit.view[2], side / suit.view[3]);
            q.drawRect(x0, y0, x0 + side, y0 + side, bg);
            SuitPainter paint = paints[i]; Suit suit = paint.suit; suit.to((float) t); paint.opened(t > suit.open + 0.5f); int sc = q.save(); q.clipRect(x0, y0, x0 + side, y0 + side); q.translate(x0 + (side - suit.view[2] * k) / 2 - suit.view[0] * k, y0 + (side - suit.view[3] * k) / 2 - suit.view[1] * k); q.scale(k, k); paint.draw(q); q.restoreToCount(sc);
        }
        @Override protected void onDraw(Canvas g) {
            float w = getWidth(), h = getHeight();
            if (hold >= 0) { for (int i = 0; i < count; i++) one(g, hold + i * 3.1f, w, h, i); return; }
            if (n >= frames) return;
            // ("again" s: the film from 0 to that moment, played twice by the same painter: a stall seen only the first time is a
            // first-use cost, one seen both times belongs to that moment's drawing)
            long a = System.nanoTime(); int again = getIntent().getIntExtra("again", 0); double t = again > 0 ? (n % (again * 60)) / 60.0 : n / 60.0;
            for (int r = 0; r < times; r++) {
                // (the drawing of the extra rounds is recorded too, on a canvas nobody sees)
                Canvas q = g; Picture spare = null;
                // (before Android 9 a Picture is drawn by the processor and refuses the graphics chip's pictures: the extra rounds go
                // onto the screen's own canvas, clipped away, which costs this thread the same and the drawing almost nothing)
                if (r > 0 && Build.VERSION.SDK_INT >= 28) { spare = new Picture(); q = spare.beginRecording((int) w, (int) h); }
                else if (r > 0) { g.save(); g.clipRect(0, 0, 0, 0); }
                for (int i = 0; i < count; i++) one(q, t + i * 3.1, w, h, i);
                if (spare != null) spare.endRecording(); else if (r > 0) g.restore();
            }
            own[n] = (System.nanoTime() - a) / 1e6; if (n == 0) cold = own[0]; n++;
        }
        private void report() {
            double[] warm = Arrays.copyOfRange(own, 60, frames), start = Arrays.copyOf(own, 60), G = Arrays.copyOfRange(gap, 60, frames - 1), W = Arrays.copyOf(whole, seen);
            Arrays.sort(warm); Arrays.sort(start); Arrays.sort(G); Arrays.sort(W); int late = 0; for (double q : G) if (q > 25) late++;
            int over = 0; for (double q : warm) if (q > 16.7) over++;
            // (when the slow frames fell, in the film's seconds, and how long each took: a stall at a moment says what caused it)
            StringBuilder slow = new StringBuilder(); int k = 0; for (int i = 60; i < frames && k < 12; i++) if (own[i] > 16.7) { slow.append(k++ == 0 ? "" : ",").append(String.format(java.util.Locale.ROOT, "[%.2f,%.1f]", i / 60.0, own[i])); }
            Log.i("SUIT", "{\"suit\":\"" + name + "\",\"times\":" + times + ",\"slowAt\":[" + slow + "]}");
            // ("win" a,b: the frames between those seconds of the film on their own, e.g. a burst)
            String win = getIntent().getStringExtra("win");
            if (win != null) { String[] ab = win.split(","); double t0 = Double.parseDouble(ab[0]), t1 = Double.parseDouble(ab[1]); java.util.ArrayList<Double> in = new java.util.ArrayList<>(); for (int i = 0; i < frames; i++) { double t = i / 60.0; if (t >= t0 && t <= t1) in.add(own[i]); }
              java.util.Collections.sort(in); if (!in.isEmpty()) Log.i("SUIT", String.format(java.util.Locale.ROOT, "{\"suit\":\"%s\",\"times\":%d,\"win\":\"%s\",\"winMid\":%.2f,\"win95\":%.2f,\"winWorst\":%.2f,\"winFrames\":%d}", name, times, win, in.get(in.size() / 2), in.get(in.size() * 95 / 100), in.get(in.size() - 1), in.size())); }
            Log.i("SUIT", String.format("{\"suit\":\"" + name + "\",\"api\":%d,\"count\":%d,\"times\":%d,\"ownMid\":%.2f,\"own95\":%.2f,\"ownWorst\":%.2f,\"firstFrame\":%.2f,\"firstSecondMid\":%.2f,\"over16\":%d,\"frames\":%d,\"gapMid\":%.1f,\"gap95\":%.1f,\"lateFrames\":%d,\"wholeMid\":%.1f}",
                Build.VERSION.SDK_INT, count, times, warm[warm.length / 2], warm[warm.length * 95 / 100], warm[warm.length - 1], cold, start[30], over, warm.length, G[G.length / 2], G[G.length * 95 / 100], late, W.length > 0 ? W[W.length / 2] : -1));
        }
    }
}
