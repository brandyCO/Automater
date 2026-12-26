# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (22)

- **costumes cs-1x-open-camel**: blank 8 frames, first at +833 ms
- **costumes cs-1x-back-camel**: blank 10 frames, first at +2433 ms; slow switch 2433 ms
- **costumes cs-1x-open-kurdishMan**: slow switch 633 ms
- **costumes cs-1x-back-kurdishMan**: slow switch 2633 ms
- **costumes cs-1x-back-elephant**: slow switch 2233 ms
- **costumes cs-1x-collection-again**: recording unreadable
- **costumes cs-1x-moment**: slow switch 633 ms
- **costumes cs-1x-after**: blank 9 frames, first at +2200 ms; slow switch 2200 ms
- **costumes cs-6x-back-nightBlanket**: blank 5 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms
- **costumes cs-6x-back-falconer**: blank 8 frames, first at +3033 ms; dark flash at +3033 ms; slow switch 3033 ms
- **costumes cs-6x-back-astronomer**: blank 5 frames, first at +2433 ms; dark flash at +2433 ms; slow switch 2433 ms
- **costumes cs-6x-collection-again**: recording unreadable
- **costumes cs-6x-open-somali**: slow switch 1100 ms
- **costumes cs-6x-moment**: slow switch 900 ms
- **costumes cs-6x-after**: blank 7 frames, first at +2067 ms; dark flash at +2067 ms; slow switch 2067 ms
- **costumes cs-12x-collection**: blank 69 frames, first at +1000 ms; slow switch 3667 ms
- **costumes cs-12x-back-kurdishGirl**: blank 9 frames, first at +2833 ms; slow switch 2833 ms
- **costumes cs-12x-back-honeycomb**: blank 13 frames, first at +2900 ms; slow switch 2900 ms
- **costumes cs-12x-back-hedgehog**: blank 8 frames, first at +2800 ms; dark flash at +2800 ms; slow switch 2800 ms
- **costumes cs-12x-collection-again**: recording unreadable
- **costumes cs-12x-moment**: slow switch 900 ms
- **costumes cs-12x-after**: blank 8 frames, first at +2233 ms; dark flash at +2233 ms; slow switch 2233 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-1x-collection | route #/me/costumes | 1x | 0 | 0 | 0 | 724 / 155 | ok |
| costumes | cs-1x-scroll | swipe  | 1x | 0 | 0 | 4967 |  /  | ok |
| costumes | cs-1x-open-camel | route  | 1x | 0 | 0 | 5400 | 1028 / 135 | ⚠ blank 8 frames, first at +833 ms |
| costumes | cs-1x-back-camel | key KEYCODE_BACK | 1x | 0 | 2433 | 3200 | 1758 / 74 | ⚠ blank 10 frames, first at +2433 ms; slow switch 2433 ms |
| costumes | cs-1x-open-kurdishMan | route  | 1x | 0 | 633 | 5800 | 480 / 66 | ⚠ slow switch 633 ms |
| costumes | cs-1x-back-kurdishMan | key KEYCODE_BACK | 1x | 0 | 2633 | 3200 | 1944 / 197 | ⚠ slow switch 2633 ms |
| costumes | cs-1x-open-elephant | route  | 1x | 0 | 400 | 5867 | 293 / 67 | ok |
| costumes | cs-1x-back-elephant | key KEYCODE_BACK | 1x | 0 | 2233 | 2733 | 1673 / 231 | ⚠ slow switch 2233 ms |
| costumes | cs-1x-collection-again | route #/me/costumes | 1x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-1x-open-oryx | route  | 1x | 0 | 0 | 5133 | 341 / 68 | ok |
| costumes | cs-1x-get | tap  | 1x | 0 | 0 | 2600 | 1969 /  | ok |
| costumes | cs-1x-moment | tap  | 1x | 0 | 633 | 5367 | 2615 /  | ⚠ slow switch 633 ms |
| costumes | cs-1x-after | key KEYCODE_BACK | 1x | 0 | 2200 | 2733 | 1715 / 260 | ⚠ blank 9 frames, first at +2200 ms; slow switch 2200 ms |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 100 | 500 | 943 / 632 | ok |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 0 | 5333 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5967 | 1683 / 369 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 2467 | 2867 | 1893 / 218 | ⚠ blank 5 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5900 | 970 / 241 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 3033 | 3767 | 1986 / 358 | ⚠ blank 8 frames, first at +3033 ms; dark flash at +3033 ms; slow switch 3033 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 0 | 5933 | 1646 / 190 | ok |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 2433 | 3167 | 2022 / 153 | ⚠ blank 5 frames, first at +2433 ms; dark flash at +2433 ms; slow switch 2433 ms |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 1100 | 5800 | 1249 / 368 | ⚠ slow switch 1100 ms |
| costumes | cs-6x-get | tap  | 6x | 0 | 100 | 2333 | 1857 /  | ok |
| costumes | cs-6x-moment | tap  | 6x | 0 | 900 | 5000 | 2154 /  | ⚠ slow switch 900 ms |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 2067 | 2967 | 1788 / 503 | ⚠ blank 7 frames, first at +2067 ms; dark flash at +2067 ms; slow switch 2067 ms |
| costumes | cs-12x-collection | route #/me/costumes | 12x | 0 | 3667 | 3900 | 3281 / 2444 | ⚠ blank 69 frames, first at +1000 ms; slow switch 3667 ms |
| costumes | cs-12x-scroll | swipe  | 12x | 0 | 200 | 4867 |  / 1 | ok |
| costumes | cs-12x-open-kurdishGirl | route  | 12x | 0 | 0 | 5867 | 1424 / 305 | ok |
| costumes | cs-12x-back-kurdishGirl | key KEYCODE_BACK | 12x | 0 | 2833 | 3700 | 2271 / 562 | ⚠ blank 9 frames, first at +2833 ms; slow switch 2833 ms |
| costumes | cs-12x-open-honeycomb | route  | 12x | 0 | 0 | 5600 | 1550 / 359 | ok |
| costumes | cs-12x-back-honeycomb | key KEYCODE_BACK | 12x | 0 | 2900 | 3767 | 2348 / 747 | ⚠ blank 13 frames, first at +2900 ms; slow switch 2900 ms |
| costumes | cs-12x-open-hedgehog | route  | 12x | 0 | 0 | 5900 | 1656 / 446 | ok |
| costumes | cs-12x-back-hedgehog | key KEYCODE_BACK | 12x | 0 | 2800 | 3633 | 2334 / 717 | ⚠ blank 8 frames, first at +2800 ms; dark flash at +2800 ms; slow switch 2800 ms |
| costumes | cs-12x-collection-again | route #/me/costumes | 12x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-12x-open-malayKite | route  | 12x | 0 | 0 | 5767 | 1694 / 277 | ok |
| costumes | cs-12x-get | tap  | 12x | 0 | 0 | 2033 | 2091 /  | ok |
| costumes | cs-12x-moment | tap  | 12x | 0 | 900 | 5433 | 3432 /  | ⚠ slow switch 900 ms |
| costumes | cs-12x-after | key KEYCODE_BACK | 12x | 0 | 2233 | 3000 | 1747 / 300 | ⚠ blank 8 frames, first at +2233 ms; dark flash at +2233 ms; slow switch 2233 ms |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
