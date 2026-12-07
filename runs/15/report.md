# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **cold cold-start-1**: blank 500 frames, first at +200 ms
- **cold cold-start-2**: blank 309 frames, first at +367 ms
- **cold cold-tab-goals**: slow switch 2433 ms
- **cold warm-tab-learn**: blank 3 frames, first at -100 ms
- **cold warm-tab-me**: blank 3 frames, first at -100 ms
- **cold warm-tab-read**: slow first reaction 500 ms
- **back back-sheet-open**: slow switch 1133 ms
- **back back-sheet**: FAIL, sheet + back -> #/s/1/1
- **back back-pushed-open**: recording unreadable
- **back back-pushed-back**: recording unreadable
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me/streak
- **back back-from-ranks-open**: slow first reaction 1800 ms
- **back back-from-ranks-home**: FAIL, ranks + back -> #/me/streak
- **back back-from-me-open**: slow first reaction 2400 ms; slow switch 2400 ms
- **back back-from-me-home**: FAIL, me + back -> #/me/streak
- **back back-from-learn-open**: slow switch 767 ms
- **back back-from-learn**: blank 5 frames, first at +0 ms
- **back back-from-learn-home**: FAIL, learn + back -> #/me/streak
- **back back-from-goals-home**: FAIL, goals + back -> #/me/streak
- **back back-switch-goals**: slow first reaction 200 ms
- **back back-switch-ranks**: nothing changed on screen
- **back back-switch-me**: nothing changed on screen
- **back back-switch-learn**: nothing changed on screen
- **back back-switch-ranks**: nothing changed on screen
- **back back-no-walk-through-tabs**: FAIL, 5 tab switches + back -> #/me/streak
- **back back-home-exit**: recording unreadable

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 200 |  /  | ⚠ blank 500 frames, first at +200 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 200 |  /  | ⚠ blank 309 frames, first at +367 ms |
| cold | cold-tab-goals | tap  | 1x | 0 | 2433 | 2433 |  / 12322 | ⚠ slow switch 2433 ms |
| cold | cold-tab-learn | tap  | 1x | 0 | 0 | 0 |  /  | ok |
| cold | cold-tab-ranks | tap  | 1x | 0 | 0 | 0 | 579 / 126 | ok |
| cold | cold-tab-me | tap  | 1x | 0 | 0 | 1600 | 843 / 533 | ok |
| cold | cold-tab-read | tap  | 1x | 0 | 0 | 2067 |  /  | ok |
| cold | warm-tab-goals | tap  | 1x | 0 | None | 0 |  / 50 | ok |
| cold | warm-tab-learn | tap  | 1x | 0 | None | 433 | 625 / 43 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-ranks | tap  | 1x | 0 | 0 | 0 | 963 / 492 | ok |
| cold | warm-tab-me | tap  | 1x | 0 | 0 | 0 | 1069 / 626 | ⚠ blank 3 frames, first at -100 ms |
| cold | warm-tab-read | tap  | 1x | 500 | None | 500 |  /  | ⚠ slow first reaction 500 ms |
| back | back-goals | tap  | 1x | 0 | None | 0 |  / 38 | ok |
| back | back-sheet-open | hook sheet:tasbih | 1x | 0 | 1133 | 2733 | 1251 / 97 | ⚠ slow switch 1133 ms |
| back | back-sheet-close | key KEYCODE_BACK | 1x | 0 | 0 | 467 |  /  | ok |
| back | back-sheet | check | | | | | | ⚠ FAIL: sheet + back -> #/s/1/1 |
| back | back-pushed-open | route #/me/streak | 1x |  |  |  | 245 / 98 | ⚠ recording unreadable |
| back | back-pushed-back | key KEYCODE_BACK | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me/streak |
| back | back-from-ranks-open | tap  | 1x | 1800 | None | 0 |  /  | ⚠ slow first reaction 1800 ms |
| back | back-from-ranks | key KEYCODE_BACK | 1x | 0 | 0 | 967 |  /  | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/me/streak |
| back | back-from-me-open | tap  | 1x | 2400 | 2400 | 3567 |  /  | ⚠ slow first reaction 2400 ms; slow switch 2400 ms |
| back | back-from-me | key KEYCODE_BACK | 1x | 0 | 133 | 300 |  /  | ok |
| back | back-from-me-home | check | | | | | | ⚠ FAIL: me + back -> #/me/streak |
| back | back-from-learn-open | tap  | 1x | 0 | 767 | 867 |  /  | ⚠ slow switch 767 ms |
| back | back-from-learn | key KEYCODE_BACK | 1x | 0 | 167 | 367 |  /  | ⚠ blank 5 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ⚠ FAIL: learn + back -> #/me/streak |
| back | back-from-goals-open | tap  | 1x | 0 | 0 | 100 |  /  | ok |
| back | back-from-goals | key KEYCODE_BACK | 1x | 0 | 267 | 467 |  /  | ok |
| back | back-from-goals-home | check | | | | | | ⚠ FAIL: goals + back -> #/me/streak |
| back | back-switch-goals | tap  | 1x | 200 | 200 | 300 |  /  | ⚠ slow first reaction 200 ms |
| back | back-switch-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-switch-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-after-switches | key KEYCODE_BACK | 1x | 0 | 200 | 333 |  /  | ok |
| back | back-no-walk-through-tabs | check | | | | | | ⚠ FAIL: 5 tab switches + back -> #/me/streak |
| back | back-home-exit | key KEYCODE_BACK | 1x |  |  |  |  /  | ⚠ recording unreadable |
| back | back-home-leaves-app | check | | | | | | ok: home + back -> focus mCurrentFocus=Window{3c42944 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
createTime: 12-07 13:38:57.495, startTime: 12-07 13:38:57.496, endTime: 12-07 13:38:57.506, durationMs: 11, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=0, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:39:10.018, startTime: 12-07 13:39:10.020, endTime: 12-07 13:39:10.029, durationMs: 11, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:39:21.253, startTime: 12-07 13:39:21.255, endTime: 12-07 13:39:21.262, durationMs: 9, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
createTime: 12-07 13:39:22.199, startTime: 12-07 13:39:22.199, endTime: 12-07 13:39:22.205, durationMs: 6, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, callerInfo: CallerInfo{ attrs=VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid=10192, displayId=-1, opPkg=com.brandyco.ayahstudio, reason=null}
```
