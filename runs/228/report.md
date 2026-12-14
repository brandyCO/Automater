# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **cold cold-start-1**: blank 298 frames, first at +333 ms
- **cold cold-start-2**: blank 305 frames, first at +0 ms
- **cold cold-tab-goals**: blank 93 frames, first at +6000 ms; slow first reaction 3233 ms; slow switch 9100 ms
- **cold cold-tab-learn**: blank 254 frames, first at -100 ms
- **cold cold-tab-ranks**: blank 359 frames, first at -100 ms; slow first reaction 12767 ms
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold cold-tab-read**: slow first reaction 7467 ms
- **cold warm-tab-read**: slow first reaction 2767 ms
- **ranks ranks-open**: slow switch 2133 ms
- ranks ranks-tab-friends: could not find ['Friends'] on screen
- ranks ranks-tab-global: could not find ['Global', 'World', 'All'] on screen
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-tab-league: could not find ['League', 'Week', 'Weekly'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow first reaction 933 ms; slow switch 6267 ms
- me me-room: could not find ['Room', 'room'] on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **budget budget-start-first-screen**: FAIL, 6375 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-ranks**: FAIL, 13228 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 298 frames, first at +333 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 305 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 3233 | 9100 | 5433 | 5572 / 4120 | ⚠ blank 93 frames, first at +6000 ms; slow first reaction 3233 ms; slow switch 9100 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 23920 /  | ⚠ blank 254 frames, first at -100 ms |
| cold | cold-tab-ranks | tap  | 6x | 12767 | None | 0 |  / 13228 | ⚠ blank 359 frames, first at -100 ms; slow first reaction 12767 ms |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 700 | 16183 /  | ok |
| cold | cold-tab-read | tap  | 6x | 7467 | None | 0 |  / 4720 | ⚠ slow first reaction 7467 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 100 | 2433 | 1700 / 187 | ok |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 2523 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2317 / 7 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 733 | 3027 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 2767 | None | 2900 |  / 1237 | ⚠ slow first reaction 2767 ms |
| ranks | ranks-open | tap  | 6x | 0 | 2133 | 2600 | 1441 / 107 | ⚠ slow switch 2133 ms |
| ranks | ranks-tab-friends | not found on screen: Friends | | | | | | ⚠ |
| ranks | ranks-tab-global | not found on screen: Global, World, All | | | | | | ⚠ |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | not found on screen: League, Week, Weekly | | | | | | ⚠ |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  / 1445 | ok |
| me | me-open | tap  | 6x | 933 | 6267 | 933 | 3377 / 1 | ⚠ slow first reaction 933 ms; slow switch 6267 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 6375 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 13228 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 187 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 7 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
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
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-14 12:11:20.687, startTime: 12-14 12:11:20.697, endTime: 12-14 12:11:20.827, durationMs: 140, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:11:24.254, startTime: 12-14 12:11:24.269, endTime: 12-14 12:11:24.378, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:11:31.870, startTime: 12-14 12:11:31.886, endTime: 12-14 12:11:32.123, durationMs: 253, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:11:32.716, startTime: 12-14 12:11:32.717, endTime: 12-14 12:11:32.819, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
