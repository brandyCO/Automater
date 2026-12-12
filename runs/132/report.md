# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **hadith hd-open**: blank 13 frames, first at +533 ms; dark flash at +533 ms; slow switch 1100 ms
- **hadith hd-mine**: slow switch 800 ms
- **hadith hd-both-link-sheet-opens**: FAIL, Share tapped: no "Share this hadith" sheet (see shots)
- **hadith hd-tr-card-pick-translation**: slow first reaction 167 ms
- **hadith hd-tr-card-sheet-share**: dark flash at +1767 ms
- **hadith hd-back**: blank 16 frames, first at +567 ms
- **hadithoff hdoff-open**: blank 8 frames, first at +767 ms; dark flash at +767 ms; slow switch 1033 ms
- **hadithoff hdoff-both-link-sheet-share**: dark flash at +1700 ms
- **hadithoff hdoff-warm-open**: blank 7 frames, first at +933 ms; dark flash at +933 ms; slow switch 1167 ms
- **hadithar hdar-open**: nothing changed on screen
- **hadithar hdar-opens**: FAIL, Read on the card -> #/goals (show - ms)
- **hadithar hdar-open-route**: blank 9 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| hadith | hd-goals | route #/goals | 6x | 0 | 300 | 933 | 356 / 35 | ok |
| hadith | hd-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1391) |
| hadith | hd-open | tap  | 6x | 0 | 1100 | 1500 | 1350 / 1179 | ⚠ blank 13 frames, first at +533 ms; dark flash at +533 ms; slow switch 1100 ms |
| hadith | hd-opens | check | | | | | | ok: Read on the card -> #/hadith/65463 (show 1179 ms) |
| hadith | hd-mode-arabic | tap  | 6x | 0 | None | 0 | 1572 /  | ok |
| hadith | hd-mode-translation | tap  | 6x | 0 | None | 533 | 1298 /  | ok |
| hadith | hd-mode-both | tap  | 6x | 0 | None | 0 | 814 /  | ok |
| hadith | hd-save | tap  | 6x | 133 | None | 633 | 922 /  | ok |
| hadith | hd-save-works | check | | | | | | ok: Save -> Saved / "Saved to My hadiths" |
| hadith | hd-mine | route #/hadith | 6x | 0 | 800 | 1133 | 773 / 263 | ⚠ slow switch 800 ms |
| hadith | hd-mine-lists-it | check | | | | | | ok: My hadiths lists the saved hadith (not the empty line) |
| hadith | hd-mine-back | key KEYCODE_BACK | 6x | 0 | 500 | 867 | 529 / 193 | ok |
| hadith | hd-copy | tap  | 6x | 0 | None | 1000 |  /  | ok |
| hadith | hd-copy-works | check | | | | | | ok: Copy -> "Copied" |
| hadith | hd-both-link-share | tap  | 6x | 0 | None | 0 |  /  | ok |
| hadith | hd-both-link-sheet-opens | check | | | | | | ⚠ FAIL: Share tapped: no "Share this hadith" sheet (see shots) |
| hadith | hd-ar-card-share | tap  | 6x | 0 | None | 0 |  / 432 | ok |
| hadith | hd-ar-card-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-ar-card-sheet-share | tap  | 6x | 0 | 0 | 3400 |  /  | ok |
| hadith | hd-ar-card-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{2c231b2 u0 android/com.android.internal.app.ChooserActivity} |
| hadith | hd-ar-card-image | check | | | | | | ok: the hadith picture (cards/hd-ar-card.png): 1080x1350 1441 KB |
| hadith | hd-ar-card-chooser-back | key KEYCODE_BACK | 6x | 0 | 100 | 200 |  /  | ok |
| hadith | hd-ar-card-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/65463 |
| hadith | hd-tr-card-share | tap  | 6x | 0 | None | 0 |  / 327 | ok |
| hadith | hd-tr-card-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadith | hd-tr-card-pick-translation | tap  | 6x | 167 | None | 0 |  /  | ⚠ slow first reaction 167 ms |
| hadith | hd-tr-card-pick-card | tap  | 6x | 0 | None | 0 |  /  | ok |
| hadith | hd-tr-card-sheet-share | tap  | 6x | 0 | 0 | 2400 |  /  | ⚠ dark flash at +1767 ms |
| hadith | hd-tr-card-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{e510d3a u0 android/com.android.internal.app.ChooserActivity} |
| hadith | hd-tr-card-image | check | | | | | | ok: the hadith picture (cards/hd-tr-card.png): 1080x1350 1411 KB |
| hadith | hd-tr-card-chooser-back | key KEYCODE_BACK | 6x | 0 | 67 | 67 |  /  | ok |
| hadith | hd-tr-card-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/65463 |
| hadith | hd-back | key KEYCODE_BACK | 6x | 0 | None | 567 | 972 /  | ⚠ blank 16 frames, first at +567 ms |
| hadith | hd-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |
| hadithoff | hdoff-goals | route #/goals | 6x | 0 | 333 | 533 | 379 / 94 | ok |
| hadithoff | hdoff-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1841) |
| hadithoff | hdoff-open | tap  | 6x | 0 | 1033 | 1400 | 1361 / 1001 | ⚠ blank 8 frames, first at +767 ms; dark flash at +767 ms; slow switch 1033 ms |
| hadithoff | hdoff-opens | check | | | | | | ok: Read on the card -> #/hadith/65463 (show 1001 ms) |
| hadithoff | hdoff-both-link-share | tap  | 6x | 0 | 300 | 300 |  / 517 | ok |
| hadithoff | hdoff-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithoff | hdoff-both-link-sheet-share | tap  | 6x | 0 | 0 | 2433 |  /  | ⚠ dark flash at +1700 ms |
| hadithoff | hdoff-both-link-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{910587d u0 android/com.android.internal.app.ChooserActivity} |
| hadithoff | hdoff-both-link-image | check | | | | | | ok: the hadith picture (cards/hdoff-both-link.png): 1080x1350 1437 KB |
| hadithoff | hdoff-both-link-chooser-back | key KEYCODE_BACK | 6x | 0 | 100 | 167 |  /  | ok |
| hadithoff | hdoff-both-link-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/65463 |
| hadithoff | hdoff-back | key KEYCODE_BACK | 6x | 0 | 233 | 500 | 316 / 98 | ok |
| hadithoff | hdoff-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |
| hadithoff | hdoff-warm-open | tap  | 6x | 0 | 1167 | 1567 | 1816 / 905 | ⚠ blank 7 frames, first at +933 ms; dark flash at +933 ms; slow switch 1167 ms |
| hadithoff | hdoff-warm-opens | check | | | | | | ok: again from Goals -> #/hadith/65463 (show 905 ms) |
| hadithoff | hdoff-warm-back-button | tap  | 6x | 0 | 0 | 0 | 1015 / 694 | ok |
| hadithoff | hdoff-page-back-to-goals | check | | | | | | ok: the page's own back -> #/goals |
| hadithar | hdar-goals | route #/goals | 6x | 0 | 400 | 733 | 775 / 60 | ok |
| hadithar | hdar-card-shows | check | | | | | | ok: the hadith of the day card is on Goals (title at y 1909) |
| hadithar | hdar-open | tap  | 6x | None | None | 0 | 1380 /  | ⚠ nothing changed on screen |
| hadithar | hdar-opens | check | | | | | | ⚠ FAIL: Read on the card -> #/goals (show - ms) |
| hadithar | hdar-open-route | route #/hadith/66154 | 6x | 0 | 300 | 633 | 1102 / 801 | ⚠ blank 9 frames, first at +0 ms |
| hadithar | hdar-both-link-share | tap  | 6x | 0 | 333 | 733 |  / 402 | ok |
| hadithar | hdar-both-link-sheet-opens | check | | | | | | ok: Share -> the "Share this hadith" sheet |
| hadithar | hdar-both-link-sheet-share | tap  | 6x | 0 | 0 | 3200 |  /  | ok |
| hadithar | hdar-both-link-chooser | check | | | | | | ok: Android's share sheet: mCurrentFocus=Window{6129619 u0 android/com.android.internal.app.ChooserActivity} |
| hadithar | hdar-both-link-image | check | | | | | | ok: the hadith picture (cards/hdar-both-link.png): 1080x1350 1125 KB |
| hadithar | hdar-both-link-chooser-back | key KEYCODE_BACK | 6x | 0 | 100 | 167 |  /  | ok |
| hadithar | hdar-both-link-back-on-hadith | check | | | | | | ok: after the share sheet: #/hadith/66154 |
| hadithar | hdar-back | key KEYCODE_BACK | 6x | 0 | 267 | 333 | 732 / 149 | ok |
| hadithar | hdar-back-to-goals | check | | | | | | ok: hadith + Back -> #/goals |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
hadith/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
hadith/hd-ar-card-chooser-back: [error] Object
hadith/hd-tr-card-chooser-back: [error] Object
hadithoff/hdoff-both-link-chooser-back: [error] Object
hadithar/hdar-both-link-chooser-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
cut 264px: Sa‘d (may Allah be pleased with him) reported: I used to see the Messenger of Allah (ﷺ) making Taslīm (salutation of peace ending the prayer) to his right and to his left, until I could see the whiteness of his cheek.
```

## Vibrations asked for by the app (20 in dumpsys vibrator_manager)

```
createTime: 12-12 08:27:32.207, startTime: 12-12 08:27:32.208, endTime: 12-12 08:27:32.382, durationMs: 175, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:27:53.928, startTime: 12-12 08:27:53.929, endTime: 12-12 08:27:54.029, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:02.291, startTime: 12-12 08:28:02.292, endTime: 12-12 08:28:02.395, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:10.842, startTime: 12-12 08:28:10.843, endTime: 12-12 08:28:10.943, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:33.310, startTime: 12-12 08:28:33.310, endTime: 12-12 08:28:33.411, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:29:37.485, startTime: 12-12 08:29:37.486, endTime: 12-12 08:29:37.586, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:09.465, startTime: 12-12 08:30:09.465, endTime: 12-12 08:30:09.568, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:35.832, startTime: 12-12 08:30:35.832, endTime: 12-12 08:30:35.934, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:30:48.900, startTime: 12-12 08:30:48.901, endTime: 12-12 08:30:49.019, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:31:31.878, startTime: 12-12 08:31:31.878, endTime: 12-12 08:31:31.979, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:31:43.678, startTime: 12-12 08:31:43.678, endTime: 12-12 08:31:43.779, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:31:52.484, startTime: 12-12 08:31:52.485, endTime: 12-12 08:31:52.585, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:32:01.843, startTime: 12-12 08:32:01.843, endTime: 12-12 08:32:01.944, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:37:54.324, startTime: 12-12 08:37:54.324, endTime: 12-12 08:37:54.427, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:29.543, startTime: 12-12 08:38:29.543, endTime: 12-12 08:38:29.646, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:42.155, startTime: 12-12 08:38:42.156, endTime: 12-12 08:38:42.256, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:42.361, startTime: 12-12 08:39:42.361, endTime: 12-12 08:39:42.466, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:50.441, startTime: 12-12 08:39:50.442, endTime: 12-12 08:39:50.542, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:49:00.995, startTime: 12-12 08:49:00.995, endTime: 12-12 08:49:01.097, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:49:13.934, startTime: 12-12 08:49:13.934, endTime: 12-12 08:49:14.035, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
