# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (29)

- **cold cold-start-1**: blank 190 frames, first at +0 ms
- **cold cold-start-2**: blank 200 frames, first at +0 ms
- **cold cold-tab-goals**: slow switch 2933 ms
- **cold cold-tab-me**: slow switch 567 ms
- **cold warm-tab-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-goals.jpg)
- **cold warm-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-learn.jpg)
- **cold warm-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-ranks.jpg)
- **back back-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-back-goals.jpg)
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/me
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-back-pushed-from.jpg)
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: recording unreadable
- **back back-pushed-back**: blank 9 frames, first at +233 ms; slow switch 533 ms
- **back back-pushed-back-relaunch**: blank 20 frames, first at +2500 ms; slow switch 2367 ms
- **back back-pushed**: FAIL, Me -> streak screen -> back -> LEFT THE APP
- **back back-from-ranks-open**: blank 3 frames, first at -100 ms
- **back back-from-ranks**: blank 10 frames, first at +0 ms
- **back back-from-me-open**: slow switch 2100 ms
- **back back-from-me**: blank 9 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 1900 ms
- **back back-from-goals-open**: slow switch 2067 ms
- **back back-switch-goals**: slow switch 1967 ms
- **back back-switch-me**: slow first reaction 400 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **x12 x12-cold-start**: blank 209 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 32 frames, first at +2100 ms; slow switch 3167 ms
- **x12 x12-tab-read**: slow first reaction 1567 ms
- **budget budget-start-first-screen**: FAIL, 4942 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 190 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 200 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2933 | 4100 | 1630 / 33 | ⚠ slow switch 2933 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2549 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1941 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 567 | 5933 | 2888 / 1 | ⚠ slow switch 567 ms |
| cold | cold-tab-read | tap  | 6x | 0 | None | 5900 |  /  | ok |
| cold | warm-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-goals.jpg) |
| cold | warm-tab-goals | tap  | 6x | 0 | None | 5533 |  /  | ok |
| cold | warm-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-learn.jpg) |
| cold | warm-tab-learn | tap  | 6x | 0 | None | 5600 |  /  | ok |
| cold | warm-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-warm-tab-ranks.jpg) |
| cold | warm-tab-ranks | tap  | 6x | 0 | None | 5867 |  /  | ok |
| cold | warm-tab-me | tap  | 6x | 0 | None | 5500 |  /  | ok |
| cold | warm-tab-read | tap  | 6x | 0 | None | 5433 |  /  | ok |
| back | back-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me","rects":1},{"cls (bar-probe.txt, shots/probe-back-goals.jpg) |
| back | back-goals | tap  | 6x | 0 | None | 5900 |  /  | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | None | 5633 | 2711 / 1042 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | None | 5833 | 2032 /  | ok |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/me |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-back-pushed-from.jpg) |
| back | back-pushed-from | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 533 | 533 |  /  | ⚠ blank 9 frames, first at +233 ms; slow switch 533 ms |
| back | back-pushed-back-relaunch | tap  | 6x | 0 | 2367 | 3167 | 1659 / 566 | ⚠ blank 20 frames, first at +2500 ms; slow switch 2367 ms |
| back | back-pushed | check | | | | | | ⚠ FAIL: Me -> streak screen -> back -> LEFT THE APP |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1238 / 93 | ⚠ blank 3 frames, first at -100 ms |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 967 | 1739 / 42 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2100 | 3633 | 1586 / 110 | ⚠ slow switch 2100 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1800 |  / 858 | ⚠ blank 9 frames, first at +0 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1900 | 2233 | 792 / 94 | ⚠ slow switch 1900 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1033 |  / 1 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2067 | 2167 | 943 / 120 | ⚠ slow switch 2067 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 700 |  / 200 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1967 | 2233 | 877 / 115 | ⚠ slow switch 1967 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1114 / 1 | ok |
| back | back-switch-me | tap  | 6x | 400 | None | 533 | 1670 / 1 | ⚠ slow first reaction 400 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1687 / 9 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1327 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1233 |  / 379 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{60d4ca2 u0 android/com.android.internal.app.ChooserActivity}
  mCurrentFocus=Window{7c9168 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{60d4ca2 u0 android/com.android.internal.app.ChooserActivity}
  mCurrentFocus=Window{65d1245 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 0 |  /  | ⚠ blank 209 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 3167 | 3533 | 2623 / 1117 | ⚠ blank 32 frames, first at +2100 ms; slow switch 3167 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 1112 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1582 / 79 | ok |
| x12 | x12-tab-me | tap  | 12x | None | None | 0 | 2238 / 1 | ok |
| x12 | x12-tab-read | tap  | 12x | 1567 | None | 1667 |  / 1026 | ⚠ slow first reaction 1567 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 133 | 600 | 2311 / 1638 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4942 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-sheet-close: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-25 19:59:38.663, startTime: 12-25 19:59:38.669, endTime: 12-25 19:59:38.823, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 19:59:41.198, startTime: 12-25 19:59:41.198, endTime: 12-25 19:59:41.310, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 20:16:40.320, startTime: 12-25 20:16:40.323, endTime: 12-25 20:16:40.429, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
