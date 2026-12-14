# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **moments goals-before-moments**: slow switch 1700 ms
- **moments duel-sheet**: slow switch 1033 ms
- **moments duel-quest-listen**: nothing changed on screen
- **moments duel-quest-lessons-goes**: FAIL, "lessons" (lessons): #/s/1/1 -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw Mushaf.arm]
- **moments streak-moment**: blank 63 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 2200 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 56 frames, first at +6300 ms; slow switch 6300 ms
- **moments goals-before-chests**: slow switch 2067 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 0 | 1700 | 1700 | 842 / 177 | ⚠ slow switch 1700 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 1033 | 1500 | 2771 / 1339 | ⚠ slow switch 1033 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 800 | 2038 / 699 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [Stage.parts Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 500 | 600 | 649 / 254 | ok |
| moments | duel-quest-listen | tap  | 6x | None | None | 0 | 1971 /  | ⚠ nothing changed on screen |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/s/1/1 -> #/s/1/1 [NativeUi.move Stage.actor Stage.show NativeUi.update Stage.move NativeUi.update] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 500 | 600 | 926 /  | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 1267 | 1809 / 905 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ⚠ FAIL: "lessons" (lessons): #/s/1/1 -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 500 | 600 | 498 / 200 | ok |
| moments | duel-quest-adhkar | tap  | 6x | 0 | 0 | 3100 |  / 1053 | ok |
| moments | duel-quest-adhkar-goes | check | | | | | | ok: "adhkar" (adhkar): #/s/1/1 -> #/s/1/1 [NativeUi.gone Stage.barState NativeUi.show Mushaf.arm NativeUi.update NativeUi.move] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 500 | 600 | 503 / 356 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | None | 4100 |  / 2130 | ⚠ blank 63 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 0 |  / 591 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 3000 |  / 1959 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 2200 | 3200 |  / 2214 | ⚠ slow switch 2200 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 6300 | 0 |  / 2782 | ⚠ blank 56 frames, first at +6300 ms; slow switch 6300 ms |
| moments | streak-close-2 | tap  | 6x | 0 | None | 700 |  /  | ok |
| moments | goals-before-chests | tap  | 6x | 0 | 2067 | 2533 | 818 / 206 | ⚠ slow switch 2067 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 333 | 3767 | 15006 / 2210 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5733 | 5096 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5767 | 23793 / 284 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5767 | 24012 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 3.8 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
