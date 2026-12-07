# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **popups popups-goals**: blank 19 frames, first at +0 ms; slow switch 967 ms
- **popups popups-gifts-first**: FAIL, no gift calendar seen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| popups | popups-goals | route #/goals | 6x | 0 | 967 | 4800 | 4310 / 20 | ⚠ blank 19 frames, first at +0 ms; slow switch 967 ms |
| popups | popups-one-at-a-time | check | | | | | | ok: never both on screen |
| popups | popups-gifts-first | check | | | | | | ⚠ FAIL: no gift calendar seen |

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
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
