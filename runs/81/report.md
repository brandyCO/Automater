# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **hadithoff hdoff-goals**: blank 33 frames, first at +0 ms; slow switch 1100 ms
- **hadithoff hdoff-find-pop0-later**: nothing changed on screen
- **hadithoff hdoff-open**: blank 81 frames, first at +1033 ms; dark flash at +1033 ms
- **hadithoff hdoff-both-link-share-button**: FAIL, no Share button on the hadith page
- **hadithoff hdoff-back-to-goals**: FAIL, hadith + Back -> #/s/1/1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithoff | hdoff-goals | route #/goals | 6x | 0 | 1100 | 1200 | 1264 / 971 | ⚠ blank 33 frames, first at +0 ms; slow switch 1100 ms |
| hadithoff | hdoff-find-pop0-later | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| hadithoff | hdoff-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1925) |
| hadithoff | hdoff-open | tap  | 6x | 0 | None | 4500 | 5801 / 5168 | ⚠ blank 81 frames, first at +1033 ms; dark flash at +1033 ms |
| hadithoff | hdoff-opens | check | | | | | | ok: Read on the card -> #/hadith/3652 (show 5168 ms) |
| hadithoff | hdoff-both-link-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadithoff | hdoff-back | key KEYCODE_BACK | 6x | 0 | None | 2267 |  / 802 | ok |
| hadithoff | hdoff-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/s/1/1 |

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
createTime: 12-08 03:30:34.452, startTime: 12-08 03:30:34.458, endTime: 12-08 03:30:34.731, durationMs: 279, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
