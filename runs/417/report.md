# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (36)

- **cold cold-start-1**: blank 167 frames, first at +133 ms
- **cold cold-start-2**: blank 84 frames, first at +167 ms
- **cold cold-tab-goals**: slow switch 1933 ms
- **cold cold-tab-read**: slow first reaction 1233 ms
- **cold warm-tab-goals**: slow switch 2133 ms
- **cold warm-tab-me**: slow first reaction 733 ms
- **cold warm-tab-read**: slow first reaction 800 ms
- **goals goals-open**: slow switch 2067 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow switch 2167 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 23 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 13 frames, first at +0 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: blank 34 frames, first at +167 ms; slow first reaction 167 ms
- **back back-pushed-open**: blank 3 frames, first at -100 ms
- **back back-from-ranks**: blank 9 frames, first at +0 ms
- **back back-from-me-open**: blank 3 frames, first at +2033 ms; dark flash at +2033 ms; slow switch 3967 ms
- **back back-from-me**: blank 12 frames, first at +0 ms; slow switch 1633 ms
- **back back-from-learn-open**: slow switch 2233 ms
- **back back-from-goals-open**: slow switch 2100 ms
- **back back-switch-goals**: slow switch 2333 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **regress rg-goals**: blank 20 frames, first at +0 ms; slow switch 667 ms
- **regress rg-moment**: blank 71 frames, first at +0 ms
- **regress rg-history-page-stays**: FAIL, opened Qaf while 2:1 plays, after 12 s -> #/me
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-trim-goals-repaints**: FAIL, after trim memory + back: goals page contrast 0
- **regress rg-trim-me-repaints**: FAIL, after trim memory + back: me page contrast 0
- **regress rg-trim-ranks-repaints**: FAIL, after trim memory + back: ranks page contrast 0
- **regress rg-trim-learn-repaints**: FAIL, after trim memory + back: learn page contrast 0
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5700 |  /  | ⚠ blank 167 frames, first at +133 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5900 |  /  | ⚠ blank 84 frames, first at +167 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 1933 | 2467 | 849 / 117 | ⚠ slow switch 1933 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1629 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1444 / 31 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 400 | 2000 | 1462 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 1233 | None | 1367 |  / 787 | ⚠ slow first reaction 1233 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2133 | 2233 | 538 / 96 | ⚠ slow switch 2133 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1323 / 15 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1755 / 57 | ok |
| cold | warm-tab-me | tap  | 6x | 733 | None | 0 | 1804 / 1 | ⚠ slow first reaction 733 ms |
| cold | warm-tab-read | tap  | 6x | 800 | None | 900 |  / 37 | ⚠ slow first reaction 800 ms |
| goals | goals-open | tap  | 6x | 0 | 2067 | 2433 | 1103 / 132 | ⚠ slow switch 2067 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 14727 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 700 |  / 1123 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update Stage.barCheck Stage.barCheck Stage.barCheck NativeUi.update NativeUi.update Stage.barCheck NativeUi.update Stage.barCheck Nativ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 844 / 118 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | None | None | 0 | 1965 / 1 | ok |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 2563 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1383 /  | ok |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1564 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 1967 | 1918 / 70 | ok |
| me | me-open | tap  | 6x | 0 | 2167 | 2267 | 780 / 93 | ⚠ slow switch 2167 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1378 / 464 | ⚠ blank 23 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 668 / 107 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 433 | 767 | 2437 / 865 | ⚠ blank 13 frames, first at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 739 / 123 | ok |
| back | back-goals | tap  | 6x | 0 | 0 | 0 | 2262 / 104 | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 0 | 0 | 3103 / 1069 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 467 | 467 | 4075 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | 167 | None | 167 |  /  | ⚠ blank 34 frames, first at +167 ms; slow first reaction 167 ms |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 133 | 1429 / 928 | ⚠ blank 3 frames, first at -100 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2698 / 399 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | None | None | 0 | 1715 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1333 |  / 1 | ⚠ blank 9 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 3967 | 2133 | 1328 / 50 | ⚠ blank 3 frames, first at +2033 ms; dark flash at +2033 ms; slow switch 3967 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 1633 | 1767 |  / 700 | ⚠ blank 12 frames, first at +0 ms; slow switch 1633 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 2233 | 2567 | 811 / 103 | ⚠ slow switch 2233 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1167 |  / 50 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2100 | 2633 | 723 / 67 | ⚠ slow switch 2100 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 867 |  / 90 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2333 | 2433 | 907 / 63 | ⚠ slow switch 2333 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1616 / 1 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1962 / 1 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1382 / 75 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1302 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 933 |  / 432 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{9e700f9 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{4bc908e u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| regress | rg-goals | route #/goals | 6x | 0 | 667 | 933 | 891 / 264 | ⚠ blank 20 frames, first at +0 ms; slow switch 667 ms |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 4133 |  / 2928 | ⚠ blank 71 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | tap  | 6x | 0 | None | 1067 |  /  | ok |
| regress | rg-me | route #/me | 6x | 0 | 0 | 1100 | 1026 / 136 | ok |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 48.7 before, 48.7 after home + back to the app |
| regress | rg-history-page-stays | check | | | | | | ⚠ FAIL: opened Qaf while 2:1 plays, after 12 s -> #/me |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: goals page contrast 0 |
| regress | rg-trim-me-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: me page contrast 0 |
| regress | rg-trim-ranks-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: ranks page contrast 0 |
| regress | rg-trim-learn-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: learn page contrast 0 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1798 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3914 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 31 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 96 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 15 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 57 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (7 in dumpsys vibrator_manager)

```
createTime: 12-24 08:51:48.223, startTime: 12-24 08:51:48.252, endTime: 12-24 08:51:48.376, durationMs: 153, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:50.799, startTime: 12-24 09:03:50.799, endTime: 12-24 09:03:50.912, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:14:45.776, startTime: 12-24 09:14:45.777, endTime: 12-24 09:14:45.880, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:15:06.469, startTime: 12-24 09:15:06.469, endTime: 12-24 09:15:06.570, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:15:29.236, startTime: 12-24 09:15:29.237, endTime: 12-24 09:15:29.341, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:23:13.908, startTime: 12-24 09:23:13.909, endTime: 12-24 09:23:14.018, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:29:01.084, startTime: 12-24 09:29:01.084, endTime: 12-24 09:29:01.184, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
