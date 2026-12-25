# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **cold cold-start-1**: blank 131 frames, first at +0 ms
- **cold cold-start-2**: blank 113 frames, first at +200 ms
- **cold cold-tab-goals**: slow switch 1633 ms
- **cold cold-tab-read**: slow first reaction 367 ms
- **cold warm-tab-goals**: slow switch 1967 ms
- **cold warm-tab-learn**: slow first reaction 567 ms
- **cold warm-tab-me**: slow first reaction 200 ms
- **cold warm-tab-read**: slow first reaction 600 ms
- **back back-goals**: blank 3 frames, first at +1867 ms; dark flash at +1867 ms; slow switch 1967 ms
- **back back-sheet-open**: slow switch 900 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 19 frames, first at +0 ms
- **back back-from-me-open**: slow switch 2233 ms
- **back back-from-learn-open**: slow switch 1900 ms
- **back back-from-goals-open**: slow switch 1900 ms
- **back back-switch-goals**: slow switch 2000 ms
- **back back-switch-me**: slow first reaction 233 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **x12 x12-cold-start**: blank 141 frames, first at +300 ms
- **x12 x12-tab-goals**: blank 53 frames, first at +2900 ms; slow switch 4667 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4367 |  /  | ⚠ blank 131 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5167 |  /  | ⚠ blank 113 frames, first at +200 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 1633 | 2133 | 759 / 93 | ⚠ slow switch 1633 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 1467 / 10 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1608 / 72 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 0 | 2090 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 367 | None | 433 |  / 552 | ⚠ slow first reaction 367 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1967 | 2133 | 639 / 99 | ⚠ slow switch 1967 ms |
| cold | warm-tab-learn | tap  | 6x | 567 | None | 0 | 1039 / 1 | ⚠ slow first reaction 567 ms |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1464 / 103 | ok |
| cold | warm-tab-me | tap  | 6x | 200 | None | 200 | 1032 / 1 | ⚠ slow first reaction 200 ms |
| cold | warm-tab-read | tap  | 6x | 600 | None | 667 |  / 381 | ⚠ slow first reaction 600 ms |
| back | back-goals | tap  | 6x | 0 | 1967 | 1967 | 661 / 76 | ⚠ blank 3 frames, first at +1867 ms; dark flash at +1867 ms; slow switch 1967 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 900 | 967 | 2368 / 1290 | ⚠ slow switch 900 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 67 | 500 | 2595 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 4293 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1133 | 2086 / 1364 | ⚠ blank 19 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1752 / 183 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1423 / 59 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 500 |  / 178 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2233 | 2900 | 623 / 147 | ⚠ slow switch 2233 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 400 |  / 117 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1900 | 2067 | 434 / 94 | ⚠ slow switch 1900 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 667 |  / 79 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1900 | 2167 | 842 / 127 | ⚠ slow switch 1900 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 667 |  / 363 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2000 | 2100 | 727 / 78 | ⚠ slow switch 2000 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1426 / 94 | ok |
| back | back-switch-me | tap  | 6x | 233 | None | 233 | 1467 / 1 | ⚠ slow first reaction 233 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1275 / 54 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1040 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 500 | 1587 / 422 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{83e7626 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{91122a0 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5900 |  /  | ⚠ blank 141 frames, first at +300 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 4667 | 4733 | 3174 / 2532 | ⚠ blank 53 frames, first at +2900 ms; slow switch 4667 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 2267 / 134 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 1435 / 172 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 867 | 1733 / 202 | ok |
| x12 | x12-tab-read | tap  | 12x | 0 | 0 | 1800 |  / 129 | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 200 | 3533 | 3330 / 1098 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 100 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3350 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 10 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 72 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 99 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 103 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-25 21:11:29.501, startTime: 12-25 21:11:29.503, endTime: 12-25 21:11:29.613, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
