# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **goals goals-top-read**: nothing changed on screen
- goals goals-read: could not find ['Read'] on screen
- **goals goals-top-count**: nothing changed on screen
- goals goals-count: could not find ['Count'] on screen
- goals goals-go: could not find ['Go'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 22238 / 12444 | ok |
| goals | goals-clear-later-0 | tap  | 6x | 0 | 0 | 0 | 11516 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 8248 /  | ⚠ nothing changed on screen |
| goals | goals-read | not found on screen: Read | | | | | | ⚠ |
| goals | goals-top-count | route #/goals | 6x | None | None | 0 | 2164 /  | ⚠ nothing changed on screen |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |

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
createTime: 12-07 23:33:28.000, startTime: 12-07 23:33:28.015, endTime: 12-07 23:33:28.168, durationMs: 168, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
