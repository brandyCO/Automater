# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **cold cold-start-1**: blank 225 frames, first at +100 ms
- **cold cold-start-2**: blank 274 frames, first at +0 ms
- **cold cold-tab-goals**: blank 35 frames, first at +3300 ms; slow first reaction 967 ms; slow switch 3133 ms
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm","dialogs":[],"nav":"tabbar","at702":["html.calm","html.calm","html.calm","html.calm","html.calm"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"sc (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold warm-tab-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm","dialogs":[],"nav":"tabbar","at702":["html.calm","html.calm","html.calm","html.calm","html.calm"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"sc (bar-probe.txt, shots/probe-warm-tab-goals.jpg)
- **cold warm-tab-me**: slow first reaction 3867 ms
- **cold warm-tab-read**: slow first reaction 1800 ms
- **budget budget-start-first-screen**: FAIL, 7122 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-ranks**: FAIL, 152 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 100 |  /  | ⚠ blank 225 frames, first at +100 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 274 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 967 | 3133 | 4967 | 2691 / 1546 | ⚠ blank 35 frames, first at +3300 ms; slow first reaction 967 ms; slow switch 3133 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2266 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 3190 / 152 | ok |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm","dialogs":[],"nav":"tabbar","at702":["html.calm","html.calm","html.calm","html.calm","html.calm"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"sc (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | 0 | None | 5967 | 7619 /  | ok |
| cold | cold-tab-read | tap  | 6x | 0 | None | 5100 | 8443 /  | ok |
| cold | warm-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm","dialogs":[],"nav":"tabbar","at702":["html.calm","html.calm","html.calm","html.calm","html.calm"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"sc (bar-probe.txt, shots/probe-warm-tab-goals.jpg) |
| cold | warm-tab-goals-cover-reveal-0 | tap  | 6x | 0 | 133 | 133 | 5292 /  | ok |
| cold | warm-tab-goals | tap  | 6x | 0 | None | 5200 | 9547 /  | ok |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 2313 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2174 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 3867 | None | 3867 | 3118 / 1 | ⚠ slow first reaction 3867 ms |
| cold | warm-tab-read | tap  | 6x | 1800 | None | 1933 |  / 704 | ⚠ slow first reaction 1800 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 7122 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 152 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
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

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-27 02:45:00.175, startTime: 12-27 02:45:00.256, endTime: 12-27 02:45:00.414, durationMs: 238, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-27 02:45:02.004, startTime: 12-27 02:45:02.005, endTime: 12-27 02:45:02.107, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
