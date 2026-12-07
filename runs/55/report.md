# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **welcome welcome-goals**: nothing changed on screen
- **welcome welcome-back**: nothing changed on screen
- **welcome welcome-shows**: FAIL, no welcome on screen within the timeline
- **decor room-open**: blank 44 frames, first at +0 ms; slow switch 1467 ms
- decor room-place-wall: could not find ['Wall'] on screen
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- **decor room-place-rug**: slow switch 533 ms
- decor room-place-seat: could not find ['Seating'] on screen
- **builder builder-room**: slow switch 933 ms
- builder persona-Thoughtful: could not find ['Thoughtful'] on screen
- builder persona-Playful: could not find ['Playful'] on screen
- **builder builder-close**: slow switch 3367 ms
- **builder persona-room**: blank 4 frames, first at +0 ms; dark flash at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| welcome | welcome-goals | route #/goals | 6x | 2800 | None | 0 | 12536 /  | ⚠ nothing changed on screen |
| welcome | welcome-back | hook qa:welcome-back | 6x | None | None | 0 | 68244 / 485 | ⚠ nothing changed on screen |
| welcome | welcome-shows | check | | | | | | ⚠ FAIL: no welcome on screen within the timeline |
| welcome | welcome-ready-after-pull | check | | | | | | ok: first pull done at 15522 ms; the push (8 s) started at 15744 ms (pull 2 x 3 s) |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ok: Continue was not lit while the pull ran |
| welcome | welcome-continue-unlocked | check | | | | | | ok: the welcome had already closed |
| decor | room-open | route #/me/room | 6x | 0 | 1467 | 1767 | 2097 / 1273 | ⚠ blank 44 frames, first at +0 ms; slow switch 1467 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | tap  | 6x | 0 | 533 | 533 | 1161 / 389 | ⚠ slow switch 533 ms |
| decor | room-place-rug-close | key KEYCODE_BACK | 6x | 0 | 267 | 633 | 1019 /  | ok |
| decor | room-place-seat | not found on screen: Seating | | | | | | ⚠ |
| builder | builder-room | route #/me/wardrobe | 6x | 0 | 933 | 1467 | 862 / 263 | ⚠ slow switch 933 ms |
| builder | builder-open | tap Dress | 6x | 0 | 0 | 333 | 3437 / 2208 | ok |
| builder | builder-persona | tap  | 6x | 0 | None | 367 | 1324 /  | ok |
| builder | persona-Calm | tap  | 6x | 0 | None | 0 |  /  | ok |
| builder | persona-Calm-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 75.3 |
| builder | persona-Calm-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 21.0 |
| builder | persona-Cheerful | tap  | 6x | 0 | None | 1367 | 3359 /  | ok |
| builder | persona-Cheerful-no-dim | check | | | | | | ok: brightness before 75.3, after the tap 76.5 |
| builder | persona-Cheerful-scrolls | check | | | | | | ok: screen change after a swipe right after the tap: 18.9 |
| builder | persona-Thoughtful | not found on screen: Thoughtful | | | | | | ⚠ |
| builder | persona-Playful | not found on screen: Playful | | | | | | ⚠ |
| builder | builder-wardrobe | tap  | 6x | 0 | None | 0 | 2447 /  | ok |
| builder | builder-close | key KEYCODE_BACK | 6x | 0 | 3367 | 3667 |  /  | ⚠ slow switch 3367 ms |
| builder | persona-path | tap  | 6x | 0 | 0 | 100 | 2219 / 394 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 0 | 233 | 1554 / 966 | ⚠ blank 4 frames, first at +0 ms; dark flash at +0 ms |
| builder | persona-goals | tap  | 6x | 0 | 0 | 0 | 4096 / 392 | ok |
| builder | persona-me | tap  | 6x | 0 | 0 | 1067 | 2316 / 1384 | ok |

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
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 50px: ✦ Shop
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

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-07 19:58:56.186, startTime: 12-07 19:58:56.189, endTime: 12-07 19:58:56.320, durationMs: 134, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:59:49.589, startTime: 12-07 19:59:49.590, endTime: 12-07 19:59:49.692, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:01:15.855, startTime: 12-07 20:01:15.858, endTime: 12-07 20:01:15.966, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:03:31.940, startTime: 12-07 20:03:31.940, endTime: 12-07 20:03:32.043, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:05:22.432, startTime: 12-07 20:05:22.432, endTime: 12-07 20:05:22.533, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
