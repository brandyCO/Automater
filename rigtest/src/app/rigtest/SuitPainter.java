package app.rigtest;

import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.PorterDuff;
import android.graphics.PorterDuffColorFilter;
import android.os.Build;

/** Draws a costume (Suit) on a canvas with the phone's graphics chip. Make it off the main thread: it decodes the pictures. */
final class SuitPainter {
  final Suit suit; private final Bitmap[] pics; private final Bitmap[] shades; private boolean opened;
  private final Paint plain = new Paint(Paint.FILTER_BITMAP_FLAG | Paint.ANTI_ALIAS_FLAG); private final Paint[] tints; private int[] fade = new int[0];

  SuitPainter(Suit s) {
    suit = s; pics = new Bitmap[s.picAt.length]; shades = new Bitmap[s.parts.length]; tints = new Paint[s.flat == null ? 0 : s.flat.length];
    for (int i = 0; i < tints.length; i++) { tints[i] = new Paint(plain); tints[i].setColorFilter(new PorterDuffColorFilter(s.flat[i], PorterDuff.Mode.SRC_IN)); }
    for (int i = 0; i < s.parts.length; i++) { Suit.Part p = s.parts[i]; if (p.shade != null) shades[i] = tinted(p); else pic(p.pic); if (p.other >= 0) pic(p.other); }
  }
  /** What is seen in the opening only (him turning: a third of a costume's memory) is given back once that is over, read again if it plays again. */
  void opened(boolean over) { if (over == opened) return; opened = over; if (!over) return; boolean[] still = new boolean[pics.length]; for (Suit.Part p : suit.parts) if (!p.once) { still[p.pic] = true; if (p.other >= 0) still[p.other] = true; } for (int i = 0; i < pics.length; i++) if (!still[i]) pics[i] = null; }
  long memory() { long n = 0; for (Bitmap[] L : new Bitmap[][] { pics, shades }) for (Bitmap b : L) if (b != null) n += (long) b.getWidth() * b.getHeight() * 4; return n; }

  /** The canvas's origin is the figure's, one unit of it one of the canvas's. After `suit.to(t)`. */
  void draw(Canvas g) {
    Suit s = suit;
    if (s.flat == null) { float y = s.cut(); all(g, null, y); return; }
    for (int i = tints.length - 1; i > 0; i--) { float dx = s.echo(i); if (dx != 0) { g.save(); g.translate(dx, 0); all(g, tints[i], Float.NaN); g.restore(); } }
    if (!s.isFlat()) { all(g, null, Float.NaN); return; }
    float y = s.dye(); if (Float.isNaN(y)) { all(g, tints[0], Float.NaN); return; }
    g.save(); g.clipRect(-9999, -9999, 9999, y); all(g, null, Float.NaN); g.restore(); g.save(); g.clipRect(-9999, y, 9999, 9999); all(g, tints[0], Float.NaN); g.restore();
  }
  private void all(Canvas g, Paint tint, float cut) {
    Suit s = suit; boolean clipped = false;
    for (int i = 0; i < s.parts.length; i++) {
      Suit.Part p = s.parts[i]; if (!s.shows(p)) continue; boolean clip = !p.plain && !Float.isNaN(cut);
      if (clip != clipped) { if (clip) { g.save(); g.clipRect(-9999, -9999, 9999, cut); } else g.restore(); clipped = clip; }
      Paint q = p.plain || tint == null ? plain : tint; float a = s.solid(p);
      // (a part half gone: in its points' colours, as Android 10 and later leave a paint's alpha out of a mesh)
      g.drawBitmapMesh(p.shade != null ? shades[i] : pic(p.pic), p.cols, p.rows, p.xy, 0, faded(p.tone, p.points, a), 0, q); if (p.other >= 0 && p.both) g.drawBitmapMesh(pic(p.other), p.cols, p.rows, p.xy, 0, faded(p.tone2, p.points, a), 0, q);
    }
    if (clipped) g.restore();
  }
  /** `tone` (white with an alpha a point; none: solid white) with every alpha times `a`. The drawing copies it at once. */
  private int[] faded(int[] tone, int n, float a) { if (a >= 1) return tone; if (fade.length < n) fade = new int[n]; int A = (int) (a * 255 + 0.5f); for (int k = 0; k < n; k++) { int t = tone == null ? 0xFFFFFFFF : tone[k]; fade[k] = ((t >>> 24) * A + 127) / 255 << 24 | t & 0xFFFFFF; } return fade; }
  private Bitmap pic(int i) { Bitmap b = pics[i]; if (b == null) b = pics[i] = read(i, true); return b; }
  private Bitmap read(int i, boolean chip) {
    BitmapFactory.Options o = new BitmapFactory.Options(); o.inScaled = false; if (chip && Build.VERSION.SDK_INT >= 26) o.inPreferredConfig = Bitmap.Config.HARDWARE;
    Bitmap b = BitmapFactory.decodeByteArray(suit.file, suit.picAt[i], suit.picLong[i], o); b.prepareToDraw(); return b;
  }
  /** A shadow a sleeve throws: its picture in the shade's colour. */
  private Bitmap tinted(Suit.Part p) { Bitmap b = read(p.pic, false), o = Bitmap.createBitmap(b.getWidth(), b.getHeight(), Bitmap.Config.ARGB_8888); Paint q = new Paint(); q.setColorFilter(new PorterDuffColorFilter(p.tint, PorterDuff.Mode.SRC_IN)); new Canvas(o).drawBitmap(b, 0, 0, q); o.prepareToDraw(); return o; }
}
