# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **moments duel-quest-found**: FAIL, no quest rows read on this screen
- moments streak-close: could not find ['Continue'] on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- moments medal-close: could not find ['Continue'] on screen
- moments streak-close-2: could not find ['Continue'] on screen
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-2-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-2-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | duel-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-2-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-2-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
