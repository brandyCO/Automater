# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **arabic ar-goals**: blank 389 frames, first at +2367 ms; slow switch 15333 ms
- **arabic ar-learn**: blank 148 frames, first at +0 ms
- **arabic ar-ranks**: blank 652 frames, first at -100 ms; nothing changed on screen
- **arabic ar-me**: blank 3 frames, first at -100 ms
- **arabic ar-news**: blank 53 frames, first at +2800 ms; slow switch 2800 ms
- **arabic ar-notifications**: blank 16 frames, first at +2400 ms; slow switch 1667 ms
- **arabic ar-read**: blank 3 frames, first at -100 ms
- **arabic ar-room**: blank 286 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 165 frames, first at -100 ms; slow switch 6067 ms
- **arabic ar-streak**: blank 30 frames, first at +1067 ms; slow switch 1067 ms
- **arabic ar-stats**: blank 28 frames, first at +0 ms
- **arabic ar-level**: blank 42 frames, first at +633 ms; slow switch 2333 ms
- **arabic ar-badges**: slow switch 1233 ms
- **arabic ar-path**: blank 24 frames, first at +1133 ms; slow switch 1933 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 15333 | 2367 | 17552 / 15975 | ⚠ blank 389 frames, first at +2367 ms; slow switch 15333 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 13611 /  | ⚠ blank 148 frames, first at +0 ms |
| arabic | ar-ranks | route #/ranks | 6x | None | None | 0 |  /  | ⚠ blank 652 frames, first at -100 ms; nothing changed on screen |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 |  / 3741 | ⚠ blank 3 frames, first at -100 ms |
| arabic | ar-news | route #/news | 6x | 0 | 2800 | 4767 | 2401 /  | ⚠ blank 53 frames, first at +2800 ms; slow switch 2800 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1667 | 2400 | 363 /  | ⚠ blank 16 frames, first at +2400 ms; slow switch 1667 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | None | 0 | 1793 / 103 | ⚠ blank 3 frames, first at -100 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 6135 / 5312 | ⚠ blank 286 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 6067 | 5533 | 6483 / 5937 | ⚠ blank 165 frames, first at -100 ms; slow switch 6067 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 1067 | 2600 | 2448 / 1411 | ⚠ blank 30 frames, first at +1067 ms; slow switch 1067 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 1800 | 2995 / 2366 | ⚠ blank 28 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 2333 | 3200 | 3372 / 2387 | ⚠ blank 42 frames, first at +633 ms; slow switch 2333 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 1233 | 1233 | 1221 / 595 | ⚠ slow switch 1233 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 1933 | 1933 | 2701 / 1407 | ⚠ blank 24 frames, first at +1133 ms; slow switch 1933 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 0 | 5469 / 3618 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | None | 0 | 9621 /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/ar-learn: [error] Object
arabic/ar-learn: [error] Object
arabic/ar-read: [error] Object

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
