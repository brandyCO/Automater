# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (38)

- **cold cold-start-1**: blank 134 frames, first at +0 ms
- **cold cold-start-2**: blank 106 frames, first at +100 ms
- **cold cold-tab-goals**: slow switch 2167 ms
- **cold cold-tab-me**: slow first reaction 167 ms; slow switch 2933 ms
- **cold cold-tab-read**: blank 10 frames, first at +0 ms
- **cold warm-tab-goals**: slow switch 2133 ms
- **cold warm-tab-me**: slow first reaction 167 ms
- **cold warm-tab-read**: slow first reaction 567 ms
- **goals goals-open**: slow switch 2067 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 3 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-open**: slow first reaction 700 ms
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow switch 2000 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 15 frames, first at +0 ms
- **me me-room-back**: blank 3 frames, first at -100 ms
- **me me-open-w**: nothing changed on screen
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/me
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me (expected the home tab)
- **back back-from-me-home**: FAIL, me + back -> #/me (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/me (expected the home tab)
- **back back-from-goals-home**: FAIL, goals + back -> #/me (expected the home tab)
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **regress rg-back-during-moment**: FAIL, Goals + streak moment + back -> LEFT THE APP
- regress rg-moment-close: could not find ['Continue'] on screen
- **regress rg-mushaf-not-blank-after-resume**: FAIL, page contrast 70.6 before, 32.7 after home + back to the app
- **regress rg-history-page-stays**: FAIL, opened Qaf while 2:1 plays, after 12 s -> #/s/1/1
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-trim-goals-repaints**: FAIL, after trim memory + back: goals page contrast 0
- **regress rg-trim-me-repaints**: FAIL, after trim memory + back: me page contrast 0
- **regress rg-trim-ranks-repaints**: FAIL, after trim memory + back: ranks page contrast 0
- **regress rg-trim-learn-repaints**: FAIL, after trim memory + back: learn page contrast 0
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5900 |  /  | ⚠ blank 134 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5533 |  /  | ⚠ blank 106 frames, first at +100 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2167 | 2433 | 737 / 69 | ⚠ slow switch 2167 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1876 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1021 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 167 | 2933 | 2933 | 1736 / 1 | ⚠ slow first reaction 167 ms; slow switch 2933 ms |
| cold | cold-tab-read | tap  | 6x | 0 | 0 | 1100 |  / 744 | ⚠ blank 10 frames, first at +0 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2133 | 2233 | 702 / 87 | ⚠ slow switch 2133 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1431 / 91 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1443 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 167 | None | 0 | 1439 / 1 | ⚠ slow first reaction 167 ms |
| cold | warm-tab-read | tap  | 6x | 567 | None | 633 |  / 533 | ⚠ slow first reaction 567 ms |
| goals | goals-open | tap  | 6x | 0 | 2067 | 2133 | 580 / 164 | ⚠ slow switch 2067 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 1246 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 700 |  / 1193 | ⚠ blank 3 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 603 / 106 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | 700 | None | 0 | 1433 / 96 | ⚠ slow first reaction 700 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 2066 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1115 /  | ok |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1421 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  / 299 | ok |
| me | me-open | tap  | 6x | 0 | 2000 | 2400 | 858 / 124 | ⚠ slow switch 2000 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 846 / 445 | ⚠ blank 15 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 647 / 155 | ⚠ blank 3 frames, first at -100 ms |
| me | me-open-w | tap Wardrobe,wardrobe,Outfits | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/me |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/me |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me (expected the home tab) |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me (expected the home tab) |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me (expected the home tab) |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me (expected the home tab) |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{3e1ebb2 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{563b0d7 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| regress | rg-back-during-moment | check | | | | | | ⚠ FAIL: Goals + streak moment + back -> LEFT THE APP |
| regress | rg-moment-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ⚠ FAIL: page contrast 70.6 before, 32.7 after home + back to the app |
| regress | rg-history-page-stays | check | | | | | | ⚠ FAIL: opened Qaf while 2:1 plays, after 12 s -> #/s/1/1 |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: goals page contrast 0 |
| regress | rg-trim-me-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: me page contrast 0 |
| regress | rg-trim-ranks-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: ranks page contrast 0 |
| regress | rg-trim-learn-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: learn page contrast 0 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1798 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3306 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 87 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 91 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-24 10:42:18.401, startTime: 12-24 10:42:18.405, endTime: 12-24 10:42:18.561, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:00:03.804, startTime: 12-24 11:00:03.806, endTime: 12-24 11:00:03.960, durationMs: 155, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:00:20.805, startTime: 12-24 11:00:20.806, endTime: 12-24 11:00:20.906, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 11:00:46.936, startTime: 12-24 11:00:46.937, endTime: 12-24 11:00:47.037, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
