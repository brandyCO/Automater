# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **hadithar hdar-goals**: blank 147 frames, first at +200 ms; slow switch 5100 ms
- **hadithar hdar-open**: blank 29 frames, first at +0 ms; slow switch 967 ms
- **hadithar hdar-opens**: FAIL, Read on the card -> #/s/50/16 (show 3992 ms)
- **hadithar hdar-open-route**: blank 60 frames, first at +133 ms; slow switch 2133 ms
- **hadithar hdar-both-link-share**: recording unreadable
- **hadithar hdar-both-link-share-made**: FAIL, no Share button in the sheet
- **hadithar hdar-both-link-close**: blank 14 frames, first at +533 ms; slow switch 1000 ms
- **hadithar hdar-back-to-goals**: FAIL, hadith + Back -> LEFT THE APP

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithar | hdar-goals | route #/goals | 6x | 0 | 5100 | 5100 | 5803 / 5438 | ⚠ blank 147 frames, first at +200 ms; slow switch 5100 ms |
| hadithar | hdar-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1931) |
| hadithar | hdar-open | tap  | 6x | 0 | 967 | 5767 |  / 3992 | ⚠ blank 29 frames, first at +0 ms; slow switch 967 ms |
| hadithar | hdar-opens | check | | | | | | ⚠ FAIL: Read on the card -> #/s/50/16 (show 3992 ms) |
| hadithar | hdar-open-route | route #/hadith/64637 | 6x | 0 | 2133 | 2533 | 2162 / 1947 | ⚠ blank 60 frames, first at +133 ms; slow switch 2133 ms |
| hadithar | hdar-both-link-share | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| hadithar | hdar-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithar | hdar-both-link-share-made | check | | | | | | ⚠ FAIL: no Share button in the sheet |
| hadithar | hdar-both-link-close | key KEYCODE_BACK | 6x | 0 | 1000 | 3600 |  / 1526 | ⚠ blank 14 frames, first at +533 ms; slow switch 1000 ms |
| hadithar | hdar-back | key KEYCODE_BACK | 6x | 0 | 0 | 133 |  /  | ok |
| hadithar | hdar-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> LEFT THE APP |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-08 03:22:53.856, startTime: 12-08 03:22:53.868, endTime: 12-08 03:22:53.987, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
