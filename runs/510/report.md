# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **cold cold-start-1**: blank 135 frames, first at +233 ms
- **cold cold-start-2**: blank 102 frames, first at +267 ms
- **cold cold-tab-goals**: slow switch 2100 ms
- **cold cold-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 600 ms
- **cold warm-tab-goals**: slow switch 1833 ms
- **cold warm-tab-learn**: slow first reaction 333 ms
- **cold warm-tab-me**: slow first reaction 167 ms
- **cold warm-tab-read**: slow first reaction 533 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4733 |  /  | ⚠ blank 135 frames, first at +233 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 4967 |  /  | ⚠ blank 102 frames, first at +267 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2100 | 2367 | 550 / 197 | ⚠ slow switch 2100 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1922 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1296 / 70 | ok |
| cold | cold-tab-me | tap  | 6x | None | None | 0 | 1753 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 600 | None | 667 |  / 546 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 600 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1833 | 2033 | 511 / 84 | ⚠ slow switch 1833 ms |
| cold | warm-tab-learn | tap  | 6x | 333 | None | 0 | 1178 / 74 | ⚠ slow first reaction 333 ms |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1141 / 61 | ok |
| cold | warm-tab-me | tap  | 6x | 167 | 167 | 600 | 1822 / 67 | ⚠ slow first reaction 167 ms |
| cold | warm-tab-read | tap  | 6x | 533 | None | 633 |  / 429 | ⚠ slow first reaction 533 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 4109 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 70 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 84 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 74 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 61 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 67 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
