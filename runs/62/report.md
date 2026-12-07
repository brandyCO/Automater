# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **goals goals-top-read**: nothing changed on screen
- goals goals-read: could not find ['Read'] on screen
- **goals goals-top-count**: nothing changed on screen
- goals goals-count: could not find ['Count'] on screen
- **goals goals-top-go**: nothing changed on screen
- goals goals-go: could not find ['Go'] on screen
- **moments goals-before-moments**: slow switch 1700 ms
- **moments duel-sheet**: slow switch 567 ms
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 44 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1700 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 60 frames, first at +4533 ms
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 1367 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 9186 / 7808 | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 10383 /  | ⚠ nothing changed on screen |
| goals | goals-read | not found on screen: Read | | | | | | ⚠ |
| goals | goals-top-count | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |
| moments | goals-before-moments | tap  | 6x | 0 | 1700 | 2033 | 4993 / 2453 | ⚠ slow switch 1700 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 567 | 567 | 1056 / 690 | ⚠ slow switch 567 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 800 | 1026 /  | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [Mushaf.paper Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 100 | 533 | 531 / 137 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 1600 | 697 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 100 | 533 | 504 / 192 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 300 | 300 | 1101 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | None | 3933 |  / 1957 | ⚠ blank 44 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 0 |  / 185 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 3067 |  / 1910 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1700 | 5833 |  / 2467 | ⚠ slow switch 1700 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 4533 |  / 3088 | ⚠ blank 60 frames, first at +4533 ms |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 1367 | 1367 | 2968 / 2447 | ⚠ slow switch 1367 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 333 | 2700 |  / 2198 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5500 | 13811 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 4233 | 3710 / 1059 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5533 | 10171 /  | ok |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-07 21:12:39.623, startTime: 12-07 21:12:39.659, endTime: 12-07 21:12:39.784, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 21:13:22.788, startTime: 12-07 21:13:22.806, endTime: 12-07 21:13:22.917, durationMs: 129, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 21:20:43.393, startTime: 12-07 21:20:43.402, endTime: 12-07 21:20:43.511, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
