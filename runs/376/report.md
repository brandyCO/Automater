# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **streakrec sr-goals**: slow switch 1200 ms
- **streakrec sr-streak8**: blank 62 frames, first at +0 ms
- streakrec sr-streak8-close: could not find ['Continue'] on screen
- **streakrec sr-powerup**: nothing changed on screen
- streakrec sr-powerup-close: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| streakrec | sr-goals | route #/goals | 6x | 0 | 1200 | 1200 | 1201 / 174 | ⚠ slow switch 1200 ms |
| streakrec | sr-streak8 | hook moment:streak | 6x | 0 | 0 | 4933 | 2444 /  | ⚠ blank 62 frames, first at +0 ms |
| streakrec | sr-streak8-close | not found on screen: Continue | | | | | | ⚠ |
| streakrec | sr-streak7 | hook moment:streak7 | 6x | 0 | None | 5300 |  / 2691 | ok |
| streakrec | sr-streak7-close | tap  | 6x | 0 | 0 | 500 | 11039 /  | ok |
| streakrec | sr-powerup | hook moment:powerup | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| streakrec | sr-powerup-close | not found on screen: Continue | | | | | | ⚠ |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
