# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **finish fin-open**: nothing changed on screen
- **finish fin-2-option**: nothing changed on screen
- **finish fin-3-green-button**: slow switch 2633 ms
- **finish fin-4-any-green**: slow first reaction 1367 ms
- **finish fin-5-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-17-scroll-hadith**: nothing changed on screen
- **finish fin-17-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px
- **finish fin-17-scroll-options**: nothing changed on screen
- **finish fin-17-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **finish fin-18-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-1-intro-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| finish | fin-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-3-green-button | tap  | 6x | 0 | 2633 | 3267 |  /  | ⚠ slow switch 2633 ms |
| finish | fin-4-any-green | tap  | 6x | 1367 | None | 1633 |  /  | ⚠ slow first reaction 1367 ms |
| finish | fin-5-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-6-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-7-option | tap  | 6x | 0 | None | 1167 |  /  | ok |
| finish | fin-8-intro-continue | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-9-intro-continue | tap  | 6x | 0 | 167 | 267 |  /  | ok |
| finish | fin-10-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-12-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-13-sheet-continue | tap  | 6x | 0 | 133 | 333 |  /  | ok |
| finish | fin-14-any-green | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-15-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-16-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-17-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-17-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved 0 px |
| finish | fin-17-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-17-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| finish | fin-18-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-green-button | tap  | 6x | 0 | None | 833 |  /  | ok |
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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (15 in dumpsys vibrator_manager)

```
createTime: 12-14 11:46:00.191, startTime: 12-14 11:46:00.199, endTime: 12-14 11:46:00.315, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:48:58.100, startTime: 12-14 11:48:58.101, endTime: 12-14 11:48:58.218, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:52:23.723, startTime: 12-14 11:52:23.729, endTime: 12-14 11:52:23.841, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:52:49.319, startTime: 12-14 11:52:49.321, endTime: 12-14 11:52:49.422, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:53:02.980, startTime: 12-14 11:53:02.981, endTime: 12-14 11:53:03.084, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:53:17.668, startTime: 12-14 11:53:17.671, endTime: 12-14 11:53:17.773, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:53:31.731, startTime: 12-14 11:53:31.731, endTime: 12-14 11:53:31.837, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:53:43.897, startTime: 12-14 11:53:43.898, endTime: 12-14 11:53:43.999, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:53:58.179, startTime: 12-14 11:53:58.180, endTime: 12-14 11:53:58.280, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:54:11.834, startTime: 12-14 11:54:11.834, endTime: 12-14 11:54:11.947, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:54:26.077, startTime: 12-14 11:54:26.077, endTime: 12-14 11:54:26.179, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:54:38.258, startTime: 12-14 11:54:38.259, endTime: 12-14 11:54:38.361, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:54:49.835, startTime: 12-14 11:54:49.835, endTime: 12-14 11:54:49.936, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 11:55:01.641, startTime: 12-14 11:55:01.644, endTime: 12-14 11:55:01.748, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 12:01:18.756, startTime: 12-14 12:01:18.758, endTime: 12-14 12:01:18.863, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
