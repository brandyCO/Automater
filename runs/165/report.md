# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (35)

- **mediatheme appearance-light-same-place**: FAIL, light: #/s/1/1 -> undefined
- **decor room-open**: blank 109 frames, first at -100 ms
- decor room-place-wall: could not find ['Wall'] on screen
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- decor room-place-rug: could not find ['Rug'] on screen
- decor room-place-seat: could not find ['Seating'] on screen
- **builder builder-room**: blank 36 frames, first at -100 ms; slow switch 1100 ms
- **builder persona-Cheerful**: slow first reaction 533 ms
- **builder persona-Cheerful-scrolls**: FAIL, screen change after a swipe right after the tap: 0.5
- builder persona-Thoughtful: could not find ['Thoughtful'] on screen
- builder persona-Playful: could not find ['Playful'] on screen
- builder builder-wardrobe: could not find ['Wardrobe'] on screen
- **builder persona-path-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me/wardrobe","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["html.kit-full","html.kit-full","html.kit-full","html.kit-full","html.kit-full"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-persona-path.jpg)
- **builder persona-room**: blank 451 frames, first at +1633 ms; slow switch 1333 ms
- **builder persona-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me/room","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["html.kit-full","html.kit-full","html.kit-full","html.kit-full","html.kit-full"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-persona-goals.jpg)
- **builder persona-goals**: blank 183 frames, first at -100 ms; nothing changed on screen
- **builder persona-me**: blank 470 frames, first at -100 ms; nothing changed on screen
- **moments goals-before-moments-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-goals-before-moments.jpg)
- **moments goals-before-moments**: CRASH / app closed; blank 13 frames, first at -100 ms
- **moments duel-sheet**: slow switch 3567 ms
- **moments duel-quest-pages-goes**: FAIL, "pages" (pages): #/s/1/1 -> #/s/1/1 [NativeUi.art NativeUi.art Stage.saveOpening NativeUi.art NativeUi.art NativeUi.art]
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [Mushaf.arm Stage.barCheck Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 115 frames, first at +0 ms; slow switch 1867 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1300 ms
- moments medal-close: could not find ['Continue'] on screen
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: blank 46 frames, first at -100 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB ?? ?? BB BB BB ?? BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 1200 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ⚠ FAIL: light: #/s/1/1 -> undefined |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |
| decor | room-open | route #/me/room | 6x | 0 | 0 | 1167 | 58964 / 178 | ⚠ blank 109 frames, first at -100 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | not found on screen: Rug | | | | | | ⚠ |
| decor | room-place-seat | not found on screen: Seating | | | | | | ⚠ |
| builder | builder-room | route #/me/wardrobe | 6x | 0 | 1100 | 1433 | 1269 / 254 | ⚠ blank 36 frames, first at -100 ms; slow switch 1100 ms |
| builder | builder-open | tap Dress | 6x | 0 | 0 | 800 | 4219 / 2761 | ok |
| builder | builder-persona | tap  | 6x | 0 | None | 0 | 4002 /  | ok |
| builder | persona-Calm | tap  | 6x | 0 | None | 0 |  /  | ok |
| builder | persona-Calm-no-dim | check | | | | | | ok: brightness before 72.1, after the tap 74.9 |
| builder | persona-Calm-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 23.4 |
| builder | persona-Cheerful | tap  | 6x | 533 | None | 3033 | 4497 /  | ⚠ slow first reaction 533 ms |
| builder | persona-Cheerful-no-dim | check | | | | | | ok: brightness before 76.1, after the tap 77.3 |
| builder | persona-Cheerful-scrolls | check | | | | | | ⚠ FAIL: screen change after a swipe right after the tap: 0.5 |
| builder | persona-Thoughtful | not found on screen: Thoughtful | | | | | | ⚠ |
| builder | persona-Playful | not found on screen: Playful | | | | | | ⚠ |
| builder | builder-wardrobe | not found on screen: Wardrobe | | | | | | ⚠ |
| builder | builder-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| builder | persona-path-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me/wardrobe","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["html.kit-full","html.kit-full","html.kit-full","html.kit-full","html.kit-full"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-persona-path.jpg) |
| builder | persona-path | tap  | 6x | 0 | 0 | 667 | 2721 / 1368 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 1333 | 1633 | 1741 / 361 | ⚠ blank 451 frames, first at +1633 ms; slow switch 1333 ms |
| builder | persona-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me/room","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["html.kit-full","html.kit-full","html.kit-full","html.kit-full","html.kit-full"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-persona-goals.jpg) |
| builder | persona-goals | tap  | 6x | None | None | 0 |  /  | ⚠ blank 183 frames, first at -100 ms; nothing changed on screen |
| builder | persona-me | tap  | 6x | None | None | 0 |  /  | ⚠ blank 470 frames, first at -100 ms; nothing changed on screen |
| moments | goals-before-moments-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-goals-before-moments.jpg) |
| moments | goals-before-moments | tap  | 6x | 0 | 0 | 5667 |  /  | ⚠ CRASH / app closed; blank 13 frames, first at -100 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 3567 | 4200 | 7137 / 6389 | ⚠ slow switch 3567 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 0 |  / 23186 | ok |
| moments | duel-quest-pages-goes | check | | | | | | ⚠ FAIL: "pages" (pages): #/s/1/1 -> #/s/1/1 [NativeUi.art NativeUi.art Stage.saveOpening NativeUi.art NativeUi.art NativeUi.art] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 433 | 5459 / 656 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 0 |  / 2592 | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [Mushaf.arm Stage.barCheck Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 433 | 669 / 332 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 0 | 2854 / 687 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/1/1 -> #/learn [Stage.show Stage.move Mushaf.off NativeUi.update Mushaf.paper Stage.parts] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 433 | 1225 / 315 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2508 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 1867 | 3200 |  / 2849 | ⚠ blank 115 frames, first at +0 ms; slow switch 1867 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 |  / 540 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 0 | 0 |  / 2222 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1300 | 2633 |  / 1962 | ⚠ slow switch 1300 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 4800 |  / 370 | ok |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 0 | 4900 | 2234 / 1425 | ⚠ blank 46 frames, first at -100 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 433 | 3300 | 2772 / 2236 | ok |
| moments | chest-1-taps | tap  | 6x | 100 | None | 5900 | 8978 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5200 | 11342 / 413 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5933 | 24464 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 4100 /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 2.7 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## crashes.txt

