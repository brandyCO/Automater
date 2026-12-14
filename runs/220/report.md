# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (23)

- **cold cold-start-1**: blank 284 frames, first at +267 ms
- **cold cold-start-2**: blank 281 frames, first at +0 ms
- **cold cold-tab-goals**: blank 147 frames, first at +3667 ms; slow first reaction 333 ms; slow switch 8567 ms
- **cold cold-tab-ranks**: blank 240 frames, first at -100 ms; slow first reaction 7900 ms; slow switch 7900 ms
- **cold cold-tab-me**: blank 43 frames, first at -100 ms; slow first reaction 1333 ms; slow switch 1333 ms
- **cold cold-tab-read**: slow first reaction 5500 ms
- **cold warm-tab-goals**: slow switch 2100 ms
- **back back-sheet-open**: slow switch 1933 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 27 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-me-open**: slow switch 2333 ms
- **back back-from-me**: blank 16 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 1833 ms
- **back back-from-goals-open**: slow switch 2233 ms
- **back back-switch-goals**: slow switch 667 ms
- **back back-switch-me**: slow first reaction 233 ms
- **back back-after-switches**: blank 19 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **budget budget-start-first-screen**: FAIL, 4810 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-learn**: FAIL, 1740 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-ranks**: FAIL, 9188 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-me**: FAIL, 2440 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 267 |  /  | ⚠ blank 284 frames, first at +267 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 233 |  /  | ⚠ blank 281 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 333 | 8567 | 3667 | 8866 / 6316 | ⚠ blank 147 frames, first at +3667 ms; slow first reaction 333 ms; slow switch 8567 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 8623 / 1740 | ok |
| cold | cold-tab-ranks | tap  | 6x | 7900 | 7900 | 0 | 11013 / 9188 | ⚠ blank 240 frames, first at -100 ms; slow first reaction 7900 ms; slow switch 7900 ms |
| cold | cold-tab-me | tap  | 6x | 1333 | 1333 | 2967 | 5635 / 2440 | ⚠ blank 43 frames, first at -100 ms; slow first reaction 1333 ms; slow switch 1333 ms |
| cold | cold-tab-read | tap  | 6x | 5500 | None | 5633 |  / 3729 | ⚠ slow first reaction 5500 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2100 | 3533 | 1031 / 125 | ⚠ slow switch 2100 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1678 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 2108 / 40 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | None | 0 | 1262 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 1333 |  / 23 | ok |
| back | back-goals | tap  | 6x | 0 | 100 | 2433 | 986 / 197 | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1933 | 1933 | 3148 / 1212 | ⚠ slow switch 1933 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 3067 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 14885 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1633 | 1869 / 1158 | ⚠ blank 27 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1828 / 250 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1345 / 54 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1600 |  / 211 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2333 | 2700 | 1128 / 179 | ⚠ slow switch 2333 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1633 |  / 679 | ⚠ blank 16 frames, first at +0 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1833 | 2667 | 1130 / 181 | ⚠ slow switch 1833 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 78 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2233 | 2333 | 954 / 125 | ⚠ slow switch 2233 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1200 |  / 505 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 667 | 2633 | 1186 / 134 | ⚠ slow switch 667 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 2132 / 104 | ok |
| back | back-switch-me | tap  | 6x | 233 | None | 0 | 1835 / 1 | ⚠ slow first reaction 233 ms |
| back | back-switch-learn | tap  | 6x | None | None | 0 | 1693 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1384 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1333 |  / 1 | ⚠ blank 19 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{3b4ee0e u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{c55d957 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4810 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ⚠ FAIL: 1740 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 9188 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ⚠ FAIL: 2440 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 125 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 40 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-after-switches: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-after-switches: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
