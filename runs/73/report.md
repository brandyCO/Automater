# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **goals goals-open**: blank 158 frames, first at -100 ms; slow first reaction 5167 ms
- **goals goals-read**: nothing changed on screen
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art Nati]
- **goals goals-read-back**: blank 9 frames, first at +0 ms
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- **goals goals-top-count**: blank 2 frames, first at +333 ms
- **goals goals-top-go**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 5167 | None | 5167 | 9497 / 6029 | ⚠ blank 158 frames, first at -100 ms; slow first reaction 5167 ms |
| goals | goals-clear-later-0 | tap  | 6x | 0 | 0 | 0 | 5219 /  | ok |
| goals | goals-top-read | route #/goals | 6x | 0 | None | 0 | 3326 /  | ok |
| goals | goals-read | tap  | 6x | None | None | 0 | 5861 /  | ⚠ nothing changed on screen |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art Nati] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 2067 |  / 2035 | ⚠ blank 9 frames, first at +0 ms |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 400 | 700 | 971 / 131 | ⚠ blank 2 frames, first at +333 ms |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 11023 /  | ⚠ nothing changed on screen |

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

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-08 00:13:54.254, startTime: 12-08 00:13:54.277, endTime: 12-08 00:13:54.414, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
