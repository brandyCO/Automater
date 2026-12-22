# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **monthname mn-en-news**: slow switch 1833 ms
- **monthname mn-en-stats**: blank 30 frames, first at +1333 ms; slow switch 2333 ms
- **monthname mn-en-news**: FAIL, News: (month not read)
- **monthname mn-tr-news**: blank 17 frames, first at +1267 ms; slow switch 967 ms
- **monthname mn-tr-news**: FAIL, News: (month not read)
- **monthname mn-tr-stats**: FAIL, Stats: (month not read)
- **monthname mn-ar-news**: blank 20 frames, first at +1400 ms; slow switch 3267 ms
- **monthname mn-ar-stats**: slow switch 767 ms
- **monthname mn-ar-news**: FAIL, News: (month not read)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| monthname | mn-en-news | route #/news | 6x | 0 | 1833 | 1833 | 1769 / 896 | ⚠ slow switch 1833 ms |
| monthname | mn-en-stats | route #/me/stats | 6x | 0 | 2333 | 3133 | 2742 / 2395 | ⚠ blank 30 frames, first at +1333 ms; slow switch 2333 ms |
| monthname | mn-en-news | check | | | | | | ⚠ FAIL: News: (month not read) |
| monthname | mn-en-stats | check | | | | | | ok: Stats: through a Hijri month to win its badge. Rajab 0/30 Badges 6 © @ 1 |
| monthname | mn-tr-news | route #/news | 6x | 0 | 967 | 3700 | 2582 / 1472 | ⚠ blank 17 frames, first at +1267 ms; slow switch 967 ms |
| monthname | mn-tr-stats | route #/me/stats | 6x | 0 | None | 0 | 1498 / 617 | ok |
| monthname | mn-tr-news | check | | | | | | ⚠ FAIL: News: (month not read) |
| monthname | mn-tr-stats | check | | | | | | ⚠ FAIL: Stats: (month not read) |
| monthname | mn-ar-news | route #/news | 6x | 0 | 3267 | 3267 | 2717 / 1826 | ⚠ blank 20 frames, first at +1400 ms; slow switch 3267 ms |
| monthname | mn-ar-stats | route #/me/stats | 6x | 0 | 767 | 1200 | 883 / 339 | ⚠ slow switch 767 ms |
| monthname | mn-ar-news | check | | | | | | ⚠ FAIL: News: (month not read) |
| monthname | mn-ar-stats | check | | | | | | ok: Stats: حقّق أهدافك طوال شهر هجري لتفوز بوسامه. رجب 20/0 @ © أن همه 8 1 |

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
cut 110px: Yusuf Abdullah-Rahman adlı kişiyi geçmeye 25 XP · yaklaşık 3 sayfa
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
