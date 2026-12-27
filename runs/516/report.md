# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **costumes cs-cold-collection**: blank 5 frames, first at +0 ms
- **costumes cs-cold-stage**: blank 8 frames, first at +767 ms
- **costumes cs-cold-collection**: blank 5 frames, first at +0 ms
- **costumes cs-cold-stage**: blank 8 frames, first at +767 ms
- **costumes cs-cold-collection**: blank 5 frames, first at +0 ms
- **costumes cs-cold-stage**: blank 8 frames, first at +767 ms
- **costumes cs-6x-collection**: blank 6 frames, first at +0 ms
- **costumes cs-6x-back-nightBlanket**: slow switch 1967 ms
- **costumes cs-6x-back-falconer**: dark flash at +1767 ms; slow switch 1767 ms
- **costumes cs-6x-open-astronomer**: slow switch 733 ms
- **costumes cs-6x-back-astronomer**: dark flash at +1833 ms; slow switch 1833 ms
- **costumes cs-6x-back-astronomer-again**: dark flash at +1600 ms; slow switch 1600 ms
- **costumes cs-6x-collection-again**: recording unreadable
- **costumes cs-6x-get**: slow switch 533 ms
- **costumes cs-6x-moment**: blank 5 frames, first at +0 ms
- **costumes cs-6x-after**: dark flash at +2100 ms; slow switch 2100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-cold-collection | route #/me/costumes | 6x | 0 | 433 | 700 | 907 / 580 | ⚠ blank 5 frames, first at +0 ms |
| costumes | cs-cold-stage | route  | 6x | 0 | 0 | 3867 | 741 / 207 | ⚠ blank 8 frames, first at +767 ms |
| costumes | cs-cold-collection | route #/me/costumes | 6x | 0 | 433 | 700 | 743 / 257 | ⚠ blank 5 frames, first at +0 ms |
| costumes | cs-cold-stage | route  | 6x | 0 | 0 | 3867 | 626 / 142 | ⚠ blank 8 frames, first at +767 ms |
| costumes | cs-cold-collection | route #/me/costumes | 6x | 0 | 433 | 700 | 1220 / 526 | ⚠ blank 5 frames, first at +0 ms |
| costumes | cs-cold-stage | route  | 6x | 0 | 0 | 3867 | 1108 / 365 | ⚠ blank 8 frames, first at +767 ms |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 267 | 600 | 512 / 140 | ⚠ blank 6 frames, first at +0 ms |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 0 | 4967 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5233 | 1062 / 181 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 1967 | 2367 | 1593 / 346 | ⚠ slow switch 1967 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5933 | 955 / 242 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 1767 | 2167 | 1503 / 288 | ⚠ dark flash at +1767 ms; slow switch 1767 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 733 | 5800 | 557 / 237 | ⚠ slow switch 733 ms |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 1833 | 2433 | 1673 / 326 | ⚠ dark flash at +1833 ms; slow switch 1833 ms |
| costumes | cs-6x-open-astronomer-again | route  | 6x | 0 | 0 | 5900 | 759 / 255 | ok |
| costumes | cs-6x-back-astronomer-again | key KEYCODE_BACK | 6x | 0 | 1600 | 2267 | 1513 / 302 | ⚠ dark flash at +1600 ms; slow switch 1600 ms |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5967 | 678 / 166 | ok |
| costumes | cs-6x-get | tap  | 6x | 0 | 533 | 3133 | 1568 /  | ⚠ slow switch 533 ms |
| costumes | cs-6x-moment | tap  | 6x | 0 | 0 | 5800 | 1440 /  | ⚠ blank 5 frames, first at +0 ms |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 2100 | 2767 | 1822 / 679 | ⚠ dark flash at +2100 ms; slow switch 2100 ms |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-cold-stage: [error] Object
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
