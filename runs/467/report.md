# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **nullfriends nf-news**: dark flash at +4400 ms; slow switch 4633 ms
- **nullfriends nf-no-friends-error**: FAIL, 2 lines (null-friends.txt): nullfriends/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| nullfriends | nf-home | key KEYCODE_HOME | 6x | 0 | 367 | 367 |  / 1264 | ok |
| nullfriends | nf-ranks-friends | route #/ranks | 6x | 0 | 0 | 1467 | 1015 / 361 | ok |
| nullfriends | nf-news | route #/news | 6x | 0 | 4633 | 4967 | 1863 / 1064 | ⚠ dark flash at +4400 ms; slow switch 4633 ms |
| nullfriends | nf-ranks-friends-shows | check | | | | | | ok: Ranks on the Friends view with a null friends answer: 10 words read |
| nullfriends | nf-news-shows | check | | | | | | ok: News with a null friends answer: 126 words read |
| nullfriends | nf-no-friends-error | check | | | | | | ⚠ FAIL: 2 lines (null-friends.txt): nullfriends/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style') |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
nullfriends/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
nullfriends/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-24 19:45:31.551, startTime: 12-24 19:45:31.601, endTime: 12-24 19:45:31.770, durationMs: 219, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 19:45:33.777, startTime: 12-24 19:45:33.783, endTime: 12-24 19:45:33.896, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 19:45:34.734, startTime: 12-24 19:45:34.734, endTime: 12-24 19:45:34.842, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
