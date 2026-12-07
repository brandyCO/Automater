# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (22)

- **cold cold-start-1**: blank 322 frames, first at +0 ms
- **cold cold-start-2**: blank 399 frames, first at +0 ms
- **cold cold-tab-goals**: blank 3 frames, first at -100 ms
- **cold cold-tab-ranks**: slow first reaction 933 ms
- **cold warm-tab-learn**: blank 3 frames, first at -100 ms
- **cold warm-tab-read**: blank 2 frames, first at -100 ms; slow first reaction 533 ms
- **back back-sheet**: FAIL, sheet + back -> #/s/1/1
- **back back-pushed-open**: recording unreadable
- **back back-pushed-back**: recording unreadable
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me/streak
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me/streak
- **back back-from-me**: nothing changed on screen
- **back back-from-me-home**: FAIL, me + back -> #/me/streak
- **back back-from-learn-home**: FAIL, learn + back -> #/me/streak
- **back back-from-goals-open**: slow switch 800 ms
- **back back-from-goals-home**: FAIL, goals + back -> #/me/streak
- **back back-switch-ranks**: recording unreadable
- **back back-switch-me**: slow first reaction 867 ms
- **back back-switch-learn**: recording unreadable
- **back back-switch-ranks**: recording unreadable
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me/streak
- **back back-home-exit**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 322 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 33 |  /  | ⚠ blank 399 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 1x | 0 | 0 | 567 |  / 17645 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-learn | tap  | 1x | 0 | 0 | 0 |  /  | ok |
| cold | cold-tab-ranks | tap  | 1x | 933 | None | 0 | 2344 / 554 | ⚠ slow first reaction 933 ms |
| cold | cold-tab-me | tap  | 1x | 0 | 0 | 1400 | 979 / 375 | ok |
| cold | cold-tab-read | tap  | 1x | 33 | None | 33 |  /  | ok |
| cold | warm-tab-goals | tap  | 1x | 0 | 100 | 100 |  / 38 | ok |
| cold | warm-tab-learn | tap  | 1x | 0 | None | 0 | 734 / 53 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-ranks | tap  | 1x | 0 | 0 | 0 | 705 / 323 | ok |
| cold | warm-tab-me | tap  | 1x | 0 | 0 | 0 | 752 / 364 | ok |
| cold | warm-tab-read | tap  | 1x | 533 | None | 533 |  /  | ⚠ blank 2 frames, first at -100 ms; slow first reaction 533 ms |
| back | back-goals | tap  | 1x | 0 | 200 | 167 |  / 36 | ok |
| back | back-sheet-open | hook sheet:tasbih | 1x | 0 | None | 1267 | 1326 / 89 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 1x | 0 | 33 | 33 |  /  | ok |
| back | back-sheet | check | | | | | | ⚠ FAIL: sheet + back -> #/s/1/1 |
| back | back-pushed-open | route #/me/streak | 1x |  |  |  | 217 / 97 | ⚠ recording unreadable |
| back | back-pushed-back | key KEYCODE_BACK | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me/streak |
| back | back-from-ranks-open | tap  | 1x | 0 | None | 0 |  /  | ok |
| back | back-from-ranks | key KEYCODE_BACK | 1x | 0 | 0 | 2500 |  /  | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me/streak |
| back | back-from-me-open | tap  | 1x | 0 | 0 | 2667 |  /  | ok |
| back | back-from-me | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me/streak |
| back | back-from-learn-open | tap  | 1x | None | None | 0 |  /  | ok |
| back | back-from-learn | key KEYCODE_BACK | 1x | 0 | 0 | 233 |  /  | ok |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me/streak |
| back | back-from-goals-open | tap  | 1x | 0 | 800 | 900 |  /  | ⚠ slow switch 800 ms |
| back | back-from-goals | key KEYCODE_BACK | 1x | 0 | 200 | 200 |  /  | ok |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me/streak |
| back | back-switch-goals | tap  | 1x | 133 | 300 | 600 |  /  | ok |
| back | back-switch-ranks | tap  | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-switch-me | tap  | 1x | 867 | None | 1033 |  /  | ⚠ slow first reaction 867 ms |
| back | back-switch-learn | tap  | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-switch-ranks | tap  | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-after-switches | key KEYCODE_BACK | 1x | 0 | 0 | 100 |  /  | ok |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me/streak |
| back | back-home-exit | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-home-leaves-app | check | | | | | | ok: home + back -> focus mCurrentFocus=Window{fbb9da9 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |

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
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-home-exit: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-home-exit: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-home-exit: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 190px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 78px: Fatima Az-Zahra
cut 89px: Yusuf Abdullah-Rahman
cut 91px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-07 13:39:40.812, startTime: 12-07 13:39:40.818, endTime: 12-07 13:39:40.910, durationMs: 98, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 13:39:56.794, startTime: 12-07 13:39:56.795, endTime: 12-07 13:39:56.808, durationMs: 14, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 13:40:01.168, startTime: 12-07 13:40:01.168, endTime: 12-07 13:40:01.174, durationMs: 6, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 13:40:04.044, startTime: 12-07 13:40:04.045, endTime: 12-07 13:40:04.056, durationMs: 12, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
```
