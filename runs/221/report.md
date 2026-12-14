# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **cold cold-start-1**: blank 279 frames, first at +233 ms
- **cold cold-start-2**: blank 280 frames, first at +0 ms
- **cold cold-tab-goals**: slow first reaction 500 ms; slow switch 2500 ms
- **cold cold-tab-ranks**: blank 166 frames, first at -100 ms; slow first reaction 6067 ms; slow switch 9233 ms
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold cold-tab-read**: slow first reaction 2300 ms
- **cold warm-tab-goals**: slow switch 1667 ms
- **cold warm-tab-ranks**: blank 3 frames, first at +0 ms; dark flash at +0 ms
- **cold warm-tab-me**: slow first reaction 433 ms
- **cold warm-tab-read**: slow first reaction 1067 ms
- **budget budget-screen-cold-tab-ranks**: FAIL, 8461 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-goals**: FAIL, 208 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 233 |  /  | ⚠ blank 279 frames, first at +233 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 133 |  /  | ⚠ blank 280 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 500 | 2500 | 2833 | 3491 / 324 | ⚠ slow first reaction 500 ms; slow switch 2500 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2721 / 71 | ok |
| cold | cold-tab-ranks | tap  | 6x | 6067 | 9233 | 0 | 16057 / 8461 | ⚠ blank 166 frames, first at -100 ms; slow first reaction 6067 ms; slow switch 9233 ms |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 0 | 3457 /  | ok |
| cold | cold-tab-read | tap  | 6x | 2300 | None | 2367 |  / 2020 | ⚠ slow first reaction 2300 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1667 | 2300 | 681 / 208 | ⚠ slow switch 1667 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1478 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 100 | 1597 / 1 | ⚠ blank 3 frames, first at +0 ms; dark flash at +0 ms |
| cold | warm-tab-me | tap  | 6x | 433 | None | 433 | 1092 / 1 | ⚠ slow first reaction 433 ms |
| cold | warm-tab-read | tap  | 6x | 1067 | None | 1133 |  / 20 | ⚠ slow first reaction 1067 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3856 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 71 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 8461 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ⚠ FAIL: 208 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-14 11:43:31.710, startTime: 12-14 11:43:31.713, endTime: 12-14 11:43:31.907, durationMs: 197, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:43:36.830, startTime: 12-14 11:43:36.831, endTime: 12-14 11:43:36.935, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
