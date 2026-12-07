# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (49)

- **cold cold-start-1**: blank 263 frames, first at +33 ms
- **cold cold-start-2**: blank 275 frames, first at +67 ms
- **cold cold-tab-goals**: slow first reaction 667 ms; slow switch 3300 ms
- **cold cold-tab-ranks**: slow switch 2600 ms
- **cold cold-tab-read**: slow first reaction 2033 ms
- **cold warm-tab-goals**: blank 3 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1667 ms
- **cold warm-tab-me**: slow first reaction 200 ms
- **goals goals-open**: slow switch 1733 ms
- goals goals-week: could not find ['week', 'Week'] on screen
- goals goals-challenges: could not find ['Challenges', 'Challenge'] on screen
- **goals goals-challenge-quest-found**: FAIL, no quest rows read on this screen
- **goals goals-open-2**: nothing changed on screen
- goals goals-today: could not find ['Today'] on screen
- goals goals-hifz-plus: could not find ['+3', '+1', '+2', '+4', '+5'] on screen
- **goals goals-today-quest-pages**: slow first reaction 967 ms; slow switch 967 ms
- **goals goals-today-quest-pages-goes**: FAIL, "pages" (pages): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art]
- **goals goals-reopen-today**: nothing changed on screen
- **goals goals-today-quest-dhikr**: nothing changed on screen
- **goals goals-today-quest-dhikr-goes**: FAIL, "dhikr" (dhikr): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update]
- **goals goals-reopen-today**: nothing changed on screen
- **goals goals-today-quest-adhkar**: nothing changed on screen
- **goals goals-today-quest-adhkar-goes**: FAIL, "adhkar" (adhkar): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update NativeUi.update]
- **goals goals-reopen-today**: nothing changed on screen
- **ranks ranks-open**: slow first reaction 633 ms
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 7 frames, first at +0 ms
- **me me-open**: slow switch 1600 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 14 frames, first at +0 ms
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **shop me-open-2**: slow first reaction 500 ms; nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-scroll**: slow switch 11433 ms
- notes note-long-continue: could not find ['Continue', 'CONTINUE'] on screen
- **welcome welcome-ready-after-pull**: FAIL, progress ready 1209679 ms after the round began; the push (8 s) started at 8128 ms (pull 2 x 3 s)
- **welcome welcome-continue-unlocked**: FAIL, after the pull: Continue shown and no "Bringing your progress"
- **welcome welcome-continue-dead-while-waiting**: FAIL, Continue tapped while waiting: the welcome stays
- welcome welcome-continue: could not find ['Continue', 'CONTINUE'] on screen
- **decor room-open**: blank 18 frames, first at +400 ms
- decor room-place-wall: could not find ['Wall'] on screen
- decor room-place-floor: could not find ['Floor'] on screen
- decor room-place-view: could not find ['Window', 'view'] on screen
- decor room-place-rug: could not find ['Rug'] on screen
- decor room-place-seat: could not find ['Seating'] on screen
- **builder builder-room**: nothing changed on screen
- builder builder-open: could not find ['Dress', 'DRESS'] on screen
- **builder persona-path**: blank 3 frames, first at -100 ms
- **builder persona-room**: blank 1308 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 33 |  /  | ⚠ blank 263 frames, first at +33 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 67 |  /  | ⚠ blank 275 frames, first at +67 ms |
| cold | cold-tab-goals | tap  | 1x | 667 | 3300 | 3300 | 5226 / 2565 | ⚠ slow first reaction 667 ms; slow switch 3300 ms |
| cold | cold-tab-learn | tap  | 1x | 0 | 0 | 0 | 4503 /  | ok |
| cold | cold-tab-ranks | tap  | 1x | 0 | 2600 | 2600 | 9496 / 603 | ⚠ slow switch 2600 ms |
| cold | cold-tab-me | tap  | 1x | 0 | 0 | 500 | 1142 / 424 | ok |
| cold | cold-tab-read | tap  | 1x | 2033 | None | 0 |  /  | ⚠ slow first reaction 2033 ms |
| cold | warm-tab-goals | tap  | 1x | 0 | 1667 | 1667 | 2607 / 556 | ⚠ blank 3 frames, first at +1567 ms; dark flash at +1567 ms; slow switch 1667 ms |
| cold | warm-tab-learn | tap  | 1x | 0 | 0 | 0 | 1218 / 484 | ok |
| cold | warm-tab-ranks | tap  | 1x | None | None | 0 | 880 / 497 | ok |
| cold | warm-tab-me | tap  | 1x | 200 | None | 0 | 1129 / 618 | ⚠ slow first reaction 200 ms |
| cold | warm-tab-read | tap  | 1x | 0 | 0 | 0 |  /  | ok |
| goals | goals-open | tap  | 1x | 0 | 1733 | 1800 | 2604 / 533 | ⚠ slow switch 1733 ms |
| goals | goals-week | not found on screen: week, Week | | | | | | ⚠ |
| goals | goals-challenges | not found on screen: Challenges, Challenge | | | | | | ⚠ |
| goals | goals-challenge-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| goals | goals-open-2 | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today | not found on screen: Today | | | | | | ⚠ |
| goals | goals-hifz-plus | not found on screen: +3, +1, +2, +4, +5 | | | | | | ⚠ |
| goals | goals-today-quest-pages | tap  | 1x | 967 | 967 | 967 | 1283 /  | ⚠ slow first reaction 967 ms; slow switch 967 ms |
| goals | goals-today-quest-pages-goes | check | | | | | | ⚠ FAIL: "pages" (pages): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art] |
| goals | goals-reopen-today | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today-quest-dhikr | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today-quest-dhikr-goes | check | | | | | | ⚠ FAIL: "dhikr" (dhikr): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update] |
| goals | goals-reopen-today | tap  | 1x | None | None | 0 | 8023 /  | ⚠ nothing changed on screen |
| goals | goals-today-quest-adhkar | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today-quest-adhkar-goes | check | | | | | | ⚠ FAIL: "adhkar" (adhkar): #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update NativeUi.update] |
| goals | goals-reopen-today | tap  | 1x | None | None | 0 | 6555 /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 1x | 633 | None | 0 | 1059 / 696 | ⚠ slow first reaction 633 ms |
| ranks | ranks-tab-friends | tap Friends | 1x | 0 | 0 | 0 | 1227 /  | ok |
| ranks | ranks-tab-global | tap Global | 1x | 0 | 0 | 0 | 619 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 1x | 0 | None | 0 | 672 /  | ok |
| ranks | ranks-tab-league | tap League | 1x | 0 | 0 | 0 | 588 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 1x | 0 | 0 | 233 |  /  | ⚠ blank 7 frames, first at +0 ms |
| me | me-open | tap  | 1x | 0 | 1600 | 1600 | 2659 / 544 | ⚠ slow switch 1600 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 1x | 0 | 0 | 0 | 796 / 559 | ⚠ blank 14 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 1x | 0 | 0 | 0 | 381 / 82 | ok |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 1x | 0 | 0 | 533 | 719 / 490 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 1x | 0 | 0 | 0 | 464 / 76 | ok |
| shop | me-open-2 | tap  | 1x | 500 | None | 0 |  /  | ⚠ slow first reaction 500 ms; nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 1x | 0 | 0 | 200 | 3437 / 1190 | ok |
| shop | shop-scroll | swipe  | 1x | 0 | 11433 | 0 | 20776 /  | ⚠ slow switch 11433 ms |
| shop | shop-back-button | tap  | 1x | 0 | 0 | 0 | 800 /  | ok |
| shop | shop-open-again | hook sheet:shop | 1x | 0 | 0 | 0 | 592 / 296 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 1x | 0 | 0 | 0 | 770 /  | ok |
| notes | goals-for-notes | tap  | 1x | 0 | 0 | 0 | 762 / 592 | ok |
| notes | note-short | hook qa:toast | 1x | 0 | 467 | 500 |  /  | ok |
| notes | note-continue | tap Continue | 1x | 0 | None | 167 |  /  | ok |
| notes | note-long | hook qa:toast-long | 1x | 0 | 300 | 400 |  /  | ok |
| notes | note-long-continue | not found on screen: Continue, CONTINUE | | | | | | ⚠ |
| welcome | welcome-back | hook qa:welcome-back | 1x | 0 | 0 | 5233 | 65510 / 439 | ok |
| welcome | welcome-ready-after-pull | check | | | | | | ⚠ FAIL: progress ready 1209679 ms after the round began; the push (8 s) started at 8128 ms (pull 2 x 3 s) |
| welcome | welcome-continue-unlocked | check | | | | | | ⚠ FAIL: after the pull: Continue shown and no "Bringing your progress" |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ⚠ FAIL: Continue tapped while waiting: the welcome stays |
| welcome | welcome-continue | not found on screen: Continue, CONTINUE | | | | | | ⚠ |
| decor | room-open | route #/me/room | 1x | 0 | 0 | 400 | 974 / 604 | ⚠ blank 18 frames, first at +400 ms |
| decor | room-place-wall | not found on screen: Wall | | | | | | ⚠ |
| decor | room-place-floor | not found on screen: Floor | | | | | | ⚠ |
| decor | room-place-view | not found on screen: Window, view | | | | | | ⚠ |
| decor | room-place-rug | not found on screen: Rug | | | | | | ⚠ |
| decor | room-place-seat | not found on screen: Seating | | | | | | ⚠ |
| builder | builder-room | route #/me/room | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| builder | builder-open | not found on screen: Dress, DRESS | | | | | | ⚠ |
| builder | persona-path | tap  | 1x | 0 | 0 | 0 | 572 / 221 | ⚠ blank 3 frames, first at -100 ms |
| builder | persona-room | route #/me/room | 1x | 0 | 0 | 0 | 662 / 529 | ⚠ blank 1308 frames, first at +0 ms |
| builder | persona-goals | tap  | 1x | 0 | 0 | 0 | 615 / 248 | ok |
| builder | persona-me | tap  | 1x | 0 | 0 | 0 | 934 / 574 | ok |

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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 64px: Memorise 1 ayah
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (11 in dumpsys vibrator_manager)

