# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **back back-goals**: blank 15 frames, first at +2400 ms; slow first reaction 333 ms; slow switch 2300 ms
- **back back-sheet-open**: slow switch 1300 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 21 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-ranks-home**: FAIL, ranks + back -> #/ranks (expected the home tab)
- **back back-from-me-open-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-back-from-me-open.jpg)
- **back back-from-learn-open**: slow switch 2067 ms
- **back back-from-goals-open**: slow switch 2033 ms
- **back back-switch-goals**: slow switch 2400 ms
- **back back-switch-me**: slow first reaction 433 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 333 | 2300 | 3300 | 1699 / 430 | ⚠ blank 15 frames, first at +2400 ms; slow first reaction 333 ms; slow switch 2300 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1300 | 1300 | 1514 / 1119 | ⚠ slow switch 1300 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 100 | 100 | 3952 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 12107 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1233 | 1471 / 960 | ⚠ blank 21 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2472 / 305 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | None | None | 0 | 1826 / 61 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | None | 5933 | 10386 /  | ok |
| back | back-from-ranks-home | check | | | | | | ⚠ FAIL: ranks + back -> #/ranks (expected the home tab) |
| back | back-from-me-open-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-back-from-me-open.jpg) |
| back | back-from-me-open | tap  | 6x | 0 | 0 | 433 | 2742 /  | ok |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 800 |  / 79 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 2067 | 2500 | 1223 / 74 | ⚠ slow switch 2067 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1033 |  / 1 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2033 | 2333 | 1034 / 111 | ⚠ slow switch 2033 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1067 |  / 617 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2400 | 2400 | 977 / 106 | ⚠ slow switch 2400 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1395 / 1 | ok |
| back | back-switch-me | tap  | 6x | 433 | None | 1267 | 1987 / 1 | ⚠ slow first reaction 433 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1382 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1845 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 633 |  / 1 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{5587129 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{79030be u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{5587129 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{a6e5536 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
back/back-after-switches: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-after-switches: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-14 21:53:42.253, startTime: 12-14 21:53:42.262, endTime: 12-14 21:53:42.401, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 21:53:43.941, startTime: 12-14 21:53:43.942, endTime: 12-14 21:53:44.047, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
