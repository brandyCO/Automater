# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **ranks ranks-open**: blank 74 frames, first at +2233 ms; slow switch 4700 ms
- **ranks ranks-tab-friends**: slow switch 2267 ms
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 14 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-scroll**: slow switch 633 ms
- **shop shop-back-button**: nothing changed on screen
- **shop shop-back-key**: nothing changed on screen
- **news news-open**: blank 9 frames, first at +133 ms
- **news notifications-open**: blank 6 frames, first at +1333 ms; slow switch 900 ms
- **news notifications-cold**: blank 37 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| ranks | ranks-open | tap  | 6x | 0 | 4700 | 5067 | 3200 / 2209 | ⚠ blank 74 frames, first at +2233 ms; slow switch 4700 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 2267 | 2267 | 10230 /  | ⚠ slow switch 2267 ms |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1837 /  | ok |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1549 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 1000 |  / 462 | ok |
| me | me-open | tap  | 6x | 0 | 300 | 3067 | 976 / 104 | ok |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1054 / 511 | ⚠ blank 14 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 694 / 182 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 233 | 600 | 1545 / 727 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 636 / 208 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 0 | 1824 / 1039 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 633 | 4833 |  /  | ⚠ slow switch 633 ms |
| shop | shop-back-button | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 33 | 755 / 249 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | news-open | route #/news | 6x | 0 | 0 | 867 | 1161 / 532 | ⚠ blank 9 frames, first at +133 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 900 | 2033 | 1898 / 1324 | ⚠ blank 6 frames, first at +1333 ms; slow switch 900 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 67 | 767 | 476 / 172 | ok |
| news | notifications-cold | route #/notifications | 6x | 0 | 367 | 1467 | 714 / 473 | ⚠ blank 37 frames, first at +0 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 526 / 156 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
news/notifications-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
news/notifications-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-13 20:00:43.432, startTime: 12-13 20:00:43.446, endTime: 12-13 20:00:43.593, durationMs: 161, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:00:45.543, startTime: 12-13 20:00:45.544, endTime: 12-13 20:00:45.647, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:02:14.611, startTime: 12-13 20:02:14.616, endTime: 12-13 20:02:14.718, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:02:30.915, startTime: 12-13 20:02:30.916, endTime: 12-13 20:02:31.016, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:07:39.470, startTime: 12-13 20:07:39.474, endTime: 12-13 20:07:39.575, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