```
moments/goals-before-moments
--------- beginning of crash
12-13 20:02:02.515  7115  7115 E AndroidRuntime: FATAL EXCEPTION: main
12-13 20:02:02.515  7115  7115 E AndroidRuntime: Process: com.brandyco.ayahstudio, PID: 7115
12-13 20:02:02.515  7115  7115 E AndroidRuntime: java.lang.NullPointerException: Attempt to invoke interface method 'void android.speech.IRecognitionService.checkRecognitionSupport(android.content.Intent, android.speech.IRecognitionSupportCallback)' on a null object reference
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.speech.SpeechRecognizer.handleCheckRecognitionSupport(SpeechRecognizer.java:636)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.speech.SpeechRecognizer.-$$Nest$mhandleCheckRecognitionSupport(Unknown Source:0)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.speech.SpeechRecognizer$1.handleMessage(SpeechRecognizer.java:211)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.os.Handler.dispatchMessage(Handler.java:106)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.os.Looper.loopOnce(Looper.java:201)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.os.Looper.loop(Looper.java:288)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at android.app.ActivityThread.main(ActivityThread.java:7924)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at java.lang.reflect.Method.invoke(Native Method)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at com.android.internal.os.RuntimeInit$MethodAndArgsCaller.run(RuntimeInit.java:548)
12-13 20:02:02.515  7115  7115 E AndroidRuntime: 	at com.android.internal.os.ZygoteInit.main(ZygoteInit.java:936)


```

## errors.txt

```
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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
cut 91px: Comes after 30 nights of the bedtime du’a
cut 91px: Comes in the first days of Dhul Hijjah
cut 91px: Comes in the last ten nights of Ramadan
cut 91px: Comes when you have read all 30 juz
cut 91px: Count 10,000 dhikr on the tasbih
cut 91px: Count 100,000 dhikr on the tasbih
cut 91px: Count 50,000 dhikr on the tasbih
cut 91px: Finish 10 surahs: read every page of each
cut 91px: Finish 60 surahs: read every page of each
cut 91px: Finish Surah Al-Kahf on 12 Fridays
cut 91px: Finish a week at #1 in the Fath Makkah league
cut 91px: Finish a week at #1 in your league, 5 times
cut 91px: Finish a week in your league’s top 3, 3 times
cut 91px: Hold 10 mushaf pages strong in Page memory
cut 91px: Hold 50 mushaf pages strong in Page memory
cut 91px: Keep 5 of the last ten nights' quests in Ramadan
cut 91px: Keep your flame lit 180 days in a row
cut 91px: Keep your flame lit 30 days in a row
cut 91px: Light all seven du'a lanterns on 7 days
cut 91px: Meet every weekly goal in 26 weeks
cut 91px: Reach the Al-Khandaq league
cut 91px: Read 2,000 pages (counted pages only)
cut 91px: Read 6,040 pages (counted pages only)
cut 91px: Say the morning or evening adhkar in full 100 times
cut 91px: Say the morning or evening adhkar in full 30 times
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-13 20:11:50.227, startTime: 12-13 20:11:50.239, endTime: 12-13 20:11:50.398, durationMs: 171, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:20:24.718, startTime: 12-13 20:20:24.718, endTime: 12-13 20:20:24.818, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:22:05.511, startTime: 12-13 20:22:05.512, endTime: 12-13 20:22:05.615, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:24:27.882, startTime: 12-13 20:24:27.882, endTime: 12-13 20:24:27.997, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:24:29.992, startTime: 12-13 20:24:29.998, endTime: 12-13 20:24:30.251, durationMs: 258, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:28:11.694, startTime: 12-13 20:28:11.694, endTime: 12-13 20:28:11.797, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
