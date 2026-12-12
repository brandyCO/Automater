# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (31)

- **x12 x12-cold-start**: blank 138 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 34 frames, first at +833 ms; slow first reaction 267 ms
- **lite lite-cold-start**: blank 134 frames, first at +0 ms
- **lite lite-tab-goals**: blank 11 frames, first at +1533 ms
- **lite lite-tab-ranks**: blank 1 frames, first at -100 ms
- **lite lite-tab-me**: slow first reaction 267 ms
- **lite lite-tab-read**: slow first reaction 800 ms
- **lite lite-chest-tap**: slow first reaction 2000 ms
- **arabic ar-ranks**: blank 13 frames, first at +0 ms
- **arabic ar-me**: blank 51 frames, first at +0 ms
- **arabic ar-news**: blank 12 frames, first at +3833 ms; slow switch 3833 ms
- **arabic ar-notifications**: blank 29 frames, first at +900 ms; slow switch 700 ms
- **arabic ar-read**: blank 10 frames, first at +400 ms
- **arabic ar-room**: blank 28 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 20 frames, first at +133 ms; slow switch 800 ms
- **arabic ar-note**: slow switch 733 ms
- **moments goals-before-moments**: blank 190 frames, first at +1567 ms; slow switch 7900 ms
- **moments duel-sheet**: slow switch 19433 ms
- **moments duel-quest-found**: FAIL, no quest rows read on this screen
- **moments duel-close**: slow switch 1467 ms
- **moments streak-moment**: blank 67 frames, first at +0 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1233 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 1433 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **moments chest-1-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- moments chest-1-continue-btn: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 4600 |  /  | ⚠ blank 138 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 267 | 500 | 2500 | 4797 / 4354 | ⚠ blank 34 frames, first at +833 ms; slow first reaction 267 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 7446 / 7424 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 333 | 2009 / 926 | ok |
| x12 | x12-tab-me | tap  | 12x | 67 | None | 967 | 2239 / 1559 | ok |
| x12 | x12-tab-read | tap  | 12x | 0 | 0 | 1567 |  /  | ok |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 100 | 2767 | 2401 / 1680 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5567 |  /  | ⚠ blank 134 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 167 | 1967 | 3667 / 2771 | ⚠ blank 11 frames, first at +1533 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | None | 267 | 1753 / 1188 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | None | 367 | 2476 / 1680 | ⚠ blank 1 frames, first at -100 ms |
| lite | lite-tab-me | tap  | 6x | 267 | None | 733 | 1659 / 830 | ⚠ slow first reaction 267 ms |
| lite | lite-tab-read | tap  | 6x | 800 | None | 900 |  / 1739 | ⚠ slow first reaction 800 ms |
| lite | lite-path | tap  | 6x | 0 | 67 | 1667 | 3207 / 2455 | ok |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 4933 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 367 | 3133 |  / 2551 | ok |
| lite | lite-chest-tap | tap  | 6x | 2000 | None | 0 |  /  | ⚠ slow first reaction 2000 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 500 | 500 | 2945 / 254 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 400 | 22105 / 726 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 433 | 3138 / 1975 | ⚠ blank 13 frames, first at +0 ms |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 3233 | 3042 / 3210 | ⚠ blank 51 frames, first at +0 ms |
| arabic | ar-news | route #/news | 6x | 0 | 3833 | 5900 | 4342 / 3630 | ⚠ blank 12 frames, first at +3833 ms; slow switch 3833 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 700 | 2300 | 2478 / 2420 | ⚠ blank 29 frames, first at +900 ms; slow switch 700 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 133 | 2667 |  / 1167 | ⚠ blank 10 frames, first at +400 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 300 / 116 | ⚠ blank 28 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 800 | 1300 | 667 / 207 | ⚠ blank 20 frames, first at +133 ms; slow switch 800 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 367 | 1867 | 2030 / 707 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 733 | 1333 |  /  | ⚠ slow switch 733 ms |
| moments | goals-before-moments | tap  | 6x | 0 | 7900 | 1567 | 10364 / 9744 | ⚠ blank 190 frames, first at +1567 ms; slow switch 7900 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 19433 | 0 | 55866 / 54891 | ⚠ slow switch 19433 ms |
| moments | duel-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 1467 | 1800 | 2862 /  | ⚠ slow switch 1467 ms |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 2900 | 16005 / 12196 | ⚠ blank 67 frames, first at +0 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 | 18418 / 17248 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 | 18328 /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 5433 | 15990 / 2865 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1233 | 5400 | 29002 / 2512 | ⚠ slow switch 1233 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 4900 | 1009 / 1289 | ok |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 | 17729 /  | ok |
| moments | goals-before-chests | tap  | 6x | 0 | 1433 | 2133 | 3022 / 2480 | ⚠ slow switch 1433 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 200 | 1767 | 2375 / 2470 | ok |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5533 | 4940 /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| moments | chest-1-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| moments | chest-1-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5967 | 22288 / 1438 | ok |
| moments | chest-2-taps | tap  | 6x | 0 | None | 5567 | 24621 /  | ok |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 300 | 300 |  /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-12 08:24:47.797, startTime: 12-12 08:24:47.802, endTime: 12-12 08:24:48.095, durationMs: 298, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:26:15.637, startTime: 12-12 08:26:15.637, endTime: 12-12 08:26:15.738, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:36.160, startTime: 12-12 08:28:36.160, endTime: 12-12 08:28:36.270, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:36.604, startTime: 12-12 08:28:36.604, endTime: 12-12 08:28:36.705, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:36.974, startTime: 12-12 08:28:36.974, endTime: 12-12 08:28:37.075, durationMs: 100, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
