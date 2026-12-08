# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-count**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | None | 0 | 6298 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 14228 /  | ⚠ nothing changed on screen |
| goals | goals-top-count | route #/goals | 6x | None | None | 0 | 792 /  | ⚠ nothing changed on screen |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 1543 /  | ⚠ nothing changed on screen |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```
