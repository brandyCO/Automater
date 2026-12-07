# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **moments goals-before-moments**: blank 82 frames, first at +1267 ms; slow first reaction 1067 ms; slow switch 1267 ms
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.art Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 50 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1900 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 50 frames, first at +3533 ms
- **moments goals-before-chests**: blank 115 frames, first at +867 ms; slow first reaction 633 ms; slow switch 867 ms
- **moments chest-1-show**: slow switch 47467 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 1067 | 1267 | 4000 | 7655 / 5940 | ⚠ blank 82 frames, first at +1267 ms; slow first reaction 1067 ms; slow switch 1267 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | None | 0 | 34384 / 4245 | ok |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 700 | 1167 /  | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 67 | 533 | 567 / 378 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 2167 | 797 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.art Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 67 | 533 | 410 / 204 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 333 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | None | 3833 |  / 1392 | ⚠ blank 50 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | None | 333 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 400 | 400 |  / 355 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 3833 |  / 1634 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1900 | 5900 |  / 2128 | ⚠ slow switch 1900 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 33 | 5867 |  / 2992 | ⚠ blank 50 frames, first at +3533 ms |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 433 |  /  | ok |
| moments | goals-before-chests | tap  | 6x | 633 | 867 | 4700 | 9750 / 6941 | ⚠ blank 115 frames, first at +867 ms; slow first reaction 633 ms; slow switch 867 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 47467 | 0 | 61962 / 45762 | ⚠ slow switch 47467 ms |
| moments | chest-1-taps | tap  | 6x | 0 | None | 2567 | 13752 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 4033 | 804 /  | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5933 | 6315 /  | ok |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |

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
moments/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 118px: Yusuf Abdullah-Rahman
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
