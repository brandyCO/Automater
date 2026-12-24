# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **shop me-open-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-me-open-2.jpg)
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-back-button**: blank 23 frames, first at +0 ms
- **news news-open**: blank 7 frames, first at +200 ms; dark flash at +200 ms
- **news notifications-open**: blank 17 frames, first at +700 ms
- **news notifications-cold**: blank 26 frames, first at +0 ms
- **welcome welcome-goals**: nothing changed on screen
- **welcome welcome-back**: blank 2 frames, first at +0 ms
- **decor room-open**: blank 28 frames, first at +0 ms; slow switch 933 ms
- **decor room-place-wall-close**: blank 8 frames, first at +267 ms
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- decor room-place-rug: could not find ['Rug'] on screen
- decor room-place-seat: could not find ['Seating'] on screen
- **builder builder-room**: blank 19 frames, first at +5133 ms
- **builder persona-Calm-scrolls**: FAIL, screen change after a swipe right after the tap: 0.5
- **builder persona-Cheerful**: slow first reaction 333 ms
- builder builder-wardrobe: could not find ['Wardrobe'] on screen
- **builder persona-room**: blank 9 frames, first at +0 ms; dark flash at +0 ms
- **builder persona-goals**: blank 74 frames, first at +10833 ms
- **builder persona-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-persona-me.jpg)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| shop | me-open-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-me-open-2.jpg) |
| shop | me-open-2 | tap  | 6x | 0 | 0 | 0 | 12109 / 6682 | ok |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | None | 0 | 12426 / 525 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5267 | 14939 /  | ok |
| shop | shop-back-button | tap  | 6x | 0 | 0 | 1000 | 2153 / 1263 | ⚠ blank 23 frames, first at +0 ms |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 0 | 1549 / 408 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| news | news-open | route #/news | 6x | 0 | 200 | 833 | 1551 / 744 | ⚠ blank 7 frames, first at +200 ms; dark flash at +200 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 500 | 1667 | 1509 / 1231 | ⚠ blank 17 frames, first at +700 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 500 | 500 | 916 / 160 | ok |
| news | notifications-cold | route #/notifications | 6x | 0 | 500 | 1467 | 730 / 499 | ⚠ blank 26 frames, first at +0 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 454 / 292 | ok |
| notes | goals-for-notes | tap  | 6x | 0 | 0 | 1867 | 887 /  | ok |
| notes | note-short | hook qa:toast | 6x | 0 | 400 | 400 |  /  | ok |
| notes | note-continue | tap  | 6x | 0 | 0 | 0 | 12276 /  | ok |
| notes | note-long | hook qa:toast-long | 6x | 0 | 433 | 433 |  /  | ok |
| notes | note-long-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| welcome | welcome-goals | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| welcome | welcome-back | hook qa:welcome-back | 6x | 0 | 0 | 2433 | 29278 / 1 | ⚠ blank 2 frames, first at +0 ms |
| welcome | welcome-shows | check | | | | | | ok: the welcome is up 11220 ms after the sign-in round began |
| welcome | welcome-ready-after-pull | check | | | | | | ok: first pull done at 6316 ms; the push (8 s) started at 6355 ms (pull 2 x 3 s) |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ok: Continue was not lit while the pull ran |
| welcome | welcome-continue-unlocked | check | | | | | | ok: after the pull: Continue lit |
| welcome | welcome-continue | tap  | 6x | 0 | 0 | 0 | 7095 /  | ok |
| welcome | welcome-continue-closes | check | | | | | | ok: Continue after the pull closes the welcome |
| decor | room-open | route #/me/room | 6x | 0 | 933 | 3567 | 1018 / 929 | ⚠ blank 28 frames, first at +0 ms; slow switch 933 ms |
| decor | room-place-wall | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| decor | room-place-wall-close | key KEYCODE_BACK | 6x | 0 | 0 | 1267 |  / 597 | ⚠ blank 8 frames, first at +267 ms |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | not found on screen: Rug | | | | | | ⚠ |
| decor | room-place-seat | not found on screen: Seating | | | | | | ⚠ |
| builder | builder-room | route #/me/wardrobe | 6x | 0 | 433 | 5867 | 2222 / 2074 | ⚠ blank 19 frames, first at +5133 ms |
| builder | builder-open | tap Dress | 6x | 0 | 0 | 1033 | 2246 / 1573 | ok |
| builder | builder-persona | tap  | 6x | 0 | None | 0 | 3037 /  | ok |
| builder | persona-Calm | tap  | 6x | 0 | None | 0 |  /  | ok |
| builder | persona-Calm-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 75.3 |
| builder | persona-Calm-scrolls | check | | | | | | ⚠ FAIL: screen change after a swipe right after the tap: 0.5 |
| builder | persona-Cheerful | tap  | 6x | 333 | None | 0 | 2261 /  | ⚠ slow first reaction 333 ms |
| builder | persona-Cheerful-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 76.5 |
| builder | persona-Cheerful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 21.8 |
| builder | persona-Thoughtful | tap  | 6x | 0 | None | 1133 | 1769 /  | ok |
| builder | persona-Thoughtful-no-dim | check | | | | | | ok: brightness before 77.2, after the tap 76.6 |
| builder | persona-Thoughtful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 18.6 |
| builder | persona-Playful | tap  | 6x | 0 | None | 500 | 2787 /  | ok |
| builder | persona-Playful-no-dim | check | | | | | | ok: brightness before 76.3, after the tap 76.3 |
| builder | persona-Playful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 19.7 |
| builder | builder-wardrobe | not found on screen: Wardrobe | | | | | | ⚠ |
| builder | builder-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| builder | persona-path | tap  | 6x | 0 | 0 | 4667 | 640 / 90 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 0 | 767 | 1193 / 681 | ⚠ blank 9 frames, first at +0 ms; dark flash at +0 ms |
| builder | persona-goals | tap  | 6x | 0 | 0 | 4467 | 1113 / 1 | ⚠ blank 74 frames, first at +10833 ms |
| builder | persona-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-persona-me.jpg) |
| builder | persona-me | tap  | 6x | 0 | 0 | 1533 | 5512 /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 136px: Fatima Az-Zahra
cut 50px: ✦ Shop
cut 85px: Khadija Bint Khuwaylid
cut 91px: A Devoted look for Dhul Hijjah. Claim it in Dhul Hijjah while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Dhul Qa’dah. Claim it in Dhul Qa’dah while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Jumada al-Akhirah. Claim it in Jumada al-Akhirah while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Jumada al-Ula. Claim it in Jumada al-Ula while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Muharram. Claim it in Muharram while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Rabi’ al-Akhir. Claim it in Rabi’ al-Akhir while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Rabi’ al-Awwal. Claim it in Rabi’ al-Awwal while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Rajab. Claim it in Rajab while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Ramadan. Claim it in Ramadan while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Safar. Claim it in Safar while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Shawwal. Claim it in Shawwal while Devoted is on, and it stays yours.
cut 91px: A Devoted look for Sha’ban. Claim it in Sha’ban while Devoted is on, and it stays yours.
cut 91px: Bursa blossom kaftan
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
cut 91px: Ramadan goals notebook
cut 91px: Reach the Al-Khandaq league
cut 91px: Read 2,000 pages (counted pages only)
cut 91px: Read 6,040 pages (counted pages only)
cut 91px: Say the morning or evening adhkar in full 100 times
cut 91px: Say the morning or evening adhkar in full 30 times
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (32 in dumpsys vibrator_manager)

