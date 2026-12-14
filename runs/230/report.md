# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **cold cold-start-1**: blank 108 frames, first at +67 ms
- **cold cold-start-2**: blank 110 frames, first at +233 ms
- **cold cold-tab-goals**: blank 9 frames, first at +2000 ms; slow switch 2300 ms
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold cold-tab-read**: slow first reaction 333 ms
- **cold warm-tab-me**: slow first reaction 867 ms
- **cold warm-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 633 ms
- **budget budget-screen-cold-tab-ranks**: FAIL, 168 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4733 |  /  | ⚠ blank 108 frames, first at +67 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5900 |  /  | ⚠ blank 110 frames, first at +233 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2300 | 2533 | 1786 / 87 | ⚠ blank 9 frames, first at +2000 ms; slow switch 2300 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2155 / 64 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1448 / 168 | ok |
| cold | rw-league-first | check | | | | | | ok: league shown 3572 ms, moment 15859 ms |
| cold | rw-moment-played | check | | | | | | ok: "moved up" moment at 15859 ms (12287 ms after the league) |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 67 | 10146 /  | ok |
| cold | cold-tab-read | tap  | 6x | 333 | None | 500 |  / 629 | ⚠ slow first reaction 333 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 267 | 2300 | 821 / 141 | ok |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1013 / 79 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 842 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 867 | None | 867 | 1119 / 1 | ⚠ slow first reaction 867 ms |
| cold | warm-tab-read | tap  | 6x | 633 | None | 700 | 1182 / 1 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 633 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 2587 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 64 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 168 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 141 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 79 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-14 13:17:34.837, startTime: 12-14 13:17:34.848, endTime: 12-14 13:17:35.000, durationMs: 163, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:17:36.651, startTime: 12-14 13:17:36.652, endTime: 12-14 13:17:36.755, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 13:17:37.239, startTime: 12-14 13:17:37.241, endTime: 12-14 13:17:37.420, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
