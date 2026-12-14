# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **recog rc-1-lesson**: nothing changed on screen
- **recog rc-2-lesson**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| recog | rc-1-lesson | route #/learn/c/arbain/a1/1 | 6x | None | None | 0 |  / 266 | ⚠ nothing changed on screen |
| recog | rc-1-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/a1/1 |
| recog | rc-2-lesson | route #/learn/c/arbain/a1/1 | 6x |  |  |  |  / 285 | ⚠ recording unreadable |
| recog | rc-2-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/a1/1 |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
