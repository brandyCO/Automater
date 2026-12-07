# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **reader reader-no-moment-while-tapping**: FAIL, a reward moment played during the taps: ....MMMMM
- **reader reader-bars-together**: FAIL, bars.py failed
- **reader reader-bars-together-playing**: FAIL, bars.py failed

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ⚠ FAIL: a reward moment played during the taps: ....MMMMM |
| reader | reader-bars-together | check | | | | | | ⚠ FAIL: bars.py failed |
| reader | reader-bars-together-playing | check | | | | | | ⚠ FAIL: bars.py failed |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 3400 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-07 17:45:31.513, startTime: 12-07 17:45:31.523, endTime: 12-07 17:45:31.598, durationMs: 85, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 17:45:42.003, startTime: 12-07 17:45:42.004, endTime: 12-07 17:45:42.010, durationMs: 8, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 17:45:43.203, startTime: 12-07 17:45:43.204, endTime: 12-07 17:45:43.210, durationMs: 7, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 17:45:48.461, startTime: 12-07 17:45:48.461, endTime: 12-07 17:45:48.468, durationMs: 8, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 17:46:14.367, startTime: 12-07 17:46:14.368, endTime: 12-07 17:46:14.471, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
