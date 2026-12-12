# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **me me-open**: recording unreadable
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 12 frames, first at +1033 ms
- **me me-room-back**: blank 31 frames, first at -100 ms; slow switch 933 ms
- **me me-open-w**: recording unreadable
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-back**: slow switch 667 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-back-key**: recording unreadable
- **back back-goals**: slow first reaction 1733 ms; slow switch 1733 ms
- **back back-sheet-close**: slow switch 4367 ms
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/hadith/8383
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 15 frames, first at +1033 ms
- **back back-pushed-back**: blank 10 frames, first at +0 ms
- **back back-pushed**: FAIL, Me -> streak screen -> back -> #/hadith/8383
- **back back-from-ranks-open**: nothing changed on screen
- **back back-from-ranks-home**: FAIL, ranks + back -> #/goals (expected the home tab)
- **back back-switch-me**: slow first reaction 967 ms
- **back back-after-switches**: blank 8 frames, first at +0 ms
- **back back-home-second-leaves**: FAIL, home + back + back -> focus mCurrentFocus=Window{d81ceca u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity}

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 17711 / 15734 | ok |
| goals | goals-clear-later-0 | tap  | 6x | 0 | 0 | 0 | 4896 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 5097 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1800 |  / 1027 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 1067 | 321 / 180 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-open | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 833 | 795 / 341 | ⚠ blank 12 frames, first at +1033 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 933 | 1000 | 942 / 278 | ⚠ blank 31 frames, first at -100 ms; slow switch 933 ms |
| me | me-open-w | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 0 | 600 | 643 / 253 | ok |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 667 | 1133 | 838 / 272 | ⚠ slow switch 667 ms |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 67 | 1900 | 2340 / 786 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5900 |  /  | ok |
| shop | shop-back-button | tap  | 6x | None | None | 0 |  /  | ok |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 100 | 394 / 222 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-goals | tap  | 6x | 1733 | 1733 | 1733 | 1318 / 810 | ⚠ slow first reaction 1733 ms; slow switch 1733 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 333 | 1833 | 456 / 344 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 4367 | 4367 |  /  | ⚠ slow switch 4367 ms |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/hadith/8383 |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1867 | 1640 / 1038 | ⚠ blank 15 frames, first at +1033 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 733 | 1426 / 430 | ⚠ blank 10 frames, first at +0 ms |
| back | back-pushed | check | | | | | | ⚠ FAIL: Me -> streak screen -> back -> #/hadith/8383 |
| back | back-from-ranks-open | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 403 / 150 | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/goals (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 0 | 1800 | 1272 / 1 | ok |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 3333 |  / 463 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 67 | 1667 | 663 / 66 | ok |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1933 |  / 747 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 200 | 1667 | 799 / 100 | ok |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1000 |  / 353 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 167 | 1900 | 1576 / 177 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1445 / 201 | ok |
| back | back-switch-me | tap  | 6x | 967 | None | 0 | 1582 / 1 | ⚠ slow first reaction 967 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1265 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1320 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1867 |  / 549 | ⚠ blank 8 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{d81ceca u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ok: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ⚠ FAIL: home + back + back -> focus mCurrentFocus=Window{d81ceca u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-12 10:02:51.652, startTime: 12-12 10:02:51.681, endTime: 12-12 10:02:51.830, durationMs: 177, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 10:05:03.331, startTime: 12-12 10:05:03.332, endTime: 12-12 10:05:03.437, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 10:16:04.557, startTime: 12-12 10:16:04.562, endTime: 12-12 10:16:04.667, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 10:27:17.654, startTime: 12-12 10:27:17.655, endTime: 12-12 10:27:17.795, durationMs: 141, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 10:30:51.860, startTime: 12-12 10:30:51.861, endTime: 12-12 10:30:51.962, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 10:31:17.057, startTime: 12-12 10:31:17.057, endTime: 12-12 10:31:17.158, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
