# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **coldlesson cl-1-learn**: slow switch 2300 ms
- **coldlesson cl-2-learn**: slow switch 567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coldlesson | cl-1-learn | tap  | 6x | 0 | 2300 | 2300 | 919 / 65 | ⚠ slow switch 2300 ms |
| coldlesson | cl-1-open | tap  | 6x | 0 | 0 | 0 |  / 762 | ok |
| coldlesson | cl-1-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-1-open.jpg) |
| coldlesson | cl-2-learn | tap  | 6x | 0 | 567 | 2200 | 858 / 82 | ⚠ slow switch 567 ms |
| coldlesson | cl-2-open | tap  | 6x | 0 | 0 | 67 |  / 889 | ok |
| coldlesson | cl-2-lesson-opens | check | | | | | | ok: fresh start -> Learn -> START at once -> #/learn/c/arbain/a1/0 (strip sheets/cl-2-open.jpg) |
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
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-13 02:39:27.727, startTime: 12-13 02:39:27.729, endTime: 12-13 02:39:27.852, durationMs: 125, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 02:40:48.163, startTime: 12-13 02:40:48.205, endTime: 12-13 02:40:48.330, durationMs: 166, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
