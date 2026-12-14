# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **arabic ar-goals**: slow switch 1500 ms
- **arabic ar-news**: blank 16 frames, first at +0 ms; dark flash at +0 ms
- **arabic ar-notifications**: blank 30 frames, first at +767 ms; slow switch 567 ms
- **arabic ar-room**: blank 16 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 11 frames, first at +233 ms; slow switch 600 ms
- **arabic ar-streak**: dark flash at +667 ms; slow switch 667 ms
- **arabic ar-stats**: blank 8 frames, first at +167 ms
- **arabic ar-level**: slow switch 1400 ms
- **arabic ar-badges**: slow switch 800 ms
- **arabic ar-note**: slow switch 4800 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 1500 | 1500 | 32352 / 264 | ⚠ slow switch 1500 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 13837 / 465 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1321 / 371 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 633 | 958 / 113 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 1733 | 1607 / 1063 | ⚠ blank 16 frames, first at +0 ms; dark flash at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 567 | 2400 | 2281 / 1977 | ⚠ blank 30 frames, first at +767 ms; slow switch 567 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 100 | 2333 |  / 666 | ok |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 419 / 147 | ⚠ blank 16 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 600 | 1067 | 547 / 136 | ⚠ blank 11 frames, first at +233 ms; slow switch 600 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 667 | 1400 | 722 / 315 | ⚠ dark flash at +667 ms; slow switch 667 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 167 | 1233 | 1473 / 701 | ⚠ blank 8 frames, first at +167 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1400 | 1667 | 1118 / 826 | ⚠ slow switch 1400 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 800 | 1067 | 568 / 263 | ⚠ slow switch 800 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 487 / 98 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 100 | 6072 / 1060 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 4800 | 5367 |  /  | ⚠ slow switch 4800 ms |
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
cut 100px: أيقونة التطبيق: الحديقة الزمردية
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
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
