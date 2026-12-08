# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **lesson player-start**: blank 3 frames, first at -100 ms; slow switch 25267 ms
- **lesson path-open-again-0**: slow first reaction 1300 ms
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 2133 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-7-start-card**: blank 97 frames, first at +0 ms
- **lesson lesson-9-option**: recording unreadable
- **lesson long-open**: blank 5 frames, first at +633 ms; slow switch 633 ms
- **lesson long-4-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-option**: slow first reaction 867 ms
- **lesson long-answers-stay**: FAIL, options above the "Well done!" sheet moved ? px
- **lesson long-15-option**: recording unreadable
- **lesson long-20-option**: nothing changed on screen
- **lesson long-21-check**: nothing changed on screen
- **lesson long-22-option**: recording unreadable
- **lesson long-23-check**: nothing changed on screen
- **lesson long-24-option**: nothing changed on screen
- **lesson long-25-check**: nothing changed on screen
- **lesson long-26-option**: recording unreadable
- **lesson long-27-check**: recording unreadable
- **lesson long-28-option**: recording unreadable
- **lesson long-29-check**: nothing changed on screen
- **lesson long-30-option**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 25267 | 0 |  / 4996 | ⚠ blank 3 frames, first at -100 ms; slow switch 25267 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 17702 /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 0 | 1887 /  | ok |
| lesson | path-open-again-0 | tap  | 6x | 1300 | None | 1300 | 1653 / 1111 | ⚠ slow first reaction 1300 ms |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 1235 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 1671 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2133 | None | 0 | 2041 /  | ⚠ slow first reaction 2133 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 4376 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1504 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 1091 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 1685 /  | ok |
| lesson | lesson-7-start-card | tap  | 6x | 0 | 0 | 0 | 2042 / 1579 | ⚠ blank 97 frames, first at +0 ms |
| lesson | lesson-8-intro-continue | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | lesson-9-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-10-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | lesson-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-12-green-button | tap  | 6x | 0 | None | 400 |  / 1190 | ok |
| lesson | lesson-13-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-13-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-send | tap  | 6x | 0 | None | 667 |  /  | ok |
| lesson | lesson-13-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-15-sheet-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | lesson-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 467 | 1303 / 638 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 633 | 800 | 1284 / 813 | ⚠ blank 5 frames, first at +633 ms; slow switch 633 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 200 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 500 |  /  | ok |
| lesson | long-4-scroll-hadith | swipe  | 6x | 0 | None | 667 |  /  | ok |
| lesson | long-4-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-4-scroll-options | swipe  | 6x | 0 | None | 533 |  /  | ok |
| lesson | long-4-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-5-option | tap  | 6x | 867 | None | 867 |  /  | ⚠ slow first reaction 867 ms |
| lesson | long-6-green-button | tap  | 6x | 0 | 0 | 0 |  / 1005 | ok |
| lesson | long-7-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-send | tap  | 6x | 0 | 0 | 467 |  /  | ok |
| lesson | long-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-9-sheet-continue | tap  | 6x | 0 | 0 | 500 |  /  | ok |
| lesson | long-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-11-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved ? px |
| lesson | long-12-sheet-continue | tap  | 6x | 0 | 167 | 167 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-15-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-16-green-button | tap  | 6x | 0 | 167 | 233 |  /  | ok |
| lesson | long-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-18-green-button | tap  | 6x | 0 | None | 267 |  / 1163 | ok |
| lesson | long-19-sheet-continue | tap  | 6x | 0 | 67 | 367 |  /  | ok |
| lesson | long-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-21-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-22-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-23-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-24-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-25-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-26-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-27-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-28-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-29-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1367 | 1405 / 666 | ok |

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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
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
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:60
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
```

## Vibrations asked for by the app (41 in dumpsys vibrator_manager)

```
createTime: 12-08 04:41:36.134, startTime: 12-08 04:41:36.135, endTime: 12-08 04:41:36.196, durationMs: 61, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:44:44.958, startTime: 12-08 04:44:44.958, endTime: 12-08 04:44:45.014, durationMs: 56, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:47:42.894, startTime: 12-08 04:47:42.898, endTime: 12-08 04:47:42.954, durationMs: 60, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:32:25.777, startTime: 12-08 04:32:25.793, endTime: 12-08 04:32:25.931, durationMs: 154, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:33:28.665, startTime: 12-08 04:33:28.669, endTime: 12-08 04:33:28.919, durationMs: 254, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:36:57.312, startTime: 12-08 04:36:57.316, endTime: 12-08 04:36:57.421, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:37:34.593, startTime: 12-08 04:37:34.594, endTime: 12-08 04:37:34.696, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:39:03.347, startTime: 12-08 04:39:03.353, endTime: 12-08 04:39:03.458, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:40:11.663, startTime: 12-08 04:40:11.666, endTime: 12-08 04:40:11.768, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:40:39.615, startTime: 12-08 04:40:39.615, endTime: 12-08 04:40:39.716, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:40:51.042, startTime: 12-08 04:40:51.043, endTime: 12-08 04:40:51.145, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:41:12.569, startTime: 12-08 04:41:12.569, endTime: 12-08 04:41:12.670, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:41:23.762, startTime: 12-08 04:41:23.763, endTime: 12-08 04:41:23.864, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:41:34.878, startTime: 12-08 04:41:34.879, endTime: 12-08 04:41:34.980, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:41:48.081, startTime: 12-08 04:41:48.082, endTime: 12-08 04:41:48.183, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:41:59.597, startTime: 12-08 04:41:59.597, endTime: 12-08 04:41:59.700, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:42:12.745, startTime: 12-08 04:42:12.746, endTime: 12-08 04:42:12.847, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:42:24.677, startTime: 12-08 04:42:24.678, endTime: 12-08 04:42:24.779, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:42:35.625, startTime: 12-08 04:42:35.626, endTime: 12-08 04:42:35.726, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:42:46.934, startTime: 12-08 04:42:46.934, endTime: 12-08 04:42:47.036, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:43:05.301, startTime: 12-08 04:43:05.302, endTime: 12-08 04:43:05.405, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:43:28.334, startTime: 12-08 04:43:28.334, endTime: 12-08 04:43:28.436, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:43:41.052, startTime: 12-08 04:43:41.053, endTime: 12-08 04:43:41.154, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:43:52.154, startTime: 12-08 04:43:52.155, endTime: 12-08 04:43:52.255, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:44:31.494, startTime: 12-08 04:44:31.495, endTime: 12-08 04:44:31.595, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:44:43.497, startTime: 12-08 04:44:43.498, endTime: 12-08 04:44:43.599, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:44:59.022, startTime: 12-08 04:44:59.022, endTime: 12-08 04:44:59.123, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:45:10.772, startTime: 12-08 04:45:10.773, endTime: 12-08 04:45:10.874, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:45:23.601, startTime: 12-08 04:45:23.601, endTime: 12-08 04:45:23.705, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:45:37.743, startTime: 12-08 04:45:37.744, endTime: 12-08 04:45:37.845, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:45:51.035, startTime: 12-08 04:45:51.035, endTime: 12-08 04:45:51.139, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:46:04.908, startTime: 12-08 04:46:04.909, endTime: 12-08 04:46:05.009, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:46:17.938, startTime: 12-08 04:46:17.938, endTime: 12-08 04:46:18.039, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:46:31.746, startTime: 12-08 04:46:31.747, endTime: 12-08 04:46:31.850, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:46:42.836, startTime: 12-08 04:46:42.836, endTime: 12-08 04:46:42.938, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:46:54.345, startTime: 12-08 04:46:54.346, endTime: 12-08 04:46:54.447, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:47:17.312, startTime: 12-08 04:47:17.313, endTime: 12-08 04:47:17.415, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:47:29.319, startTime: 12-08 04:47:29.320, endTime: 12-08 04:47:29.423, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:47:41.665, startTime: 12-08 04:47:41.666, endTime: 12-08 04:47:41.767, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:47:56.225, startTime: 12-08 04:47:56.225, endTime: 12-08 04:47:56.326, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
