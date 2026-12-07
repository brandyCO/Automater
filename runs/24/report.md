# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **path path-course-guidebook-found**: FAIL, unit card kicker not read; book button not tapped
- **path path-course-picker**: nothing changed on screen
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 6 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise-guidebook-found**: FAIL, unit card kicker not read; book button not tapped
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson lesson-2-coachmark-button-clear**: FAIL, the coachmark button is not visible as a whole (under the player bar?)
- **lesson lesson-3-coachmark-button-clear**: FAIL, the coachmark button is not visible as a whole (under the player bar?)
- **lesson lesson-3-option**: slow first reaction 333 ms; nothing changed on screen
- **lesson lesson-4-option**: slow first reaction 633 ms; nothing changed on screen
- **lesson lesson-6-option**: blank 78 frames, first at +0 ms
- **lesson lesson-11-report-sent**: FAIL, no send_report call after Send
- **lesson lesson-12-option**: blank 4 frames, first at +33 ms; dark flash at +33 ms
- **lesson lesson-13-check**: recording unreadable
- **lesson lesson-16-option**: nothing changed on screen
- lesson lesson-leave-confirm: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 1x | 0 | 0 | 267 | 2280 / 854 | ok |
| path | path-scroll | swipe  | 1x | 0 | None | 5200 | 35599 /  | ok |
| path | path-course-guidebook-found | check | | | | | | ⚠ FAIL: unit card kicker not read; book button not tapped |
| path | path-course-picker | route #/learn/courses | 1x | None | None | 0 | 643 / 440 | ⚠ nothing changed on screen |
| path | path-course-picker-topics-tap | tap  | 1x | 0 | 0 | 133 | 743 / 487 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 1x | 0 | 0 | 0 | 236 / 44 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 1x | 0 | 0 | 200 |  /  | ⚠ blank 6 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 1x | 0 | 233 | 1833 | 289 / 21 | ok |
| path | path-memorise-guidebook-found | check | | | | | | ⚠ FAIL: unit card kicker not read; book button not tapped |
| path | path-memorise-picker | route #/learn/courses | 1x | 0 | 0 | 0 | 692 / 340 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 1x | 0 | 0 | 0 | 244 / 38 | ok |
| path | path-memorise-scroll | swipe  | 1x | 0 | None | 4800 | 13259 /  | ok |
| path | path-memorise-jump | tap Jump | 1x | 0 | None | 0 | 826 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 1x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 1x | 0 | None | 467 |  / 867 | ok |
| lesson | path-open-playing | tap  | 1x | 0 | 0 | 0 | 793 / 509 | ok |
| lesson | lesson-open | tap START | 1x | 0 | 267 | 367 | 439 /  | ok |
| lesson | lesson-1-continue | tap  | 1x | 0 | 0 | 67 |  /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ⚠ FAIL: the coachmark button is not visible as a whole (under the player bar?) |
| lesson | lesson-2-option | tap  | 1x | 0 | None | 0 | 783 /  | ok |
| lesson | lesson-3-coachmark-button-clear | check | | | | | | ⚠ FAIL: the coachmark button is not visible as a whole (under the player bar?) |
| lesson | lesson-3-option | tap  | 1x | 333 | None | 0 | 552 /  | ⚠ slow first reaction 333 ms; nothing changed on screen |
| lesson | lesson-4-option | tap  | 1x | 633 | None | 0 | 602 /  | ⚠ slow first reaction 633 ms; nothing changed on screen |
| lesson | lesson-5-option | tap  | 1x | 0 | None | 0 | 954 /  | ok |
| lesson | lesson-6-option | tap  | 1x | 0 | 433 | 2833 |  / 744 | ⚠ blank 78 frames, first at +0 ms |
| lesson | lesson-7-intro-continue | tap  | 1x | 0 | None | 167 |  /  | ok |
| lesson | lesson-8-green-button | tap  | 1x | 0 | None | 300 |  /  | ok |
| lesson | lesson-9-option | tap  | 1x | 0 | None | 0 |  /  | ok |
| lesson | lesson-10-green-button | tap  | 1x | 0 | None | 333 |  / 684 | ok |
| lesson | lesson-11-report | tap  | 1x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-11-report-reason | tap  | 1x | 0 | None | 0 |  /  | ok |
| lesson | lesson-11-report-sent | check | | | | | | ⚠ FAIL: no send_report call after Send |
| lesson | lesson-11-report-close | key KEYCODE_BACK | 1x | 0 | 0 | 200 | 254 / 33 | ok |
| lesson | lesson-12-option | tap  | 1x | 0 | 167 | 267 |  / 654 | ⚠ blank 4 frames, first at +33 ms; dark flash at +33 ms |
| lesson | lesson-13-check | tap  | 1x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-14-option | tap  | 1x | 0 | None | 333 |  /  | ok |
| lesson | lesson-15-green-button | tap  | 1x | 0 | None | 0 |  / 443 | ok |
| lesson | lesson-16-option | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 1x | 0 | 0 | 267 | 218 / 30 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 122px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:15
cut 32px: Al-Baqara · 2:16
cut 32px: Al-Baqara · 2:17
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:21
cut 32px: Al-Baqara · 2:22
cut 32px: Al-Baqara · 2:24
cut 32px: Al-Baqara · 2:25
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```

## Vibrations asked for by the app (20 in dumpsys vibrator_manager)

```
createTime: 12-07 16:32:14.740, startTime: 12-07 16:32:14.740, endTime: 12-07 16:32:14.799, durationMs: 59, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:33:37.835, startTime: 12-07 16:33:37.835, endTime: 12-07 16:33:37.892, durationMs: 57, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:24:53.620, startTime: 12-07 16:24:53.624, endTime: 12-07 16:24:53.743, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:27:16.164, startTime: 12-07 16:27:16.166, endTime: 12-07 16:27:16.271, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:28:45.753, startTime: 12-07 16:28:45.759, endTime: 12-07 16:28:45.860, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:29:02.565, startTime: 12-07 16:29:02.565, endTime: 12-07 16:29:02.681, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:29:41.028, startTime: 12-07 16:29:41.028, endTime: 12-07 16:29:41.149, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:30:21.475, startTime: 12-07 16:30:21.476, endTime: 12-07 16:30:21.583, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:30:46.267, startTime: 12-07 16:30:46.268, endTime: 12-07 16:30:46.369, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:31:16.543, startTime: 12-07 16:31:16.545, endTime: 12-07 16:31:16.673, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:31:34.461, startTime: 12-07 16:31:34.466, endTime: 12-07 16:31:34.567, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:31:45.171, startTime: 12-07 16:31:45.172, endTime: 12-07 16:31:45.272, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:31:54.996, startTime: 12-07 16:31:54.996, endTime: 12-07 16:31:55.097, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:32:04.540, startTime: 12-07 16:32:04.541, endTime: 12-07 16:32:04.643, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:32:13.905, startTime: 12-07 16:32:13.906, endTime: 12-07 16:32:14.009, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:32:24.448, startTime: 12-07 16:32:24.448, endTime: 12-07 16:32:24.552, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:32:34.780, startTime: 12-07 16:32:34.780, endTime: 12-07 16:32:34.881, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:33:09.340, startTime: 12-07 16:33:09.354, endTime: 12-07 16:33:09.455, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:33:27.832, startTime: 12-07 16:33:27.833, endTime: 12-07 16:33:27.933, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:33:37.405, startTime: 12-07 16:33:37.405, endTime: 12-07 16:33:37.508, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
