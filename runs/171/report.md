# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **cold cold-start-1**: blank 283 frames, first at +0 ms
- **cold cold-start-2**: blank 294 frames, first at +0 ms
- **cold cold-tab-goals**: blank 121 frames, first at +0 ms
- **cold cold-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar calm","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-learn.jpg)
- **cold cold-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-ranks.jpg)
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold cold-tab-me**: nothing changed on screen
- **cold cold-tab-read**: nothing changed on screen
- **cold warm-tab-goals**: nothing changed on screen
- **cold warm-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-learn.jpg)
- **cold warm-tab-learn**: nothing changed on screen
- **cold warm-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-ranks.jpg)
- **cold warm-tab-ranks**: nothing changed on screen
- **cold warm-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-me.jpg)
- **cold warm-tab-me**: nothing changed on screen
- **cold warm-tab-read**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 133 |  /  | ⚠ blank 283 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 300 |  /  | ⚠ blank 294 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 0 | 4033 | 4841 / 4415 | ⚠ blank 121 frames, first at +0 ms |
| cold | cold-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar calm","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-learn.jpg) |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 967 | 38994 /  | ok |
| cold | cold-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-ranks.jpg) |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 3030 /  | ok |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | None | None | 0 | 2486 /  | ⚠ nothing changed on screen |
| cold | cold-tab-read | tap  | 6x | None | None | 0 | 5110 /  | ⚠ nothing changed on screen |
| cold | warm-tab-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-learn.jpg) |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-ranks.jpg) |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-warm-tab-me.jpg) |
| cold | warm-tab-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-read | tap  | 6x | None | None | 0 | 1629 /  | ⚠ nothing changed on screen |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3480 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-13 21:30:41.773, startTime: 12-13 21:30:41.792, endTime: 12-13 21:30:41.958, durationMs: 185, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:31:27.984, startTime: 12-13 21:31:27.987, endTime: 12-13 21:31:28.106, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:31:30.408, startTime: 12-13 21:31:30.408, endTime: 12-13 21:31:30.511, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:31:30.981, startTime: 12-13 21:31:30.985, endTime: 12-13 21:31:31.093, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
