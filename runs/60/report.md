# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **lesson player-start**: slow switch 1000 ms
- lesson lesson-open: could not find ['START', 'Start', 'Continue', 'CONTINUE'] on screen
- **welcome welcome-goals**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 1000 | 4267 | 15480 / 12586 | ⚠ slow switch 1000 ms |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 367 | 16304 /  | ok |
| lesson | lesson-open | not found on screen: START, Start, Continue, CONTINUE | | | | | | ⚠ |
| welcome | welcome-goals | route #/goals | 6x | None | None | 0 | 12920 /  | ⚠ nothing changed on screen |
| welcome | welcome-clear-later-0 | tap  | 6x | 0 | 0 | 0 | 4820 /  | ok |
| welcome | welcome-back | hook qa:welcome-back | 6x | 0 | 0 | 5967 | 28983 / 1384 | ok |
| welcome | welcome-shows | check | | | | | | ok: the welcome is up 6613 ms after the sign-in round began |
| welcome | welcome-ready-after-pull | check | | | | | | ok: first pull done at 9973 ms; the push (8 s) started at 10241 ms (pull 2 x 3 s) |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ok: Continue was not lit while the pull ran |
| welcome | welcome-waiting-says-so | check | | | | | | ok: while the pull ran: "Bringing your progress" shown |
| welcome | welcome-continue-unlocked | check | | | | | | ok: after the pull: Continue lit |
| welcome | welcome-continue | tap  | 6x | 0 | 0 | 700 | 5667 /  | ok |
| welcome | welcome-continue-closes | check | | | | | | ok: Continue after the pull closes the welcome |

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
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:1 · loading…
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:15
cut 32px: Al-Baqara · 2:16
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-07 21:04:28.572, startTime: 12-07 21:04:28.579, endTime: 12-07 21:04:28.711, durationMs: 139, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 21:06:16.292, startTime: 12-07 21:06:16.296, endTime: 12-07 21:06:16.401, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 21:07:38.028, startTime: 12-07 21:07:38.032, endTime: 12-07 21:07:38.147, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
