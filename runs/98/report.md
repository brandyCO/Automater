# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **hadithoff hdoff-open**: blank 12 frames, first at +867 ms; slow switch 867 ms
- **hadithoff hdoff-back-to-goals**: FAIL, hadith + Back -> #/hadith/11201

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithoff | hdoff-goals | route #/goals | 6x | 0 | 300 | 567 | 407 / 52 | ok |
| hadithoff | hdoff-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1872) |
| hadithoff | hdoff-open | tap  | 6x | 0 | 867 | 1533 | 2764 / 1253 | ⚠ blank 12 frames, first at +867 ms; slow switch 867 ms |
| hadithoff | hdoff-opens | check | | | | | | ok: Read on the card -> #/hadith/11201 (show 1253 ms) |
| hadithoff | hdoff-both-link-share | tap  | 6x | 0 | 433 | 667 |  / 379 | ok |
| hadithoff | hdoff-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithoff | hdoff-both-link-sheet-share | tap  | 6x | 0 | 0 | 4233 |  /  | ok |
| hadithoff | hdoff-both-link-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{16b824f u0 android/com.android.internal.app.ChooserActivity} |
| hadithoff | hdoff-both-link-image | check | | | | | | ok: the hadith picture (cards/hdoff-both-link.png): 1080x1350 1045 KB |
| hadithoff | hdoff-both-link-chooser-back | key KEYCODE_BACK | 6x | 0 | 167 | 1133 |  /  | ok |
| hadithoff | hdoff-both-link-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/11201 |
| hadithoff | hdoff-back | key KEYCODE_BACK | 6x | 0 | None | 67 |  /  | ok |
| hadithoff | hdoff-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/hadith/11201 |

## errors.txt

```
hadithoff/hdoff-both-link-chooser-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-08 06:08:55.841, startTime: 12-08 06:08:55.846, endTime: 12-08 06:08:55.993, durationMs: 152, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:09:28.902, startTime: 12-08 06:09:28.903, endTime: 12-08 06:09:29.004, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:09:41.472, startTime: 12-08 06:09:41.473, endTime: 12-08 06:09:41.573, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
