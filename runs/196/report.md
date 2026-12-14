# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **moments goals-before-moments**: slow switch 2000 ms
- **moments duel-sheet**: slow switch 833 ms
- **moments streak-moment**: blank 67 frames, first at +0 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1633 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 2000 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 0 | 2000 | 2567 | 678 / 155 | ⚠ slow switch 2000 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 833 | 1300 | 1330 / 594 | ⚠ slow switch 833 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 1067 | 2092 / 1146 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 531 / 183 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 2567 |  / 1210 | ok |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.gone Stage.barState NativeUi.show Mushaf.arm NativeUi.update NativeUi.move] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 630 / 305 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 467 | 2718 / 648 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Mushaf.off Stage.move NativeUi.update Mushaf.paper Stage.parts Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 0 | 1651 / 368 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1987 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 3933 |  / 3177 | ⚠ blank 67 frames, first at +0 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 |  / 405 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 0 |  / 2490 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1633 | 5600 |  / 1875 | ⚠ slow switch 1633 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 100 | 4233 |  / 340 | ok |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| moments | goals-before-chests | tap  | 6x | 0 | 2000 | 2533 | 954 / 130 | ⚠ slow switch 2000 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 333 | 3233 | 16562 / 2058 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5367 |  /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5067 | 9068 / 287 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5667 | 18137 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 3.9 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
