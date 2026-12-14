# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **ranks ranks-open**: blank 76 frames, first at +1867 ms; slow switch 4400 ms
- **ranks ranks-tab-friends**: slow switch 1867 ms
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 7 frames, first at +0 ms
- **me me-open**: slow switch 2000 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 16 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-scroll**: slow switch 2167 ms
- **shop shop-back-button**: nothing changed on screen
- **shop shop-back-key**: nothing changed on screen
- **news news-open**: blank 5 frames, first at +300 ms; dark flash at +300 ms
- **news notifications-open**: blank 21 frames, first at +1067 ms; slow switch 867 ms
- **news notifications-cold**: blank 53 frames, first at +0 ms
- **devoted dv-open**: blank 11 frames, first at +0 ms
- **devoted dv-step-1-continue**: slow switch 867 ms
- **devoted dv-settings**: blank 6 frames, first at +467 ms; dark flash at +467 ms
- **devoted dv-settings-row**: FAIL, no "Devoted" row in settings after scrolling

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| ranks | ranks-open | tap  | 6x | 0 | 4400 | 4700 | 2924 / 2754 | ⚠ blank 76 frames, first at +1867 ms; slow switch 4400 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 1867 | 2167 | 4757 /  | ⚠ slow switch 1867 ms |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1986 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 6x | 0 | None | 0 | 1195 /  | ok |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1170 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 833 |  / 500 | ⚠ blank 7 frames, first at +0 ms |
| me | me-open | tap  | 6x | 0 | 2000 | 3267 | 506 / 35 | ⚠ slow switch 2000 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1110 / 393 | ⚠ blank 16 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 248 / 161 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 267 | 800 | 1648 / 834 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 623 / 151 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 67 | 5984 / 1134 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 2167 | 5800 |  /  | ⚠ slow switch 2167 ms |
| shop | shop-back-button | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 67 | 1218 / 271 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | news-open | route #/news | 6x | 0 | 0 | 1200 | 1508 / 722 | ⚠ blank 5 frames, first at +300 ms; dark flash at +300 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 867 | 2067 | 1916 / 1797 | ⚠ blank 21 frames, first at +1067 ms; slow switch 867 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 267 | 267 | 509 / 239 | ok |
| news | notifications-cold | route #/notifications | 6x | 0 | None | 2133 | 1438 / 317 | ⚠ blank 53 frames, first at +0 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 900 | 843 / 207 | ok |
| devoted | dv-me | tap  | 6x | 0 | 67 | 2733 | 678 / 93 | ok |
| devoted | dv-open | route #/me/devoted | 6x | 0 | 0 | 700 | 1157 / 861 | ⚠ blank 11 frames, first at +0 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 6x | 0 | 867 | 900 | 2106 /  | ⚠ slow switch 867 ms |
| devoted | dv-step-2-continue | tap  | 6x | 0 | None | 667 | 960 /  | ok |
| devoted | dv-step-3-continue | tap  | 6x | 0 | None | 2267 | 1162 /  | ok |
| devoted | dv-step-4-continue | tap  | 6x | 0 | None | 267 | 1005 /  | ok |
| devoted | dv-step-5-continue | tap  | 6x | 0 | None | 500 | 826 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 668 / 212 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 6x | 0 | 467 | 1033 | 1568 / 1166 | ⚠ blank 6 frames, first at +467 ms; dark flash at +467 ms |
| devoted | dv-settings-row | check | | | | | | ⚠ FAIL: no "Devoted" row in settings after scrolling |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
news/notifications-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-open: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 0px:  · 14 people
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 46px: Jumada al-Akhirah
cut 46px: Rabi’ al-Awwal
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (7 in dumpsys vibrator_manager)

```
createTime: 12-14 07:13:58.517, startTime: 12-14 07:13:58.523, endTime: 12-14 07:13:58.674, durationMs: 157, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:14:01.747, startTime: 12-14 07:14:01.748, endTime: 12-14 07:14:01.918, durationMs: 171, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:14:02.092, startTime: 12-14 07:14:02.125, endTime: 12-14 07:14:02.282, durationMs: 190, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:15:20.558, startTime: 12-14 07:15:20.559, endTime: 12-14 07:15:20.681, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:15:34.005, startTime: 12-14 07:15:34.005, endTime: 12-14 07:15:34.106, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:15:46.823, startTime: 12-14 07:15:46.823, endTime: 12-14 07:15:46.927, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:21:01.501, startTime: 12-14 07:21:01.501, endTime: 12-14 07:21:01.662, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
