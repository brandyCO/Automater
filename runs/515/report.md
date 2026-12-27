# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **costumes cs-cold-stage**: blank 6 frames, first at +1367 ms; dark flash at +1367 ms
- **costumes cs-6x-collection**: blank 26 frames, first at +0 ms; slow switch 867 ms
- **costumes cs-6x-back-nightBlanket**: slow switch 25667 ms
- **costumes cs-6x-collection-again**: dark flash at +4467 ms; slow switch 4467 ms
- **costumes cs-6x-after**: blank 8 frames, first at +2700 ms; dark flash at +2700 ms; slow switch 2700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-cold-collection | route #/me/costumes | 6x | 0 | 0 | 0 | 1478 / 838 | ok |
| costumes | cs-cold-stage | route  | 6x | 0 | 0 | 4700 | 2435 / 451 | ⚠ blank 6 frames, first at +1367 ms; dark flash at +1367 ms |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 867 | 1233 | 851 / 515 | ⚠ blank 26 frames, first at +0 ms; slow switch 867 ms |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 0 | 5467 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5833 | 1514 / 279 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 25667 | 5400 |  /  | ⚠ slow switch 25667 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | None | 4767 |  /  | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | None | 5867 |  /  | ok |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | None | 5333 |  /  | ok |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | None | 5933 |  /  | ok |
| costumes | cs-6x-open-astronomer-again | route  | 6x | 0 | None | 5167 |  /  | ok |
| costumes | cs-6x-back-astronomer-again | key KEYCODE_BACK | 6x | 0 | None | 5933 |  /  | ok |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x | 0 | 4467 | 4833 | 2719 / 682 | ⚠ dark flash at +4467 ms; slow switch 4467 ms |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5233 | 1071 / 178 | ok |
| costumes | cs-6x-get | tap  | 6x | 0 | 100 | 2867 | 1865 /  | ok |
| costumes | cs-6x-moment | tap  | 6x | 0 | 0 | 5900 | 2695 /  | ok |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 2700 | 2967 | 1921 / 352 | ⚠ blank 8 frames, first at +2700 ms; dark flash at +2700 ms; slow switch 2700 ms |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-cold-collection: [error] Object
costumes/cs-cold-stage: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-cold-stage: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
