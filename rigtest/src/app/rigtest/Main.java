package app.rigtest;

import android.app.Activity;
import android.content.Context;
import android.graphics.Canvas;
import android.graphics.Color;
import android.graphics.Paint;
import android.graphics.Picture;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.HandlerThread;
import android.util.Log;
import android.view.Choreographer;
import android.view.FrameMetrics;
import android.view.View;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Arrays;

/**
 * Speed of the costumes' player on a phone. Extras: `who` (costumes from assets, with commas: that many at once), `still` (a
 * sheet of nine moments of the first, for looking at), `times` (all of a frame's own work done that many times over: a phone that
 * many times slower), `secs`. Results go to logcat, tag RIG.
 */
public final class Main extends Activity {
  @Override protected void onCreate(Bundle b) {
    super.onCreate(b); String s = getIntent().getStringExtra("who"); final String[] who = (s == null ? "kurdish3" : s).split(","); HandlerThread aside = new HandlerThread("read"); aside.start();
    new Handler(aside.getLooper()).post(() -> {
      try {
        SuitPainter[] all = new SuitPainter[who.length]; long kb = 0, memory = 0, a = System.nanoTime(), read = 0; int points = 0;
        for (int i = 0; i < who.length; i++) { long z = System.nanoTime(); byte[] f = bytes(who[i]); kb += f.length / 1024; Suit suit = new Suit(f); read += System.nanoTime() - z; all[i] = new SuitPainter(suit); memory += all[i].memory(); for (Suit.Part p : suit.parts) points += p.points; }
        Log.i("RIG", String.format("{\"who\":\"%s\",\"KB\":%d,\"readMs\":%.0f,\"withPicturesMs\":%.0f,\"pictureMB\":%.1f,\"points\":%d,\"api\":%d}", String.join(",", who), kb, read / 1e6, (System.nanoTime() - a) / 1e6, memory / 1048576.0, points, Build.VERSION.SDK_INT));
        runOnUiThread(() -> setContentView(new Stage(this, all)));
      } catch (Exception e) { Log.e("RIG", "failed", e); }
    });
  }
  private byte[] bytes(String id) throws IOException {
    try (InputStream in = getAssets().open(id + ".suit")) { ByteArrayOutputStream o = new ByteArrayOutputStream(); byte[] b = new byte[65536]; for (int n; (n = in.read(b)) > 0; ) o.write(b, 0, n); return o.toByteArray(); }
  }

  final class Stage extends View implements Choreographer.FrameCallback {
    /** (always the same one: a new one a frame fills an old phone's memory, and the system closes the app) */ private final Picture spare = new Picture();
    private final SuitPainter[] all; private final boolean still; private final int times, frames; private int n, seen; private long first, last; private final double[] own, gap, whole;
    Stage(Context c, SuitPainter[] all) {
      super(c); this.all = all; still = getIntent().getBooleanExtra("still", false); times = getIntent().getIntExtra("times", 1); frames = getIntent().getIntExtra("secs", 15) * 60; own = new double[frames]; gap = new double[frames]; whole = new double[frames];
      setBackgroundColor(Color.parseColor("#" + all[0].suit.paper));
      if (still) return;
      getWindow().addOnFrameMetricsAvailableListener((w, m, d) -> { if (seen < frames) whole[seen++] = m.getMetric(FrameMetrics.TOTAL_DURATION) / 1e6; }, new Handler(getMainLooper()));
      Choreographer.getInstance().postFrameCallback(this);
    }
    @Override public void doFrame(long t) {
      if (first == 0) first = t; else if (n > 0 && n <= frames) gap[n - 1] = (t - last) / 1e6; last = t; invalidate();
      if (n < frames) Choreographer.getInstance().postFrameCallback(this); else report();
    }
    /** One of them in a frame of the screen, `cols` across. */
    private void show(Canvas g, SuitPainter p, float t, int i, int cols, int rows) {
      float[] v = p.suit.view; float w = getWidth() / (float) cols, h = getHeight() / (float) rows, k = Math.min(w / v[2], h / v[3]); p.suit.to(t);
      g.save(); g.translate(w * (i % cols) + (w - v[2] * k) / 2 - v[0] * k, h * (i / cols) + (h - v[3] * k) / 2 - v[1] * k); g.scale(k, k); p.draw(g); g.restore();
    }
    @Override protected void onDraw(Canvas g) {
      if (still) { Suit s = all[0].suit; for (int i = 0; i < 9; i++) show(g, all[0], (s.open + s.loop) * (i + 0.5f) / 9, i, 3, 3); return; }
      if (n >= frames) return; float t = n / 60f; long a = System.nanoTime();
      for (int r = 0; r < times; r++) {
        // (the drawing of the extra rounds is recorded too, on a canvas nobody sees)
        Canvas q = r == 0 ? g : spare.beginRecording(getWidth(), getHeight());
        for (int i = 0; i < all.length; i++) show(q, all[i], t, i, all.length == 1 ? 1 : 2, all.length == 1 ? 1 : 2);
        if (r > 0) spare.endRecording();
      }
      own[n++] = (System.nanoTime() - a) / 1e6;
    }
    private void report() {
      double[] warm = Arrays.copyOfRange(own, 60, frames), G = Arrays.copyOfRange(gap, 60, frames - 1), W = Arrays.copyOf(whole, seen); Arrays.sort(warm); Arrays.sort(G); Arrays.sort(W); int slow = 0; for (double q : own) if (q > 16.7) slow++;
      Log.i("RIG", String.format("{\"who\":%d,\"times\":%d,\"ownMid\":%.2f,\"own95\":%.2f,\"ownWorst\":%.2f,\"firstFrame\":%.2f,\"over16\":%d,\"frames\":%d,\"gapMid\":%.1f,\"wholeMid\":%.1f}", all.length, times, at(warm, 0.5), at(warm, 0.95), at(warm, 1), own[0], slow, frames, at(G, 0.5), at(W, 0.5)));
    }
    private double at(double[] sorted, double k) { return sorted.length == 0 ? 0 : sorted[Math.min(sorted.length - 1, (int) (sorted.length * k))]; }
  }
}
