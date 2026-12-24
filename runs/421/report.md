# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **hadith hd-goals**: blank 35 frames, first at +0 ms; slow switch 1167 ms
- **hadith hd-open**: blank 24 frames, first at +1133 ms; dark flash at +1133 ms; slow switch 1133 ms
- **hadith hd-save**: slow first reaction 533 ms
- **hadith hd-mine**: blank 14 frames, first at +333 ms; slow switch 800 ms
- **hadith hd-mine-back**: slow switch 1167 ms
- **hadith hd-copy**: recording unreadable
- **hadith hd-copy-works**: FAIL, Copy -> "Copied"
- **hadith hd-both-link-share**: slow switch 1333 ms
- **hadith hd-ar-card-share**: slow switch 1067 ms
- **hadith hd-ar-card-pick-arabic**: slow first reaction 1100 ms
- **hadith hd-tr-card-pick-translation**: slow first reaction 1200 ms
- **hadithar hdar-goals**: blank 54 frames, first at +0 ms; slow switch 1800 ms
- **hadithar hdar-card-shows**: FAIL, no HADITH OF THE DAY card found on Goals after 10 swipes
- **hadithar hdar-both-link-image**: FAIL, no hadith-4309.png in the app cache
- **hadithar hdar-back-to-goals**: FAIL, hadith + Back -> #/s/1/1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadith | hd-goals | route #/goals | 6x | 0 | 1167 | 1733 | 1873 / 786 | ⚠ blank 35 frames, first at +0 ms; slow switch 1167 ms |
| hadith | hd-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1603) |
| hadith | hd-open | tap  | 6x | 0 | 1133 | 2467 | 3283 / 817 | ⚠ blank 24 frames, first at +1133 ms; dark flash at +1133 ms; slow switch 1133 ms |
| hadith | hd-opens | check | | | | | | ok: Read on the card -> #/hadith/3714 (show 817 ms) |
| hadith | hd-save | tap  | 6x | 533 | None | 633 | 1924 /  | ⚠ slow first reaction 533 ms |
| hadith | hd-save-works | check | | | | | | ok: Save -> Saved / "Saved to My hadiths" |
| hadith | hd-mine | route #/hadith | 6x | 0 | 800 | 1400 | 1110 / 536 | ⚠ blank 14 frames, first at +333 ms; slow switch 800 ms |
| hadith | hd-mine-lists-it | check | | | | | | ok: My hadiths lists the saved hadith (not the empty line) |
| hadith | hd-mine-back | key KEYCODE_BACK | 6x | 0 | 1167 | 1633 | 1147 / 300 | ⚠ slow switch 1167 ms |
| hadith | hd-copy | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| hadith | hd-copy-works | check | | | | | | ⚠ FAIL: Copy -> "Copied" |
| hadith | hd-both-link-share | tap  | 6x | 0 | 1333 | 2000 |  / 947 | ⚠ slow switch 1333 ms |
| hadith | hd-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-both-link-sheet-share | tap  | 6x | 0 | 0 | 4833 |  /  | ok |
| hadith | hd-both-link-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{cd17e59 u0 android/com.android.internal.app.ChooserActivity} |
| hadith | hd-both-link-image | check | | | | | | ok: the hadith picture (cards/hd-both-link.png): 1080x1350 1248 KB |
| hadith | hd-both-link-chooser-back | key KEYCODE_BACK | 6x | 0 | 0 | 133 |  /  | ok |
| hadith | hd-both-link-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/3714 |
| hadith | hd-ar-card-share | tap  | 6x | 0 | 1067 | 1067 |  / 692 | ⚠ slow switch 1067 ms |
| hadith | hd-ar-card-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-ar-card-pick-arabic | tap  | 6x | 1100 | None | 0 |  /  | ⚠ slow first reaction 1100 ms |
| hadith | hd-ar-card-pick-card | tap  | 6x | 0 | None | 0 |  /  | ok |
| hadith | hd-ar-card-sheet-share | tap  | 6x | 0 | 0 | 4900 |  /  | ok |
| hadith | hd-ar-card-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{f71e560 u0 android/com.android.internal.app.ChooserActivity} |
| hadith | hd-ar-card-image | check | | | | | | ok: the hadith picture (cards/hd-ar-card.png): 1080x1350 1177 KB |
| hadith | hd-ar-card-chooser-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| hadith | hd-ar-card-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/3714 |
| hadith | hd-tr-card-share | tap  | 6x | 0 | 400 | 400 |  / 592 | ok |
| hadith | hd-tr-card-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-tr-card-pick-translation | tap  | 6x | 1200 | None | 0 |  /  | ⚠ slow first reaction 1200 ms |
| hadith | hd-tr-card-sheet-share | tap  | 6x | 0 | 0 | 5300 |  /  | ok |
| hadith | hd-tr-card-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{ab4de32 u0 android/com.android.internal.app.ChooserActivity} |
| hadith | hd-tr-card-image | check | | | | | | ok: the hadith picture (cards/hd-tr-card.png): 1080x1350 1191 KB |
| hadith | hd-tr-card-chooser-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| hadith | hd-tr-card-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/3714 |
| hadith | hd-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1002 / 201 | ok |
| hadith | hd-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |
| hadithar | hdar-goals | route #/goals | 6x | 0 | 1800 | 5400 | 3826 / 2096 | ⚠ blank 54 frames, first at +0 ms; slow switch 1800 ms |
| hadithar | hdar-card-shows | check | | | | | | ⚠ FAIL: no HADITH OF THE DAY card found on Goals after 10 swipes |
| hadithar | hdar-both-link-image | check | | | | | | ⚠ FAIL: no hadith-4309.png in the app cache |
| hadithar | hdar-back-to-goals | check | | | | | | ⚠ FAIL: hadith + Back -> #/s/1/1 |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/hd-both-link-chooser-back: [error] Object
hadith/hd-ar-card-chooser-back: [error] Object
hadith/hd-tr-card-chooser-back: [error] Object
hadithar/hd-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadithar/hd-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 184px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 264px: ‘Abdullah ibn Mas‘ūd (may Allah be pleased with him) reported: It was mentioned before the Prophet (may Allah's peace and blessings be upon him) about a man who slept throughout the night until morning. He said, "That is a man in whose ears—or, he said, in whose ear—the devil urinated."
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (13 in dumpsys vibrator_manager)

```
createTime: 12-24 09:06:12.058, startTime: 12-24 09:06:12.067, endTime: 12-24 09:06:12.288, durationMs: 230, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:07:14.516, startTime: 12-24 09:07:14.517, endTime: 12-24 09:07:14.619, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:09:42.400, startTime: 12-24 09:09:42.400, endTime: 12-24 09:09:42.501, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:10:00.195, startTime: 12-24 09:10:00.196, endTime: 12-24 09:10:00.297, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:20.792, startTime: 12-24 09:11:20.793, endTime: 12-24 09:11:20.894, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:37.648, startTime: 12-24 09:11:37.649, endTime: 12-24 09:11:37.750, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:47.937, startTime: 12-24 09:11:47.938, endTime: 12-24 09:11:48.039, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:11:58.880, startTime: 12-24 09:11:58.881, endTime: 12-24 09:11:58.982, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:13:07.143, startTime: 12-24 09:13:07.143, endTime: 12-24 09:13:07.244, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:13:23.158, startTime: 12-24 09:13:23.159, endTime: 12-24 09:13:23.260, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:13:34.557, startTime: 12-24 09:13:34.557, endTime: 12-24 09:13:34.659, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:36:46.776, startTime: 12-24 09:36:46.799, endTime: 12-24 09:36:46.900, durationMs: 125, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 09:36:58.199, startTime: 12-24 09:36:58.208, endTime: 12-24 09:36:58.343, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
