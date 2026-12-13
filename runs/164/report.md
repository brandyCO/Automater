# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **finish fin-open**: blank 2 frames, first at +133 ms
- **finish fin-2-option**: recording unreadable
- **finish fin-5-scroll-hadith**: nothing changed on screen
- **finish fin-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **finish fin-5-scroll-options**: nothing changed on screen
- **finish fin-5-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-8-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **notes goals-for-notes-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn/c/arbain/a1/1","html":"native-course","dialogs":[],"nav":"tabbar","at702":["html.native-course","html.native-course","html.native-course","html.native-course","html.native-course"],"w (bar-probe.txt, shots/probe-goals-for-notes.jpg)
- **mushaf mushaf-open**: blank 12 frames, first at +0 ms
- **mushaf mushaf-play**: slow switch 1667 ms
- **mushaf player-away-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/2/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["main.mushaf","main.mushaf","main.mushaf","main.mushaf","main.mushaf"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-player-away-goals.jpg)
- mushaf back-to-recitation: could not find ['recitation', 'Back', 'Return', 'page'] on screen
- **mushaf media-play-with-character**: slow switch 12067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 800 |  / 224 | ⚠ blank 2 frames, first at +133 ms |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 167 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-4-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| finish | fin-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| finish | fin-5-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-5-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-6-option | tap  | 6x | 0 | None | 1133 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 367 |  /  | ok |
| finish | fin-8-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-9-green-button | tap  | 6x | 0 | 167 | 233 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-11-option | tap  | 6x | 0 | 0 | 133 |  /  | ok |
| finish | fin-12-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-13-option | tap  | 6x | 0 | None | 1200 |  /  | ok |
| finish | fin-14-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-15-sheet-continue | tap  | 6x | 0 | 0 | 167 |  /  | ok |
| finish | fin-16-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-17-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| finish | fin-18-sheet-continue | tap  | 6x | 0 | 200 | 400 |  /  | ok |
| finish | fin-19-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-20-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| finish | fin-21-any-green | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| finish | fin-22-option | tap  | 6x | 0 | None | 900 |  /  | ok |
| finish | fin-23-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| notes | goals-for-notes-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn/c/arbain/a1/1","html":"native-course","dialogs":[],"nav":"tabbar","at702":["html.native-course","html.native-course","html.native-course","html.native-course","html.native-course"],"w (bar-probe.txt, shots/probe-goals-for-notes.jpg) |
| notes | goals-for-notes | tap  | 6x | 0 | 0 | 200 |  /  | ok |
| notes | note-short | hook qa:toast | 6x | 0 | None | 800 |  /  | ok |
| notes | note-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| notes | note-long | hook qa:toast-long | 6x | 0 | None | 533 |  /  | ok |
| notes | note-long-continue | tap  | 6x | 0 | None | 67 |  /  | ok |
| mushaf | mushaf-open | route #/s/2 | 6x | 0 | None | 1933 |  / 664 | ⚠ blank 12 frames, first at +0 ms |
| mushaf | mushaf-play | hook qa:play | 6x | 0 | 1667 | 1667 |  / 2066 | ⚠ slow switch 1667 ms |
| mushaf | mushaf-tap-hide | tap  | 6x | 0 | None | 200 |  /  | ok |
| mushaf | mushaf-tap-show | tap  | 6x | 0 | None | 133 |  /  | ok |
| mushaf | player-away-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/2/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["main.mushaf","main.mushaf","main.mushaf","main.mushaf","main.mushaf"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-player-away-goals.jpg) |
| mushaf | player-away-goals | tap  | 6x | 0 | None | 0 |  /  | ok |
| mushaf | back-to-recitation | not found on screen: recitation, Back, Return, page | | | | | | ⚠ |
| mushaf | media-play-with-character | hook qa:play | 6x | 0 | 12067 | 0 |  / 820 | ⚠ slow switch 12067 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 78px: Al-Baqara · 2:2
cut 78px: Al-Baqara · 2:3
cut 78px: Al-Baqara · 2:4
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (30 in dumpsys vibrator_manager)

```
createTime: 12-13 20:03:01.665, startTime: 12-13 20:03:01.672, endTime: 12-13 20:03:01.816, durationMs: 151, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:03:25.914, startTime: 12-13 20:03:25.916, endTime: 12-13 20:03:26.018, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:03:37.585, startTime: 12-13 20:03:37.587, endTime: 12-13 20:03:37.687, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:04:16.384, startTime: 12-13 20:04:16.386, endTime: 12-13 20:04:16.493, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:04:30.453, startTime: 12-13 20:04:30.471, endTime: 12-13 20:04:30.583, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:04:59.600, startTime: 12-13 20:04:59.601, endTime: 12-13 20:04:59.703, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:05:10.383, startTime: 12-13 20:05:10.385, endTime: 12-13 20:05:10.521, durationMs: 138, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:06:16.200, startTime: 12-13 20:06:16.202, endTime: 12-13 20:06:16.302, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:06:28.802, startTime: 12-13 20:06:28.804, endTime: 12-13 20:06:28.910, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:06:42.915, startTime: 12-13 20:06:42.984, endTime: 12-13 20:06:43.084, durationMs: 169, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:06:55.951, startTime: 12-13 20:06:55.952, endTime: 12-13 20:06:56.054, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:07:06.746, startTime: 12-13 20:07:06.746, endTime: 12-13 20:07:06.847, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:07:17.631, startTime: 12-13 20:07:17.632, endTime: 12-13 20:07:17.733, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:08:21.885, startTime: 12-13 20:08:21.885, endTime: 12-13 20:08:21.994, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:08:33.504, startTime: 12-13 20:08:33.508, endTime: 12-13 20:08:33.609, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:08:47.352, startTime: 12-13 20:08:47.352, endTime: 12-13 20:08:47.464, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:12:09.549, startTime: 12-13 20:12:09.556, endTime: 12-13 20:12:09.658, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:12:23.568, startTime: 12-13 20:12:23.568, endTime: 12-13 20:12:23.672, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:12:37.743, startTime: 12-13 20:12:37.744, endTime: 12-13 20:12:37.846, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:19:03.878, startTime: 12-13 20:19:03.879, endTime: 12-13 20:19:03.982, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:22:36.719, startTime: 12-13 20:22:36.719, endTime: 12-13 20:22:36.836, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:23:02.358, startTime: 12-13 20:23:02.359, endTime: 12-13 20:23:02.460, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:24:10.025, startTime: 12-13 20:24:10.025, endTime: 12-13 20:24:10.126, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:22.210, startTime: 12-13 20:25:22.210, endTime: 12-13 20:25:22.311, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:23.401, startTime: 12-13 20:25:23.402, endTime: 12-13 20:25:23.550, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:23.733, startTime: 12-13 20:25:23.733, endTime: 12-13 20:25:23.837, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:23.906, startTime: 12-13 20:25:23.909, endTime: 12-13 20:25:24.009, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:24.229, startTime: 12-13 20:25:24.229, endTime: 12-13 20:25:24.467, durationMs: 238, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:24.789, startTime: 12-13 20:25:24.790, endTime: 12-13 20:25:24.894, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:25:39.944, startTime: 12-13 20:25:39.952, endTime: 12-13 20:25:40.053, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
