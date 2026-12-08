# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **lesson player-start**: blank 141 frames, first at +167 ms; slow switch 31767 ms
- **lesson path-open-playing**: slow first reaction 700 ms
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 2000 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-7-start-card**: blank 92 frames, first at +867 ms; slow switch 867 ms
- **lesson lesson-9-option**: nothing changed on screen
- **lesson long-open**: blank 9 frames, first at +567 ms; slow switch 567 ms
- **lesson long-6-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px
- **lesson long-6-scroll-options**: nothing changed on screen
- **lesson long-answers-stay**: FAIL, options above the "Well done!" sheet moved ? px
- **lesson long-25-option**: recording unreadable
- **lesson long-26-check**: recording unreadable
- **lesson long-27-option**: nothing changed on screen
- **lesson long-28-check**: nothing changed on screen
- **lesson long-29-option**: nothing changed on screen
- **lesson long-30-check**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 31767 | 0 |  / 2842 | ⚠ blank 141 frames, first at +167 ms; slow switch 31767 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 | 8274 /  | ok |
| lesson | lesson-clear0-later-1 | tap  | 6x | 0 | 0 | 0 | 4114 /  | ok |
| lesson | path-open-playing | tap  | 6x | 700 | None | 700 | 2406 / 963 | ⚠ slow first reaction 700 ms |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 7716 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 2078 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2000 | None | 0 | 1507 /  | ⚠ slow first reaction 2000 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 5037 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1711 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 7858 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 1810 /  | ok |
| lesson | lesson-7-start-card | tap  | 6x | 0 | 867 | 867 | 2013 / 1633 | ⚠ blank 92 frames, first at +867 ms; slow switch 867 ms |
| lesson | lesson-8-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-10-green-button | tap  | 6x | 0 | None | 600 |  /  | ok |
| lesson | lesson-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-12-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | lesson-13-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-13-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-13-report-send | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | lesson-13-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-15-sheet-continue | tap  | 6x | 0 | None | 400 |  /  | ok |
| lesson | lesson-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | lesson-leave-confirm | tap  | 6x | 0 | 0 | 833 | 1392 / 632 | ok |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 567 | 1167 | 1362 / 817 | ⚠ blank 9 frames, first at +567 ms; slow switch 567 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-4-option | tap  | 6x | 0 | None | 733 |  /  | ok |
| lesson | long-5-intro-continue | tap  | 6x | 0 | 300 | 467 |  / 1106 | ok |
| lesson | long-6-scroll-hadith | swipe  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-6-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px |
| lesson | long-6-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-6-options-scroll-alone | check | | | | | | ok: swipe in the options: question/bar moved 0 px, hadith moved ? px |
| lesson | long-7-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-send | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| lesson | long-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-8-check | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-9-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-11-green-button | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved ? px |
| lesson | long-12-sheet-continue | tap  | 6x | 0 | 0 | 133 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-15-sheet-continue | tap  | 6x | 0 | 133 | 133 |  /  | ok |
| lesson | long-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-17-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-18-sheet-continue | tap  | 6x | 0 | 67 | 67 |  /  | ok |
| lesson | long-19-option | tap  | 6x | 0 | None | 1000 |  /  | ok |
| lesson | long-20-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-21-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-22-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-23-green-button | tap  | 6x | 0 | None | 500 |  / 1199 | ok |
| lesson | long-24-sheet-continue | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| lesson | long-25-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-26-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-27-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-28-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-29-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1133 | 1169 / 623 | ok |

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
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:67
cut 32px: Al-Baqara · 2:68
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
```

## Vibrations asked for by the app (46 in dumpsys vibrator_manager)

```
createTime: 12-08 06:15:30.485, startTime: 12-08 06:15:30.486, endTime: 12-08 06:15:30.541, durationMs: 56, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:21:44.930, startTime: 12-08 06:21:44.933, endTime: 12-08 06:21:44.989, durationMs: 59, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=10}, Step{amplitude=0.0, frequencyHz=0.0, duration=40}, Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=UNKNOWN Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:03:11.881, startTime: 12-08 06:03:11.892, endTime: 12-08 06:03:12.125, durationMs: 245, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:04:18.014, startTime: 12-08 06:04:18.014, endTime: 12-08 06:04:18.120, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:08:01.145, startTime: 12-08 06:08:01.148, endTime: 12-08 06:08:01.255, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:08:38.180, startTime: 12-08 06:08:38.182, endTime: 12-08 06:08:38.283, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:10:14.723, startTime: 12-08 06:10:14.725, endTime: 12-08 06:10:14.902, durationMs: 179, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:11:31.949, startTime: 12-08 06:11:31.949, endTime: 12-08 06:11:32.056, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:11:50.937, startTime: 12-08 06:11:50.937, endTime: 12-08 06:11:51.039, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:02.971, startTime: 12-08 06:12:02.971, endTime: 12-08 06:12:03.074, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:25.688, startTime: 12-08 06:12:25.688, endTime: 12-08 06:12:25.844, durationMs: 156, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:37.242, startTime: 12-08 06:12:37.242, endTime: 12-08 06:12:37.343, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:48.317, startTime: 12-08 06:12:48.317, endTime: 12-08 06:12:48.420, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:00.349, startTime: 12-08 06:13:00.349, endTime: 12-08 06:13:00.454, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:12.353, startTime: 12-08 06:13:12.353, endTime: 12-08 06:13:12.455, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:25.716, startTime: 12-08 06:13:25.716, endTime: 12-08 06:13:25.820, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:38.666, startTime: 12-08 06:13:38.667, endTime: 12-08 06:13:38.767, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:49.786, startTime: 12-08 06:13:49.787, endTime: 12-08 06:13:49.888, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:01.133, startTime: 12-08 06:14:01.134, endTime: 12-08 06:14:01.240, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:19.573, startTime: 12-08 06:14:19.573, endTime: 12-08 06:14:19.680, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:42.619, startTime: 12-08 06:14:42.619, endTime: 12-08 06:14:42.720, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:54.809, startTime: 12-08 06:14:54.810, endTime: 12-08 06:14:54.918, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:15:06.171, startTime: 12-08 06:15:06.171, endTime: 12-08 06:15:06.272, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:15:17.825, startTime: 12-08 06:15:17.826, endTime: 12-08 06:15:17.927, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:15:29.354, startTime: 12-08 06:15:29.354, endTime: 12-08 06:15:29.456, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:16:11.919, startTime: 12-08 06:16:11.919, endTime: 12-08 06:16:12.020, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:16:23.528, startTime: 12-08 06:16:23.529, endTime: 12-08 06:16:23.630, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:16:36.775, startTime: 12-08 06:16:36.775, endTime: 12-08 06:16:36.877, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:16:50.176, startTime: 12-08 06:16:50.176, endTime: 12-08 06:16:50.283, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:04.369, startTime: 12-08 06:17:04.370, endTime: 12-08 06:17:04.470, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:16.310, startTime: 12-08 06:17:16.311, endTime: 12-08 06:17:16.414, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:28.581, startTime: 12-08 06:17:28.581, endTime: 12-08 06:17:28.683, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:41.839, startTime: 12-08 06:17:41.839, endTime: 12-08 06:17:41.940, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:54.264, startTime: 12-08 06:17:54.264, endTime: 12-08 06:17:54.365, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:18:05.164, startTime: 12-08 06:18:05.164, endTime: 12-08 06:18:05.265, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:18:17.817, startTime: 12-08 06:18:17.818, endTime: 12-08 06:18:17.919, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:18:29.343, startTime: 12-08 06:18:29.343, endTime: 12-08 06:18:29.445, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:18:40.080, startTime: 12-08 06:18:40.081, endTime: 12-08 06:18:40.184, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:19:54.533, startTime: 12-08 06:19:54.534, endTime: 12-08 06:19:54.636, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:20:06.244, startTime: 12-08 06:20:06.245, endTime: 12-08 06:20:06.348, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
