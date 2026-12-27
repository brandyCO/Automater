# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **me me-open**: blank 47 frames, first at +2933 ms; slow first reaction 300 ms; slow switch 4500 ms
- **me me-room**: blank 19 frames, first at +0 ms
- **me me-room-back**: blank 3 frames, first at -100 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 25 frames, first at +0 ms; slow switch 833 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **x12 x12-cold-start**: blank 159 frames, first at +133 ms
- **x12 x12-tab-goals**: blank 27 frames, first at +2333 ms; slow switch 2100 ms
- **costumes cs-stage**: blank 12 frames, first at +5367 ms; slow switch 2500 ms
- **costumes cs-stage-back**: blank 8 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| me | me-open | tap  | 6x | 300 | 4500 | 4600 | 3875 / 2620 | ⚠ blank 47 frames, first at +2933 ms; slow first reaction 300 ms; slow switch 4500 ms |
| me | me-room | tap Room,room | 6x | 0 | 0 | 0 | 1648 / 617 | ⚠ blank 19 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 1267 | 390 / 161 | ⚠ blank 3 frames, first at -100 ms |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 833 | 1100 | 1825 / 1335 | ⚠ blank 25 frames, first at +0 ms; slow switch 833 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 951 / 369 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 2833 | 1663 / 822 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5600 |  /  | ok |
| shop | shop-back-button | tap  | 6x | 0 | 0 | 0 | 1819 /  | ok |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 0 | 1126 / 386 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 5833 |  /  | ⚠ blank 159 frames, first at +133 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 2100 | 3300 | 1915 / 1243 | ⚠ blank 27 frames, first at +2333 ms; slow switch 2100 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 2886 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 1607 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 0 | 0 | 3900 | 1567 / 1 | ok |
| x12 | x12-tab-read | tap  | 12x | 0 | None | 5800 |  /  | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | None | 5433 | 1767 / 392 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | None | 5567 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-collection | route #/me/costumes | 6x | 0 | 0 | 367 | 697 / 388 | ok |
| costumes | cs-stage | route #/me/costume | 6x | 0 | 2500 | 5867 | 4246 / 2823 | ⚠ blank 12 frames, first at +5367 ms; slow switch 2500 ms |
| costumes | cs-stage-back | key KEYCODE_BACK | 6x | 0 | 2100 | 2667 | 1552 / 274 | ⚠ blank 8 frames, first at +2100 ms; dark flash at +2100 ms; slow switch 2100 ms |
| costumes | cs-back-leaves-stage | check | | | | | | ok: after back: #/me/costumes |
| costumes | cs-no-crash | check | | | | | | ok: FATAL lines 0 -> 0 |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/x12-shop-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-27 03:53:16.251, startTime: 12-27 03:53:16.481, endTime: 12-27 03:53:16.659, durationMs: 408, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-27 03:58:32.015, startTime: 12-27 03:58:32.015, endTime: 12-27 03:58:32.116, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-27 04:01:55.079, startTime: 12-27 04:01:55.079, endTime: 12-27 04:01:55.186, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-27 04:01:56.981, startTime: 12-27 04:01:56.989, endTime: 12-27 04:01:57.096, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
