# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **studiohang studio-offline-cold**: blank 189 frames, first at +0 ms
- **studiohang studio-offline-new-open**: slow switch 1533 ms
- **studiohang studio-offline-new-answers**: FAIL, offline, never opened: 90.1 s, status "You are offline, and this recitation is not on your device yet. Connect once to download it; after that it works offline too."

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| studiohang | studio-online-open | route #/reel/112/1-4 | 6x | 0 | 0 | 0 |  /  | ok |
| studiohang | studio-online-loads | check | | | | | | ok: online: 6.1 s, status "" |
| studiohang | studio-offline-cold | launch  | 6x | 0 | 0 | 133 |  /  | ⚠ blank 189 frames, first at +0 ms |
| studiohang | studio-offline-kept-loads | check | | | | | | ok: offline, reel opened before: 6.4 s, status "" |
| studiohang | studio-offline-new-open | route #/reel/2/255-256 | 6x | 0 | 1533 | 1533 | 1370 /  | ⚠ slow switch 1533 ms |
| studiohang | studio-offline-new-answers | check | | | | | | ⚠ FAIL: offline, never opened: 90.1 s, status "You are offline, and this recitation is not on your device yet. Connect once to download it; after that it works offline too." |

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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
