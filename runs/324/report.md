# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **arabic ar-goals**: blank 12 frames, first at +0 ms
- **arabic ar-news**: blank 34 frames, first at +867 ms; dark flash at +867 ms; slow switch 867 ms
- **arabic ar-notifications**: blank 32 frames, first at +900 ms; slow switch 900 ms
- **arabic ar-room**: blank 14 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 27 frames, first at +300 ms; slow switch 1200 ms
- **arabic ar-stats**: blank 16 frames, first at +0 ms
- **arabic ar-level**: slow switch 1233 ms
- **arabic ar-badges**: slow switch 1133 ms
- **arabic ar-note**: slow switch 767 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 400 | 400 | 1263 / 167 | ⚠ blank 12 frames, first at +0 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1334 / 146 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1752 / 236 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 767 | 1591 / 377 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 867 | 3200 | 2243 / 1520 | ⚠ blank 34 frames, first at +867 ms; dark flash at +867 ms; slow switch 867 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 900 | 2500 | 2514 / 2331 | ⚠ blank 32 frames, first at +900 ms; slow switch 900 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 200 | 3233 |  / 1821 | ok |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 919 / 401 | ⚠ blank 14 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1200 | 1300 | 1278 / 461 | ⚠ blank 27 frames, first at +300 ms; slow switch 1200 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 1333 | 1056 / 419 | ok |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 633 | 1475 / 625 | ⚠ blank 16 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1233 | 1733 | 1241 / 422 | ⚠ slow switch 1233 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 1133 | 1867 | 1176 / 277 | ⚠ slow switch 1133 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 993 / 176 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 0 | 8419 / 1790 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 767 | 767 |  /  | ⚠ slow switch 767 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
cut 96px: أيقونة التطبيق: الحديقة الزمردية
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
