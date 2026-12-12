# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (27)

- **lesson player-start**: slow switch 2533 ms
- **lesson lesson-coach-1-continue**: slow first reaction 2033 ms; nothing changed on screen
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-1-option**: nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-6-option**: nothing changed on screen
- **lesson lesson-7-option**: nothing changed on screen
- **lesson lesson-8-option**: nothing changed on screen
- **lesson lesson-9-option**: nothing changed on screen
- **lesson lesson-10-option**: nothing changed on screen
- **lesson lesson-11-option**: nothing changed on screen
- **lesson lesson-12-option**: nothing changed on screen
- **lesson lesson-13-option**: nothing changed on screen
- **lesson lesson-14-option**: nothing changed on screen
- **lesson lesson-15-option**: nothing changed on screen
- **lesson lesson-16-option**: nothing changed on screen
- **lesson lesson-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)
- **lesson long-open**: blank 66 frames, first at +67 ms
- **lesson long-4-scroll-hadith**: nothing changed on screen
- **lesson long-4-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-4-scroll-options**: nothing changed on screen
- **lesson long-4-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-answers-stay**: FAIL, options above the "Well done" sheet moved ? px
- **lesson long-21-option**: nothing changed on screen
- **lesson long-25-option**: nothing changed on screen
- **lesson long-29-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lesson | player-start | hook qa:play | 6x | 0 | 2533 | 2767 |  / 2380 | ⚠ slow switch 2533 ms |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 1167 | 1337 / 147 | ok |
| lesson | lesson-coach-0-continue | tap  | 6x | 0 | None | 0 | 2121 /  | ok |
| lesson | lesson-coach-1-continue | tap  | 6x | 2033 | None | 0 | 1768 /  | ⚠ slow first reaction 2033 ms; nothing changed on screen |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 8887 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-option | tap  | 6x | None | None | 0 | 6084 /  | ⚠ nothing changed on screen |
| lesson | lesson-2-green-button | tap  | 6x | 0 | None | 0 | 2204 /  | ok |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 5158 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1773 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 11116 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-option | tap  | 6x | None | None | 0 | 12979 /  | ⚠ nothing changed on screen |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 10913 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 | 998 /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 | 8404 /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 | 8152 /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 12659 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 3362 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 | 13871 /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 | 9407 /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 5930 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 1800 |  / 1329 | ok |
| lesson | lesson-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 0 | 2267 |  / 666 | ⚠ blank 66 frames, first at +67 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 433 |  /  | ok |
| lesson | long-4-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-4-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-4-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-4-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-6-green-button | tap  | 6x | 0 | 67 | 400 |  / 1251 | ok |
| lesson | long-7-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-7-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-7-report-send | tap  | 6x | 0 | 0 | 567 |  /  | ok |
| lesson | long-7-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-9-sheet-continue | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| lesson | long-10-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| lesson | long-12-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 1167 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done" sheet moved ? px |
| lesson | long-15-sheet-continue | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| lesson | long-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-17-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-18-sheet-continue | tap  | 6x | 0 | None | 500 |  /  | ok |
| lesson | long-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-20-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-21-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-22-green-button | tap  | 6x | 0 | 100 | 367 |  /  | ok |
| lesson | long-23-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-24-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-25-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-26-green-button | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| lesson | long-27-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-28-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-29-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-green-button | tap  | 6x | 0 | 0 | 333 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1267 | 1569 / 806 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:41
cut 32px: Al-Baqara · 2:42
cut 32px: Al-Baqara · 2:43
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:45
cut 32px: Al-Baqara · 2:46
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:83
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (34 in dumpsys vibrator_manager)

```
createTime: 12-12 17:14:24.789, startTime: 12-12 17:14:24.793, endTime: 12-12 17:14:24.921, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:15:10.998, startTime: 12-12 17:15:11.003, endTime: 12-12 17:15:11.104, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:17:16.314, startTime: 12-12 17:17:16.371, endTime: 12-12 17:17:16.477, durationMs: 163, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:18:54.393, startTime: 12-12 17:18:54.394, endTime: 12-12 17:18:54.501, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:27:18.333, startTime: 12-12 17:27:18.334, endTime: 12-12 17:27:18.434, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:27:31.065, startTime: 12-12 17:27:31.065, endTime: 12-12 17:27:31.166, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:27:42.869, startTime: 12-12 17:27:42.870, endTime: 12-12 17:27:42.972, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:18.629, startTime: 12-12 17:28:18.630, endTime: 12-12 17:28:18.736, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:31.464, startTime: 12-12 17:28:31.467, endTime: 12-12 17:28:31.628, durationMs: 164, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:32.301, startTime: 12-12 17:28:32.301, endTime: 12-12 17:28:32.380, durationMs: 79, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:32.379, startTime: 12-12 17:28:32.380, endTime: 12-12 17:28:32.483, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:44.882, startTime: 12-12 17:28:44.883, endTime: 12-12 17:28:44.989, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:28:56.534, startTime: 12-12 17:28:56.534, endTime: 12-12 17:28:56.635, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:29:08.782, startTime: 12-12 17:29:08.782, endTime: 12-12 17:29:08.891, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:29:21.176, startTime: 12-12 17:29:21.177, endTime: 12-12 17:29:21.278, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:29:33.573, startTime: 12-12 17:29:33.574, endTime: 12-12 17:29:33.676, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:29:44.196, startTime: 12-12 17:29:44.197, endTime: 12-12 17:29:44.298, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:30:36.609, startTime: 12-12 17:30:36.609, endTime: 12-12 17:30:36.719, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:30:48.847, startTime: 12-12 17:30:48.847, endTime: 12-12 17:30:48.947, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:31:02.052, startTime: 12-12 17:31:02.053, endTime: 12-12 17:31:02.155, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:31:15.413, startTime: 12-12 17:31:15.414, endTime: 12-12 17:31:15.517, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:31:26.898, startTime: 12-12 17:31:26.898, endTime: 12-12 17:31:27.003, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:31:38.641, startTime: 12-12 17:31:38.648, endTime: 12-12 17:31:38.750, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:31:49.524, startTime: 12-12 17:31:49.525, endTime: 12-12 17:31:49.626, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:32:00.924, startTime: 12-12 17:32:00.924, endTime: 12-12 17:32:01.025, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:32:13.016, startTime: 12-12 17:32:13.016, endTime: 12-12 17:32:13.117, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:34:18.735, startTime: 12-12 17:34:18.735, endTime: 12-12 17:34:18.837, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:34:30.245, startTime: 12-12 17:34:30.245, endTime: 12-12 17:34:30.347, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:34:42.115, startTime: 12-12 17:34:42.115, endTime: 12-12 17:34:42.219, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:36:29.722, startTime: 12-12 17:36:29.723, endTime: 12-12 17:36:29.864, durationMs: 142, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:36:42.675, startTime: 12-12 17:36:42.675, endTime: 12-12 17:36:42.778, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:36:56.254, startTime: 12-12 17:36:56.257, endTime: 12-12 17:36:56.358, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:39:51.136, startTime: 12-12 17:39:51.137, endTime: 12-12 17:39:51.238, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 17:40:11.685, startTime: 12-12 17:40:11.685, endTime: 12-12 17:40:11.787, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
