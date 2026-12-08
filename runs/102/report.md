# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **moments duel-sheet**: slow switch 1267 ms
- **moments duel-quest-pages-goes**: FAIL, "pages" (pages): #/s/1/1 -> #/s/1/1 [Mushaf.paper Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw]
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 86 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1567 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 75 frames, first at +4600 ms
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 1600 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 1267 | 1533 | 1318 / 641 | ⚠ slow switch 1267 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 1200 |  / 1832 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ⚠ FAIL: "pages" (pages): #/s/1/1 -> #/s/1/1 [Mushaf.paper Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 700 | 301 / 176 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 1867 |  / 1443 | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 700 | 288 / 203 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 533 | 2523 / 1345 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Stage.move NativeUi.update Mushaf.paper Stage.parts Stage.parts Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 700 | 838 / 523 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 200 | 200 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 3767 |  / 3165 | ⚠ blank 86 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 33 |  / 404 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 200 | 200 |  / 2536 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1567 | 5533 |  / 2628 | ⚠ slow switch 1567 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 5600 |  / 3569 | ⚠ blank 75 frames, first at +4600 ms |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 1600 | 2100 | 3426 / 2334 | ⚠ slow switch 1600 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 267 | 3333 |  / 2362 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5867 | 4442 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5700 | 651 / 848 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5067 | 4394 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 8147 /  | ok |

## errors.txt

```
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
