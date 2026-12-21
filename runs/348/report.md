# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **arabic ar-news**: blank 22 frames, first at +267 ms
- **arabic ar-notifications**: blank 18 frames, first at +333 ms
- **arabic ar-read**: blank 8 frames, first at +433 ms
- **arabic ar-room**: blank 15 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 23 frames, first at +167 ms; slow switch 933 ms
- **arabic ar-streak**: blank 11 frames, first at +1133 ms; slow switch 1033 ms
- **arabic ar-stats**: blank 15 frames, first at +0 ms
- **arabic ar-level**: blank 19 frames, first at +1333 ms; slow switch 1333 ms
- **arabic ar-badges**: slow switch 967 ms
- **arabic ar-note**: slow switch 933 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 0 | 1237 / 166 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1342 / 117 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 2232 / 406 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 1933 | 2577 / 171 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 267 | 2167 | 2091 / 1125 | ⚠ blank 22 frames, first at +267 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 0 | 1733 | 2295 / 1675 | ⚠ blank 18 frames, first at +333 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 0 | 3100 |  / 1412 | ⚠ blank 8 frames, first at +433 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 685 / 442 | ⚠ blank 15 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 933 | 1333 | 934 / 349 | ⚠ blank 23 frames, first at +167 ms; slow switch 933 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 1033 | 1833 | 1555 / 1033 | ⚠ blank 11 frames, first at +1133 ms; slow switch 1033 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 1367 | 2401 / 1475 | ⚠ blank 15 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1333 | 2100 | 1864 / 1030 | ⚠ blank 19 frames, first at +1333 ms; slow switch 1333 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 967 | 1633 | 1680 / 353 | ⚠ slow switch 967 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 1610 / 213 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 1933 | 4347 / 1169 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 933 | 933 |  /  | ⚠ slow switch 933 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
