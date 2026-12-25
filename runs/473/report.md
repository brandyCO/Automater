# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (41)

- **cold cold-start-1**: blank 192 frames, first at +0 ms
- **cold cold-start-2**: blank 207 frames, first at +0 ms
- **cold cold-tab-goals**: blank 46 frames, first at +2700 ms; slow switch 4233 ms
- **cold cold-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-cold-tab-me.jpg)
- **cold warm-tab-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-goals.jpg)
- **cold warm-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-learn.jpg)
- **cold warm-tab-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-me.jpg)
- **goals goals-open-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-goals-open.jpg)
- **goals goals-top-read**: slow switch 20400 ms
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-open-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-ranks-open.jpg)
- **ranks ranks-open**: slow first reaction 933 ms; slow switch 10733 ms
- ranks ranks-tab-friends: could not find ['Friends'] on screen
- ranks ranks-tab-global: could not find ['Global', 'World', 'All'] on screen
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-tab-league: could not find ['League', 'Week', 'Weekly'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 98 frames, first at +0 ms
- **me me-open**: slow first reaction 1267 ms; slow switch 1267 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 22 frames, first at +0 ms
- **me me-room-back**: blank 3 frames, first at -100 ms
- **me me-open-w**: slow first reaction 2433 ms
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 30 frames, first at +433 ms; slow switch 1433 ms
- **news news-open**: blank 36 frames, first at +67 ms; slow switch 1500 ms
- **news notifications-open**: blank 28 frames, first at +267 ms
- **news notifications-back**: slow switch 733 ms
- **news notifications-cold**: blank 144 frames, first at +0 ms; slow switch 2000 ms
- **news news-cold**: blank 19 frames, first at +367 ms; slow switch 1000 ms
- **back back-sheet-open**: slow switch 1867 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-from-ranks-home**: FAIL, ranks + back -> #/goals (expected the home tab)
- **back back-from-me-home**: FAIL, me + back -> #/goals (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/goals (expected the home tab)
- **back back-from-goals-home**: FAIL, goals + back -> #/goals (expected the home tab)
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/goals
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **offline offline-cold-start**: blank 183 frames, first at +0 ms
- **budget budget-start-first-screen**: FAIL, 5151 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-cold-tab-ranks**: FAIL, 809 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 133 |  /  | ⚠ blank 192 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 207 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 4233 | 5733 | 2686 / 1724 | ⚠ blank 46 frames, first at +2700 ms; slow switch 4233 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 4790 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 3932 / 809 | ok |
| cold | cold-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-cold-tab-me.jpg) |
| cold | cold-tab-me | tap  | 6x | 0 | None | 5500 | 9871 /  | ok |
| cold | cold-tab-read | tap  | 6x | 0 | None | 5267 | 2106 /  | ok |
| cold | warm-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-goals.jpg) |
| cold | warm-tab-goals | tap  | 6x | 0 | None | 5700 | 2301 /  | ok |
| cold | warm-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-learn.jpg) |
| cold | warm-tab-learn | tap  | 6x | 0 | None | 5800 | 2385 /  | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | None | 5867 | 2038 /  | ok |
| cold | warm-tab-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-warm-tab-me.jpg) |
| cold | warm-tab-me | tap  | 6x | 0 | None | 5333 | 9712 /  | ok |
| cold | warm-tab-read | tap  | 6x | 0 | None | 5467 | 2714 /  | ok |
| goals | goals-open-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-goals-open.jpg) |
| goals | goals-open | tap  | 6x | 0 | None | 5533 | 12285 /  | ok |
| goals | goals-top-read | route #/goals | 6x | 0 | 20400 | 5267 | 4306 / 205 | ⚠ slow switch 20400 ms |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 5213 /  | ⚠ nothing changed on screen |
| ranks | ranks-open-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-ranks-open.jpg) |
| ranks | ranks-open | tap  | 6x | 933 | 10733 | 1200 | 14083 /  | ⚠ slow first reaction 933 ms; slow switch 10733 ms |
| ranks | ranks-tab-friends | not found on screen: Friends | | | | | | ⚠ |
| ranks | ranks-tab-global | not found on screen: Global, World, All | | | | | | ⚠ |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | not found on screen: League, Week, Weekly | | | | | | ⚠ |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 3267 | 9686 /  | ⚠ blank 98 frames, first at +0 ms |
| me | me-open | tap  | 6x | 1267 | 1267 | 1267 |  /  | ⚠ slow first reaction 1267 ms; slow switch 1267 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | 0 | 0 | 1516 / 449 | ⚠ blank 22 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 | 1082 / 329 | ⚠ blank 3 frames, first at -100 ms |
| me | me-open-w | tap  | 6x | 2433 | None | 2433 | 2914 / 1 | ⚠ slow first reaction 2433 ms |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 1433 | 2267 | 1937 / 1257 | ⚠ blank 30 frames, first at +433 ms; slow switch 1433 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 859 / 251 | ok |
| news | news-open | route #/news | 6x | 0 | 1500 | 2267 | 1861 / 970 | ⚠ blank 36 frames, first at +67 ms; slow switch 1500 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 133 | 1967 | 2509 / 2240 | ⚠ blank 28 frames, first at +267 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 733 | 2067 | 1401 / 493 | ⚠ slow switch 733 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 2000 | 2433 | 3242 / 2279 | ⚠ blank 144 frames, first at +0 ms; slow switch 2000 ms |
| news | news-cold | route #/news | 6x | 0 | 1000 | 1733 | 2391 / 1477 | ⚠ blank 19 frames, first at +367 ms; slow switch 1000 ms |
| back | back-goals | tap  | 6x | 0 | 0 | 2433 | 17076 /  | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1867 | 1867 | 3658 / 1033 | ⚠ slow switch 1867 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 133 | 1000 | 4254 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/goals (expected the home tab) |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/goals (expected the home tab) |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/goals (expected the home tab) |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/goals (expected the home tab) |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/goals |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{ba60e9e u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{f372397 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{ba60e9e u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{49b169e u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 167 |  /  | ⚠ blank 183 frames, first at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 5151 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 809 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
goals/goals-top-read: [error] Object
goals/goals-top-read: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-25 05:21:29.302, startTime: 12-25 05:21:29.306, endTime: 12-25 05:21:29.432, durationMs: 129, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:21:31.732, startTime: 12-25 05:21:31.787, endTime: 12-25 05:21:31.898, durationMs: 166, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 05:47:53.498, startTime: 12-25 05:47:53.499, endTime: 12-25 05:47:53.615, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
