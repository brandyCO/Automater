# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **hadithoff hdoff-goals**: blank 19 frames, first at +0 ms; slow switch 633 ms
- **hadithoff hdoff-card-shows**: FAIL, no HADITH OF THE DAY card found on Goals after 10 swipes
- **hadithoff hdoff-open-route**: recording unreadable
- **hadithoff hdoff-both-link-share-made**: FAIL, no Share button in the sheet
- **hadithoff hdoff-back**: slow switch 1033 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithoff | hdoff-goals | route #/goals | 6x | 0 | 633 | 1000 | 906 / 391 | ⚠ blank 19 frames, first at +0 ms; slow switch 633 ms |
| hadithoff | hdoff-card-shows | check | | | | | | ⚠ FAIL: no HADITH OF THE DAY card found on Goals after 10 swipes |
| hadithoff | hdoff-open-route | route #/hadith/3478 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| hadithoff | hdoff-both-link-share | tap  | 6x | 0 | None | 533 |  / 744 | ok |
| hadithoff | hdoff-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithoff | hdoff-both-link-share-made | check | | | | | | ⚠ FAIL: no Share button in the sheet |
| hadithoff | hdoff-both-link-close | key KEYCODE_BACK | 6x | 0 | None | 800 |  /  | ok |
| hadithoff | hdoff-back | key KEYCODE_BACK | 6x | 0 | 1033 | 1167 | 982 / 174 | ⚠ slow switch 1033 ms |
| hadithoff | hdoff-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |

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
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-08 04:55:00.821, startTime: 12-08 04:55:00.825, endTime: 12-08 04:55:00.958, durationMs: 136, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:55:58.161, startTime: 12-08 04:55:58.162, endTime: 12-08 04:55:58.266, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
