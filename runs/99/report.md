# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **hadithar hdar-goals**: blank 104 frames, first at +0 ms; slow switch 3467 ms
- **hadithar hdar-open**: blank 13 frames, first at +0 ms
- **hadithar hdar-opens**: FAIL, Read on the card -> #/s/50/16 (show 3702 ms)
- **hadithar hdar-open-route**: blank 20 frames, first at +233 ms; slow switch 900 ms
- **hadithar hdar-back-to-goals**: FAIL, hadith + Back -> #/hadith/64640

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadithar | hdar-goals | route #/goals | 6x | 0 | 3467 | 3467 | 4290 / 3864 | ⚠ blank 104 frames, first at +0 ms; slow switch 3467 ms |
| hadithar | hdar-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1563) |
| hadithar | hdar-open | tap  | 6x | 0 | 0 | 5100 |  / 3702 | ⚠ blank 13 frames, first at +0 ms |
| hadithar | hdar-opens | check | | | | | | ⚠ FAIL: Read on the card -> #/s/50/16 (show 3702 ms) |
| hadithar | hdar-open-route | route #/hadith/64640 | 6x | 0 | 900 | 1300 | 545 / 188 | ⚠ blank 20 frames, first at +233 ms; slow switch 900 ms |
| hadithar | hdar-both-link-share | tap  | 6x | 0 | None | 0 |  / 587 | ok |
| hadithar | hdar-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithar | hdar-both-link-sheet-share | tap  | 6x | 0 | 0 | 4667 |  /  | ok |
| hadithar | hdar-both-link-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{e04d2aa u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurren |
| hadithar | hdar-both-link-image | check | | | | | | ok: the hadith picture (cards/hdar-both-link.png): 1080x1350 940 KB |
| hadithar | hdar-both-link-chooser-back | key KEYCODE_BACK | 6x | 0 | 0 | 1067 |  /  | ok |
| hadithar | hdar-both-link-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/64640 |
| hadithar | hdar-back | key KEYCODE_BACK | 6x | 0 | None | 200 |  /  | ok |
| hadithar | hdar-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/hadith/64640 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadithar/hdar-both-link-chooser-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-08 06:23:08.913, startTime: 12-08 06:23:09.041, endTime: 12-08 06:23:09.183, durationMs: 270, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:23:49.200, startTime: 12-08 06:23:49.201, endTime: 12-08 06:23:49.301, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 06:24:03.286, startTime: 12-08 06:24:03.286, endTime: 12-08 06:24:03.387, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
