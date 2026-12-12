# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **reader reader-bars-together-playing**: FAIL, listening: first tap toggles both: false; per shot top/bottom: AA AB ?A AB ?A
- **decor room-open**: blank 320 frames, first at +0 ms; slow switch 18733 ms
- decor room-place-wall: could not find ['Wall'] on screen
- **decor room-try-view-2**: recording unreadable
- **builder persona-Calm**: slow first reaction 867 ms; nothing changed on screen
- **builder persona-Cheerful**: slow first reaction 300 ms
- builder persona-Thoughtful: could not find ['Thoughtful'] on screen
- builder persona-Playful: could not find ['Playful'] on screen
- **builder persona-room**: blank 2 frames, first at +233 ms; dark flash at +233 ms
- **mushaf mushaf-tap-show**: slow switch 2833 ms
- mushaf back-to-recitation: could not find ['recitation', 'Back', 'Return', 'page'] on screen
- **offline offline-cold-start**: blank 119 frames, first at +67 ms
- **offline offline-tab-goals**: blank 7 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1800 ms
- **offline offline-tab-me**: slow first reaction 233 ms
- **offline offline-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 2500 ms
- **offline offline-news**: blank 6 frames, first at +100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB ?? ?? BB BB BB ?? BB |
| reader | reader-bars-together-playing | check | | | | | | ⚠ FAIL: listening: first tap toggles both: false; per shot top/bottom: AA AB ?A AB ?A |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 0 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| decor | room-open | route #/me/room | 6x | 0 | 18733 | 0 | 19834 / 18819 | ⚠ blank 320 frames, first at +0 ms; slow switch 18733 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | tap  | 6x | 0 | 0 | 900 | 1348 / 383 | ok |
| decor | room-place-floor-close | key KEYCODE_BACK | 6x | 0 | 133 | 467 | 942 /  | ok |
| decor | room-place-view | tap  | 6x | 0 | 0 | 400 | 861 / 239 | ok |
| decor | room-try-view-1 | tap  | 6x | 0 | None | 0 | 1077 /  | ok |
| decor | room-try-view-2 | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| decor | room-try-view-scrolled | tap  | 6x | 0 | None | 0 | 941 /  | ok |
| decor | room-place-view-close | key KEYCODE_BACK | 6x | 0 | 133 | 433 | 735 /  | ok |
| decor | room-place-rug | tap  | 6x | 0 | 0 | 200 | 873 / 398 | ok |
| decor | room-place-rug-close | key KEYCODE_BACK | 6x | 0 | 133 | 600 | 1078 /  | ok |
| decor | room-place-seat | tap  | 6x | 0 | 0 | 367 | 1216 / 435 | ok |
| decor | room-place-seat-close | key KEYCODE_BACK | 6x | 0 | 200 | 500 | 625 /  | ok |
| builder | builder-room | route #/me/wardrobe | 6x | 0 | 0 | 1033 | 564 / 168 | ok |
| builder | builder-open | tap Dress | 6x | 0 | 0 | 400 | 2655 / 1862 | ok |
| builder | builder-persona | tap  | 6x | 0 | None | 0 | 1004 /  | ok |
| builder | persona-Calm | tap  | 6x | 867 | None | 0 |  /  | ⚠ slow first reaction 867 ms; nothing changed on screen |
| builder | persona-Calm-no-dim | check | | | | | | ok: brightness before 72.8, after the tap 75.3 |
| builder | persona-Calm-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 21.2 |
| builder | persona-Cheerful | tap  | 6x | 300 | None | 1867 | 2456 /  | ⚠ slow first reaction 300 ms |
| builder | persona-Cheerful-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 76.5 |
| builder | persona-Cheerful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 20.8 |
| builder | persona-Thoughtful | not found on screen: Thoughtful | | | | | | ⚠ |
| builder | persona-Playful | not found on screen: Playful | | | | | | ⚠ |
| builder | builder-wardrobe | tap  | 6x | 0 | None | 0 | 2439 /  | ok |
| builder | builder-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| builder | persona-path | tap  | 6x | 0 | 67 | 433 | 2370 / 720 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 0 | 500 | 1948 / 1025 | ⚠ blank 2 frames, first at +233 ms; dark flash at +233 ms |
| builder | persona-goals | tap  | 6x | 0 | 0 | 400 | 1433 / 1157 | ok |
| builder | persona-me | tap  | 6x | 0 | 0 | 0 | 1913 /  | ok |
| mushaf | mushaf-open | route #/s/2 | 6x | 0 | 0 | 1967 |  / 649 | ok |
| mushaf | mushaf-play | hook qa:play | 6x | 0 | None | 133 |  / 1951 | ok |
| mushaf | mushaf-tap-hide | tap  | 6x | 0 | None | 0 |  /  | ok |
| mushaf | mushaf-tap-show | tap  | 6x | 0 | 2833 | 200 |  /  | ⚠ slow switch 2833 ms |
| mushaf | player-away-goals | tap  | 6x | 0 | 0 | 5933 | 8318 / 7496 | ok |
| mushaf | back-to-recitation | not found on screen: recitation, Back, Return, page | | | | | | ⚠ |
| mushaf | media-play-with-character | hook qa:play | 6x | 0 | None | 33 |  / 2121 | ok |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5300 |  /  | ⚠ blank 119 frames, first at +67 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 1800 | 2067 | 2658 / 2240 | ⚠ blank 7 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1800 ms |
| offline | offline-tab-learn | tap  | 6x | 0 | 0 | 0 | 1332 / 595 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 200 | 1587 / 915 | ok |
| offline | offline-tab-me | tap  | 6x | 233 | None | 500 | 1478 / 666 | ⚠ slow first reaction 233 ms |
| offline | offline-tab-read | tap  | 6x | 2500 | None | 2567 |  / 2173 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 2500 ms |
| offline | offline-news | route #/news | 6x | 0 | None | 800 | 355 / 181 | ⚠ blank 6 frames, first at +100 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 67 | 1700 | 1340 / 295 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 233 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Alafasy ▾
cut 50px: ✦ Shop
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 78px: Al-Baqara · 2:2
cut 78px: Al-Baqara · 2:3
cut 78px: Al-Baqara · 2:4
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

