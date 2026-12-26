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
 * The app's costume player (Suit.java, SuitFile.java, copied in by sync.sh) on a phone. Extras:
 *   `frames` "0.5,2,…" + `px`: those moments drawn at px pixels a unit into PNGs (files/frames), to compare with the web;
 *   `hold` t: one moment on the screen, still (for a screenshot of what the phone's own drawing makes);
 *   `count`, `times` (a frame's own work done that many times over: a phone that many times slower), `secs`: the speed.
 * Results go to logcat, tag SUIT.
 */
public final class Main extends Activity {
    private Suit suit; private float px;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        String name = getIntent().getStringExtra("suit"); if (name == null) name = "kurdish3";
        String frames = getIntent().getStringExtra("frames");
        int w = getResources().getDisplayMetrics().widthPixels, count = getIntent().getIntExtra("count", 1);
        SuitFile.Frame fr = new SuitFile.Frame(); fr.x = -12; fr.y = 3; fr.high = 690; fr.bg = 0xFFDC7A;
        px = frames != null ? getIntent().getFloatExtra("px", 1.15f) : w / (count == 1 ? 1f : 3f) / fr.high;
        try {
            final String dir = name;
            long a = System.nanoTime(); suit = SuitFile.read((f) -> getAssets().open(dir + "/" + f), px, fr); double load = (System.nanoTime() - a) / 1e6;
            java.util.HashSet<Bitmap> seen = new java.util.HashSet<>(); long bytes = 0, pixels = 0;
            for (Suit.Part p : suit.parts) for (Bitmap q : new Bitmap[] { p.pic, p.other }) if (q != null && seen.add(q)) { bytes += q.getAllocationByteCount(); pixels += (long) q.getWidth() * q.getHeight(); }
            Log.i("SUIT", String.format("{\"load\":%.1f,\"parts\":%d,\"points\":%d,\"pictures\":%d,\"picMB\":%.2f,\"megapixels\":%.2f,\"px\":%.3f,\"count\":%d,\"api\":%d}", load, suit.parts.length, suit.points(), seen.size(), bytes / 1048576.0, pixels / 1e6, px, count, Build.VERSION.SDK_INT));
            if (frames != null) { shoot(frames); return; }
            setContentView(new Stage(this));
        } catch (Exception e) { Log.e("SUIT", "failed", e); }
    }

    /** Each moment into a PNG the size of the film's frame at px pixels a unit, as bench/rig.html?k=… draws it. */
    private void shoot(String list) throws Exception {
        float[] v = suit.view; int side = Math.round(v[2] * px); File dir = new File(getExternalFilesDir(null), "frames"); dir.mkdirs();
        Bitmap bm = Bitmap.createBitmap(side, side, Bitmap.Config.ARGB_8888); Canvas g = new Canvas(bm);
        for (String s : list.split(",")) {
            double t = Double.parseDouble(s); g.drawColor(0xFF000000 | suit.bg);
            suit.to(t); int sc = g.save(); g.translate(-v[0] * px, -v[1] * px); g.scale(px, px); suit.draw(g); g.restoreToCount(sc);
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
            own = new double[frames]; gap = new double[frames]; whole = new double[frames * 2]; bg.setColor(0xFF000000 | suit.bg); setBackgroundColor(0xFFFFFFFF);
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
            float side = count == 1 ? w : w / 3, x0 = count == 1 ? 0 : side * (i % 3), y0 = count == 1 ? (h - side) / 2 : side * 0.3f + (i / 3) * side, k = side / suit.view[2];
            q.drawRect(x0, y0, x0 + side, y0 + side, bg);
            suit.to(t); int sc = q.save(); q.clipRect(x0, y0, x0 + side, y0 + side); q.translate(x0 - suit.view[0] * k, y0 - suit.view[1] * k); q.scale(k, k); suit.draw(q); q.restoreToCount(sc);
        }
        @Override protected void onDraw(Canvas g) {
            float w = getWidth(), h = getHeight();
            if (hold >= 0) { for (int i = 0; i < count; i++) one(g, hold + i * 3.1f, w, h, i); return; }
            if (n >= frames) return;
            long a = System.nanoTime(); double t = n / 60.0;
            for (int r = 0; r < times; r++) {
                // (the drawing of the extra rounds is recorded too, on a canvas nobody sees)
                Canvas q = g; Picture spare = null; if (r > 0) { spare = new Picture(); q = spare.beginRecording((int) w, (int) h); }
                for (int i = 0; i < count; i++) one(q, t + i * 3.1, w, h, i);
                if (spare != null) spare.endRecording();
            }
            own[n] = (System.nanoTime() - a) / 1e6; if (n == 0) cold = own[0]; n++;
        }
        private void report() {
            double[] warm = Arrays.copyOfRange(own, 60, frames), start = Arrays.copyOf(own, 60), G = Arrays.copyOfRange(gap, 60, frames - 1), W = Arrays.copyOf(whole, seen);
            Arrays.sort(warm); Arrays.sort(start); Arrays.sort(G); Arrays.sort(W); int late = 0; for (double q : G) if (q > 25) late++;
            int over = 0; for (double q : warm) if (q > 16.7) over++;
            Log.i("SUIT", String.format("{\"api\":%d,\"count\":%d,\"times\":%d,\"ownMid\":%.2f,\"own95\":%.2f,\"ownWorst\":%.2f,\"firstFrame\":%.2f,\"firstSecondMid\":%.2f,\"over16\":%d,\"frames\":%d,\"gapMid\":%.1f,\"gap95\":%.1f,\"lateFrames\":%d,\"wholeMid\":%.1f}",
                Build.VERSION.SDK_INT, count, times, warm[warm.length / 2], warm[warm.length * 95 / 100], warm[warm.length - 1], cold, start[30], over, warm.length, G[G.length / 2], G[G.length * 95 / 100], late, W.length > 0 ? W[W.length / 2] : -1));
        }
    }
}
