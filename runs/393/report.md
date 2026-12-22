# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **monthname mn-en-news**: slow switch 4733 ms
- **monthname mn-en-stats**: blank 34 frames, first at +1800 ms; slow switch 2933 ms
- **monthname mn-tr-news**: blank 22 frames, first at +1533 ms; slow switch 1067 ms
- **monthname mn-tr-stats**: blank 29 frames, first at +267 ms; slow switch 1400 ms
- **monthname mn-tr-news**: FAIL, News: (month not read)
- **monthname mn-tr-stats**: FAIL, Stats: (month not read)
- **monthname mn-ar-news**: blank 31 frames, first at +1633 ms; slow switch 3500 ms
- **monthname mn-ar-stats**: blank 15 frames, first at +1400 ms; slow switch 1400 ms
- **monthname mn-ar-stats**: FAIL, Stats: (month not read)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| monthname | mn-en-news | route #/news | 6x | 0 | 4733 | 4733 | 2830 / 2131 | ⚠ slow switch 4733 ms |
| monthname | mn-en-stats | route #/me/stats | 6x | 0 | 2933 | 3100 | 2582 / 2091 | ⚠ blank 34 frames, first at +1800 ms; slow switch 2933 ms |
| monthname | mn-en-news | check | | | | | | ok: News: ja Bint ... Friend Won the MashaAllah @ Rajab badge- 4h Ibrahim F |
| monthname | mn-en-stats | check | | | | | | ok: Stats: through a Hijri month to win its badge. Rajab 0/30 Badges Bronze  |
| monthname | mn-tr-news | route #/news | 6x | 0 | 1067 | 3967 | 2579 / 1126 | ⚠ blank 22 frames, first at +1533 ms; slow switch 1067 ms |
| monthname | mn-tr-stats | route #/me/stats | 6x | 0 | 1400 | 1667 | 2417 / 1639 | ⚠ blank 29 frames, first at +267 ms; slow switch 1400 ms |
| monthname | mn-tr-news | check | | | | | | ⚠ FAIL: News: (month not read) |
| monthname | mn-tr-stats | check | | | | | | ⚠ FAIL: Stats: (month not read) |
| monthname | mn-ar-news | route #/news | 6x | 0 | 3500 | 3500 | 3409 / 1666 | ⚠ blank 31 frames, first at +1633 ms; slow switch 3500 ms |
| monthname | mn-ar-stats | route #/me/stats | 6x | 0 | 1400 | 1900 | 1850 / 644 | ⚠ blank 15 frames, first at +1400 ms; slow switch 1400 ms |
| monthname | mn-ar-news | check | | | | | | ok: News: Khadija Bint Kh ما شاء الله © قاز plug‏ رجب |
| monthname | mn-ar-stats | check | | | | | | ⚠ FAIL: Stats: (month not read) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
monthname/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
monthname/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 110px: Yusuf Abdullah-Rahman adlı kişiyi geçmeye 25 XP · yaklaşık 3 sayfa
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
cut 84px: Surahs finished
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
