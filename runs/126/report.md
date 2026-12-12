# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **cold cold-start-1**: blank 137 frames, first at +0 ms
- **cold cold-start-2**: blank 133 frames, first at +233 ms
- **cold cold-tab-goals**: slow switch 1400 ms
- **cold cold-tab-me**: blank 3 frames, first at -100 ms
- **cold cold-tab-read**: slow first reaction 433 ms
- **cold warm-tab-goals**: blank 2 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1367 ms
- **cold warm-tab-me**: blank 3 frames, first at -100 ms
- **cold warm-tab-read**: slow first reaction 867 ms
- **moments duel-sheet**: slow switch 1367 ms
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 56 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 2033 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 58 frames, first at +5367 ms
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: blank 7 frames, first at +1267 ms; dark flash at +1267 ms; slow switch 1500 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5867 |  /  | ⚠ blank 137 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5467 |  /  | ⚠ blank 133 frames, first at +233 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 1400 | 2000 | 2970 / 2432 | ⚠ slow switch 1400 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 2635 / 1318 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 167 | 1407 / 1302 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 500 | 2035 / 1703 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-read | tap  | 6x | 433 | None | 500 |  / 8150 | ⚠ slow first reaction 433 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1367 | 1633 | 3350 / 2436 | ⚠ blank 2 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1367 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 2064 / 1140 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1785 / 1122 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 1987 / 1224 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-read | tap  | 6x | 867 | None | 900 |  / 1848 | ⚠ slow first reaction 867 ms |
| moments | goals-before-moments | tap  | 6x | 0 | 67 | 1500 | 2569 / 2304 | ok |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 1367 | 1367 | 1625 / 867 | ⚠ slow switch 1367 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 1000 | 1718 / 1428 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [Mushaf.paper Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 358 / 216 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 2867 |  / 2533 | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 378 / 274 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 667 | 2575 / 1644 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Stage.move NativeUi.update Mushaf.paper Stage.parts Stage.parts Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 1217 / 611 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2004 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 3833 |  / 3285 | ⚠ blank 56 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 67 |  / 698 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 0 | 5367 |  / 2458 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 2033 | 5800 |  / 2384 | ⚠ slow switch 2033 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 267 | 5367 |  / 3122 | ⚠ blank 58 frames, first at +5367 ms |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 1500 | 1500 | 2763 / 2355 | ⚠ blank 7 frames, first at +1267 ms; dark flash at +1267 ms; slow switch 1500 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 500 | 4333 |  / 2193 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5667 |  /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5333 |  / 749 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5833 | 5754 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 67 | 11022 /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/streak-moment-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/streak-moment-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
