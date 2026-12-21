# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **cold cold-start-1**: blank 125 frames, first at +100 ms
- **cold cold-start-2**: blank 128 frames, first at +0 ms
- **cold cold-tab-goals**: blank 10 frames, first at +1933 ms; slow switch 2267 ms
- **cold cold-tab-read**: slow first reaction 933 ms
- **cold warm-tab-goals**: slow switch 1967 ms
- **cold warm-tab-read**: slow first reaction 467 ms
- **back back-goals**: slow switch 2033 ms
- **back back-sheet-open**: slow switch 1600 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 21 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 1900 ms
- **back back-switch-goals**: slow switch 1900 ms
- **back back-switch-me**: slow first reaction 200 ms
- **back back-after-switches**: blank 5 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5967 |  /  | ⚠ blank 125 frames, first at +100 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5800 |  /  | ⚠ blank 128 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2267 | 2467 | 555 / 64 | ⚠ blank 10 frames, first at +1933 ms; slow switch 2267 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1512 / 68 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1671 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 1200 | 1421 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 933 | None | 1033 |  / 150 | ⚠ slow first reaction 933 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1967 | 2300 | 562 / 126 | ⚠ slow switch 1967 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1455 / 71 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1152 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 995 / 4 | ok |
| cold | warm-tab-read | tap  | 6x | 467 | None | 567 |  / 197 | ⚠ slow first reaction 467 ms |
| back | back-goals | tap  | 6x | 0 | 2033 | 2367 | 552 / 132 | ⚠ slow switch 2033 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1600 | 1667 | 1806 / 824 | ⚠ slow switch 1600 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 67 | 67 | 2550 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 1990 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 867 | 1483 / 908 | ⚠ blank 21 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2194 / 182 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1241 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  / 139 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 367 | 2200 | 725 / 64 | ok |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 800 |  / 812 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1900 | 2233 | 881 / 95 | ⚠ slow switch 1900 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 45 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 167 | 2133 | 784 / 104 | ok |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  / 303 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1900 | 2167 | 868 / 92 | ⚠ slow switch 1900 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1235 / 1 | ok |
| back | back-switch-me | tap  | 6x | 200 | None | 0 | 1323 / 1 | ⚠ slow first reaction 200 ms |
| back | back-switch-learn | tap  | 6x | None | None | 0 | 1781 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1441 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 533 |  / 1 | ⚠ blank 5 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{b833c83 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{5e09c68 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3841 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 68 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 126 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 71 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 4 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
