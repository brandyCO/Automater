# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **back back-goals**: blank 20 frames, first at +0 ms; slow switch 667 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 16 frames, first at +0 ms
- **back back-from-ranks-home**: FAIL, ranks + back -> #/goals (expected the home tab)
- **back back-from-me-open**: slow switch 2100 ms
- **back back-from-me-home**: FAIL, me + back -> #/goals (expected the home tab)
- **back back-from-learn-home**: FAIL, learn + back -> #/goals (expected the home tab)
- **back back-from-goals-open**: slow switch 1900 ms
- **back back-from-goals-home**: FAIL, goals + back -> #/goals (expected the home tab)
- **back back-switch-goals**: slow switch 2167 ms
- **back back-switch-me**: nothing changed on screen
- **back back-switch-learn**: slow switch 667 ms
- **back back-after-switches**: blank 14 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 0 | 667 | 1067 | 1379 / 426 | ⚠ blank 20 frames, first at +0 ms; slow switch 667 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 0 | 0 | 76768 / 1692 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 21042 / 17262 | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 967 | 1726 / 749 | ⚠ blank 16 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2416 / 198 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 500 | 1941 / 372 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1879 /  | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/goals (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2100 | 2467 | 2265 / 861 | ⚠ slow switch 2100 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 467 | 467 | 1867 /  | ok |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/goals (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 0 | 0 | 1896 / 726 | ok |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2657 /  | ok |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/goals (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1900 | 2000 | 1933 / 471 | ⚠ slow switch 1900 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 100 | 100 | 1929 /  | ok |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/goals (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2167 | 2267 | 2579 / 740 | ⚠ slow switch 2167 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1884 /  | ok |
| back | back-switch-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-learn | tap  | 6x | 0 | 667 | 667 |  /  | ⚠ slow switch 667 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1700 |  / 475 | ⚠ blank 14 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{ae868cc u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{d324d9b u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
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

## Vibrations asked for by the app (8 in dumpsys vibrator_manager)

```
createTime: 12-12 12:12:32.187, startTime: 12-12 12:12:32.199, endTime: 12-12 12:12:32.336, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:12:55.884, startTime: 12-12 12:12:55.903, endTime: 12-12 12:12:56.007, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:13:19.832, startTime: 12-12 12:13:19.870, endTime: 12-12 12:13:19.977, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:13:42.617, startTime: 12-12 12:13:42.622, endTime: 12-12 12:13:42.724, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:14:06.231, startTime: 12-12 12:14:06.231, endTime: 12-12 12:14:06.336, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:14:17.154, startTime: 12-12 12:14:17.159, endTime: 12-12 12:14:17.262, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:14:50.687, startTime: 12-12 12:14:50.687, endTime: 12-12 12:14:50.788, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 12:15:16.072, startTime: 12-12 12:15:16.072, endTime: 12-12 12:15:16.175, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
