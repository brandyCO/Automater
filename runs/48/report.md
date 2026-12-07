# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (33)

- **cold cold-start-1**: blank 83 frames, first at +167 ms
- **cold cold-start-2**: blank 117 frames, first at +133 ms
- **cold cold-tab-goals**: slow switch 1067 ms
- **cold cold-tab-learn**: blank 3 frames, first at -100 ms
- **cold cold-tab-read**: slow first reaction 433 ms
- **cold warm-tab-goals**: slow switch 1800 ms
- **cold warm-tab-me**: slow first reaction 633 ms
- **cold warm-tab-read**: slow first reaction 567 ms
- **goals goals-open**: slow switch 1633 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.update NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update Widgets.update LocalNoti]
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- **goals goals-top-count**: blank 5 frames, first at +267 ms
- goals goals-count: could not find ['Count'] on screen
- **goals goals-top-go**: nothing changed on screen
- goals goals-go: could not find ['Go'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 16 frames, first at +0 ms; dark flash at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 10 frames, first at +0 ms
- **news news-open**: blank 6 frames, first at +0 ms; dark flash at +0 ms; slow switch 633 ms
- **news notifications-open**: blank 25 frames, first at +1233 ms; slow switch 1133 ms
- **news notifications-back**: slow switch 667 ms
- **news notifications-cold**: blank 38 frames, first at +0 ms; slow switch 1333 ms
- **offline offline-cold-start**: blank 108 frames, first at +200 ms
- **offline offline-tab-goals**: blank 10 frames, first at +1300 ms
- **offline offline-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 500 ms
- **offline offline-news**: blank 12 frames, first at +133 ms; slow switch 533 ms
- **lite lite-cold-start**: blank 114 frames, first at +0 ms
- **lite lite-tab-goals**: blank 8 frames, first at +800 ms
- **lite lite-tab-read**: slow first reaction 1267 ms
- **lite lite-path**: blank 2 frames, first at +1633 ms; dark flash at +1633 ms; slow switch 1700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5433 |  /  | ⚠ blank 83 frames, first at +167 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5733 |  /  | ⚠ blank 117 frames, first at +133 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 1067 | 1067 | 2759 / 2382 | ⚠ slow switch 1067 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 267 | 2257 / 978 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-ranks | tap  | 6x | 0 | None | 0 | 1422 / 1110 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | None | 333 | 1030 / 1049 | ok |
| cold | cold-tab-read | tap  | 6x | 433 | None | 533 |  / 1291 | ⚠ slow first reaction 433 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1800 | 1800 | 2952 / 2331 | ⚠ slow switch 1800 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1209 / 914 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1330 / 717 | ok |
| cold | warm-tab-me | tap  | 6x | 633 | None | 0 | 1159 / 953 | ⚠ slow first reaction 633 ms |
| cold | warm-tab-read | tap  | 6x | 567 | None | 633 |  / 1662 | ⚠ slow first reaction 567 ms |
| goals | goals-open | tap  | 6x | 0 | 1633 | 1633 | 2500 / 2263 | ⚠ slow switch 1633 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 4660 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap Read | 6x | 0 | None | 0 | 2308 /  | ok |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.update NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update Widgets.update LocalNoti] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 |  / 1362 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 433 | 600 | 1238 / 127 | ⚠ blank 5 frames, first at +267 ms |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |
| ranks | ranks-open | tap  | 6x | 0 | 0 | 0 | 1353 / 956 | ok |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 1956 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 799 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 6x | 0 | None | 0 | 1056 /  | ok |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1125 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  / 891 | ok |
| me | me-open | tap  | 6x | 0 | 167 | 1567 | 2847 / 2299 | ok |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 367 | 1268 / 1005 | ⚠ blank 16 frames, first at +0 ms; dark flash at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 500 | 347 / 121 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 333 | 667 | 1735 / 1407 | ⚠ blank 10 frames, first at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 33 | 443 / 125 | ok |
| news | news-open | route #/news | 6x | 0 | 633 | 633 | 1218 / 972 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms; slow switch 633 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 1133 | 2800 | 2574 / 2267 | ⚠ blank 25 frames, first at +1233 ms; slow switch 1133 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 667 | 800 | 544 / 193 | ⚠ slow switch 667 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 1333 | 1267 | 1643 / 942 | ⚠ blank 38 frames, first at +0 ms; slow switch 1333 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 881 / 252 | ok |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5367 |  /  | ⚠ blank 108 frames, first at +200 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 300 | 1700 | 2962 / 2287 | ⚠ blank 10 frames, first at +1300 ms |
| offline | offline-tab-learn | tap  | 6x | None | None | 0 | 1639 / 1114 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 267 | 1353 / 827 | ok |
| offline | offline-tab-me | tap  | 6x | 0 | 0 | 700 | 1309 / 1096 | ok |
| offline | offline-tab-read | tap  | 6x | 500 | None | 800 |  / 1445 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 500 ms |
| offline | offline-news | route #/news | 6x | 0 | 533 | 933 | 813 / 116 | ⚠ blank 12 frames, first at +133 ms; slow switch 533 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 100 | 3000 | 1413 / 711 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 300 | 687 /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5167 |  /  | ⚠ blank 114 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 67 | 1367 | 3324 / 2621 | ⚠ blank 8 frames, first at +800 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 1864 / 824 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 367 | 1703 / 967 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 433 | 1954 / 1254 | ok |
| lite | lite-tab-read | tap  | 6x | 1267 | None | 1333 |  / 2016 | ⚠ slow first reaction 1267 ms |
| lite | lite-path | tap  | 6x | 0 | 1700 | 1700 | 2966 / 2427 | ⚠ blank 2 frames, first at +1633 ms; dark flash at +1633 ms; slow switch 1700 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 4967 | 11591 /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 233 | 1933 |  / 2056 | ok |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 4900 |  /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
createTime: 12-07 19:45:43.035, startTime: 12-07 19:45:43.043, endTime: 12-07 19:45:43.174, durationMs: 140, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:51:30.347, startTime: 12-07 19:51:30.351, endTime: 12-07 19:51:30.456, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:51:42.811, startTime: 12-07 19:51:42.811, endTime: 12-07 19:51:42.915, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:51:55.032, startTime: 12-07 19:51:55.033, endTime: 12-07 19:51:55.138, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:52:06.980, startTime: 12-07 19:52:06.981, endTime: 12-07 19:52:07.082, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:56:49.482, startTime: 12-07 19:56:49.486, endTime: 12-07 19:56:49.621, durationMs: 139, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:01:11.008, startTime: 12-07 20:01:11.024, endTime: 12-07 20:01:11.032, durationMs: 24, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:01:11.267, startTime: 12-07 20:01:11.268, endTime: 12-07 20:01:11.283, durationMs: 16, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:01:11.501, startTime: 12-07 20:01:11.501, endTime: 12-07 20:01:11.526, durationMs: 25, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
