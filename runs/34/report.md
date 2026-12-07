# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (30)

- **goals goals-open**: blank 3 frames, first at -100 ms
- **goals goals-top-read**: slow switch 2800 ms
- **goals goals-read-goes**: FAIL, read: #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update NativeUi.art NativeUi.art N]
- **goals goals-read-back**: blank 13 frames, first at +0 ms
- **goals goals-read-back-to-goals**: FAIL, read + back -> #/s/1/1
- **goals goals-top-count**: blank 5 frames, first at +133 ms
- goals goals-count: could not find ['Count'] on screen
- **goals goals-top-go**: nothing changed on screen
- goals goals-go: could not find ['Go'] on screen
- **me me-open**: nothing changed on screen
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 20 frames, first at +0 ms
- **me me-room-back**: blank 8 frames, first at +767 ms; slow switch 1033 ms
- **me me-open-w**: slow first reaction 433 ms; nothing changed on screen
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **back back-goals**: nothing changed on screen
- **back back-sheet-open**: nothing changed on screen
- **back back-sheet-close**: slow switch 4533 ms
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/me
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me (expected the home tab)
- **back back-from-me-home**: FAIL, me + back -> #/me (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/me (expected the home tab)
- **back back-from-goals-home**: FAIL, goals + back -> #/me (expected the home tab)
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me
- **back back-home-leaves-app**: FAIL, home + back -> focus mCurrentFocus=Window{1cb3741 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity}
- notes note-continue: could not find ['Continue'] on screen
- notes note-long-continue: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 12841 / 10169 | ⚠ blank 3 frames, first at -100 ms |
| goals | goals-top-read | route #/goals | 6x | 0 | 2800 | 5833 | 31987 /  | ⚠ slow switch 2800 ms |
| goals | goals-read | tap Read | 6x | 0 | 0 | 0 | 7450 /  | ok |
| goals | goals-read-goes | check | | | | | | ⚠ FAIL: read: #/goals -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.update NativeUi.art NativeUi.art N] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 433 |  / 4937 | ⚠ blank 13 frames, first at +0 ms |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> #/s/1/1 |
| goals | goals-top-count | route #/goals | 6x | 0 | 300 | 600 | 729 / 120 | ⚠ blank 5 frames, first at +133 ms |
| goals | goals-count | not found on screen: Count | | | | | | ⚠ |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go | not found on screen: Go | | | | | | ⚠ |
| me | me-open | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | 0 | 0 | 1225 / 678 | ⚠ blank 20 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | 1033 | 2533 | 1126 / 234 | ⚠ blank 8 frames, first at +767 ms; slow switch 1033 ms |
| me | me-open-w | tap  | 6x | 433 | None | 0 |  /  | ⚠ slow first reaction 433 ms; nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 0 | 200 | 1080 / 925 | ok |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 67 | 200 | 567 / 156 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 367 | 2958 / 2271 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5700 | 14605 /  | ok |
| shop | shop-back-button | tap  | 6x | 0 | None | 0 | 847 / 688 | ok |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | None | 33 | 802 /  | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 974 /  | ok |
| back | back-goals | tap  | 6x | None | None | 0 | 1506 /  | ⚠ nothing changed on screen |
| back | back-sheet-open | hook sheet:duel | 6x | None | None | 0 | 879 /  | ⚠ nothing changed on screen |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 4533 | 4533 | 2639 /  | ⚠ slow switch 4533 ms |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/me |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me (expected the home tab) |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me (expected the home tab) |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me (expected the home tab) |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me (expected the home tab) |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me |
| back | back-home-leaves-app | check | | | | | | ⚠ FAIL: home + back -> focus mCurrentFocus=Window{1cb3741 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| notes | note-continue | not found on screen: Continue | | | | | | ⚠ |
| notes | note-long-continue | not found on screen: Continue | | | | | | ⚠ |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 76px: Light a du'a lantern
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-07 18:22:17.272, startTime: 12-07 18:22:17.277, endTime: 12-07 18:22:17.313, durationMs: 42, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:24:06.981, startTime: 12-07 18:24:06.990, endTime: 12-07 18:24:07.097, durationMs: 116, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:51:10.493, startTime: 12-07 18:51:10.493, endTime: 12-07 18:51:10.599, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:53:16.581, startTime: 12-07 18:53:16.581, endTime: 12-07 18:53:16.683, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
