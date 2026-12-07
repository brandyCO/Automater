# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **cold cold-start-1**: blank 411 frames, first at +0 ms
- **cold cold-start-2**: blank 160 frames, first at +100 ms
- **cold cold-tab-goals**: CRASH / app closed; blank 993 frames, first at -100 ms; nothing changed on screen
- **cold cold-tab-learn**: CRASH / app closed
- **cold cold-tab-ranks**: slow switch 3600 ms
- **cold warm-tab-me**: slow first reaction 500 ms; slow switch 2133 ms
- **cold warm-tab-read**: blank 315 frames, first at +0 ms
- **back back-sheet**: FAIL, sheet + back -> #/s/1/1
- **back back-pushed-open**: recording unreadable
- **back back-pushed-back**: recording unreadable
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me/streak
- **back back-from-ranks-open**: slow first reaction 2333 ms
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me/streak
- **back back-from-me-open**: blank 7 frames, first at +3067 ms; dark flash at +3067 ms; slow first reaction 3067 ms; slow switch 3067 ms
- **back back-from-me-home**: FAIL, me + back -> #/me/streak
- **back back-from-learn-home**: FAIL, learn + back -> #/me/streak
- **back back-from-goals-home**: FAIL, goals + back -> #/me/streak
- **back back-switch-ranks**: nothing changed on screen
- **back back-switch-me**: nothing changed on screen
- **back back-switch-learn**: nothing changed on screen
- **back back-switch-ranks**: nothing changed on screen
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me/streak
- **back back-home-exit**: recording unreadable
- **back back-home-leaves-app**: FAIL, home + back -> focus mCurrentFocus=Window{2868c76 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity}
  mCurrentFocus=Window{8420571 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 411 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 100 |  /  | ⚠ blank 160 frames, first at +100 ms |
| cold | cold-tab-goals | tap  | 1x | None | None | 0 |  /  | ⚠ CRASH / app closed; blank 993 frames, first at -100 ms; nothing changed on screen |
| cold | cold-tab-learn | tap  | 1x | 0 | 0 | 200 |  /  | ⚠ CRASH / app closed |
| cold | cold-tab-ranks | tap  | 1x | 0 | 3600 | 3600 |  / 2186 | ⚠ slow switch 3600 ms |
| cold | cold-tab-me | tap  | 1x | 0 | 0 | 0 |  /  | ok |
| cold | cold-tab-read | tap  | 1x | 0 | None | 0 |  /  | ok |
| cold | warm-tab-goals | tap  | 1x | 0 | None | 233 |  / 69 | ok |
| cold | warm-tab-learn | tap  | 1x | 0 | 0 | 500 | 280 / 50 | ok |
| cold | warm-tab-ranks | tap  | 1x | 0 | 0 | 0 | 1141 / 385 | ok |
| cold | warm-tab-me | tap  | 1x | 500 | 2133 | 2133 | 1350 / 532 | ⚠ slow first reaction 500 ms; slow switch 2133 ms |
| cold | warm-tab-read | tap  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 315 frames, first at +0 ms |
| back | back-goals | tap  | 1x | 0 | None | 67 |  / 37 | ok |
| back | back-sheet-open | hook sheet:tasbih | 1x | 0 | 0 | 2933 | 1608 / 93 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 1x | 0 | 0 | 600 |  /  | ok |
| back | back-sheet | check | | | | | | ⚠ FAIL: sheet + back -> #/s/1/1 |
| back | back-pushed-open | route #/me/streak | 1x |  |  |  | 218 / 66 | ⚠ recording unreadable |
| back | back-pushed-back | key KEYCODE_BACK | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me/streak |
| back | back-from-ranks-open | tap  | 1x | 2333 | None | 0 |  /  | ⚠ slow first reaction 2333 ms |
| back | back-from-ranks | key KEYCODE_BACK | 1x | 0 | 0 | 567 |  /  | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me/streak |
| back | back-from-me-open | tap  | 1x | 3067 | 3067 | 4533 |  /  | ⚠ blank 7 frames, first at +3067 ms; dark flash at +3067 ms; slow first reaction 3067 ms; slow switch 3067 ms |
| back | back-from-me | key KEYCODE_BACK | 1x | 0 | 0 | 367 |  /  | ok |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me/streak |
| back | back-from-learn-open | tap  | 1x | 0 | 500 | 867 |  /  | ok |
| back | back-from-learn | key KEYCODE_BACK | 1x | 0 | 300 | 467 |  /  | ok |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me/streak |
| back | back-from-goals-open | tap  | 1x | 0 | 0 | 267 |  /  | ok |
| back | back-from-goals | key KEYCODE_BACK | 1x | 0 | 167 | 333 |  /  | ok |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me/streak |
| back | back-switch-goals | tap  | 1x | 0 | 0 | 67 |  /  | ok |
| back | back-switch-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-after-switches | key KEYCODE_BACK | 1x | 0 | 167 | 167 |  /  | ok |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me/streak |
| back | back-home-exit | key KEYCODE_BACK | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-home-leaves-app | check | | | | | | ⚠ FAIL: home + back -> focus mCurrentFocus=Window{2868c76 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity}
  mCurrentFocus=Window{8420571 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |

## crashes.txt

```
cold/cold-tab-goals


cold/cold-tab-learn



```

## errors.txt

```
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-tab-goals: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 190px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 78px: Fatima Az-Zahra
cut 89px: Yusuf Abdullah-Rahman
cut 91px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-07 13:43:08.999, startTime: 12-07 13:43:09.001, endTime: 12-07 13:43:09.022, durationMs: 23, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=0, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:43:21.885, startTime: 12-07 13:43:21.886, endTime: 12-07 13:43:21.922, durationMs: 36, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:43:55.725, startTime: 12-07 13:43:55.725, endTime: 12-07 13:43:55.732, durationMs: 7, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:43:56.060, startTime: 12-07 13:43:56.061, endTime: 12-07 13:43:56.075, durationMs: 16, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
```
