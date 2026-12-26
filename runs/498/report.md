# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **costumes cs-1x-open-camel**: blank 13 frames, first at +233 ms
- **costumes cs-1x-back-camel**: blank 2 frames, first at +2033 ms; dark flash at +2033 ms; slow switch 2033 ms
- **costumes cs-1x-back-kurdishMan**: blank 2 frames, first at +1633 ms; dark flash at +1633 ms; slow switch 1633 ms
- **costumes cs-1x-back-elephant**: blank 9 frames, first at +1333 ms; slow switch 1333 ms
- **costumes cs-1x-collection-again**: nothing changed on screen
- **costumes cs-1x-open-oryx**: blank 7 frames, first at +333 ms; dark flash at +333 ms
- **costumes cs-1x-after**: dark flash at +1167 ms; slow switch 1167 ms
- **costumes cs-6x-collection**: blank 7 frames, first at +0 ms
- **costumes cs-6x-back-nightBlanket**: blank 2 frames, first at +2500 ms; dark flash at +2500 ms; slow switch 2500 ms
- **costumes cs-6x-back-falconer**: blank 8 frames, first at +2267 ms; dark flash at +2267 ms; slow switch 2267 ms
- **costumes cs-6x-back-astronomer**: blank 3 frames, first at +2267 ms; dark flash at +2267 ms; slow switch 2267 ms
- **costumes cs-6x-collection-again**: nothing changed on screen
- **costumes cs-6x-after**: blank 8 frames, first at +1667 ms; dark flash at +1667 ms; slow switch 1667 ms
- **costumes cs-12x-open-kurdishGirl**: blank 15 frames, first at +1000 ms
- **costumes cs-12x-back-kurdishGirl**: blank 7 frames, first at +2067 ms; dark flash at +2067 ms; slow switch 2067 ms
- **costumes cs-12x-back-honeycomb**: blank 2 frames, first at +2500 ms; dark flash at +2500 ms; slow switch 2500 ms
- **costumes cs-12x-back-hedgehog**: blank 5 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms
- **costumes cs-12x-collection-again**: recording unreadable
- **costumes cs-12x-open-malayKite**: blank 7 frames, first at +1033 ms
- **costumes cs-12x-get**: slow switch 933 ms
- **costumes cs-12x-after**: blank 7 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-1x-collection | route #/me/costumes | 1x | 0 | 0 | 267 | 293 / 146 | ok |
| costumes | cs-1x-scroll | swipe  | 1x | 0 | 0 | 4833 |  /  | ok |
| costumes | cs-1x-open-camel | route  | 1x | 0 | 0 | 5633 | 835 / 142 | ⚠ blank 13 frames, first at +233 ms |
| costumes | cs-1x-back-camel | key KEYCODE_BACK | 1x | 0 | 2033 | 2600 | 1498 / 287 | ⚠ blank 2 frames, first at +2033 ms; dark flash at +2033 ms; slow switch 2033 ms |
| costumes | cs-1x-open-kurdishMan | route  | 1x | 0 | 0 | 5500 | 408 / 62 | ok |
| costumes | cs-1x-back-kurdishMan | key KEYCODE_BACK | 1x | 0 | 1633 | 2300 | 1477 / 140 | ⚠ blank 2 frames, first at +1633 ms; dark flash at +1633 ms; slow switch 1633 ms |
| costumes | cs-1x-open-elephant | route  | 1x | 0 | 0 | 5967 | 684 / 94 | ok |
| costumes | cs-1x-back-elephant | key KEYCODE_BACK | 1x | 0 | 1333 | 2033 | 1265 / 206 | ⚠ blank 9 frames, first at +1333 ms; slow switch 1333 ms |
| costumes | cs-1x-collection-again | route #/me/costumes | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| costumes | cs-1x-open-oryx | route  | 1x | 0 | 0 | 5733 | 314 / 64 | ⚠ blank 7 frames, first at +333 ms; dark flash at +333 ms |
| costumes | cs-1x-get | tap  | 1x | 0 | 0 | 3033 | 1595 /  | ok |
| costumes | cs-1x-moment | tap  | 1x | 0 | 0 | 5600 | 1585 /  | ok |
| costumes | cs-1x-after | key KEYCODE_BACK | 1x | 0 | 1167 | 1767 | 1116 / 173 | ⚠ dark flash at +1167 ms; slow switch 1167 ms |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 233 | 633 | 309 / 166 | ⚠ blank 7 frames, first at +0 ms |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 0 | 4833 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5800 | 1120 / 347 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 2500 | 2900 | 1976 / 577 | ⚠ blank 2 frames, first at +2500 ms; dark flash at +2500 ms; slow switch 2500 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5800 | 1159 / 248 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 2267 | 2800 | 1732 / 547 | ⚠ blank 8 frames, first at +2267 ms; dark flash at +2267 ms; slow switch 2267 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 0 | 5667 | 941 / 197 | ok |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 2267 | 2833 | 1798 / 114 | ⚠ blank 3 frames, first at +2267 ms; dark flash at +2267 ms; slow switch 2267 ms |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5633 | 1339 / 235 | ok |
| costumes | cs-6x-get | tap  | 6x | 0 | 0 | 2267 | 1962 /  | ok |
| costumes | cs-6x-moment | tap  | 6x | 0 | 0 | 5700 | 2205 /  | ok |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 1667 | 2333 | 1372 / 441 | ⚠ blank 8 frames, first at +1667 ms; dark flash at +1667 ms; slow switch 1667 ms |
| costumes | cs-12x-collection | route #/me/costumes | 12x | 0 | 0 | 0 | 1638 / 591 | ok |
| costumes | cs-12x-scroll | swipe  | 12x | 0 | 0 | 5667 |  /  | ok |
| costumes | cs-12x-open-kurdishGirl | route  | 12x | 0 | 0 | 5867 | 2053 / 1708 | ⚠ blank 15 frames, first at +1000 ms |
| costumes | cs-12x-back-kurdishGirl | key KEYCODE_BACK | 12x | 0 | 2067 | 2667 | 1671 / 471 | ⚠ blank 7 frames, first at +2067 ms; dark flash at +2067 ms; slow switch 2067 ms |
| costumes | cs-12x-open-honeycomb | route  | 12x | 0 | 0 | 5667 | 1304 / 319 | ok |
| costumes | cs-12x-back-honeycomb | key KEYCODE_BACK | 12x | 0 | 2500 | 3033 | 1686 / 617 | ⚠ blank 2 frames, first at +2500 ms; dark flash at +2500 ms; slow switch 2500 ms |
| costumes | cs-12x-open-hedgehog | route  | 12x | 0 | 0 | 5500 | 1670 / 423 | ok |
| costumes | cs-12x-back-hedgehog | key KEYCODE_BACK | 12x | 0 | 2467 | 3000 | 1699 / 344 | ⚠ blank 5 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms |
| costumes | cs-12x-collection-again | route #/me/costumes | 12x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-12x-open-malayKite | route  | 12x | 0 | 0 | 5633 | 1817 / 491 | ⚠ blank 7 frames, first at +1033 ms |
| costumes | cs-12x-get | tap  | 12x | 0 | 933 | 2567 | 1411 /  | ⚠ slow switch 933 ms |
| costumes | cs-12x-moment | tap  | 12x | 0 | 0 | 5800 | 2110 /  | ok |
| costumes | cs-12x-after | key KEYCODE_BACK | 12x | 0 | 2100 | 2533 | 1572 / 121 | ⚠ blank 7 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2100 ms |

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
