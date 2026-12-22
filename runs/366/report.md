# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **goals goals-open**: blank 28 frames, first at +5300 ms; slow first reaction 2933 ms; slow switch 6233 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 8 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-open-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-ranks-open.jpg)
- **ranks ranks-open**: nothing changed on screen
- ranks ranks-tab-friends: could not find ['Friends'] on screen
- ranks ranks-tab-global: could not find ['Global', 'World', 'All'] on screen
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-tab-league: could not find ['League', 'Week', 'Weekly'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow first reaction 200 ms; slow switch 3667 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 18 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 12 frames, first at +0 ms; dark flash at +0 ms; slow switch 633 ms
- **news news-open**: blank 3 frames, first at +0 ms; dark flash at +0 ms; slow switch 533 ms
- **news notifications-open**: blank 24 frames, first at +1100 ms; slow switch 1100 ms
- **news notifications-back**: slow switch 633 ms
- **news notifications-cold**: blank 43 frames, first at +733 ms; slow switch 1400 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 2933 | 6233 | 5300 | 1820 / 1120 | ⚠ blank 28 frames, first at +5300 ms; slow first reaction 2933 ms; slow switch 6233 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1233 |  / 1068 | ⚠ blank 8 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [Moment.stat Moment.play NativeUi.update Stage.barOff Stage.sparksDo Haptic.feel Haptic.feel Haptic.feel Haptic.feel Stage.sparksDo Stage.sparksDo Haptic.feel Ha] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 540 / 132 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-open-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"kit-full","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me (bar-probe.txt, shots/probe-ranks-open.jpg) |
| ranks | ranks-open | tap  | 6x | None | None | 0 | 7491 /  | ⚠ nothing changed on screen |
| ranks | ranks-tab-friends | not found on screen: Friends | | | | | | ⚠ |
| ranks | ranks-tab-global | not found on screen: Global, World, All | | | | | | ⚠ |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | not found on screen: League, Week, Weekly | | | | | | ⚠ |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1786 /  | ok |
| me | me-open | tap  | 6x | 200 | 3667 | 3667 | 1800 / 64 | ⚠ slow first reaction 200 ms; slow switch 3667 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1503 / 580 | ⚠ blank 18 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 786 / 162 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 633 | 1167 | 2674 / 518 | ⚠ blank 12 frames, first at +0 ms; dark flash at +0 ms; slow switch 633 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 912 / 105 | ok |
| news | news-open | route #/news | 6x | 0 | 533 | 867 | 1774 / 598 | ⚠ blank 3 frames, first at +0 ms; dark flash at +0 ms; slow switch 533 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 1100 | 2367 | 2144 / 1610 | ⚠ blank 24 frames, first at +1100 ms; slow switch 1100 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 633 | 633 | 830 / 175 | ⚠ slow switch 633 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 1400 | 2833 | 1661 / 982 | ⚠ blank 43 frames, first at +733 ms; slow switch 1400 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 511 / 174 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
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
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (10 in dumpsys vibrator_manager)

```
createTime: 12-22 09:03:28.831, startTime: 12-22 09:03:28.865, endTime: 12-22 09:03:29.020, durationMs: 189, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:32.676, startTime: 12-22 09:03:32.677, endTime: 12-22 09:03:32.930, durationMs: 254, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:33.493, startTime: 12-22 09:03:33.496, endTime: 12-22 09:03:33.612, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:34.649, startTime: 12-22 09:03:34.651, endTime: 12-22 09:03:34.753, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:34.897, startTime: 12-22 09:03:34.916, endTime: 12-22 09:03:35.020, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:35.797, startTime: 12-22 09:03:35.808, endTime: 12-22 09:03:35.913, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:03:36.421, startTime: 12-22 09:03:36.422, endTime: 12-22 09:03:36.522, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:08:54.994, startTime: 12-22 09:08:54.996, endTime: 12-22 09:08:55.100, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:09:39.157, startTime: 12-22 09:09:39.158, endTime: 12-22 09:09:39.258, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:30:40.134, startTime: 12-22 09:30:40.135, endTime: 12-22 09:30:40.253, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
