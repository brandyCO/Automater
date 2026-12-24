# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-scroll-hadith**: nothing changed on screen
- **finish fin-2-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-2-scroll-options**: nothing changed on screen
- **finish fin-2-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-path-after-lesson**: FAIL, course path after the lesson: 0 words read; no course-path failure

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 600 |  /  | ok |
| finish | fin-2-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-2-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-2-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-2-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-3-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-4-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-5-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-8-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-9-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-10-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-12-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-14-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-20-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-23-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-24-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-26-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-27-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-28-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-31-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-32-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-34-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-35-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-36-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-39-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-40-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-44-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-45-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-46-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-47-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-48-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-49-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-50-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-51-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-52-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-53-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-54-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-55-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-56-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-57-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-58-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-59-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-60-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-61-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-path-after-lesson | check | | | | | | ⚠ FAIL: course path after the lesson: 0 words read; no course-path failure |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-24 07:11:46.646, startTime: 12-24 07:11:46.648, endTime: 12-24 07:11:46.750, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:12:33.203, startTime: 12-24 07:12:33.204, endTime: 12-24 07:12:33.305, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:13:20.601, startTime: 12-24 07:13:20.603, endTime: 12-24 07:13:20.704, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:14:14.637, startTime: 12-24 07:14:14.638, endTime: 12-24 07:14:14.737, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:14:49.484, startTime: 12-24 07:14:49.485, endTime: 12-24 07:14:49.586, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:15:49.512, startTime: 12-24 07:15:49.583, endTime: 12-24 07:15:49.715, durationMs: 203, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:16:44.538, startTime: 12-24 07:16:44.539, endTime: 12-24 07:16:44.640, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:17:30.732, startTime: 12-24 07:17:30.732, endTime: 12-24 07:17:30.877, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:18:54.132, startTime: 12-24 07:18:54.133, endTime: 12-24 07:18:54.247, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:19:47.959, startTime: 12-24 07:19:47.959, endTime: 12-24 07:19:48.062, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:20:39.709, startTime: 12-24 07:20:39.709, endTime: 12-24 07:20:39.810, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:21:38.038, startTime: 12-24 07:21:38.042, endTime: 12-24 07:21:38.143, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:22:17.837, startTime: 12-24 07:22:17.838, endTime: 12-24 07:22:17.939, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:23:03.886, startTime: 12-24 07:23:03.888, endTime: 12-24 07:23:03.988, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:23:40.173, startTime: 12-24 07:23:40.174, endTime: 12-24 07:23:40.282, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:24:43.421, startTime: 12-24 07:24:43.422, endTime: 12-24 07:24:43.529, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:25:12.777, startTime: 12-24 07:25:12.780, endTime: 12-24 07:25:12.880, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:26:00.912, startTime: 12-24 07:26:00.913, endTime: 12-24 07:26:01.023, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:26:52.027, startTime: 12-24 07:26:52.027, endTime: 12-24 07:26:52.133, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:27:39.750, startTime: 12-24 07:27:39.750, endTime: 12-24 07:27:39.856, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:28:40.606, startTime: 12-24 07:28:40.606, endTime: 12-24 07:28:40.707, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:29:34.418, startTime: 12-24 07:29:34.418, endTime: 12-24 07:29:34.524, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:30:22.803, startTime: 12-24 07:30:22.804, endTime: 12-24 07:30:22.905, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:31:23.121, startTime: 12-24 07:31:23.122, endTime: 12-24 07:31:23.223, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:32:01.926, startTime: 12-24 07:32:01.927, endTime: 12-24 07:32:02.028, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:32:59.161, startTime: 12-24 07:32:59.161, endTime: 12-24 07:32:59.266, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:33:51.417, startTime: 12-24 07:33:51.418, endTime: 12-24 07:33:51.519, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:34:31.419, startTime: 12-24 07:34:31.419, endTime: 12-24 07:34:31.520, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:35:17.700, startTime: 12-24 07:35:17.700, endTime: 12-24 07:35:17.800, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:36:09.354, startTime: 12-24 07:36:09.355, endTime: 12-24 07:36:09.457, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:36:50.335, startTime: 12-24 07:36:50.336, endTime: 12-24 07:36:50.436, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:37:56.562, startTime: 12-24 07:37:56.562, endTime: 12-24 07:37:56.664, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:38:44.791, startTime: 12-24 07:38:44.792, endTime: 12-24 07:38:44.893, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:39:41.188, startTime: 12-24 07:39:41.189, endTime: 12-24 07:39:41.365, durationMs: 176, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:40:32.329, startTime: 12-24 07:40:32.331, endTime: 12-24 07:40:32.478, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:41:16.457, startTime: 12-24 07:41:16.461, endTime: 12-24 07:41:16.563, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:42:12.274, startTime: 12-24 07:42:12.275, endTime: 12-24 07:42:12.383, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:42:56.036, startTime: 12-24 07:42:56.048, endTime: 12-24 07:42:56.237, durationMs: 200, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:43:50.058, startTime: 12-24 07:43:50.058, endTime: 12-24 07:43:50.163, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 07:44:28.015, startTime: 12-24 07:44:28.015, endTime: 12-24 07:44:28.115, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
