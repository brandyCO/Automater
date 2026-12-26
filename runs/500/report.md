# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (22)

- **costumes cs-1x-back-camel**: blank 10 frames, first at +3000 ms; slow switch 3000 ms
- **costumes cs-1x-back-kurdishMan**: dark flash at +2167 ms; slow switch 2167 ms
- **costumes cs-1x-back-elephant**: dark flash at +2700 ms; slow switch 2700 ms
- **costumes cs-1x-back-kurdishMan-again**: slow switch 2600 ms
- **costumes cs-1x-collection-again**: recording unreadable
- **costumes cs-1x-moment**: blank 8 frames, first at +0 ms
- **costumes cs-1x-after**: slow switch 2400 ms
- **costumes cs-6x-back-nightBlanket**: blank 8 frames, first at +1167 ms; dark flash at +1167 ms; slow switch 1167 ms
- **costumes cs-6x-back-falconer**: blank 10 frames, first at +2933 ms; slow switch 2933 ms
- **costumes cs-6x-back-astronomer**: dark flash at +2633 ms; slow switch 2633 ms
- **costumes cs-6x-back-astronomer-again**: blank 6 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms
- **costumes cs-6x-collection-again**: recording unreadable
- **costumes cs-6x-after**: slow switch 2400 ms
- **costumes cs-12x-collection**: blank 305 frames, first at +1133 ms; slow switch 11633 ms
- **costumes cs-12x-open-kurdishGirl**: blank 34 frames, first at +1133 ms
- **costumes cs-12x-back-kurdishGirl**: slow switch 2333 ms
- **costumes cs-12x-back-honeycomb**: blank 7 frames, first at +2767 ms; dark flash at +2767 ms; slow switch 2767 ms
- **costumes cs-12x-back-hedgehog**: blank 11 frames, first at +2867 ms; slow switch 2867 ms
- **costumes cs-12x-back-hedgehog-again**: blank 11 frames, first at +2967 ms; slow switch 2967 ms
- **costumes cs-12x-collection-again**: nothing changed on screen
- **costumes cs-12x-moment**: blank 7 frames, first at +300 ms
- **costumes cs-12x-after**: blank 13 frames, first at +2500 ms; slow switch 2500 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-1x-collection | route #/me/costumes | 1x | 0 | 0 | 633 | 519 / 132 | ok |
| costumes | cs-1x-scroll | swipe  | 1x | 0 | 200 | 5367 |  /  | ok |
| costumes | cs-1x-open-camel | route  | 1x | 0 | 0 | 5933 | 1238 / 159 | ok |
| costumes | cs-1x-back-camel | key KEYCODE_BACK | 1x | 0 | 3000 | 3400 | 2386 / 134 | ⚠ blank 10 frames, first at +3000 ms; slow switch 3000 ms |
| costumes | cs-1x-open-kurdishMan | route  | 1x | 0 | 0 | 5967 | 942 / 122 | ok |
| costumes | cs-1x-back-kurdishMan | key KEYCODE_BACK | 1x | 0 | 2167 | 2667 | 1618 / 112 | ⚠ dark flash at +2167 ms; slow switch 2167 ms |
| costumes | cs-1x-open-elephant | route  | 1x | 0 | 0 | 5967 | 750 / 73 | ok |
| costumes | cs-1x-back-elephant | key KEYCODE_BACK | 1x | 0 | 2700 | 3333 | 2198 / 346 | ⚠ dark flash at +2700 ms; slow switch 2700 ms |
| costumes | cs-1x-open-kurdishMan-again | route  | 1x | 0 | 0 | 5900 | 591 / 87 | ok |
| costumes | cs-1x-back-kurdishMan-again | key KEYCODE_BACK | 1x | 0 | 2600 | 3400 | 1874 / 263 | ⚠ slow switch 2600 ms |
| costumes | cs-1x-collection-again | route #/me/costumes | 1x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-1x-open-oryx | route  | 1x | 0 | 0 | 5533 | 428 / 94 | ok |
| costumes | cs-1x-get | tap  | 1x | 0 | 0 | 3067 | 1968 /  | ok |
| costumes | cs-1x-moment | tap  | 1x | 0 | 0 | 5800 | 2093 /  | ⚠ blank 8 frames, first at +0 ms |
| costumes | cs-1x-after | key KEYCODE_BACK | 1x | 0 | 2400 | 2800 | 1487 / 273 | ⚠ slow switch 2400 ms |
| costumes | cs-6x-collection | route #/me/costumes | 6x | 0 | 0 | 0 | 1977 / 1386 | ok |
| costumes | cs-6x-scroll | swipe  | 6x | 0 | 0 | 5900 |  /  | ok |
| costumes | cs-6x-open-nightBlanket | route  | 6x | 0 | 0 | 5933 | 1855 / 326 | ok |
| costumes | cs-6x-back-nightBlanket | key KEYCODE_BACK | 6x | 0 | 1167 | 1667 | 2246 / 299 | ⚠ blank 8 frames, first at +1167 ms; dark flash at +1167 ms; slow switch 1167 ms |
| costumes | cs-6x-open-falconer | route  | 6x | 0 | 0 | 5767 | 1264 / 228 | ok |
| costumes | cs-6x-back-falconer | key KEYCODE_BACK | 6x | 0 | 2933 | 3600 | 2083 / 789 | ⚠ blank 10 frames, first at +2933 ms; slow switch 2933 ms |
| costumes | cs-6x-open-astronomer | route  | 6x | 0 | 0 | 5700 | 1495 / 334 | ok |
| costumes | cs-6x-back-astronomer | key KEYCODE_BACK | 6x | 0 | 2633 | 3233 | 1983 / 110 | ⚠ dark flash at +2633 ms; slow switch 2633 ms |
| costumes | cs-6x-open-astronomer-again | route  | 6x | 0 | 0 | 5433 | 1444 / 437 | ok |
| costumes | cs-6x-back-astronomer-again | key KEYCODE_BACK | 6x | 0 | 2467 | 2667 | 2009 / 386 | ⚠ blank 6 frames, first at +2467 ms; dark flash at +2467 ms; slow switch 2467 ms |
| costumes | cs-6x-collection-again | route #/me/costumes | 6x |  |  |  |  /  | ⚠ recording unreadable |
| costumes | cs-6x-open-somali | route  | 6x | 0 | 0 | 5200 | 1177 / 417 | ok |
| costumes | cs-6x-get | tap  | 6x | 0 | 267 | 3067 | 2625 /  | ok |
| costumes | cs-6x-moment | tap  | 6x | 0 | 0 | 5633 | 2655 /  | ok |
| costumes | cs-6x-after | key KEYCODE_BACK | 6x | 0 | 2400 | 3267 | 1963 / 473 | ⚠ slow switch 2400 ms |
| costumes | cs-12x-collection | route #/me/costumes | 12x | 0 | 11633 | 1133 | 11939 / 10866 | ⚠ blank 305 frames, first at +1133 ms; slow switch 11633 ms |
| costumes | cs-12x-scroll | swipe  | 12x | 0 | 100 | 5767 |  / 1 | ok |
| costumes | cs-12x-open-kurdishGirl | route  | 12x | 0 | 0 | 5867 | 2766 / 825 | ⚠ blank 34 frames, first at +1133 ms |
| costumes | cs-12x-back-kurdishGirl | key KEYCODE_BACK | 12x | 0 | 2333 | 2767 | 1932 / 226 | ⚠ slow switch 2333 ms |
| costumes | cs-12x-open-honeycomb | route  | 12x | 0 | 0 | 5600 | 1770 / 412 | ok |
| costumes | cs-12x-back-honeycomb | key KEYCODE_BACK | 12x | 0 | 2767 | 3200 | 2402 / 503 | ⚠ blank 7 frames, first at +2767 ms; dark flash at +2767 ms; slow switch 2767 ms |
| costumes | cs-12x-open-hedgehog | route  | 12x | 0 | 0 | 5967 | 1794 / 415 | ok |
| costumes | cs-12x-back-hedgehog | key KEYCODE_BACK | 12x | 0 | 2867 | 3833 | 2240 / 508 | ⚠ blank 11 frames, first at +2867 ms; slow switch 2867 ms |
| costumes | cs-12x-open-hedgehog-again | route  | 12x | 0 | 0 | 5700 | 1141 / 478 | ok |
| costumes | cs-12x-back-hedgehog-again | key KEYCODE_BACK | 12x | 0 | 2967 | 3867 | 2119 / 718 | ⚠ blank 11 frames, first at +2967 ms; slow switch 2967 ms |
| costumes | cs-12x-collection-again | route #/me/costumes | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| costumes | cs-12x-open-malayKite | route  | 12x | 0 | 0 | 5567 | 1322 / 446 | ok |
| costumes | cs-12x-get | tap  | 12x | 0 | 0 | 3233 | 1959 /  | ok |
| costumes | cs-12x-moment | tap  | 12x | 0 | 0 | 5767 | 4441 /  | ⚠ blank 7 frames, first at +300 ms |
| costumes | cs-12x-after | key KEYCODE_BACK | 12x | 0 | 2500 | 3467 | 2395 / 1229 | ⚠ blank 13 frames, first at +2500 ms; slow switch 2500 ms |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-6x-after: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/cs-6x-after: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
