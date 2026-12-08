# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **lesson player-start**: slow switch 37833 ms
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-1-intro-continue**: slow first reaction 2300 ms; nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 2367 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-7-start-card**: blank 100 frames, first at +400 ms
- **lesson lesson-9-option**: nothing changed on screen
- **lesson long-open**: blank 8 frames, first at +700 ms; dark flash at +0 ms
- **lesson long-4-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-22-option**: recording unreadable
- **lesson long-23-check**: nothing changed on screen
- **lesson long-24-option**: recording unreadable
- **lesson long-25-check**: nothing changed on screen
- **lesson long-26-option**: nothing changed on screen
- **lesson long-27-check**: recording unreadable
- **lesson long-28-option**: recording unreadable
- **lesson long-29-check**: recording unreadable
- **lesson long-30-option**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 37833 | 0 | 37713 /  | ⚠ slow switch 37833 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 5473 /  | ok |
| lesson | lesson-clear0-later-1 | tap  | 6x | 0 | 0 | 0 | 3257 /  | ok |
| lesson | path-open-playing | tap  | 6x | 0 | None | 0 | 1193 / 1206 | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 5748 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 2300 | None | 0 | 1824 /  | ⚠ slow first reaction 2300 ms; nothing changed on screen |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2367 | None | 0 | 1876 /  | ⚠ slow first reaction 2367 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 7307 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 2040 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 11714 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 2026 /  | ok |
| lesson | lesson-7-start-card | tap  | 6x | 0 | 0 | 0 | 2592 / 2083 | ⚠ blank 100 frames, first at +400 ms |
| lesson | lesson-8-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-10-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | lesson-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-12-green-button | tap  | 6x | 0 | None | 100 |  / 1452 | ok |
| lesson | lesson-13-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-13-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-send | tap  | 6x | 0 | None | 533 |  /  | ok |
| lesson | lesson-13-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-14-option | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | lesson-15-sheet-continue | tap  | 6x | 0 | None | 633 |  /  | ok |
| lesson | lesson-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 1233 | 1697 / 958 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 1233 | 1457 / 1014 | ⚠ blank 8 frames, first at +700 ms; dark flash at +0 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 467 |  /  | ok |
| lesson | long-4-scroll-hadith | swipe  | 6x | 0 | None | 633 |  /  | ok |
| lesson | long-4-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-4-scroll-options | swipe  | 6x | 0 | None | 733 |  /  | ok |
| lesson | long-4-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-5-option | tap  | 6x | 0 | None | 1333 |  /  | ok |
| lesson | long-6-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | long-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-send | tap  | 6x | 0 | None | 833 |  /  | ok |
| lesson | long-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-9-sheet-continue | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| lesson | long-10-option | tap  | 6x | 0 | None | 1267 |  /  | ok |
| lesson | long-11-green-button | tap  | 6x | 0 | None | 600 |  /  | ok |
| lesson | long-12-sheet-continue | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 433 |  / 1279 | ok |
| lesson | long-15-sheet-continue | tap  | 6x | 0 | 200 | 200 |  /  | ok |
| lesson | long-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-17-green-button | tap  | 6x | 0 | None | 100 |  / 1153 | ok |
| lesson | long-18-sheet-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-20-green-button | tap  | 6x | 0 | None | 533 |  /  | ok |
| lesson | long-21-sheet-continue | tap  | 6x | 0 | 67 | 67 |  /  | ok |
| lesson | long-22-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-23-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-24-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-25-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-26-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-27-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-28-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-29-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-30-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1267 | 1737 / 798 | ok |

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
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:62
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
```

## Vibrations asked for by the app (44 in dumpsys vibrator_manager)

```
createTime: 12-08 03:19:26.639, startTime: 12-08 03:19:26.639, endTime: 12-08 03:19:26.695, durationMs: 57, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:14.736, startTime: 12-08 03:25:14.743, endTime: 12-08 03:25:14.798, durationMs: 63, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:56.657, startTime: 12-08 03:25:56.657, endTime: 12-08 03:25:56.713, durationMs: 56, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:08:40.722, startTime: 12-08 03:08:40.737, endTime: 12-08 03:08:40.868, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:09:53.095, startTime: 12-08 03:09:53.095, endTime: 12-08 03:09:53.198, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:13:53.321, startTime: 12-08 03:13:53.322, endTime: 12-08 03:13:53.425, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:14:42.383, startTime: 12-08 03:14:42.384, endTime: 12-08 03:14:42.499, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:16:30.876, startTime: 12-08 03:16:30.877, endTime: 12-08 03:16:30.979, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:17:53.663, startTime: 12-08 03:17:53.664, endTime: 12-08 03:17:53.765, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:18:24.101, startTime: 12-08 03:18:24.102, endTime: 12-08 03:18:24.217, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:18:37.082, startTime: 12-08 03:18:37.082, endTime: 12-08 03:18:37.183, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:19:00.427, startTime: 12-08 03:19:00.427, endTime: 12-08 03:19:00.533, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:19:12.963, startTime: 12-08 03:19:12.964, endTime: 12-08 03:19:13.064, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:19:24.936, startTime: 12-08 03:19:24.937, endTime: 12-08 03:19:25.038, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:19:38.703, startTime: 12-08 03:19:38.703, endTime: 12-08 03:19:38.804, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:19:50.837, startTime: 12-08 03:19:50.837, endTime: 12-08 03:19:50.941, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:20:05.918, startTime: 12-08 03:20:05.918, endTime: 12-08 03:20:06.021, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:20:19.964, startTime: 12-08 03:20:19.965, endTime: 12-08 03:20:20.065, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:20:32.070, startTime: 12-08 03:20:32.070, endTime: 12-08 03:20:32.175, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:20:44.755, startTime: 12-08 03:20:44.755, endTime: 12-08 03:20:44.856, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:21:04.021, startTime: 12-08 03:21:04.021, endTime: 12-08 03:21:04.125, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:21:30.779, startTime: 12-08 03:21:30.779, endTime: 12-08 03:21:30.881, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:21:44.599, startTime: 12-08 03:21:44.600, endTime: 12-08 03:21:44.702, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:21:56.463, startTime: 12-08 03:21:56.463, endTime: 12-08 03:21:56.565, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:22:40.395, startTime: 12-08 03:22:40.396, endTime: 12-08 03:22:40.497, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:22:54.082, startTime: 12-08 03:22:54.082, endTime: 12-08 03:22:54.183, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:23:09.133, startTime: 12-08 03:23:09.134, endTime: 12-08 03:23:09.236, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:23:22.055, startTime: 12-08 03:23:22.056, endTime: 12-08 03:23:22.155, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:23:36.619, startTime: 12-08 03:23:36.619, endTime: 12-08 03:23:36.722, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:23:50.431, startTime: 12-08 03:23:50.431, endTime: 12-08 03:23:50.534, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:24:03.944, startTime: 12-08 03:24:03.944, endTime: 12-08 03:24:04.047, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:24:18.122, startTime: 12-08 03:24:18.122, endTime: 12-08 03:24:18.223, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:24:32.835, startTime: 12-08 03:24:32.835, endTime: 12-08 03:24:32.937, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:24:48.306, startTime: 12-08 03:24:48.306, endTime: 12-08 03:24:48.407, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:01.257, startTime: 12-08 03:25:01.258, endTime: 12-08 03:25:01.358, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:13.105, startTime: 12-08 03:25:13.105, endTime: 12-08 03:25:13.206, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:29.164, startTime: 12-08 03:25:29.164, endTime: 12-08 03:25:29.327, durationMs: 164, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:42.664, startTime: 12-08 03:25:42.665, endTime: 12-08 03:25:42.778, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:25:55.484, startTime: 12-08 03:25:55.484, endTime: 12-08 03:25:55.585, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:26:10.793, startTime: 12-08 03:26:10.794, endTime: 12-08 03:26:10.896, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
