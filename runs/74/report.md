# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (1)

- **popups popups-goals**: blank 30 frames, first at +0 ms; slow switch 1367 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| popups | popups-goals | route #/goals | 6x | 0 | 1367 | 1767 | 2159 / 12 | ⚠ blank 30 frames, first at +0 ms; slow switch 1367 ms |
| popups | popups-one-at-a-time | check | | | | | | ok: never both on screen |
| popups | popups-gifts-first | check | | | | | | ok: gift calendar at 47 s, Ramadan teaser at 260 s |
| popups | popups-ramadan-after-close | check | | | | | | ok: the teaser came after the calendar closed |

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
createTime: 12-08 00:19:15.501, startTime: 12-08 00:19:15.518, endTime: 12-08 00:19:15.698, durationMs: 197, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