```
createTime: 12-24 08:49:01.802, startTime: 12-24 08:49:01.809, endTime: 12-24 08:49:01.947, durationMs: 145, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:51:23.038, startTime: 12-24 08:51:23.039, endTime: 12-24 08:51:23.145, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:51:54.469, startTime: 12-24 08:51:54.470, endTime: 12-24 08:51:54.628, durationMs: 159, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:55:59.107, startTime: 12-24 08:55:59.110, endTime: 12-24 08:55:59.231, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 08:58:51.792, startTime: 12-24 08:58:51.792, endTime: 12-24 08:58:51.894, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:02:04.023, startTime: 12-24 09:02:04.024, endTime: 12-24 09:02:04.194, durationMs: 171, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:09.907, startTime: 12-24 09:03:09.911, endTime: 12-24 09:03:10.017, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:10.679, startTime: 12-24 09:03:10.680, endTime: 12-24 09:03:10.782, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:14.718, startTime: 12-24 09:03:14.719, endTime: 12-24 09:03:14.833, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:26.426, startTime: 12-24 09:03:26.428, endTime: 12-24 09:03:26.531, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:26.906, startTime: 12-24 09:03:26.907, endTime: 12-24 09:03:27.010, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:03:30.517, startTime: 12-24 09:03:30.518, endTime: 12-24 09:03:30.618, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:32.721, startTime: 12-24 09:05:32.721, endTime: 12-24 09:05:32.826, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:33.208, startTime: 12-24 09:05:33.251, endTime: 12-24 09:05:33.403, durationMs: 195, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:33.436, startTime: 12-24 09:05:33.437, endTime: 12-24 09:05:33.537, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:37.191, startTime: 12-24 09:05:37.197, endTime: 12-24 09:05:37.276, durationMs: 85, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:37.275, startTime: 12-24 09:05:37.276, endTime: 12-24 09:05:37.377, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:37.581, startTime: 12-24 09:05:37.585, endTime: 12-24 09:05:37.687, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:38.523, startTime: 12-24 09:05:38.524, endTime: 12-24 09:05:38.629, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:05:49.955, startTime: 12-24 09:05:49.955, endTime: 12-24 09:05:50.057, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:07:42.592, startTime: 12-24 09:07:42.607, endTime: 12-24 09:07:42.722, durationMs: 130, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:10:31.819, startTime: 12-24 09:10:31.822, endTime: 12-24 09:10:31.941, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:10:32.654, startTime: 12-24 09:10:32.655, endTime: 12-24 09:10:32.756, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:10:33.000, startTime: 12-24 09:10:33.000, endTime: 12-24 09:10:33.103, durationMs: 104, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:10:33.096, startTime: 12-24 09:10:33.104, endTime: 12-24 09:10:33.208, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:55.238, startTime: 12-24 09:11:55.238, endTime: 12-24 09:11:55.340, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:56.185, startTime: 12-24 09:11:56.198, endTime: 12-24 09:11:56.299, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:14:03.969, startTime: 12-24 09:14:03.974, endTime: 12-24 09:14:04.094, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:14:05.188, startTime: 12-24 09:14:05.188, endTime: 12-24 09:14:05.289, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:16:44.114, startTime: 12-24 09:16:44.114, endTime: 12-24 09:16:44.217, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:16:44.315, startTime: 12-24 09:16:44.316, endTime: 12-24 09:16:44.417, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:16:45.546, startTime: 12-24 09:16:45.546, endTime: 12-24 09:16:45.650, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
