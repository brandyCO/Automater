# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (22)

- **cold cold-start-1**: blank 280 frames, first at +200 ms
- **cold cold-start-2**: blank 274 frames, first at +200 ms
- **cold cold-tab-goals**: slow first reaction 2433 ms; slow switch 2433 ms
- **cold cold-tab-me**: slow first reaction 233 ms
- **cold cold-tab-read**: blank 3 frames, first at -100 ms
- **cold warm-tab-read**: slow first reaction 933 ms
- **goals goals-open**: slow switch 2167 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **back back-goals**: nothing changed on screen
- **back back-sheet-open**: slow switch 900 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-from-ranks-home**: FAIL, ranks + back -> #/goals (expected the home tab)
- **back back-from-me-home**: FAIL, me + back -> #/goals (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/goals (expected the home tab)
- **back back-from-goals-home**: FAIL, goals + back -> #/goals (expected the home tab)
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/goals
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **rival rv-card**: FAIL, no "This week's rival" card found on Goals
- **budget budget-screen-cold-tab-learn**: FAIL, 22415 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-me**: FAIL, 122 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-ranks**: FAIL, 169 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 280 frames, first at +200 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 274 frames, first at +200 ms |
| cold | cold-tab-goals | tap  | 6x | 2433 | 2433 | 2433 | 1688 / 137 | ⚠ slow first reaction 2433 ms; slow switch 2433 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 22506 / 22415 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1802 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 233 | None | 0 | 7573 / 122 | ⚠ slow first reaction 233 ms |
| cold | cold-tab-read | tap  | 6x | 0 | None | 1900 |  / 2024 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 200 | 2067 | 644 / 131 | ok |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1355 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1250 / 169 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 1404 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 933 | None | 1000 |  / 554 | ⚠ slow first reaction 933 ms |
| goals | goals-open | tap  | 6x | 0 | 2167 | 2233 | 680 / 131 | ⚠ slow switch 2167 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 500 |  / 557 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 67 | 358 / 125 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-goals | tap  | 6x | None | None | 0 | 1453 /  | ⚠ nothing changed on screen |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 900 | 967 | 1472 / 647 | ⚠ slow switch 900 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 300 | 300 | 2937 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/goals (expected the home tab) |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/goals (expected the home tab) |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/goals (expected the home tab) |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/goals (expected the home tab) |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/goals |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{d1822b4 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{a3e5fbe u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (804 lit px; the check's own sanity) and no player bar |
| rival | rv-card | check | | | | | | ⚠ FAIL: no "This week's rival" card found on Goals |
| rival | fp-shop-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-shop-clean | check | | | | | | ok: shop over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-shop-clean | check | | | | | | ok: shop over Read (bars hidden): no reader bar, no player bar, no tab bar |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3387 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ⚠ FAIL: 22415 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ⚠ FAIL: 122 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 131 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ⚠ FAIL: 169 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-14 07:28:47.464, startTime: 12-14 07:28:47.504, endTime: 12-14 07:28:47.656, durationMs: 191, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
