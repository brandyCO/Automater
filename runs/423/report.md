# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **popups popups-goals**: blank 11 frames, first at +733 ms; slow switch 1100 ms
- **moments goals-before-moments**: blank 8 frames, first at +1833 ms; slow switch 2100 ms
- **moments duel-sheet**: slow switch 767 ms
- **moments streak-moment**: blank 61 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1733 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 42 frames, first at +4567 ms; slow switch 4567 ms
- **powerups pu-friend-goals**: slow switch 667 ms
- **powerups pu-friend**: nothing changed on screen
- powerups pu-friend-close: could not find ['Continue'] on screen
- **powerups pu-friend-none-goals**: nothing changed on screen
- **powerups pu-friend-none**: nothing changed on screen
- powerups pu-friend-none-close: could not find ['Continue'] on screen
- **powerups pu-level-goals**: nothing changed on screen
- **powerups pu-level**: nothing changed on screen
- powerups pu-level-close: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 1467 ms
- **moments chest-1-taps**: slow first reaction 1867 ms
- **moments chest-2-taps**: slow first reaction 1333 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| popups | popups-goals | route #/goals | 6x | 0 | 1100 | 2000 | 900 / 4 | ⚠ blank 11 frames, first at +733 ms; slow switch 1100 ms |
| popups | popups-one-at-a-time | check | | | | | | ok: never both on screen |
| popups | popups-gifts-first | check | | | | | | ok: gift calendar at 53 s, Ramadan teaser at 138 s |
| popups | popups-ramadan-after-close | check | | | | | | ok: the teaser came after the calendar closed |
| moments | goals-before-moments | tap  | 6x | 0 | 2100 | 2133 | 742 / 66 | ⚠ blank 8 frames, first at +1833 ms; slow switch 2100 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 767 | 1167 | 2290 / 763 | ⚠ slow switch 767 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 833 | 2190 / 942 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 567 / 309 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 3000 |  / 1446 | ok |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.gone Stage.barState Mushaf.arm NativeUi.show NativeUi.update NativeUi.move] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 803 / 320 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 0 | 2098 / 1054 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Stage.parts Stage.parts Stage.parts Stage.track Stage.act Stage.act] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 1330 / 234 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 2833 |  / 3371 | ⚠ blank 61 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 0 |  / 324 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 0 | 0 |  / 1864 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1733 | 3033 |  / 2175 | ⚠ slow switch 1733 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 4567 | 5467 |  / 2797 | ⚠ blank 42 frames, first at +4567 ms; slow switch 4567 ms |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| powerups | pu-friend-goals | route #/goals | 6x | 0 | 667 | 667 | 687 / 123 | ⚠ slow switch 667 ms |
| powerups | pu-friend | hook qa:pu-friend | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| powerups | pu-friend-close | not found on screen: Continue | | | | | | ⚠ |
| powerups | pu-friend-none-goals | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| powerups | pu-friend-none | hook qa:pu-friend-none | 6x | None | None | 0 | 9900 /  | ⚠ nothing changed on screen |
| powerups | pu-friend-none-close | not found on screen: Continue | | | | | | ⚠ |
| powerups | pu-level-goals | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| powerups | pu-level | hook qa:pu-level | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| powerups | pu-level-close | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 1467 | 2067 | 754 / 128 | ⚠ slow switch 1467 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 433 | 1267 |  / 2026 | ok |
| moments | chest-1-taps | tap  | 6x | 1867 | None | 5900 | 9364 /  | ⚠ slow first reaction 1867 ms |
| moments | chest-1-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 7257 /  | ok |
| moments | chest-1-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| moments | chest-2-show | hook moment:chest | 6x | 0 | 400 | 1300 |  / 1774 | ok |
| moments | chest-2-taps | tap  | 6x | 1333 | None | 5933 | 17031 /  | ⚠ slow first reaction 1333 ms |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 233 |  /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 5 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
popups/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
popups/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-24 08:54:28.571, startTime: 12-24 08:54:28.578, endTime: 12-24 08:54:28.710, durationMs: 139, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:56:01.982, startTime: 12-24 08:56:01.983, endTime: 12-24 08:56:02.084, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
