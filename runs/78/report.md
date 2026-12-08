# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-pop1-later**: nothing changed on screen
- **goals goals-read-pop1-later**: nothing changed on screen
- **goals goals-read-pop1-later**: nothing changed on screen
- **goals goals-read-pop1-later**: nothing changed on screen
- **goals goals-read-pop1-later**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **goals goals-go**: blank 21 frames, first at +0 ms; dark flash at +0 ms
- **goals goals-go-back-to-goals**: FAIL, go + back -> #/learn/1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 4311 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 12366 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop1-later | tap  | 6x | None | None | 0 | 1040 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop1-later | tap  | 6x | None | None | 0 | 9048 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop1-later | tap  | 6x | None | None | 0 | 10861 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop1-later | tap  | 6x | None | None | 0 | 9571 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop1-later | tap  | 6x | None | None | 0 | 5177 /  | ⚠ nothing changed on screen |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | tap  | 6x | 0 | 0 | 1833 | 3789 / 2984 | ⚠ blank 21 frames, first at +0 ms; dark flash at +0 ms |
| goals | goals-go-goes | check | | | | | | ok: go: #/goals -> #/learn/1 [NativeUi.update NativeUi.update Shell.freeze NativeUi.hide Shell.thaw Stage.barOff Speech.available NativeUi.art NativeUi.show NativeUi.update NativeUi.move Nat] |
| goals | goals-go-back | key KEYCODE_BACK | 6x | 0 | None | 167 |  /  | ok |
| goals | goals-go-back-to-goals | check | | | | | | ⚠ FAIL: go + back -> #/learn/1 |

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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-08 03:05:42.590, startTime: 12-08 03:05:42.601, endTime: 12-08 03:05:42.970, durationMs: 380, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:07:46.474, startTime: 12-08 03:07:46.476, endTime: 12-08 03:07:46.579, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:16:12.248, startTime: 12-08 03:16:12.248, endTime: 12-08 03:16:12.364, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
