# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (1)

- **fastmoves fm-app-stays-open**: FAIL, 4 closes (first after direct fade 0); 12-25 19:11:42.943 E/AndroidRuntime( 9732): FATAL EXCEPTION: main

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| fastmoves | fm-app-stays-open | check | | | | | | ⚠ FAIL: 4 closes (first after direct fade 0); 12-25 19:11:42.943 E/AndroidRuntime( 9732): FATAL EXCEPTION: main |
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

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-25 19:13:04.258, startTime: 12-25 19:13:04.264, endTime: 12-25 19:13:04.390, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 19:13:04.607, startTime: 12-25 19:13:04.608, endTime: 12-25 19:13:04.709, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
