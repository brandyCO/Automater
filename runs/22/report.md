# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (1)

- **moments goals-before-moments**: slow switch 12700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 1x | 0 | 12700 | 4867 |  / 2346 | ⚠ slow switch 12700 ms |
| moments | chest-1-show | hook moment:chest | 1x | 0 | None | 5600 |  / 1966 | ok |

## crashes.txt

```
EMULATOR DOWN during moments/chest-1-taps at 2026-12-07T15:53:52.292Z

```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```
