# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **cold cold-start-1**: blank 289 frames, first at +100 ms
- **cold cold-start-2**: blank 286 frames, first at +0 ms
- **cold cold-tab-goals**: blank 380 frames, first at +2567 ms
- **cold cold-tab-me**: slow first reaction 767 ms
- **cold cold-tab-read**: slow first reaction 4000 ms
- **cold warm-tab-goals**: slow switch 1767 ms
- **cold warm-tab-me**: slow first reaction 733 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 12 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- **budget budget-start-first-screen**: FAIL, 5400 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-learn**: FAIL, 222 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-ranks**: FAIL, 315 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-me**: FAIL, 175 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-me**: FAIL, 125 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 100 |  /  | ⚠ blank 289 frames, first at +100 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 286 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 100 | 2567 |  /  | ⚠ blank 380 frames, first at +2567 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 41512 / 222 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 10522 / 315 | ok |
| cold | cold-tab-me | tap  | 6x | 767 | None | 867 | 2304 / 175 | ⚠ slow first reaction 767 ms |
| cold | cold-tab-read | tap  | 6x | 4000 | None | 4100 |  / 3299 | ⚠ slow first reaction 4000 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1767 | 3800 | 928 / 118 | ⚠ slow switch 1767 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1384 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1492 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 733 | None | 0 | 1609 / 125 | ⚠ slow first reaction 733 ms |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 1367 |  / 25 | ok |
| goals | goals-open | tap  | 6x | 0 | 100 | 2400 | 948 / 124 | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 2133 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1600 |  / 1349 | ⚠ blank 12 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [Widgets.update NativeUi.art LocalNotifications.cancel Widgets.status NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update NativeUi.art NativeUi.a] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 567 | 484 / 128 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 5577 /  | ⚠ nothing changed on screen |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 5400 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ⚠ FAIL: 222 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 315 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ⚠ FAIL: 175 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 118 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ⚠ FAIL: 125 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-13 20:07:49.905, startTime: 12-13 20:07:49.923, endTime: 12-13 20:07:50.085, durationMs: 181, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:12:45.019, startTime: 12-13 20:12:45.024, endTime: 12-13 20:12:45.125, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
