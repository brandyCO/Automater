# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (36)

- **cold cold-start-1**: blank 130 frames, first at +0 ms
- **cold cold-start-2**: blank 147 frames, first at +233 ms
- **cold cold-tab-goals**: slow switch 733 ms
- **cold cold-tab-ranks**: blank 3 frames, first at -100 ms
- **cold warm-tab-goals**: blank 6 frames, first at +1633 ms; slow switch 1833 ms
- **cold warm-tab-learn**: blank 3 frames, first at -100 ms; dark flash at -100 ms
- **cold warm-tab-ranks**: blank 3 frames, first at -100 ms; dark flash at -100 ms
- **cold warm-tab-me**: slow first reaction 467 ms
- **goals goals-open**: slow switch 1500 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update Widgets.]
- **goals goals-read-back**: blank 9 frames, first at +0 ms
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- goals goals-count: could not find ['Count'] on screen
- **goals goals-top-go**: nothing changed on screen
- goals goals-go: could not find ['Go'] on screen
- **ranks ranks-open**: blank 3 frames, first at -100 ms; dark flash at -100 ms
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 10 frames, first at +0 ms
- **me me-open**: slow switch 1467 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 18 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 9 frames, first at +0 ms
- **news news-open**: blank 6 frames, first at +0 ms; dark flash at +0 ms; slow switch 600 ms
- **news notifications-open**: blank 20 frames, first at +1567 ms; slow switch 1467 ms
- **news notifications-back**: slow switch 1233 ms
- **news notifications-cold**: blank 32 frames, first at +1133 ms; slow switch 2300 ms
- **offline offline-cold-start**: blank 178 frames, first at +0 ms
- **offline offline-tab-goals**: blank 33 frames, first at +1700 ms; slow switch 2800 ms
- **offline offline-tab-read**: slow first reaction 1400 ms
- **offline offline-news**: blank 5 frames, first at +233 ms; slow switch 867 ms
- **lite lite-cold-start**: blank 164 frames, first at +100 ms
- **lite lite-tab-goals**: blank 10 frames, first at +1133 ms; slow switch 967 ms
- **lite lite-tab-read**: slow first reaction 833 ms
- **lite lite-path**: slow switch 1633 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5667 |  /  | ⚠ blank 130 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5867 |  /  | ⚠ blank 147 frames, first at +233 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 733 | 733 | 4251 / 2940 | ⚠ slow switch 733 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 3254 / 3451 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 333 | 1556 / 1155 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-me | tap  | 6x | 0 | None | 433 | 1379 / 1196 | ok |
| cold | cold-tab-read | tap  | 6x | 0 | 0 | 1000 |  / 3593 | ok |
| cold | warm-tab-goals | tap  | 6x | 0 | 1833 | 1833 | 3070 / 2401 | ⚠ blank 6 frames, first at +1633 ms; slow switch 1833 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1796 / 1590 | ⚠ blank 3 frames, first at -100 ms; dark flash at -100 ms |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1760 / 1650 | ⚠ blank 3 frames, first at -100 ms; dark flash at -100 ms |
| cold | warm-tab-me | tap  | 6x | 467 | None | 0 | 1986 / 1609 | ⚠ slow first reaction 467 ms |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 1100 |  / 1981 | ok |
| goals | goals-open | tap  | 6x | 0 | 1500 | 1700 | 3286 / 2481 | ⚠ slow switch 1500 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 6818 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap Read | 6x | 0 | 0 | 0 | 3249 /  | ok |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.update NativeUi.update NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update Widgets.] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 300 | 1254 /  | ⚠ blank 9 frames, first at +0 ms |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 0 | 667 | 849 / 146 | ok |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |
| ranks | ranks-open | tap  | 6x | 0 | 0 | 0 | 2233 / 1458 | ⚠ blank 3 frames, first at -100 ms; dark flash at -100 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 1264 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1519 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 6x | 0 | 0 | 0 | 1077 /  | ok |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1374 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 1500 |  / 1452 | ⚠ blank 10 frames, first at +0 ms |
| me | me-open | tap  | 6x | 0 | 1467 | 1800 | 2910 / 2367 | ⚠ slow switch 1467 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1231 / 709 | ⚠ blank 18 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 100 | 621 / 135 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 300 | 833 | 2115 / 1593 | ⚠ blank 9 frames, first at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 467 | 802 / 154 | ok |
| news | news-open | route #/news | 6x | 0 | 600 | 600 | 1714 / 918 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms; slow switch 600 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 1467 | 2967 | 2480 / 2304 | ⚠ blank 20 frames, first at +1567 ms; slow switch 1467 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 1233 | 1433 | 945 / 270 | ⚠ slow switch 1233 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 2300 | 2200 | 2604 / 135 | ⚠ blank 32 frames, first at +1133 ms; slow switch 2300 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 1026 / 228 | ok |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5933 |  /  | ⚠ blank 178 frames, first at +0 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 2800 | 3033 | 4008 / 3873 | ⚠ blank 33 frames, first at +1700 ms; slow switch 2800 ms |
| offline | offline-tab-learn | tap  | 6x | 0 | None | 0 | 1712 / 1116 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 200 | 2010 / 962 | ok |
| offline | offline-tab-me | tap  | 6x | 0 | None | 333 | 1925 / 1600 | ok |
| offline | offline-tab-read | tap  | 6x | 1400 | None | 1467 |  / 1806 | ⚠ slow first reaction 1400 ms |
| offline | offline-news | route #/news | 6x | 0 | 867 | 1800 | 1679 / 285 | ⚠ blank 5 frames, first at +233 ms; slow switch 867 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 333 | 1067 | 1729 / 922 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 667 | 1233 /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5567 |  /  | ⚠ blank 164 frames, first at +100 ms |
| lite | lite-tab-goals | tap  | 6x | 67 | 967 | 1467 | 3349 / 2707 | ⚠ blank 10 frames, first at +1133 ms; slow switch 967 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 367 | 2324 / 1788 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 367 | 2116 / 1608 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 467 | 2043 / 1158 | ok |
| lite | lite-tab-read | tap  | 6x | 833 | None | 933 |  / 1028 | ⚠ slow first reaction 833 ms |
| lite | lite-path | tap  | 6x | 0 | 1633 | 1700 | 3074 / 2422 | ⚠ slow switch 1633 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5267 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 300 | 2833 |  / 2321 | ok |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 4767 |  /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 0px:  · 14 people
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 122px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 76px: Light a du'a lantern
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (9 in dumpsys vibrator_manager)

```
createTime: 12-07 20:01:12.481, startTime: 12-07 20:01:12.531, endTime: 12-07 20:01:12.889, durationMs: 408, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:07.612, startTime: 12-07 20:10:07.620, endTime: 12-07 20:10:07.722, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:22.424, startTime: 12-07 20:10:22.424, endTime: 12-07 20:10:22.525, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:40.259, startTime: 12-07 20:10:40.260, endTime: 12-07 20:10:40.364, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:52.691, startTime: 12-07 20:10:52.691, endTime: 12-07 20:10:52.793, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:17:07.800, startTime: 12-07 20:17:07.823, endTime: 12-07 20:17:08.038, durationMs: 238, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:22:00.701, startTime: 12-07 20:22:00.706, endTime: 12-07 20:22:00.845, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:22:01.086, startTime: 12-07 20:22:01.087, endTime: 12-07 20:22:01.103, durationMs: 17, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:22:01.609, startTime: 12-07 20:22:01.610, endTime: 12-07 20:22:01.639, durationMs: 30, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
