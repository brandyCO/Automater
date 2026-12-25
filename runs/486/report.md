# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **cold cold-start-1**: blank 122 frames, first at +133 ms
- **cold cold-start-2**: blank 158 frames, first at +300 ms
- **cold cold-tab-goals**: slow switch 2167 ms
- **cold cold-tab-read**: slow first reaction 467 ms
- **cold warm-tab-goals**: slow switch 2000 ms
- **cold warm-tab-learn**: slow first reaction 333 ms
- **cold warm-tab-me**: slow first reaction 267 ms
- **cold warm-tab-read**: slow first reaction 1233 ms
- **back back-goals**: slow switch 1933 ms
- **back back-sheet-open**: slow switch 767 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 16 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-me-open**: slow switch 2200 ms
- **back back-from-learn-open**: slow switch 1967 ms
- **back back-from-learn**: blank 5 frames, first at +0 ms
- **back back-from-goals-open**: slow switch 2033 ms
- **back back-switch-goals**: slow switch 2167 ms
- **back back-switch-learn**: slow first reaction 300 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **x12 x12-cold-start**: blank 120 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 10 frames, first at +1100 ms; slow switch 1433 ms
- **x12 x12-tab-read**: slow first reaction 400 ms
- **budget budget-start-first-screen**: FAIL, 4433 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-me**: FAIL, 131 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-learn**: FAIL, 137 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4200 |  /  | ⚠ blank 122 frames, first at +133 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5833 |  /  | ⚠ blank 158 frames, first at +300 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2167 | 2467 | 545 / 211 | ⚠ slow switch 2167 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 1295 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1411 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 0 | 5460 / 131 | ok |
| cold | cold-tab-read | tap  | 6x | 467 | None | 600 |  / 172 | ⚠ slow first reaction 467 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2000 | 2167 | 652 / 163 | ⚠ slow switch 2000 ms |
| cold | warm-tab-learn | tap  | 6x | 333 | None | 0 | 1290 / 137 | ⚠ slow first reaction 333 ms |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1070 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 267 | 267 | 800 | 1685 / 29 | ⚠ slow first reaction 267 ms |
| cold | warm-tab-read | tap  | 6x | 1233 | None | 0 |  / 359 | ⚠ slow first reaction 1233 ms |
| back | back-goals | tap  | 6x | 0 | 1933 | 2233 | 824 / 93 | ⚠ slow switch 1933 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 767 | 833 | 1612 / 492 | ⚠ slow switch 767 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 200 | 700 | 1963 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1500 | 2787 / 1259 | ⚠ blank 16 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1719 / 30 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 972 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 667 |  / 329 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2200 | 2600 | 696 / 50 | ⚠ slow switch 2200 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  / 197 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1967 | 2333 | 1321 / 96 | ⚠ slow switch 1967 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 467 |  / 1 | ⚠ blank 5 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2033 | 2333 | 520 / 107 | ⚠ slow switch 2033 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  / 112 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2167 | 2167 | 957 / 67 | ⚠ slow switch 2167 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1482 / 46 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 467 | 1372 / 1 | ok |
| back | back-switch-learn | tap  | 6x | 300 | None | 0 | 926 / 14 | ⚠ slow first reaction 300 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 930 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 367 | 1667 / 7 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{9323751 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{e6a3b29 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{9323751 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{1c82f62 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 4800 |  /  | ⚠ blank 120 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 1433 | 1600 | 972 / 68 | ⚠ blank 10 frames, first at +1100 ms; slow switch 1433 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 2835 / 152 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 985 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 1400 | 1718 / 1 | ok |
| x12 | x12-tab-read | tap  | 12x | 400 | None | 500 |  / 442 | ⚠ slow first reaction 400 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 0 | 3667 | 1408 / 864 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4433 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ⚠ FAIL: 131 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 163 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ⚠ FAIL: 137 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 29 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
createTime: 12-25 19:27:45.726, startTime: 12-25 19:27:45.728, endTime: 12-25 19:27:45.835, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
