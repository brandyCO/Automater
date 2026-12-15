# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **finish fin-open**: recording unreadable
- **finish fin-2-option**: recording unreadable
- **finish fin-4-option**: recording unreadable
- **finish fin-8-option**: nothing changed on screen
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-8-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-9-green-button | tap  | 6x | 0 | 100 | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 133 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-12-sheet-continue | tap  | 6x | 0 | 167 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-picture | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-15-check | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-16-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-17-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-18-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-19-sheet-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-20-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-21-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-22-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-25-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-26-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| finish | fin-27-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-29-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-30-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-31-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-32-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-33-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-34-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-35-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-36-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-37-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-38-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-39-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-40-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-41-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-42-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-43-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-44-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-45-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-46-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-47-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-48-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-49-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-50-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-51-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-52-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-53-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-54-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-55-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-56-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-57-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-58-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-59-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-60-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-61-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-62-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-63-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-64-option | tap  | 6x | 0 | None | 0 |  /  | ok |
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

## Vibrations asked for by the app (51 in dumpsys vibrator_manager)

```
createTime: 12-15 15:28:48.640, startTime: 12-15 15:28:48.641, endTime: 12-15 15:28:48.742, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:29:00.402, startTime: 12-15 15:29:00.402, endTime: 12-15 15:29:00.503, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:29:11.694, startTime: 12-15 15:29:11.694, endTime: 12-15 15:29:11.795, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:29:23.655, startTime: 12-15 15:29:23.657, endTime: 12-15 15:29:23.767, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:30:17.246, startTime: 12-15 15:30:17.250, endTime: 12-15 15:30:17.350, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:30:28.996, startTime: 12-15 15:30:28.996, endTime: 12-15 15:30:29.097, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:30:41.065, startTime: 12-15 15:30:41.065, endTime: 12-15 15:30:41.166, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:31:32.843, startTime: 12-15 15:31:32.844, endTime: 12-15 15:31:32.948, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:31:44.581, startTime: 12-15 15:31:44.581, endTime: 12-15 15:31:44.682, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:31:56.464, startTime: 12-15 15:31:56.464, endTime: 12-15 15:31:56.627, durationMs: 163, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:32:08.288, startTime: 12-15 15:32:08.288, endTime: 12-15 15:32:08.390, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:32:28.724, startTime: 12-15 15:32:28.725, endTime: 12-15 15:32:28.829, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:32:40.559, startTime: 12-15 15:32:40.561, endTime: 12-15 15:32:40.664, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:33:37.001, startTime: 12-15 15:33:37.003, endTime: 12-15 15:33:37.104, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:34:47.041, startTime: 12-15 15:34:47.042, endTime: 12-15 15:34:47.221, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:35:48.476, startTime: 12-15 15:35:48.477, endTime: 12-15 15:35:48.617, durationMs: 142, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:36:53.057, startTime: 12-15 15:36:53.058, endTime: 12-15 15:36:53.161, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:37:55.705, startTime: 12-15 15:37:55.706, endTime: 12-15 15:37:55.807, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:39:12.144, startTime: 12-15 15:39:12.147, endTime: 12-15 15:39:12.251, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:40:11.133, startTime: 12-15 15:40:11.135, endTime: 12-15 15:40:11.236, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:41:32.343, startTime: 12-15 15:41:32.344, endTime: 12-15 15:41:32.446, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:42:55.175, startTime: 12-15 15:42:55.207, endTime: 12-15 15:42:55.308, durationMs: 132, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:44:10.053, startTime: 12-15 15:44:10.053, endTime: 12-15 15:44:10.155, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:45:33.730, startTime: 12-15 15:45:33.730, endTime: 12-15 15:45:33.835, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:46:17.057, startTime: 12-15 15:46:17.058, endTime: 12-15 15:46:17.162, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:47:10.545, startTime: 12-15 15:47:10.545, endTime: 12-15 15:47:10.646, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:48:07.158, startTime: 12-15 15:48:07.158, endTime: 12-15 15:48:07.259, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:49:22.690, startTime: 12-15 15:49:22.690, endTime: 12-15 15:49:22.794, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:50:27.882, startTime: 12-15 15:50:27.882, endTime: 12-15 15:50:27.983, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:51:51.786, startTime: 12-15 15:51:51.787, endTime: 12-15 15:51:51.888, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:52:58.359, startTime: 12-15 15:52:58.360, endTime: 12-15 15:52:58.463, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:53:51.793, startTime: 12-15 15:53:51.794, endTime: 12-15 15:53:51.899, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:54:42.185, startTime: 12-15 15:54:42.185, endTime: 12-15 15:54:42.286, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:55:43.535, startTime: 12-15 15:55:43.541, endTime: 12-15 15:55:43.643, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:57:03.773, startTime: 12-15 15:57:03.773, endTime: 12-15 15:57:03.874, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:57:48.195, startTime: 12-15 15:57:48.197, endTime: 12-15 15:57:48.309, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 15:58:50.316, startTime: 12-15 15:58:50.319, endTime: 12-15 15:58:50.421, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 16:00:09.984, startTime: 12-15 16:00:09.987, endTime: 12-15 16:00:10.124, durationMs: 139, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 16:01:05.670, startTime: 12-15 16:01:05.671, endTime: 12-15 16:01:05.778, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 16:02:07.100, startTime: 12-15 16:02:07.100, endTime: 12-15 16:02:07.201, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
