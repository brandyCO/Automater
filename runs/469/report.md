# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **nullfriends nf-news**: blank 3 frames, first at +3433 ms; dark flash at +3433 ms; slow switch 3433 ms
- **nullfriends nf-news-shows**: FAIL, News with a null friends answer: 6 words read
- **nullfriends nf-no-friends-error**: FAIL, 14 lines (null-friends.txt): nullfriends/: [exception] TypeError: Cannot read properties of null (reading 'friends')
- **console console-no-page-errors**: FAIL, 2 page errors (page-errors.txt): 12-24 20:23:08.116 E/Capacitor/Console( 8926): File: https://localhost/assets/ranks-BQblAo8i.js - Line 2 - Msg: Uncaught (in promise) TypeError: Cannot read pro
- **console console-no-screen-failed**: FAIL, 1 native screen failures (screen-failed.txt): news TypeError: Cannot read properties of null (reading 'asks')

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| nullfriends | nf-home | key KEYCODE_HOME | 6x | 0 | 0 | 800 |  /  | ok |
| nullfriends | nf-ranks-friends | route #/ranks | 6x | 0 | 0 | 633 | 1133 / 386 | ok |
| nullfriends | nf-news | route #/news | 6x | 0 | 3433 | 3533 | 2572 / 1180 | ⚠ blank 3 frames, first at +3433 ms; dark flash at +3433 ms; slow switch 3433 ms |
| nullfriends | nf-ranks-friends-shows | check | | | | | | ok: Ranks on the Friends view with a null friends answer: 57 words read |
| nullfriends | nf-news-shows | check | | | | | | ⚠ FAIL: News with a null friends answer: 6 words read |
| nullfriends | nf-no-friends-error | check | | | | | | ⚠ FAIL: 14 lines (null-friends.txt): nullfriends/: [exception] TypeError: Cannot read properties of null (reading 'friends') |
| console | console-no-page-errors | check | | | | | | ⚠ FAIL: 2 page errors (page-errors.txt): 12-24 20:23:08.116 E/Capacitor/Console( 8926): File: https://localhost/assets/ranks-BQblAo8i.js - Line 2 - Msg: Uncaught (in promise) TypeError: Cannot read pro |
| console | console-no-screen-failed | check | | | | | | ⚠ FAIL: 1 native screen failures (screen-failed.txt): news TypeError: Cannot read properties of null (reading 'asks') |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
nullfriends/: [exception] TypeError: Cannot read properties of null (reading 'friends')
    at q (https://localhost/assets/ranks-BQblAo8i.js:2:17410)
nullfriends/nf-home: [exception] TypeError: Cannot read properties of null (reading 'friends')
    at q (https://localhost/assets/ranks-BQblAo8i.js:2:17410)
nullfriends/nf-home: [exception] TypeError: Cannot read properties of null (reading 'friends')
    at q (https://localhost/assets/ranks-BQblAo8i.js:2:17410)
nullfriends/nf-home: [exception] TypeError: Cannot read properties of null (reading 'friends')
    at q (https://localhost/assets/ranks-BQblAo8i.js:2:17410)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)
nullfriends/nf-news: [error] [qa] native screen failed news TypeError: Cannot read properties of null (reading 'asks')
    at X (https://localhost/assets/news-Y66dvzv1.js:2:4780)
    at async j (https://localhost/assets/base-bCNq3g9I.js:2:16289)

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

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-24 20:24:25.538, startTime: 12-24 20:24:25.560, endTime: 12-24 20:24:25.705, durationMs: 167, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 20:24:28.033, startTime: 12-24 20:24:28.034, endTime: 12-24 20:24:28.135, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-24 20:24:31.691, startTime: 12-24 20:24:31.697, endTime: 12-24 20:24:31.799, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
