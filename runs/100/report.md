# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **hadith hd-goals**: blank 18 frames, first at +0 ms; slow switch 600 ms
- **hadith hd-open**: blank 10 frames, first at +833 ms; slow switch 833 ms
- **hadith hd-save**: slow first reaction 267 ms
- **hadith hd-mine**: slow switch 1133 ms
- **hadith hd-mine-back**: slow switch 667 ms
- **hadith hd-copy**: nothing changed on screen
- **hadith hd-copy-works**: FAIL, Copy -> "Copied"
- **hadith hd-both-link-share-made**: FAIL, no Share button in the sheet
- **hadith hd-ar-card-sheet-opens**: FAIL, Share tapped: no "Share this hadith" sheet (see shots)
- **hadith hd-tr-card-sheet-opens**: FAIL, Share tapped: no "Share this hadith" sheet (see shots)
- **hadith hd-back-to-goals**: FAIL, hadith + Back -> #/s/1/1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadith | hd-goals | route #/goals | 6x | 0 | 600 | 1533 | 866 / 214 | ⚠ blank 18 frames, first at +0 ms; slow switch 600 ms |
| hadith | hd-find-pop0-later | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| hadith | hd-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1939) |
| hadith | hd-open | tap  | 6x | 0 | 833 | 1633 | 610 /  | ⚠ blank 10 frames, first at +833 ms; slow switch 833 ms |
| hadith | hd-opens | check | | | | | | ok: Read on the card -> #/hadith/4449 (show - ms) |
| hadith | hd-mode-arabic | tap  | 6x | 0 | None | 0 | 1488 /  | ok |
| hadith | hd-mode-translation | tap  | 6x | 0 | None | 0 | 1776 /  | ok |
| hadith | hd-mode-both | tap  | 6x | 0 | None | 0 | 980 /  | ok |
| hadith | hd-save | tap  | 6x | 267 | None | 767 | 1287 /  | ⚠ slow first reaction 267 ms |
| hadith | hd-save-works | check | | | | | | ok: Save -> Saved / "Saved to My hadiths" |
| hadith | hd-mine | route #/hadith | 6x | 0 | 1133 | 1133 | 886 / 514 | ⚠ slow switch 1133 ms |
| hadith | hd-mine-lists-it | check | | | | | | ok: My hadiths lists the saved hadith (not the empty line) |
| hadith | hd-mine-back | key KEYCODE_BACK | 6x | 0 | 667 | 1000 | 843 / 203 | ⚠ slow switch 667 ms |
| hadith | hd-unsave | tap  | 6x | None | None | 0 | 890 /  | ok |
| hadith | hd-copy | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| hadith | hd-copy-works | check | | | | | | ⚠ FAIL: Copy -> "Copied" |
| hadith | hd-both-link-share | tap  | 6x | 0 | 367 | 367 |  / 394 | ok |
| hadith | hd-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-both-link-pick-with | tap  | 6x | 0 | None | 200 |  /  | ok |
| hadith | hd-both-link-share-made | check | | | | | | ⚠ FAIL: no Share button in the sheet |
| hadith | hd-both-link-close | key KEYCODE_BACK | 6x | 0 | 33 | 300 | 631 / 243 | ok |
| hadith | hd-ar-card-share | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| hadith | hd-ar-card-sheet-opens | check | | | | | | ⚠ FAIL: Share tapped: no "Share this hadith" sheet (see shots) |
| hadith | hd-tr-card-share | tap  | 6x | 0 | None | 0 | 11161 /  | ok |
| hadith | hd-tr-card-sheet-opens | check | | | | | | ⚠ FAIL: Share tapped: no "Share this hadith" sheet (see shots) |
| hadith | hd-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  / 1081 | ok |
| hadith | hd-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/s/1/1 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/hd-ar-card-share: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 264px: Abu Hurayrah (may Allah be pleased with him) reported: I heard the Messenger of Allah (may Allah's peace and blessings be upon him) say: "None of you should fast on Friday, unless he fasts a day before it or a day after it."
```

## Vibrations asked for by the app (12 in dumpsys vibrator_manager)

```
createTime: 12-08 06:08:10.060, startTime: 12-08 06:08:10.119, endTime: 12-08 06:08:10.291, durationMs: 231, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:11:54.383, startTime: 12-08 06:11:54.387, endTime: 12-08 06:11:54.495, durationMs: 113, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:15.931, startTime: 12-08 06:12:15.931, endTime: 12-08 06:12:16.032, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:24.096, startTime: 12-08 06:12:24.097, endTime: 12-08 06:12:24.198, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:33.456, startTime: 12-08 06:12:33.456, endTime: 12-08 06:12:33.557, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:12:51.567, startTime: 12-08 06:12:51.568, endTime: 12-08 06:12:51.669, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:34.044, startTime: 12-08 06:13:34.044, endTime: 12-08 06:13:34.147, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:13:39.605, startTime: 12-08 06:13:39.606, endTime: 12-08 06:13:39.707, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:20.369, startTime: 12-08 06:14:20.369, endTime: 12-08 06:14:20.472, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:14:32.429, startTime: 12-08 06:14:32.429, endTime: 12-08 06:14:32.530, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:16:31.648, startTime: 12-08 06:16:31.648, endTime: 12-08 06:16:31.755, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:17:43.928, startTime: 12-08 06:17:43.929, endTime: 12-08 06:17:44.029, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
