# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **arabic ar-goals**: slow switch 1500 ms
- **arabic ar-me**: blank 13 frames, first at +0 ms
- **arabic ar-news**: blank 11 frames, first at +2133 ms; slow switch 2133 ms
- **arabic ar-notifications**: blank 28 frames, first at +1000 ms; slow switch 767 ms
- **arabic ar-room**: blank 12 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 30 frames, first at -100 ms; slow switch 900 ms
- **arabic ar-streak**: blank 6 frames, first at +833 ms; dark flash at +833 ms; slow switch 833 ms
- **arabic ar-stats**: blank 13 frames, first at +200 ms
- **arabic ar-level**: slow switch 1500 ms
- **arabic ar-badges**: slow switch 567 ms
- **arabic ar-note**: slow switch 3767 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 1500 | 2733 | 2486 / 1726 | ⚠ slow switch 1500 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1034 / 242 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 24847 / 505 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 433 | 1961 / 1150 | ⚠ blank 13 frames, first at +0 ms |
| arabic | ar-news | route #/news | 6x | 0 | 2133 | 3433 | 1290 /  | ⚠ blank 11 frames, first at +2133 ms; slow switch 2133 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 767 | 2433 | 2612 / 2264 | ⚠ blank 28 frames, first at +1000 ms; slow switch 767 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 100 | 2267 |  / 760 | ok |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 641 / 411 | ⚠ blank 12 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 900 | 1133 | 977 / 395 | ⚠ blank 30 frames, first at -100 ms; slow switch 900 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 833 | 1400 | 1246 / 849 | ⚠ blank 6 frames, first at +833 ms; dark flash at +833 ms; slow switch 833 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 200 | 1067 | 1256 / 735 | ⚠ blank 13 frames, first at +200 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1500 | 1667 | 1472 / 1010 | ⚠ slow switch 1500 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 567 | 1000 | 961 / 361 | ⚠ slow switch 567 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 955 / 181 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 0 | 4779 / 861 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 3767 | 4300 |  /  | ⚠ slow switch 3767 ms |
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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
