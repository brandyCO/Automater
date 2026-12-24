package app.rigtest;

import android.app.Activity;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Picture;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.Choreographer;
import android.view.FrameMetrics;
import android.view.View;
import java.util.Arrays;

/**
 * Speed of the everyday people's moments on a phone (the camel's test, rigtest/, with several drawings at once).
 * Extras: `rigs` (asset folders, comma separated: the people on screen together), `still` (a sheet of each at three
 * moments, for looking at), `times` (all of a frame's own work done that many times over: a phone that many times
 * slower), `secs`. Results go to logcat, tag RIG.
 */
public final class Main extends Activity {
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    try {
      String[] dirs = getIntent().getStringExtra("rigs") == null ? new String[] { "five-man" } : getIntent().getStringExtra("rigs").split(",");
      Rig[] rigs = new Rig[dirs.length]; long bytes = 0; int parts = 0, points = 0; long a = System.nanoTime(); StringBuilder each = new StringBuilder();
      for (int i = 0; i < dirs.length; i++) {
        long c = System.nanoTime(); rigs[i] = new Rig(getAssets(), dirs[i]); bytes += rigs[i].bytes(); parts += rigs[i].size(); points += rigs[i].points();
        each.append(i > 0 ? "," : "").append(String.format("\"%s\":%.1f", dirs[i], (System.nanoTime() - c) / 1e6));
      }
      double load = (System.nanoTime() - a) / 1e6;
      Log.i("RIG", String.format("{\"rigs\":\"%s\",\"load\":%.1f,\"each\":{%s},\"parts\":%d,\"points\":%d,\"picMB\":%.1f,\"api\":%d}", String.join("+", dirs), load, each, parts, points, bytes / 1048576.0, Build.VERSION.SDK_INT));
      setContentView(new Stage(this, rigs, String.join("+", dirs)));
    } catch (Exception e) { Log.e("RIG", "failed", e); }
  }

  final class Stage extends View implements Choreographer.FrameCallback {
    private final Rig[] rigs; private final String name; private final boolean still; private final int times, frames; private int n; private long first, last; private final double[] own, gap, whole; private int seen; private double cold;
    Stage(Context c, Rig[] rigs, String name) {
      super(c); this.rigs = rigs; this.name = name; still = getIntent().getBooleanExtra("still", false); times = getIntent().getIntExtra("times", 1); frames = getIntent().getIntExtra("secs", 8) * 60; own = new double[frames]; gap = new double[frames]; whole = new double[frames * 2];
      setBackgroundColor(Color.rgb(0xE8, 0xF1, 0xF8));
      if (!still) { if (Build.VERSION.SDK_INT >= 24) Main.this.getWindow().addOnFrameMetricsAvailableListener((w, m, d) -> { if (seen < whole.length) whole[seen++] = m.getMetric(FrameMetrics.TOTAL_DURATION) / 1e6; }, new android.os.Handler(android.os.Looper.getMainLooper())); Choreographer.getInstance().postFrameCallback(this); }
    }
    @Override public void doFrame(long t) {
      if (first == 0) first = t; else if (n > 0 && n <= frames) gap[n - 1] = (t - last) / 1e6; last = t; invalidate();
      if (n < frames) Choreographer.getInstance().postFrameCallback(this); else report();
    }
    /** Person `i` of `c` placed in a grid that fills the screen (one alone: the middle, as large as a moment shows). */
    private float place(Canvas q, int i, int c, float w, float h) {
      int cols = c == 1 ? 1 : 2, rows = (c + cols - 1) / cols; float cw = w / cols, ch = h / rows, k = Math.min(cw / 300, ch / 340);
      q.translate(cw * (i % cols + 0.5f), ch * (i / cols) + (ch - k * 320) / 2 + k * 100); q.scale(k, k); return k;
    }
    @Override protected void onDraw(Canvas g) {
      float w = getWidth(), h = getHeight();
      if (still) {
        // (each person a row, at a quarter, half and three quarters of their moment)
        int c = rigs.length; float rh = h / c, cw = w / 3, k = Math.min(cw / 300, rh / 340);
        for (int i = 0; i < c; i++) for (int j = 0; j < 3; j++) { rigs[i].to(rigs[i].seconds() * (0.25f + 0.3f * j)); g.save(); g.translate(cw * (j + 0.5f), rh * i + (rh - k * 320) / 2 + k * 100); g.scale(k, k); rigs[i].draw(g); g.restore(); }
        return;
      }
      if (n >= frames) return;
      long a = System.nanoTime(); float t = n / 60f;
      for (int r = 0; r < times; r++) {
        // (the drawing of the extra rounds is recorded too, on a canvas nobody sees)
        Canvas q = g; Picture spare = null; if (r > 0) { spare = new Picture(); q = spare.beginRecording((int) w, (int) h); }
        for (int i = 0; i < rigs.length; i++) { rigs[i].to(t); q.save(); place(q, i, rigs.length, w, h); rigs[i].draw(q); q.restore(); }
        if (spare != null) spare.endRecording();
      }
      own[n] = (System.nanoTime() - a) / 1e6; if (n == 0) cold = own[0]; n++;
    }
    private void report() {
      double[] warm = Arrays.copyOfRange(own, 60, frames), start = Arrays.copyOf(own, 60), G = Arrays.copyOfRange(gap, 60, frames - 1), W = Arrays.copyOf(whole, seen); Arrays.sort(warm); Arrays.sort(start); Arrays.sort(G); Arrays.sort(W); int late = 0; for (double q : G) if (q > 25) late++;
      Log.i("RIG", String.format("{\"api\":%d,\"rigs\":\"%s\",\"count\":%d,\"times\":%d,\"ownMid\":%.2f,\"own95\":%.2f,\"ownWorst\":%.2f,\"firstFrame\":%.2f,\"firstSecondMid\":%.2f,\"over16\":%d,\"frames\":%d,\"gapMid\":%.1f,\"gap95\":%.1f,\"lateFrames\":%d,\"wholeMid\":%.1f}", Build.VERSION.SDK_INT, name, rigs.length, times, warm[warm.length / 2], warm[warm.length * 95 / 100], warm[warm.length - 1], cold, start[30], over(warm), warm.length, G[G.length / 2], G[G.length * 95 / 100], late, W.length > 0 ? W[W.length / 2] : -1));
    }
    private int over(double[] a) { int k = 0; for (double q : a) if (q > 16.7) k++; return k; }
  }
}
