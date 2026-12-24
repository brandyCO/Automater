# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **store st-en-me**: slow switch 1967 ms
- **store st-en-mushaf**: blank 15 frames, first at +0 ms
- **store st-en-hadith**: blank 8 frames, first at +167 ms
- **store st-ar-mushaf**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **store st-ar-hadith**: blank 9 frames, first at +100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |
| store | st-en-goals | route #/goals | 1x | 0 | 233 | 233 | 201 / 17 | ok |
| store | st-en-learn | route #/learn | 1x | 0 | 0 | 0 | 995 / 105 | ok |
| store | st-en-ranks | route #/ranks | 1x | 0 | 0 | 5667 | 1455 / 102 | ok |
| store | st-en-me | route #/me | 1x | 0 | 1967 | 4300 | 1504 / 86 | ⚠ slow switch 1967 ms |
| store | st-en-mushaf | route #/s/18 | 1x | 0 | 0 | 2567 |  / 1096 | ⚠ blank 15 frames, first at +0 ms |
| store | st-en-mushaf-bars | route  | 1x | 0 | 467 | 267 |  /  | ok |
| store | st-en-hadith | route #/hadith | 1x | 0 | 167 | 767 | 214 / 43 | ⚠ blank 8 frames, first at +167 ms |
| store | st-en-tasbih | route #/me/tasbih | 1x | 0 | 0 | 4400 | 396 / 66 | ok |
| store | st-ar-goals | route #/goals | 1x | 0 | 200 | 200 | 557 / 20 | ok |
| store | st-ar-learn | route #/learn | 1x | 0 | 0 | 0 | 818 / 100 | ok |
| store | st-ar-ranks | route #/ranks | 1x | 0 | 0 | 0 | 919 / 112 | ok |
| store | st-ar-me | route #/me | 1x | 0 | 0 | 2067 | 883 / 1 | ok |
| store | st-ar-mushaf | route #/s/18 | 1x | 0 | 0 | 1200 |  / 460 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| store | st-ar-mushaf-bars | route  | 1x | 0 | 167 | 67 |  /  | ok |
| store | st-ar-hadith | route #/hadith | 1x | 0 | 100 | 600 | 270 / 39 | ⚠ blank 9 frames, first at +100 ms |
| store | st-ar-tasbih | route #/me/tasbih | 1x | 0 | 400 | 4633 | 917 / 73 | ok |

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
cut 110px: Yusuf Abdullah-Rahman
cut 184px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
