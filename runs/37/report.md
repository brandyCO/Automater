# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **reader reader-no-moment-while-tapping**: FAIL, a reward moment played during the taps: .....MM..
- **reader reader-bars-together**: FAIL, first tap toggles both: false; per shot top/bottom: AA AA AA ?A AA ??(moment) ??(moment) AA AA
- **reader reader-bars-together-playing**: FAIL, listening: first tap toggles both: true; per shot top/bottom: AA BB ?? A? A?

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ⚠ FAIL: a reward moment played during the taps: .....MM.. |
| reader | reader-bars-together | check | | | | | | ⚠ FAIL: first tap toggles both: false; per shot top/bottom: AA AA AA ?A AA ??(moment) ??(moment) AA AA |
| reader | reader-bars-together-playing | check | | | | | | ⚠ FAIL: listening: first tap toggles both: true; per shot top/bottom: AA BB ?? A? A? |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 0 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: undefined -> undefined |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
