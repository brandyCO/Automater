# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **decor room-open**: blank 49 frames, first at +0 ms; slow switch 1633 ms
- decor room-place-wall: could not find ['Wall'] on screen
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- decor room-place-seat: could not find ['Seating'] on screen
- **builder persona-Calm**: nothing changed on screen
- builder persona-Thoughtful: could not find ['Thoughtful'] on screen
- builder persona-Playful: could not find ['Playful'] on screen
- builder builder-wardrobe: could not find ['Wardrobe'] on screen
- **builder persona-room**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **builder persona-me**: slow first reaction 400 ms
- **moments goals-before-moments-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-goals-before-moments.jpg)
- **moments goals-before-moments**: slow switch 1800 ms
- **moments duel-quest-found**: FAIL, no quest rows read on this screen
- **moments streak-moment**: blank 35 frames, first at +0 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1700 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: slow switch 3633 ms
- **moments goals-before-chests**: blank 11 frames, first at +2067 ms; slow switch 533 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB BB BB AA BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 0 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| decor | room-open | route #/me/room | 6x | 0 | 1633 | 2200 | 2009 / 1705 | ⚠ blank 49 frames, first at +0 ms; slow switch 1633 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | tap  | 6x | 0 | 467 | 767 | 900 / 388 | ok |
| decor | room-place-rug-close | key KEYCODE_BACK | 6x | 0 | 300 | 500 | 767 /  | ok |
| decor | room-place-seat | not found on screen: Seating | | | | | | ⚠ |
| builder | builder-room | route #/me/wardrobe | 6x | 0 | 0 | 1300 | 945 / 294 | ok |
| builder | builder-open | tap Dress | 6x | 0 | 0 | 1367 | 3205 / 2070 | ok |
| builder | builder-persona | tap  | 6x | 0 | None | 0 | 7046 /  | ok |
| builder | persona-Calm | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| builder | persona-Calm-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 75.3 |
| builder | persona-Calm-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 24.2 |
| builder | persona-Cheerful | tap  | 6x | 0 | None | 0 | 2578 /  | ok |
| builder | persona-Cheerful-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 76.5 |
| builder | persona-Cheerful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 19.5 |
| builder | persona-Thoughtful | not found on screen: Thoughtful | | | | | | ⚠ |
| builder | persona-Playful | not found on screen: Playful | | | | | | ⚠ |
| builder | builder-wardrobe | not found on screen: Wardrobe | | | | | | ⚠ |
| builder | builder-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| builder | persona-path | tap  | 6x | 0 | 0 | 4833 | 1878 / 141 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 0 | 533 | 1040 / 524 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| builder | persona-goals | tap  | 6x | 0 | 0 | 2800 | 1157 / 1 | ok |
| builder | persona-me | tap  | 6x | 400 | None | 400 | 1459 / 1 | ⚠ slow first reaction 400 ms |
| moments | goals-before-moments-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-goals-before-moments.jpg) |
| moments | goals-before-moments | tap  | 6x | 0 | 1800 | 2400 | 4115 / 160 | ⚠ slow switch 1800 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 0 | 1400 | 18726 /  | ok |
| moments | duel-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 57246 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 733 | 3409 /  | ⚠ blank 35 frames, first at +0 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 | 28711 / 697 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 0 | 26271 / 7862 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1700 | 2600 | 10326 / 1925 | ⚠ slow switch 1700 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 3633 | 5800 | 8273 / 544 | ⚠ slow switch 3633 ms |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 | 5780 /  | ok |
| moments | goals-before-chests | tap  | 6x | 0 | 533 | 2433 | 777 / 76 | ⚠ blank 11 frames, first at +2067 ms; slow switch 533 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 300 | 1667 | 18141 / 14746 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5300 | 19217 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 4433 | 15379 / 320 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5767 | 19193 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 167 | 3864 /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-fps-moments | check | | | | | | ok: 3.9 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/persona-me: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/persona-me: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
cut 50px: ✦ Shop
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

## Vibrations asked for by the app (9 in dumpsys vibrator_manager)

```
createTime: 12-13 23:00:45.208, startTime: 12-13 23:00:45.231, endTime: 12-13 23:00:45.276, durationMs: 68, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:00:45.253, startTime: 12-13 23:00:45.289, endTime: 12-13 23:00:45.465, durationMs: 212, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:00:50.763, startTime: 12-13 23:00:50.769, endTime: 12-13 23:00:50.886, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:01:42.345, startTime: 12-13 23:01:42.346, endTime: 12-13 23:01:42.447, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:02:23.512, startTime: 12-13 23:02:23.512, endTime: 12-13 23:02:23.615, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:04:16.959, startTime: 12-13 23:04:16.960, endTime: 12-13 23:04:17.060, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:07:15.334, startTime: 12-13 23:07:15.335, endTime: 12-13 23:07:15.435, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:07:16.372, startTime: 12-13 23:07:16.373, endTime: 12-13 23:07:16.476, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 23:07:16.884, startTime: 12-13 23:07:16.884, endTime: 12-13 23:07:16.985, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
