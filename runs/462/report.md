# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **nullfriends nf-news**: blank 6 frames, first at +3400 ms; dark flash at +3400 ms; slow switch 3600 ms
- **nullfriends nf-no-friends-error**: FAIL, 1 lines (null-friends.txt): 12-24 19:03:37.233 V/Capacitor( 8378): callback: 65397360, pluginId: NativeUi, methodName: update, methodData: {"sid":"news","x":0,"y":0,"w":360,"h":0,"scroll":true,"bg":"#ff0e1110","top":{"t":"b","d"

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| nullfriends | nf-home | key KEYCODE_HOME | 6x | 0 | 0 | 533 |  /  | ok |
| nullfriends | nf-ranks-friends | route #/ranks | 6x | 0 | 0 | 0 | 279 / 99 | ok |
| nullfriends | nf-news | route #/news | 6x | 0 | 3600 | 4133 | 2120 / 785 | ⚠ blank 6 frames, first at +3400 ms; dark flash at +3400 ms; slow switch 3600 ms |
| nullfriends | nf-ranks-friends-shows | check | | | | | | ok: Ranks on the Friends view with a null friends answer: 15 words read |
| nullfriends | nf-news-shows | check | | | | | | ok: News with a null friends answer: 125 words read |
| nullfriends | nf-no-friends-error | check | | | | | | ⚠ FAIL: 1 lines (null-friends.txt): 12-24 19:03:37.233 V/Capacitor( 8378): callback: 65397360, pluginId: NativeUi, methodName: update, methodData: {"sid":"news","x":0,"y":0,"w":360,"h":0,"scroll":true,"bg":"#ff0e1110","top":{"t":"b","d" |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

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

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-24 19:02:12.694, startTime: 12-24 19:02:12.714, endTime: 12-24 19:02:12.863, durationMs: 168, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 19:02:15.277, startTime: 12-24 19:02:15.311, endTime: 12-24 19:02:15.381, durationMs: 104, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 19:02:15.367, startTime: 12-24 19:02:15.382, endTime: 12-24 19:02:15.488, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
