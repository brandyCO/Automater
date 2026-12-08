# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **hadith hd-goals**: blank 46 frames, first at +0 ms; slow switch 1733 ms
- **hadith hd-open**: blank 23 frames, first at +1033 ms; dark flash at +1033 ms; slow switch 1033 ms
- **hadith hd-save**: slow first reaction 533 ms
- **hadith hd-mine**: blank 183 frames, first at +1733 ms
- **hadith hd-mine-back**: blank 16 frames, first at -100 ms
- **hadith hd-copy-works**: FAIL, no Copy button on the hadith page
- **hadith hd-both-link-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-ar-card-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-tr-card-share-button**: FAIL, no Share button on the hadith page
- **hadith hd-back**: blank 3 frames, first at -100 ms
- **hadith hd-warm-open**: blank 2 frames, first at +967 ms; dark flash at +967 ms; slow switch 967 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadith | hd-goals | route #/goals | 6x | 0 | 1733 | 2267 | 2216 / 1051 | ⚠ blank 46 frames, first at +0 ms; slow switch 1733 ms |
| hadith | hd-find-pop1-later | tap  | 6x | 0 | 0 | 0 | 13269 /  | ok |
| hadith | hd-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1449) |
| hadith | hd-open | tap  | 6x | 0 | 1033 | 2333 | 1400 / 2081 | ⚠ blank 23 frames, first at +1033 ms; dark flash at +1033 ms; slow switch 1033 ms |
| hadith | hd-opens | check | | | | | | ok: Read on the card -> #/hadith/5367 (show 2081 ms) |
| hadith | hd-mode-arabic | tap  | 6x | 0 | None | 0 | 1331 /  | ok |
| hadith | hd-mode-translation | tap  | 6x | 0 | None | 0 | 2116 /  | ok |
| hadith | hd-mode-both | tap  | 6x | 0 | None | 0 | 1304 /  | ok |
| hadith | hd-save | tap  | 6x | 533 | None | 633 | 1837 /  | ⚠ slow first reaction 533 ms |
| hadith | hd-save-works | check | | | | | | ok: Save -> Saved / "Saved to My hadiths" |
| hadith | hd-mine | route #/hadith | 6x | 0 | None | 1733 | 1743 / 215 | ⚠ blank 183 frames, first at +1733 ms |
| hadith | hd-mine-lists-it | check | | | | | | ok: My hadiths lists the saved hadith (not the empty line) |
| hadith | hd-mine-back | key KEYCODE_BACK | 6x | 0 | 0 | 200 | 419 / 327 | ⚠ blank 16 frames, first at -100 ms |
| hadith | hd-copy-works | check | | | | | | ⚠ FAIL: no Copy button on the hadith page |
| hadith | hd-both-link-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-ar-card-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-tr-card-share-button | check | | | | | | ⚠ FAIL: no Share button on the hadith page |
| hadith | hd-back | key KEYCODE_BACK | 6x | 0 | 0 | 367 | 1034 / 229 | ⚠ blank 3 frames, first at -100 ms |
| hadith | hd-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |
| hadith | hd-warm-open | tap  | 6x | 0 | 967 | 2067 | 2844 / 1773 | ⚠ blank 2 frames, first at +967 ms; dark flash at +967 ms; slow switch 967 ms |
| hadith | hd-warm-opens | check | | | | | | ok: again from Goals -> #/hadith/5367 (show 1773 ms) |
| hadith | hd-warm-back-button | tap  | 6x | 0 | 0 | 267 | 2511 / 1214 | ok |
| hadith | hd-page-back-to-goals | check | | | | | | ok: the page's own back -> #/goals |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/hd-mine: [error] Object
hadith/hd-mine-back: [error] Object
hadith/hd-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 264px: Jubayr ibn Mut‘im (may Allah be pleased with him) reported: I heard the Prophet (may Allah's peace and blessings be upon him) say: "The one who severs the ties of kinship will not enter Paradise."
```

## Vibrations asked for by the app (8 in dumpsys vibrator_manager)

```
createTime: 12-08 04:49:23.236, startTime: 12-08 04:49:23.272, endTime: 12-08 04:49:23.468, durationMs: 232, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:58:06.331, startTime: 12-08 04:58:06.332, endTime: 12-08 04:58:06.441, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:58:31.629, startTime: 12-08 04:58:31.629, endTime: 12-08 04:58:31.737, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:58:41.157, startTime: 12-08 04:58:41.157, endTime: 12-08 04:58:41.258, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:58:51.879, startTime: 12-08 04:58:51.879, endTime: 12-08 04:58:51.980, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:59:14.642, startTime: 12-08 04:59:14.642, endTime: 12-08 04:59:14.746, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 05:03:03.689, startTime: 12-08 05:03:03.689, endTime: 12-08 05:03:03.790, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 05:03:12.624, startTime: 12-08 05:03:12.624, endTime: 12-08 05:03:12.729, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
