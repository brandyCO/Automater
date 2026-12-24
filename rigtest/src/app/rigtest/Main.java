package app.rigtest;

import android.app.Activity;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Picture;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.Choreographer;
import android.view.FrameMetrics;
import android.view.View;
import java.util.Arrays;

/**
 * Speed of the rig on a phone. Extras: `still` (a sheet of moments, for looking at), `count` (how many at once),
 * `times` (all of a frame's own work done that many times over: a phone that many times slower), `secs`.
 * Results go to logcat, tag RIG.
 */
public final class Main extends Activity {
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    try {
      long a = System.nanoTime(); Rig rig = new Rig(getAssets(), "camel"); double load = (System.nanoTime() - a) / 1e6;
      Log.i("RIG", String.format("{\"load\":%.1f,\"parts\":%d,\"points\":%d,\"api\":%d}", load, rig.size(), rig.points(), Build.VERSION.SDK_INT));
      setContentView(new Stage(this, rig));
    } catch (Exception e) { Log.e("RIG", "failed", e); }
  }

  final class Stage extends View implements Choreographer.FrameCallback {
    private final Rig rig; private final boolean still; private final int count, times, frames; private int n; private long first, last; private final double[] own, gap; private final double[] whole; private int seen; private double cold;
    Stage(Context c, Rig rig) {
      super(c); this.rig = rig; still = getIntent().getBooleanExtra("still", false); count = getIntent().getIntExtra("count", 1); times = getIntent().getIntExtra("times", 1); frames = getIntent().getIntExtra("secs", 10) * 60; own = new double[frames]; gap = new double[frames]; whole = new double[frames * 2];
      setBackgroundColor(Color.WHITE);
      if (!still) { if (Build.VERSION.SDK_INT >= 24) getWindow().addOnFrameMetricsAvailableListener((w, m, d) -> { if (seen < whole.length) whole[seen++] = m.getMetric(FrameMetrics.TOTAL_DURATION) / 1e6; }, new android.os.Handler(android.os.Looper.getMainLooper())); Choreographer.getInstance().postFrameCallback(this); }
    }
    @Override public void doFrame(long t) {
      if (first == 0) first = t; else if (n > 0 && n <= frames) gap[n - 1] = (t - last) / 1e6; last = t; invalidate();
      if (n < frames) Choreographer.getInstance().postFrameCallback(this); else report();
    }
    @Override protected void onDraw(Canvas g) {
      float w = getWidth(), h = getHeight();
      if (still) { float k = w / 3 / 450; float[] T = { 0.3f, 1.55f, 2.2f, 3.1f, 3.75f, 4.2f, 5.2f, 5.9f, 6.9f }; for (int i = 0; i < 9; i++) { rig.to(T[i]); g.save(); g.translate(w / 3 * (i % 3 + 0.48f), k * (200 + i / 3 * 430)); g.scale(k, k); rig.draw(g); g.restore(); } return; }
      if (n >= frames) return;
      long a = System.nanoTime(); float t = n / 60f, k = count == 1 ? w / 480 : w / 3 / 450;
      for (int r = 0; r < times; r++) {
        // (the drawing of the extra rounds is recorded too, on a canvas nobody sees)
        Canvas q = g; Picture spare = null; if (r > 0) { spare = new Picture(); q = spare.beginRecording((int) w, (int) h); }
        for (int i = 0; i < count; i++) { rig.to(t + i * 3.1f); q.save(); if (count == 1) q.translate(w * 0.47f, h * 0.35f); else q.translate(w / 3 * (i % 3 + 0.48f), k * (200 + i / 3 * 430)); q.scale(k, k); rig.draw(q); q.restore(); }
        if (spare != null) spare.endRecording();
      }
      own[n] = (System.nanoTime() - a) / 1e6; if (n == 0) cold = own[0]; n++;
    }
    private void report() {
      double[] warm = Arrays.copyOfRange(own, 60, frames), start = Arrays.copyOf(own, 60), G = Arrays.copyOfRange(gap, 60, frames - 1), W = Arrays.copyOf(whole, seen); Arrays.sort(warm); Arrays.sort(start); Arrays.sort(G); Arrays.sort(W); int late = 0; for (double q : G) if (q > 25) late++;
      Log.i("RIG", String.format("{\"api\":%d,\"count\":%d,\"times\":%d,\"ownMid\":%.2f,\"own95\":%.2f,\"ownWorst\":%.2f,\"firstFrame\":%.2f,\"firstSecondMid\":%.2f,\"over16\":%d,\"frames\":%d,\"gapMid\":%.1f,\"gap95\":%.1f,\"lateFrames\":%d,\"wholeMid\":%.1f}", Build.VERSION.SDK_INT, count, times, warm[warm.length / 2], warm[warm.length * 95 / 100], warm[warm.length - 1], cold, start[30], over(warm), warm.length, G[G.length / 2], G[G.length * 95 / 100], late, W.length > 0 ? W[W.length / 2] : -1));
    }
    private int over(double[] a) { int k = 0; for (double q : a) if (q > 16.7) k++; return k; }
  }
}
