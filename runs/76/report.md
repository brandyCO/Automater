# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **goals goals-open**: slow switch 6400 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: nothing changed on screen
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ]
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- **goals goals-count-pop4-x**: nothing changed on screen
- **goals goals-count-pop4-x**: nothing changed on screen
- **goals goals-count-pop4-x**: nothing changed on screen
- **goals goals-count-pop4-x**: nothing changed on screen
- **goals goals-count-pop4-x**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **goals goals-go-pop0-x**: nothing changed on screen
- **goals goals-go-pop0-x**: nothing changed on screen
- **goals goals-go-pop0-x**: nothing changed on screen
- **goals goals-go-pop0-x**: nothing changed on screen
- **goals goals-go-pop0-x**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 6400 | 0 | 75179 / 35319 | ⚠ slow switch 6400 ms |
| goals | goals-clear-later-0 | tap  | 6x | 0 | 0 | 0 | 5161 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 4842 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | None | None | 0 | 15804 /  | ⚠ nothing changed on screen |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 1633 |  / 2282 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 467 | 1033 | 2915 / 126 | ok |
| goals | goals-count-pop4-x | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-count-pop4-x | tap  | 6x | None | None | 0 | 12245 /  | ⚠ nothing changed on screen |
| goals | goals-count-pop4-x | tap  | 6x | None | None | 0 | 8198 /  | ⚠ nothing changed on screen |
| goals | goals-count-pop4-x | tap  | 6x | None | None | 0 | 4781 /  | ⚠ nothing changed on screen |
| goals | goals-count-pop4-x | tap  | 6x | None | None | 0 | 13179 /  | ⚠ nothing changed on screen |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-x | tap  | 6x | None | None | 0 | 5919 /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-x | tap  | 6x | None | None | 0 | 12716 /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-x | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-x | tap  | 6x | None | None | 0 | 1551 /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-x | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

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
createTime: 12-08 01:40:47.367, startTime: 12-08 01:40:47.391, endTime: 12-08 01:40:47.535, durationMs: 169, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 02:00:10.436, startTime: 12-08 02:00:10.438, endTime: 12-08 02:00:10.539, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 02:01:04.595, startTime: 12-08 02:01:04.595, endTime: 12-08 02:01:04.699, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
