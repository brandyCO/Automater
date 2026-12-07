# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ]
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- goals goals-count: could not find ['Count'] on screen
- **goals goals-top-go**: nothing changed on screen
- goals goals-go: could not find ['Go'] on screen
- **lesson player-start**: slow switch 1033 ms
- **lesson lesson-2-intro-continue**: slow first reaction 2267 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-7-start-card**: blank 101 frames, first at +200 ms
- **lesson lesson-9-option**: recording unreadable
- lesson lesson-leave-confirm: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 1400 | 29515 / 527 | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 5451 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap Read | 6x | 0 | None | 0 | 5375 /  | ok |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 1767 |  / 2121 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 500 | 767 | 503 / 121 | ok |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | 1033 | 1033 | 22813 / 11745 | ⚠ slow switch 1033 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 5068 /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | None | 1900 | 2547 / 1082 | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 4083 /  | ok |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 1904 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2267 | None | 0 | 1510 /  | ⚠ slow first reaction 2267 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 12395 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 2213 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 13186 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 1836 /  | ok |
| lesson | lesson-7-start-card | tap  | 6x | 0 | 0 | 0 | 2897 / 1723 | ⚠ blank 101 frames, first at +200 ms |
| lesson | lesson-8-intro-continue | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | lesson-9-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-10-green-button | tap  | 6x | 0 | None | 533 |  /  | ok |
| lesson | lesson-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-12-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | lesson-13-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-13-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-send | tap  | 6x | 0 | None | 467 |  /  | ok |
| lesson | lesson-13-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-15-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 1533 | 806 / 187 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |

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
cut 32px: Al-Baqara · 2:17
cut 32px: Al-Baqara · 2:18
cut 32px: Al-Baqara · 2:19
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:20
cut 32px: Al-Baqara · 2:21
cut 32px: Al-Baqara · 2:22
cut 32px: Al-Baqara · 2:23
cut 32px: Al-Baqara · 2:24
cut 32px: Al-Baqara · 2:25
cut 32px: Al-Baqara · 2:26
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 76px: Light a du'a lantern
```

## Vibrations asked for by the app (19 in dumpsys vibrator_manager)

```
createTime: 12-07 22:41:09.251, startTime: 12-07 22:41:09.259, endTime: 12-07 22:41:09.466, durationMs: 215, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 22:43:39.091, startTime: 12-07 22:43:39.102, endTime: 12-07 22:43:39.209, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 22:46:51.941, startTime: 12-07 22:46:51.942, endTime: 12-07 22:46:52.047, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 22:57:56.775, startTime: 12-07 22:57:56.845, endTime: 12-07 22:57:57.001, durationMs: 227, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:01:50.184, startTime: 12-07 23:01:50.241, endTime: 12-07 23:01:50.348, durationMs: 163, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:02:45.818, startTime: 12-07 23:02:45.819, endTime: 12-07 23:02:45.924, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:04:24.278, startTime: 12-07 23:04:24.312, endTime: 12-07 23:04:24.438, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:06:05.128, startTime: 12-07 23:06:05.129, endTime: 12-07 23:06:05.230, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:06:38.317, startTime: 12-07 23:06:38.321, endTime: 12-07 23:06:38.426, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:06:51.532, startTime: 12-07 23:06:51.532, endTime: 12-07 23:06:51.635, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:07:16.184, startTime: 12-07 23:07:16.184, endTime: 12-07 23:07:16.285, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:07:28.391, startTime: 12-07 23:07:28.392, endTime: 12-07 23:07:28.495, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:07:40.097, startTime: 12-07 23:07:40.098, endTime: 12-07 23:07:40.199, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:07:52.711, startTime: 12-07 23:07:52.711, endTime: 12-07 23:07:52.813, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:08:05.284, startTime: 12-07 23:08:05.285, endTime: 12-07 23:08:05.386, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:08:20.544, startTime: 12-07 23:08:20.544, endTime: 12-07 23:08:20.648, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:08:35.355, startTime: 12-07 23:08:35.356, endTime: 12-07 23:08:35.459, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:08:47.101, startTime: 12-07 23:08:47.102, endTime: 12-07 23:08:47.203, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 23:08:59.268, startTime: 12-07 23:08:59.268, endTime: 12-07 23:08:59.369, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
