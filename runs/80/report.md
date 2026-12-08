# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **hadith hd-goals**: blank 76 frames, first at +0 ms; slow switch 5967 ms
- **hadith hd-find-pop1-later**: nothing changed on screen
- **hadith hd-open**: blank 78 frames, first at +1300 ms; slow switch 4133 ms
- **hadith hd-save-works**: FAIL, no Save button on the hadith page
- **hadith hd-copy-works**: FAIL, no Copy button on the hadith page
- **hadith hd-both-link-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-ar-card-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-tr-card-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-back-to-goals**: FAIL, hadith + Back -> #/s/1/1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadith | hd-goals | route #/goals | 6x | 0 | 5967 | 5967 | 6530 / 5667 | ⚠ blank 76 frames, first at +0 ms; slow switch 5967 ms |
| hadith | hd-find-pop0-later | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| hadith | hd-find-pop1-later | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| hadith | hd-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1645) |
| hadith | hd-open | tap  | 6x | 0 | 4133 | 4433 | 5399 / 4787 | ⚠ blank 78 frames, first at +1300 ms; slow switch 4133 ms |
| hadith | hd-opens | check | | | | | | ok: Read on the card -> #/hadith/3508 (show 4787 ms) |
| hadith | hd-mode-arabic | tap  | 6x | 0 | None | 0 | 2011 /  | ok |
| hadith | hd-save-works | check | | | | | | ⚠ FAIL: no Save button on the hadith page |
| hadith | hd-copy-works | check | | | | | | ⚠ FAIL: no Copy button on the hadith page |
| hadith | hd-both-link-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-ar-card-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-tr-card-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-back | key KEYCODE_BACK | 6x | 0 | None | 1900 |  / 1055 | ok |
| hadith | hd-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/s/1/1 |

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

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-08 03:14:53.672, startTime: 12-08 03:14:53.721, endTime: 12-08 03:14:53.959, durationMs: 287, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:22:19.581, startTime: 12-08 03:22:19.583, endTime: 12-08 03:22:19.684, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:22:51.216, startTime: 12-08 03:22:51.216, endTime: 12-08 03:22:51.318, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
