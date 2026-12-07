# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **reader reader-bars-together**: FAIL, first tap toggles both: false; per shot top/bottom: AA AB AA AA ?? ?? ?B ?A ?B
- **reader reader-bars-together-playing**: FAIL, listening: first tap toggles both: true; per shot top/bottom: AA BB BA AA B?

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-bars-together | check | | | | | | ⚠ FAIL: first tap toggles both: false; per shot top/bottom: AA AB AA AA ?? ?? ?B ?A ?B |
| reader | reader-bars-together-playing | check | | | | | | ⚠ FAIL: listening: first tap toggles both: true; per shot top/bottom: AA BB BA AA B? |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 2367 |  /  | ok |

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
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