```
createTime: 12-07 15:53:50.517, startTime: 12-07 15:53:50.527, endTime: 12-07 15:53:50.597, durationMs: 80, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 15:53:57.056, startTime: 12-07 15:53:57.058, endTime: 12-07 15:53:57.068, durationMs: 12, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 15:53:58.356, startTime: 12-07 15:53:58.357, endTime: 12-07 15:53:58.364, durationMs: 8, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 15:54:02.111, startTime: 12-07 15:54:02.112, endTime: 12-07 15:54:02.118, durationMs: 7, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:02:19.985, startTime: 12-07 16:02:19.993, endTime: 12-07 16:02:20.105, durationMs: 121, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:04:52.567, startTime: 12-07 16:04:52.577, endTime: 12-07 16:04:52.681, durationMs: 115, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:05:04.419, startTime: 12-07 16:05:04.420, endTime: 12-07 16:05:04.521, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:05:16.906, startTime: 12-07 16:05:16.906, endTime: 12-07 16:05:17.012, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:05:28.666, startTime: 12-07 16:05:28.666, endTime: 12-07 16:05:28.773, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:10:54.109, startTime: 12-07 16:10:54.110, endTime: 12-07 16:10:54.211, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 16:12:15.283, startTime: 12-07 16:12:15.283, endTime: 12-07 16:12:15.440, durationMs: 157, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
