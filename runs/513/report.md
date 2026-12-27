# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **me me-open**: blank 29 frames, first at +1967 ms; slow switch 2933 ms
- **me me-room**: blank 14 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 25 frames, first at +0 ms; slow switch 833 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-back-button**: blank 5 frames, first at +1333 ms; dark flash at +1333 ms; slow first reaction 1333 ms; slow switch 1333 ms
- **costumes cs-stage**: blank 19 frames, first at +8400 ms; slow switch 2500 ms
- **costumes cs-stage-back**: dark flash at +2567 ms; slow switch 2567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| me | me-open | tap  | 6x | 0 | 2933 | 3267 | 2876 / 1293 | ⚠ blank 29 frames, first at +1967 ms; slow switch 2933 ms |
| me | me-room | tap Room,room | 6x | 0 | 0 | 0 | 1682 / 957 | ⚠ blank 14 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 967 | 401 / 169 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 833 | 1267 | 1809 / 1233 | ⚠ blank 25 frames, first at +0 ms; slow switch 833 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 575 / 260 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 233 | 2400 | 2307 / 945 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5900 |  /  | ok |
| shop | shop-back-button | tap  | 6x | 1333 | 1333 | 2200 | 1569 / 1044 | ⚠ blank 5 frames, first at +1333 ms; dark flash at +1333 ms; slow first reaction 1333 ms; slow switch 1333 ms |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 0 | 336 / 151 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-collection | route #/me/costumes | 6x | 0 | 300 | 467 | 1020 / 433 | ok |
| costumes | cs-stage | route #/me/costume | 6x | 0 | 2500 | 5667 | 7393 / 4512 | ⚠ blank 19 frames, first at +8400 ms; slow switch 2500 ms |
| costumes | cs-stage-back | key KEYCODE_BACK | 6x | 0 | 2567 | 3033 | 2009 / 503 | ⚠ dark flash at +2567 ms; slow switch 2567 ms |
| costumes | cs-back-leaves-stage | check | | | | | | ok: after back: #/me/costumes |
| costumes | cs-no-crash | check | | | | | | ok: FATAL lines 0 -> 0 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/shop-back-key: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-27 04:59:34.783, startTime: 12-27 04:59:34.793, endTime: 12-27 04:59:34.933, durationMs: 150, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-27 05:04:47.992, startTime: 12-27 05:04:47.992, endTime: 12-27 05:04:48.093, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
