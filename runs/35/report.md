# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **welcome welcome-goals**: blank 165 frames, first at -100 ms; nothing changed on screen
- **welcome welcome-back**: blank 369 frames, first at +2533 ms; slow switch 2533 ms
- **welcome welcome-continue-unlocked**: FAIL, after the pull: Continue shown and no "Bringing your progress"
- **welcome welcome-continue-dead-while-waiting**: FAIL, Continue tapped while waiting: the welcome stays
- welcome welcome-continue: could not find ['Continue', 'CONTINUE'] on screen
- **decor room-open**: blank 122 frames, first at +0 ms; slow switch 7867 ms
- decor room-place-wall: could not find ['Wall'] on screen
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- **decor room-place-rug**: slow first reaction 1867 ms; slow switch 1867 ms
- **decor room-place-seat**: slow first reaction 800 ms; slow switch 800 ms
- **builder builder-room**: nothing changed on screen
- builder builder-open: could not find ['Dress', 'DRESS'] on screen
- **builder persona-room**: blank 23 frames, first at +0 ms
- **builder persona-me**: blank 3 frames, first at -100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| welcome | welcome-goals | route #/goals | 6x | None | None | 0 |  /  | ⚠ blank 165 frames, first at -100 ms; nothing changed on screen |
| welcome | welcome-back | hook qa:welcome-back | 6x | 0 | 2533 | 2533 | 92367 / 12862 | ⚠ blank 369 frames, first at +2533 ms; slow switch 2533 ms |
| welcome | welcome-ready-after-pull | check | | | | | | ok: progress ready 0 ms after the round began; the push (8 s) started at 14227 ms (pull 2 x 3 s) |
| welcome | welcome-continue-unlocked | check | | | | | | ⚠ FAIL: after the pull: Continue shown and no "Bringing your progress" |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ⚠ FAIL: Continue tapped while waiting: the welcome stays |
| welcome | welcome-continue | not found on screen: Continue, CONTINUE | | | | | | ⚠ |
| decor | room-open | route #/me/room | 6x | 0 | 7867 | 0 | 28405 / 6129 | ⚠ blank 122 frames, first at +0 ms; slow switch 7867 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | tap  | 6x | 1867 | 1867 | 3300 | 3648 / 710 | ⚠ slow first reaction 1867 ms; slow switch 1867 ms |
| decor | room-place-rug-close | key KEYCODE_BACK | 6x | 0 | 133 | 1933 | 2320 /  | ok |
| decor | room-place-seat | tap  | 6x | 800 | 800 | 1667 | 1063 / 253 | ⚠ slow first reaction 800 ms; slow switch 800 ms |
| decor | room-place-seat-close | key KEYCODE_BACK | 6x | 0 | 133 | 300 | 596 /  | ok |
| builder | builder-room | route #/me/room | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| builder | builder-open | not found on screen: Dress, DRESS | | | | | | ⚠ |
| builder | persona-path | tap  | 6x | 0 | 0 | 0 | 1645 / 459 | ok |
| builder | persona-room | route #/me/room | 6x | 0 | 0 | 1100 | 1622 / 1454 | ⚠ blank 23 frames, first at +0 ms |
| builder | persona-goals | tap  | 6x | 0 | 0 | 533 | 1025 / 410 | ok |
| builder | persona-me | tap  | 6x | 0 | 0 | 2233 | 1549 / 928 | ⚠ blank 3 frames, first at -100 ms |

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
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-07 18:28:08.070, startTime: 12-07 18:28:08.075, endTime: 12-07 18:28:08.134, durationMs: 63, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:28:56.938, startTime: 12-07 18:28:56.939, endTime: 12-07 18:28:57.041, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:29:31.685, startTime: 12-07 18:29:31.686, endTime: 12-07 18:29:31.789, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
