# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **costumes cs-6x-back-nightBlanket**: blank 9 frames, first at +2567 ms; slow switch 2567 ms
- **costumes cs-6x-back-falconer**: blank 8 frames, first at +2167 ms; dark flash at +2167 ms; slow switch 2167 ms
- **costumes cs-6x-back-astronomer**: slow switch 2633 ms
- **costumes cs-6x-back-astronomer-again**: blank 6 frames, first at +2167 ms; dark flash at +2167 ms; slow switch 2167 ms
- **costumes cs-6x-collection-again**: recording unreadable
- **costumes cs-6x-after**: blank 8 frames, first at +1967 ms; dark flash at +1967 ms; slow switch 1967 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 0 | 367 | 423 / 227 | ok |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 200 | 4933 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5867 | 984 / 329 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 2567 | 2967 | 1877 / 140 | ⚠ blank 9 frames, first at +2567 ms; slow switch 2567 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5900 | 927 / 222 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 2167 | 2667 | 1685 / 78 | ⚠ blank 8 frames, first at +2167 ms; dark flash at +2167 ms; slow switch 2167 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 0 | 5833 | 841 / 170 | ok |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 2633 | 3200 | 1946 / 90 | ⚠ slow switch 2633 ms |
| costumes | cs-6x-open-astronomer-again | route  | 6x | 0 | 0 | 5667 | 878 / 131 | ok |
| costumes | cs-6x-back-astronomer-again | key KEYCODE_BACK | 6x | 0 | 2167 | 2833 | 1435 / 437 | ⚠ blank 6 frames, first at +2167 ms; dark flash at +2167 ms; slow switch 2167 ms |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5867 | 648 / 200 | ok |
| costumes | cs-6x-get | tap  | 6x | 0 | 367 | 3133 | 1660 /  | ok |
| costumes | cs-6x-moment | tap  | 6x | 0 | 0 | 5967 | 1841 /  | ok |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 1967 | 2667 | 1544 / 327 | ⚠ blank 8 frames, first at +1967 ms; dark flash at +1967 ms; slow switch 1967 ms |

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