## Vibrations asked for by the app (35 in dumpsys vibrator_manager)

```
createTime: 12-12 08:20:37.235, startTime: 12-12 08:20:37.253, endTime: 12-12 08:20:37.382, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:25:02.573, startTime: 12-12 08:25:02.576, endTime: 12-12 08:25:02.707, durationMs: 134, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:25:03.059, startTime: 12-12 08:25:03.060, endTime: 12-12 08:25:03.160, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:25:06.166, startTime: 12-12 08:25:06.167, endTime: 12-12 08:25:06.269, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:25:06.808, startTime: 12-12 08:25:06.808, endTime: 12-12 08:25:06.922, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:25:23.172, startTime: 12-12 08:25:23.172, endTime: 12-12 08:25:23.276, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:26:13.004, startTime: 12-12 08:26:13.006, endTime: 12-12 08:26:13.124, durationMs: 120, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:26:31.481, startTime: 12-12 08:26:31.481, endTime: 12-12 08:26:31.582, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:26:47.118, startTime: 12-12 08:26:47.118, endTime: 12-12 08:26:47.219, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:27:05.951, startTime: 12-12 08:27:05.951, endTime: 12-12 08:27:06.052, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:27:21.904, startTime: 12-12 08:27:21.904, endTime: 12-12 08:27:22.005, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:27:39.993, startTime: 12-12 08:27:39.994, endTime: 12-12 08:27:40.095, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:03.009, startTime: 12-12 08:28:03.009, endTime: 12-12 08:28:03.110, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:50.634, startTime: 12-12 08:28:50.634, endTime: 12-12 08:28:50.736, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:25.042, startTime: 12-12 08:30:25.044, endTime: 12-12 08:30:25.149, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:26.097, startTime: 12-12 08:30:26.098, endTime: 12-12 08:30:26.197, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:26.335, startTime: 12-12 08:30:26.335, endTime: 12-12 08:30:26.436, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:32:02.012, startTime: 12-12 08:32:02.021, endTime: 12-12 08:32:02.128, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:32:31.387, startTime: 12-12 08:32:31.388, endTime: 12-12 08:32:31.488, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:33:34.116, startTime: 12-12 08:33:34.117, endTime: 12-12 08:33:34.217, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:34:06.843, startTime: 12-12 08:34:06.844, endTime: 12-12 08:34:06.946, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:34:07.556, startTime: 12-12 08:34:07.557, endTime: 12-12 08:34:07.657, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:34:07.798, startTime: 12-12 08:34:07.805, endTime: 12-12 08:34:07.907, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:35:28.555, startTime: 12-12 08:35:28.556, endTime: 12-12 08:35:28.657, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:35:30.578, startTime: 12-12 08:35:30.579, endTime: 12-12 08:35:30.681, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:35:30.691, startTime: 12-12 08:35:30.693, endTime: 12-12 08:35:30.796, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:35:32.855, startTime: 12-12 08:35:32.855, endTime: 12-12 08:35:32.962, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:35:33.188, startTime: 12-12 08:35:33.188, endTime: 12-12 08:35:33.289, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:22.467, startTime: 12-12 08:36:22.469, endTime: 12-12 08:36:22.570, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:23.308, startTime: 12-12 08:36:23.310, endTime: 12-12 08:36:23.411, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:23.605, startTime: 12-12 08:36:23.605, endTime: 12-12 08:36:23.708, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:23.814, startTime: 12-12 08:36:23.815, endTime: 12-12 08:36:23.916, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:24.144, startTime: 12-12 08:36:24.144, endTime: 12-12 08:36:24.245, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:24.464, startTime: 12-12 08:36:24.464, endTime: 12-12 08:36:24.565, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:36:24.902, startTime: 12-12 08:36:24.903, endTime: 12-12 08:36:25.003, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
