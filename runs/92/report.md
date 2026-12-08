# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **hadithar hdar-goals**: blank 69 frames, first at +0 ms; slow switch 2300 ms
- **hadithar hdar-open**: blank 11 frames, first at +0 ms
- **hadithar hdar-opens**: FAIL, Read on the card -> #/s/50/16 (show 4660 ms)
- **hadithar hdar-open-route**: blank 23 frames, first at +100 ms; slow switch 867 ms
- **hadithar hdar-both-link-share-made**: FAIL, no Share button in the sheet
- **hadithar hdar-back**: blank 23 frames, first at +400 ms; slow switch 1167 ms
- **hadithar hdar-back-to-goals**: FAIL, hadith + Back -> #/s/50/16

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithar | hdar-goals | route #/goals | 6x | 0 | 2300 | 2300 | 3513 / 2672 | ⚠ blank 69 frames, first at +0 ms; slow switch 2300 ms |
| hadithar | hdar-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1478) |
| hadithar | hdar-open | tap  | 6x | 0 | 0 | 4567 |  / 4660 | ⚠ blank 11 frames, first at +0 ms |
| hadithar | hdar-opens | check | | | | | | ⚠ FAIL: Read on the card -> #/s/50/16 (show 4660 ms) |
| hadithar | hdar-open-route | route #/hadith/3361 | 6x | 0 | 867 | 1367 | 755 / 435 | ⚠ blank 23 frames, first at +100 ms; slow switch 867 ms |
| hadithar | hdar-both-link-share | tap  | 6x | 0 | None | 933 |  / 547 | ok |
| hadithar | hdar-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithar | hdar-both-link-share-made | check | | | | | | ⚠ FAIL: no Share button in the sheet |
| hadithar | hdar-both-link-close | key KEYCODE_BACK | 6x | 0 | None | 633 |  /  | ok |
| hadithar | hdar-back | key KEYCODE_BACK | 6x | 0 | 1167 | 3200 |  / 1538 | ⚠ blank 23 frames, first at +400 ms; slow switch 1167 ms |
| hadithar | hdar-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/s/50/16 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-08 04:57:20.634, startTime: 12-08 04:57:20.668, endTime: 12-08 04:57:20.814, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:58:07.476, startTime: 12-08 04:58:07.477, endTime: 12-08 04:58:07.579, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
