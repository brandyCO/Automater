# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **cold cold-start-1**: blank 303 frames, first at +0 ms
- **cold cold-start-2**: blank 283 frames, first at +433 ms
- **cold cold-tab-goals**: blank 38 frames, first at +2333 ms; slow first reaction 400 ms; slow switch 3600 ms
- **cold rw-league-first**: FAIL, league shown never, moment not played
- **cold rw-moment-played**: FAIL, no Moment.play within 10 s of the tap
- **cold cold-tab-me**: slow first reaction 667 ms
- **cold cold-tab-read**: slow first reaction 3000 ms
- **cold warm-tab-goals**: slow switch 1767 ms
- **cold warm-tab-read**: slow first reaction 900 ms
- **budget budget-start-first-screen**: FAIL, 4269 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-me**: FAIL, 292 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 303 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 300 |  /  | ⚠ blank 283 frames, first at +433 ms |
| cold | cold-tab-goals | tap  | 6x | 400 | 3600 | 4000 | 2175 / 1240 | ⚠ blank 38 frames, first at +2333 ms; slow first reaction 400 ms; slow switch 3600 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 1801 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1966 / 103 | ok |
| cold | rw-league-first | check | | | | | | ⚠ FAIL: league shown never, moment not played |
| cold | rw-moment-played | check | | | | | | ⚠ FAIL: no Moment.play within 10 s of the tap |
| cold | cold-tab-me | tap  | 6x | 667 | None | 667 | 4867 / 292 | ⚠ slow first reaction 667 ms |
| cold | cold-tab-read | tap  | 6x | 3000 | None | 3200 |  / 2077 | ⚠ slow first reaction 3000 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1767 | 2167 | 879 / 167 | ⚠ slow switch 1767 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 2045 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1642 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | None | 0 | 1281 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 900 | None | 1033 |  / 1 | ⚠ slow first reaction 900 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4269 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 103 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ⚠ FAIL: 292 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 167 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
