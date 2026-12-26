# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **costumes cs-1x-back-camel**: blank 9 frames, first at +3067 ms; slow switch 3067 ms
- **costumes cs-1x-open-kurdishMan**: slow switch 567 ms
- **costumes cs-1x-back-kurdishMan**: slow switch 2233 ms
- **costumes cs-1x-back-elephant**: blank 8 frames, first at +2700 ms; dark flash at +2700 ms; slow switch 2700 ms
- **costumes cs-1x-open-oryx**: slow switch 633 ms
- costumes cs-1x-get: could not find ['Get'] on screen
- **costumes cs-6x-collection**: blank 37 frames, first at +0 ms; slow switch 1567 ms
- **costumes cs-6x-open-nightBlanket**: slow switch 1133 ms
- **costumes cs-6x-back-nightBlanket**: blank 10 frames, first at +3267 ms; slow switch 3267 ms
- **costumes cs-6x-back-falconer**: slow switch 3233 ms
- **costumes cs-6x-open-astronomer**: blank 10 frames, first at +1000 ms
- **costumes cs-6x-back-astronomer**: blank 7 frames, first at +3267 ms; dark flash at +3267 ms; slow switch 3267 ms
- costumes cs-6x-get: could not find ['Get'] on screen
- **costumes cs-12x-collection**: blank 387 frames, first at +0 ms; slow switch 13000 ms
- **costumes cs-12x-open-kurdishGirl**: blank 28 frames, first at +1100 ms
- **costumes cs-12x-back-kurdishGirl**: blank 11 frames, first at +2867 ms; slow switch 2867 ms
- **costumes cs-12x-open-honeycomb**: blank 14 frames, first at +1133 ms
- **costumes cs-12x-back-honeycomb**: slow switch 3200 ms
- **costumes cs-12x-open-hedgehog**: blank 12 frames, first at +1167 ms
- **costumes cs-12x-back-hedgehog**: slow switch 3033 ms
- costumes cs-12x-get: could not find ['Get'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-1x-collection | route #/me/costumes | 1x | 0 | 333 | 333 | 400 / 122 | ok |
| costumes | cs-1x-scroll | swipe  | 1x | 0 | 100 | 5333 |  /  | ok |
| costumes | cs-1x-open-camel | route  | 1x | 0 | 0 | 5767 | 1173 / 153 | ok |
| costumes | cs-1x-back-camel | key KEYCODE_BACK | 1x | 0 | 3067 | 3467 | 2465 / 321 | ⚠ blank 9 frames, first at +3067 ms; slow switch 3067 ms |
| costumes | cs-1x-open-kurdishMan | route  | 1x | 0 | 567 | 5867 | 387 / 77 | ⚠ slow switch 567 ms |
| costumes | cs-1x-back-kurdishMan | key KEYCODE_BACK | 1x | 0 | 2233 | 2733 | 1647 / 179 | ⚠ slow switch 2233 ms |
| costumes | cs-1x-open-elephant | route  | 1x | 0 | 0 | 5833 | 620 / 83 | ok |
| costumes | cs-1x-back-elephant | key KEYCODE_BACK | 1x | 0 | 2700 | 3067 | 2182 / 322 | ⚠ blank 8 frames, first at +2700 ms; dark flash at +2700 ms; slow switch 2700 ms |
| costumes | cs-1x-open-oryx | route  | 1x | 0 | 633 | 5167 | 423 / 69 | ⚠ slow switch 633 ms |
| costumes | cs-1x-get | not found on screen: Get | | | | | | ⚠ |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 1567 | 1833 | 1366 / 1122 | ⚠ blank 37 frames, first at +0 ms; slow switch 1567 ms |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 133 | 5733 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 1133 | 5867 | 1858 / 322 | ⚠ slow switch 1133 ms |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 3267 | 4133 | 2289 / 389 | ⚠ blank 10 frames, first at +3267 ms; slow switch 3267 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5800 | 1767 / 222 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 3233 | 3333 | 2237 / 415 | ⚠ slow switch 3233 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 0 | 5867 | 1717 / 380 | ⚠ blank 10 frames, first at +1000 ms |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 3267 | 3833 | 2175 / 91 | ⚠ blank 7 frames, first at +3267 ms; dark flash at +3267 ms; slow switch 3267 ms |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5267 | 1560 / 263 | ok |
| costumes | cs-6x-get | not found on screen: Get | | | | | | ⚠ |
| costumes | cs-12x-collection | route #/me/costumes | 12x | 0 | 13000 | 0 | 13786 / 1 | ⚠ blank 387 frames, first at +0 ms; slow switch 13000 ms |
| costumes | cs-12x-scroll | swipe  | 12x | 0 | 0 | 5867 |  / 1 | ok |
| costumes | cs-12x-open-kurdishGirl | route  | 12x | 0 | 0 | 4767 | 2562 / 171 | ⚠ blank 28 frames, first at +1100 ms |
| costumes | cs-12x-back-kurdishGirl | key KEYCODE_BACK | 12x | 0 | 2867 | 3333 | 2377 / 315 | ⚠ blank 11 frames, first at +2867 ms; slow switch 2867 ms |
| costumes | cs-12x-open-honeycomb | route  | 12x | 0 | 0 | 5967 | 1831 / 345 | ⚠ blank 14 frames, first at +1133 ms |
| costumes | cs-12x-back-honeycomb | key KEYCODE_BACK | 12x | 0 | 3200 | 3333 | 2336 / 363 | ⚠ slow switch 3200 ms |
| costumes | cs-12x-open-hedgehog | route  | 12x | 0 | 0 | 5933 | 1906 / 585 | ⚠ blank 12 frames, first at +1167 ms |
| costumes | cs-12x-back-hedgehog | key KEYCODE_BACK | 12x | 0 | 3033 | 3433 | 2126 / 207 | ⚠ slow switch 3033 ms |
| costumes | cs-12x-open-malayKite | route  | 12x | 0 | 0 | 5833 | 1858 / 314 | ok |
| costumes | cs-12x-get | not found on screen: Get | | | | | | ⚠ |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-6x-open-somali: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-6x-open-somali: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
