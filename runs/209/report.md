# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **moments duel-sheet**: slow switch 1767 ms
- **moments duel-quest-pages**: blank 15 frames, first at +267 ms
- **moments streak-moment**: blank 68 frames, first at +0 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 7367 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments goals-before-chests**: blank 18 frames, first at +3167 ms; slow switch 3100 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 0 | 233 | 2533 | 1483 / 240 | ok |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 1767 | 2100 | 3353 / 683 | ⚠ slow switch 1767 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 1567 | 13130 / 1406 | ⚠ blank 15 frames, first at +267 ms |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): undefined -> #/s/1/1 [Mushaf.arm NativeUi.update NativeUi.move Stage.parts Stage.parts Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 633 | 682 / 266 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 0 | 1554 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/s/1/1 -> #/s/1/1 [Stage.barState Mushaf.off NativeUi.gone Mushaf.arm NativeUi.show Mushaf.paper] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 633 | 557 / 388 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 600 | 2456 / 1215 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Stage.show Stage.move Mushaf.off NativeUi.update Mushaf.paper Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 633 | 1920 / 133 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 467 | 467 | 3141 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 3200 |  / 3079 | ⚠ blank 68 frames, first at +0 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 |  / 297 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 0 |  / 2393 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 7367 | 5967 |  / 2221 | ⚠ slow switch 7367 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 5500 |  / 716 | ok |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| moments | goals-before-chests | tap  | 6x | 0 | 3100 | 4200 | 1756 / 405 | ⚠ blank 18 frames, first at +3167 ms; slow switch 3100 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 367 | 1800 | 20176 / 1879 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5767 |  /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5500 | 2701 / 729 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5467 | 22179 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 2057 /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 2.8 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
