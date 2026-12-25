# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **studio st-6x-picture-moves**: FAIL, stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 26.8
- **studio st-12x-picture-moves**: FAIL, stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 26.8

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| studio | st-open-6x | route #/reel/1/1-7 | 6x | 0 | None | 0 |  / 6975 | ok |
| studio | st-6x-loads | check | | | | | | ok: reel loaded in 35.9 s (00:01 / 00:47) |
| studio | st-6x-native-bars | check | | | | | | ok: studio .nbars true; NativeUi calls 44 |
| studio | st-6x-native-preview-open | check | | | | | | ok: Studio.previewOpen x1; calls: ["ready","timelineOpen","timelineView","timelinePeaks","timelineSpec","previewOpen","previewMove","previewSeek"] |
| studio | st-6x-native-timeline-open | check | | | | | | ok: Studio.timelineOpen x1, timelineSpec x1, peaks x1 |
| studio | st-6x-play | hook  | 6x | 0 | None | 0 |  /  | ok |
| studio | st-6x-plays-native | check | | | | | | ok: previewPlay x1; time 1 -> 27 s (clock from the phone's player) |
| studio | st-6x-picture-moves | check | | | | | | ⚠ FAIL: stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 26.8 |
| studio | st-6x-picture-not-blank | check | | | | | | ok: paused stage std 26.8 (blank/black < 4) |
| studio | st-6x-pauses | check | | | | | | ok: paused at 31 s, 2 s later 31 s; previewPause x1 |
| studio | st-6x-timeline-swipe | check | | | | | | ok: time 31 -> 36 s; timelineView +4, previewSeek +4 |
| studio | st-6x-timeline-drawn | check | | | | | | ok: timeline area changed by 7.17 after the swipe (the phone draws it) |
| studio | st-6x-preview-follows-seek | check | | | | | | ok: previewSeek +4 |
| studio | st-6x-no-native-handback | check | | | | | | ok: no native part handed back to the web Studio |
| studio | st-premiere-export | hook  | 6x | 0 | None | 600 |  /  | ok |
| studio | st-export-native | check | | | | | | ok: Studio.export x1 (0 = the web engine made it) |
| studio | st-export-file | check | | | | | | ok: 8.24 MB video/mp4, 1080x1920, 47.83 s, made in 512 s |
| studio | st-export-no-handback | check | | | | | | ok: none |
| studio | st-result-play | hook  | 6x | 0 | None | 0 |  /  | ok |
| studio | st-open-12x | route #/reel/1/1-7 | 12x | 0 | None | 0 |  / 5101 | ok |
| studio | st-12x-loads | check | | | | | | ok: reel loaded in 59.0 s (00:01 / 00:47) |
| studio | st-12x-native-bars | check | | | | | | ok: studio .nbars true; NativeUi calls 25 |
| studio | st-12x-native-preview-open | check | | | | | | ok: Studio.previewOpen x1; calls: ["ready","timelineOpen","timelineView","timelinePeaks","timelineSpec","previewOpen","previewMove","previewSeek"] |
| studio | st-12x-native-timeline-open | check | | | | | | ok: Studio.timelineOpen x1, timelineSpec x1, peaks x1 |
| studio | st-12x-play | hook  | 12x | 0 | None | 0 |  /  | ok |
| studio | st-12x-plays-native | check | | | | | | ok: previewPlay x1; time 1 -> 29 s (clock from the phone's player) |
| studio | st-12x-picture-moves | check | | | | | | ⚠ FAIL: stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 26.8 |
| studio | st-12x-picture-not-blank | check | | | | | | ok: paused stage std 26.8 (blank/black < 4) |
| studio | st-12x-pauses | check | | | | | | ok: paused at 32 s, 2 s later 32 s; previewPause x1 |
| studio | st-12x-timeline-swipe | check | | | | | | ok: time 32 -> 37 s; timelineView +5, previewSeek +5 |
| studio | st-12x-timeline-drawn | check | | | | | | ok: timeline area changed by 4.17 after the swipe (the phone draws it) |
| studio | st-12x-preview-follows-seek | check | | | | | | ok: previewSeek +5 |
| studio | st-12x-no-native-handback | check | | | | | | ok: no native part handed back to the web Studio |
| studio | st-classic-open | route #/reel/112/1-4 | 12x | 0 | None | 0 |  / 5638 | ok |
| studio | st-classic-switch | check | | | | | | ok: flag:nativeStudio=0 -> previewOpen x0 |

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
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
