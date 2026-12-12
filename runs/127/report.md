# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (22)

- **cold cold-start-1**: blank 137 frames, first at +67 ms
- **cold cold-start-2**: blank 133 frames, first at +200 ms
- **cold cold-tab-ranks**: blank 12 frames, first at +933 ms; slow first reaction 400 ms; slow switch 1333 ms
- **cold cold-tab-me**: slow first reaction 367 ms
- **cold cold-tab-read**: blank 3 frames, first at -100 ms
- **goals goals-open**: blank 2 frames, first at +1533 ms; dark flash at +1533 ms; slow switch 1600 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 10 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 14 frames, first at +0 ms
- me me-room: could not find ['Room', 'room'] on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/me
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me (expected the home tab)
- **back back-from-me-home**: FAIL, me + back -> #/me (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/me (expected the home tab)
- **back back-from-goals-home**: FAIL, goals + back -> #/me (expected the home tab)
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5533 |  /  | ⚠ blank 137 frames, first at +67 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5700 |  /  | ⚠ blank 133 frames, first at +200 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| cold | cold-tab-learn | tap  | 6x | 0 | None | 0 |  /  | ok |
| cold | cold-tab-ranks | tap  | 6x | 400 | 1333 | 1733 | 3517 / 2700 | ⚠ blank 12 frames, first at +933 ms; slow first reaction 400 ms; slow switch 1333 ms |
| cold | cold-tab-me | tap  | 6x | 367 | 367 | 1033 | 1198 / 808 | ⚠ slow first reaction 367 ms |
| cold | cold-tab-read | tap  | 6x | 0 | None | 2233 |  / 3109 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 100 | 1500 | 3151 / 2538 | ok |
| cold | warm-tab-learn | tap  | 6x | 0 | None | 0 | 2002 / 1467 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1723 / 1051 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 2935 / 2124 | ok |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 1867 |  / 1853 | ok |
| goals | goals-open | tap  | 6x | 0 | 1600 | 1600 | 3483 / 2543 | ⚠ blank 2 frames, first at +1533 ms; dark flash at +1533 ms; slow switch 1600 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1933 |  / 2005 | ⚠ blank 10 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 333 | 433 | 1122 / 237 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | 0 | 0 | 0 | 1533 / 916 | ok |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 743 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1180 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 6x | 0 | None | 0 | 958 /  | ok |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1121 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 2467 |  / 775 | ⚠ blank 14 frames, first at +0 ms |
| me | me-open | tap  | 6x | 0 | 67 | 1500 | 3897 / 2276 | ok |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/me |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/me |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me (expected the home tab) |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me (expected the home tab) |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me (expected the home tab) |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me (expected the home tab) |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{becc0d1 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{46d96f4 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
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
cut 0px:  · 14 people
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-12 08:16:43.113, startTime: 12-12 08:16:43.124, endTime: 12-12 08:16:43.264, durationMs: 152, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:33:40.837, startTime: 12-12 08:33:40.838, endTime: 12-12 08:33:40.948, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:54:43.281, startTime: 12-12 08:54:43.282, endTime: 12-12 08:54:43.384, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:54:59.938, startTime: 12-12 08:54:59.938, endTime: 12-12 08:55:00.044, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:55:21.324, startTime: 12-12 08:55:21.325, endTime: 12-12 08:55:21.427, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:55:39.559, startTime: 12-12 08:55:39.560, endTime: 12-12 08:55:39.660, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
