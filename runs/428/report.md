# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **studio st-6x-play**: recording unreadable
- **studio st-6x-plays-native**: FAIL, previewPlay x0; time 1 -> 1 s (clock from the phone's player)
- **studio st-6x-picture-moves**: FAIL, stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 15.8
- **studio st-6x-pauses**: FAIL, paused at 1 s, 2 s later 1 s; previewPause x0
- **studio st-6x-timeline-drawn**: FAIL, timeline area changed by 0 after the swipe (the phone draws it)
- **studio st-12x-play**: recording unreadable
- **studio st-12x-plays-native**: FAIL, previewPlay x0; time 1 -> 1 s (clock from the phone's player)
- **studio st-12x-picture-moves**: FAIL, stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 15.8
- **studio st-12x-pauses**: FAIL, paused at 1 s, 2 s later 1 s; previewPause x0
- **studio st-12x-timeline-drawn**: FAIL, timeline area changed by 0 after the swipe (the phone draws it)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| studio | st-open-6x | route #/reel/112/1-4 | 6x | 0 | None | 0 |  / 6056 | ok |
| studio | st-6x-loads | check | | | | | | ok: reel loaded in 23.2 s (00:01 / 00:14) |
| studio | st-6x-native-bars | check | | | | | | ok: studio .nbars true; NativeUi calls 9 |
| studio | st-6x-native-preview-open | check | | | | | | ok: Studio.previewOpen x1; calls: ["ready","timelineOpen","timelineView","timelinePeaks","timelineSpec","previewOpen","previewMove","previewSeek"] |
| studio | st-6x-native-timeline-open | check | | | | | | ok: Studio.timelineOpen x1, timelineSpec x1, peaks x1 |
| studio | st-6x-play | hook  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| studio | st-6x-plays-native | check | | | | | | ⚠ FAIL: previewPlay x0; time 1 -> 1 s (clock from the phone's player) |
| studio | st-6x-picture-moves | check | | | | | | ⚠ FAIL: stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 15.8 |
| studio | st-6x-picture-not-blank | check | | | | | | ok: paused stage std 15.8 (blank/black < 4) |
| studio | st-6x-pauses | check | | | | | | ⚠ FAIL: paused at 1 s, 2 s later 1 s; previewPause x0 |
| studio | st-6x-timeline-swipe | check | | | | | | ok: time 1 -> 8 s; timelineView +25, previewSeek +25 |
| studio | st-6x-timeline-drawn | check | | | | | | ⚠ FAIL: timeline area changed by 0 after the swipe (the phone draws it) |
| studio | st-6x-preview-follows-seek | check | | | | | | ok: previewSeek +25 |
| studio | st-6x-no-native-handback | check | | | | | | ok: no native part handed back to the web Studio |
| studio | st-premiere-export | hook  | 6x | 0 | None | 0 |  /  | ok |
| studio | st-export-native | check | | | | | | ok: Studio.export x1 (0 = the web engine made it) |
| studio | st-export-file | check | | | | | | ok: 2.55 MB video/mp4, 1080x1920, 14.55 s, made in 143 s |
| studio | st-export-no-handback | check | | | | | | ok: none |
| studio | st-result-play | hook  | 6x | 0 | None | 0 |  /  | ok |
| studio | st-open-12x | route #/reel/112/1-4 | 12x | 0 | None | 1500 |  / 16645 | ok |
| studio | st-12x-loads | check | | | | | | ok: reel loaded in 26.5 s (00:01 / 00:14) |
| studio | st-12x-native-bars | check | | | | | | ok: studio .nbars true; NativeUi calls 17 |
| studio | st-12x-native-preview-open | check | | | | | | ok: Studio.previewOpen x1; calls: ["ready","timelineOpen","timelineView","timelinePeaks","timelineSpec","previewOpen","previewMove","previewSeek"] |
| studio | st-12x-native-timeline-open | check | | | | | | ok: Studio.timelineOpen x1, timelineSpec x1, peaks x1 |
| studio | st-12x-play | hook  | 12x |  |  |  |  /  | ⚠ recording unreadable |
| studio | st-12x-plays-native | check | | | | | | ⚠ FAIL: previewPlay x0; time 1 -> 1 s (clock from the phone's player) |
| studio | st-12x-picture-moves | check | | | | | | ⚠ FAIL: stage 604x1073: mean change 0 between two playing frames 1.5 s apart; paused frame detail 15.8 |
| studio | st-12x-picture-not-blank | check | | | | | | ok: paused stage std 15.8 (blank/black < 4) |
| studio | st-12x-pauses | check | | | | | | ⚠ FAIL: paused at 1 s, 2 s later 1 s; previewPause x0 |
| studio | st-12x-timeline-swipe | check | | | | | | ok: time 1 -> 7 s; timelineView +21, previewSeek +21 |
| studio | st-12x-timeline-drawn | check | | | | | | ⚠ FAIL: timeline area changed by 0 after the swipe (the phone draws it) |
| studio | st-12x-preview-follows-seek | check | | | | | | ok: previewSeek +21 |
| studio | st-12x-no-native-handback | check | | | | | | ok: no native part handed back to the web Studio |
| studio | st-classic-open | route #/reel/112/1-4 | 12x | 0 | None | 567 |  / 16668 | ok |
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
studio/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
studio/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
studio/st-12x-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
studio/st-12x-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
