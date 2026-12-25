# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (28)

- **screens sc-me**: blank 330 frames, first at +1633 ms
- **screens sc-me-back**: blank 11 frames, first at +400 ms
- **screens sc-badges**: blank 60 frames, first at +0 ms; slow switch 2667 ms
- **screens sc-badges-back**: blank 12 frames, first at +567 ms
- **screens sc-family**: slow switch 7667 ms
- **screens sc-settings**: recording unreadable
- **screens sc-class**: recording unreadable
- **screens sc-class-back**: blank 7 frames, first at +367 ms; slow switch 600 ms
- **screens sc-class-join**: recording unreadable
- **screens sc-streak**: nothing changed on screen
- **screens sc-level**: nothing changed on screen
- **screens sc-level-back**: blank 10 frames, first at +133 ms
- **screens sc-cold-me**: blank 97 frames, first at +2033 ms; slow switch 5267 ms
- **screens sc-cold-badges**: blank 36 frames, first at +467 ms
- **arabic ar-goals**: blank 149 frames, first at +0 ms; slow switch 4967 ms
- **arabic ar-news**: blank 20 frames, first at +2300 ms; slow switch 2300 ms
- **arabic ar-notifications**: blank 38 frames, first at +1733 ms; slow switch 1233 ms
- **arabic ar-read**: blank 9 frames, first at +467 ms; slow switch 767 ms
- **arabic ar-room**: blank 470 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 3 frames, first at -100 ms; slow switch 600 ms
- **arabic ar-streak**: blank 108 frames, first at +167 ms
- **arabic ar-stats**: blank 29 frames, first at +300 ms
- **arabic ar-level**: blank 17 frames, first at +767 ms; slow switch 1333 ms
- **arabic ar-badges**: blank 22 frames, first at +1500 ms; slow switch 1167 ms
- **arabic ar-family**: slow switch 1467 ms
- **arabic ar-settings**: blank 51 frames, first at +133 ms
- **arabic ar-class**: blank 4 frames, first at +1600 ms; dark flash at +1600 ms; slow switch 1733 ms
- **arabic ar-note**: slow switch 1133 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| screens | sc-me | route #/me | 6x | 0 | None | 1633 |  /  | ⚠ blank 330 frames, first at +1633 ms |
| screens | sc-me-back | key KEYCODE_BACK | 6x | 0 | None | 3600 | 843 /  | ⚠ blank 11 frames, first at +400 ms |
| screens | sc-badges | route #/me/badges | 6x | 0 | 2667 | 2800 | 2277 / 2013 | ⚠ blank 60 frames, first at +0 ms; slow switch 2667 ms |
| screens | sc-badges-back | key KEYCODE_BACK | 6x | 0 | 233 | 3133 |  / 683 | ⚠ blank 12 frames, first at +567 ms |
| screens | sc-goals | route #/goals | 6x | 0 | 0 | 1900 | 876 / 236 | ok |
| screens | sc-goals-back | key KEYCODE_BACK | 6x | 0 | 0 | 2267 |  / 824 | ok |
| screens | sc-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1334 / 247 | ok |
| screens | sc-ranks-back | key KEYCODE_BACK | 6x | 0 | None | 5100 | 38559 /  | ok |
| screens | sc-family | route #/me/family | 6x | 0 | 7667 | 2867 | 6812 / 6305 | ⚠ slow switch 7667 ms |
| screens | sc-family-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 |  /  | ok |
| screens | sc-settings | route #/me/settings | 6x |  |  |  |  /  | ⚠ recording unreadable |
| screens | sc-settings-back | key KEYCODE_BACK | 6x | 0 | 233 | 467 |  /  | ok |
| screens | sc-class | route #/class | 6x |  |  |  |  /  | ⚠ recording unreadable |
| screens | sc-class-back | key KEYCODE_BACK | 6x | 0 | 600 | 600 |  /  | ⚠ blank 7 frames, first at +367 ms; slow switch 600 ms |
| screens | sc-class-join | route #/class/join | 6x |  |  |  |  /  | ⚠ recording unreadable |
| screens | sc-class-join-back | key KEYCODE_BACK | 6x | 0 | 200 | 367 |  /  | ok |
| screens | sc-streak | route #/me/streak | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| screens | sc-streak-back | key KEYCODE_BACK | 6x | 0 | 233 | 500 |  /  | ok |
| screens | sc-level | route #/me/level | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| screens | sc-level-back | key KEYCODE_BACK | 6x | 0 | 467 | 467 |  /  | ⚠ blank 10 frames, first at +133 ms |
| screens | sc-cold-me | route #/me | 6x | 0 | 5267 | 5633 | 5364 / 2343 | ⚠ blank 97 frames, first at +2033 ms; slow switch 5267 ms |
| screens | sc-cold-badges | route #/me/badges | 6x | 0 | 167 | 2500 | 2626 / 2204 | ⚠ blank 36 frames, first at +467 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 4967 | 4967 | 8786 / 8056 | ⚠ blank 149 frames, first at +0 ms; slow switch 4967 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1218 / 200 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 2702 / 158 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 | 3284 / 357 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 2300 | 3467 | 750 /  | ⚠ blank 20 frames, first at +2300 ms; slow switch 2300 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1233 | 3867 | 3812 / 3282 | ⚠ blank 38 frames, first at +1733 ms; slow switch 1233 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 767 | 767 |  / 3973 | ⚠ blank 9 frames, first at +467 ms; slow switch 767 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 18578 / 16733 | ⚠ blank 470 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 600 | 900 | 1907 / 1583 | ⚠ blank 3 frames, first at -100 ms; slow switch 600 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 4200 | 5641 / 4976 | ⚠ blank 108 frames, first at +167 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 2067 | 2158 / 1071 | ⚠ blank 29 frames, first at +300 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1333 | 2267 | 2512 / 1974 | ⚠ blank 17 frames, first at +767 ms; slow switch 1333 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 1167 | 3033 | 2783 / 2664 | ⚠ blank 22 frames, first at +1500 ms; slow switch 1167 ms |
| arabic | ar-family | route #/me/family | 6x | 0 | 1467 | 4067 | 2304 / 1309 | ⚠ slow switch 1467 ms |
| arabic | ar-settings | route #/me/settings | 6x | 0 | 133 | 2267 | 3459 / 2922 | ⚠ blank 51 frames, first at +133 ms |
| arabic | ar-class | route #/class | 6x | 0 | 1733 | 1733 | 1890 / 932 | ⚠ blank 4 frames, first at +1600 ms; dark flash at +1600 ms; slow switch 1733 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 1317 / 262 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 0 | 16832 / 1996 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 1133 | 1133 |  /  | ⚠ slow switch 1133 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
cut 234px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 96px: أيقونة التطبيق: الحديقة الزمردية
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-25 09:17:46.622, startTime: 12-25 09:17:46.643, endTime: 12-25 09:17:46.782, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:17:49.846, startTime: 12-25 09:17:49.847, endTime: 12-25 09:17:49.949, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:17:49.965, startTime: 12-25 09:17:49.985, endTime: 12-25 09:17:50.088, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
