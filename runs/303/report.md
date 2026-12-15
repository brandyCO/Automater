# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (67)

- **finish fin-open**: recording unreadable
- **finish fin-2-option**: recording unreadable
- **finish fin-4-option**: recording unreadable
- **finish fin-8-option**: recording unreadable
- **finish fin-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **finish fin-14-option**: nothing changed on screen
- **finish fin-15-check**: recording unreadable
- **finish fin-16-option**: nothing changed on screen
- **finish fin-17-check**: nothing changed on screen
- **finish fin-18-option**: nothing changed on screen
- **finish fin-19-check**: recording unreadable
- **finish fin-20-option**: nothing changed on screen
- **finish fin-21-check**: recording unreadable
- **finish fin-22-option**: nothing changed on screen
- **finish fin-23-check**: recording unreadable
- **finish fin-24-option**: nothing changed on screen
- **finish fin-25-check**: recording unreadable
- **finish fin-26-option**: nothing changed on screen
- **finish fin-27-check**: nothing changed on screen
- **finish fin-28-option**: nothing changed on screen
- **finish fin-29-check**: recording unreadable
- **finish fin-30-option**: nothing changed on screen
- **finish fin-31-check**: recording unreadable
- **finish fin-32-option**: nothing changed on screen
- **finish fin-33-check**: recording unreadable
- **finish fin-34-option**: nothing changed on screen
- **finish fin-35-check**: recording unreadable
- **finish fin-36-option**: nothing changed on screen
- **finish fin-37-check**: recording unreadable
- **finish fin-38-option**: nothing changed on screen
- **finish fin-39-check**: recording unreadable
- **finish fin-40-option**: nothing changed on screen
- **finish fin-41-check**: recording unreadable
- **finish fin-42-option**: nothing changed on screen
- **finish fin-43-check**: nothing changed on screen
- **finish fin-44-option**: nothing changed on screen
- **finish fin-45-check**: recording unreadable
- **finish fin-46-option**: nothing changed on screen
- **finish fin-47-check**: recording unreadable
- **finish fin-48-option**: nothing changed on screen
- **finish fin-49-check**: recording unreadable
- **finish fin-50-option**: nothing changed on screen
- **finish fin-51-check**: recording unreadable
- **finish fin-52-option**: nothing changed on screen
- **finish fin-53-check**: nothing changed on screen
- **finish fin-54-option**: nothing changed on screen
- **finish fin-55-check**: recording unreadable
- **finish fin-56-option**: nothing changed on screen
- **finish fin-57-check**: recording unreadable
- **finish fin-58-option**: nothing changed on screen
- **finish fin-59-check**: recording unreadable
- **finish fin-60-option**: nothing changed on screen
- **finish fin-61-check**: recording unreadable
- **finish fin-62-option**: nothing changed on screen
- **finish fin-63-check**: recording unreadable
- **finish fin-64-option**: nothing changed on screen
- **finish fin-65-check**: recording unreadable
- **finish fin-66-option**: nothing changed on screen
- **finish fin-67-check**: recording unreadable
- **finish fin-68-option**: nothing changed on screen
- **finish fin-69-check**: nothing changed on screen
- **finish fin-70-option**: nothing changed on screen
- **finish fin-71-check**: recording unreadable
- **finish fin-72-option**: nothing changed on screen
- **finish fin-73-check**: recording unreadable
- **finish fin-74-option**: nothing changed on screen
- **finish fin-75-check**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| finish | fin-open | route #/learn/c/understand/u1/0 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-1-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-2-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-3-green-button | tap  | 6x | 0 | None | 200 |  /  | ok |
| finish | fin-4-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-5-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-7-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| finish | fin-8-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-9-green-button | tap  | 6x | 0 | 67 | 0 |  /  | ok |
| finish | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| finish | fin-11-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| finish | fin-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| finish | fin-12-sheet-continue | tap  | 6x | 0 | 67 | 0 |  /  | ok |
| finish | fin-13-any-green | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| finish | fin-14-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-15-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-16-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-17-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-18-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-19-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-20-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-21-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-22-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-23-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-24-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-25-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-26-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-27-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-28-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-29-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-30-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-31-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-32-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-33-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-34-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-35-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-36-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-37-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-38-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-39-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-40-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-41-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-42-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-43-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-44-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-45-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-46-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-47-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-48-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-49-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-50-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-51-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-52-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-53-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-54-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-55-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-56-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-57-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-58-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-59-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-60-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-61-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-62-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-63-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-64-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-65-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-66-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-67-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-68-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-69-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-70-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-71-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-72-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-73-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| finish | fin-74-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| finish | fin-75-check | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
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

## Vibrations asked for by the app (10 in dumpsys vibrator_manager)

```
createTime: 12-15 11:08:24.126, startTime: 12-15 11:08:24.129, endTime: 12-15 11:08:24.263, durationMs: 138, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:08:49.772, startTime: 12-15 11:08:49.773, endTime: 12-15 11:08:49.875, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:09:14.531, startTime: 12-15 11:09:14.532, endTime: 12-15 11:09:14.641, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:09:25.624, startTime: 12-15 11:09:25.625, endTime: 12-15 11:09:25.726, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:09:37.747, startTime: 12-15 11:09:37.752, endTime: 12-15 11:09:37.868, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:09:59.231, startTime: 12-15 11:09:59.232, endTime: 12-15 11:09:59.334, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:10:11.326, startTime: 12-15 11:10:11.328, endTime: 12-15 11:10:11.430, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:10:23.657, startTime: 12-15 11:10:23.658, endTime: 12-15 11:10:23.761, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:10:35.361, startTime: 12-15 11:10:35.362, endTime: 12-15 11:10:35.463, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-15 11:10:47.516, startTime: 12-15 11:10:47.517, endTime: 12-15 11:10:47.618, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
