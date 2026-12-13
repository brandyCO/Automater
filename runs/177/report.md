# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **back back-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-back-goals.jpg)
- **back back-goals**: slow first reaction 967 ms; slow switch 3833 ms
- **back back-sheet-open**: slow switch 4133 ms
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/s/1/1
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 17 frames, first at +400 ms
- **back back-pushed**: FAIL, Me -> streak screen -> back -> #/s/1/1
- **back back-from-ranks-open**: slow switch 533 ms
- **back back-from-me-open**: slow switch 1733 ms
- **back back-from-me**: blank 11 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 633 ms
- **back back-from-learn**: blank 10 frames, first at +0 ms
- **back back-switch-goals**: slow switch 767 ms
- **back back-after-switches**: blank 9 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-back-goals.jpg) |
| back | back-goals | tap  | 6x | 967 | 3833 | 3400 |  / 4202 | ⚠ slow first reaction 967 ms; slow switch 3833 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 4133 | 5267 | 4406 / 3487 | ⚠ slow switch 4133 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 100 | 2500 | 8577 /  | ok |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/s/1/1 |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 300 | 1467 | 1096 / 789 | ⚠ blank 17 frames, first at +400 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 167 | 1700 |  / 909 | ok |
| back | back-pushed | check | | | | | | ⚠ FAIL: Me -> streak screen -> back -> #/s/1/1 |
| back | back-from-ranks-open | tap  | 6x | 0 | 533 | 2367 | 736 / 99 | ⚠ slow switch 533 ms |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1333 | 1970 / 903 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1733 | 2767 | 703 / 116 | ⚠ slow switch 1733 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1433 |  / 450 | ⚠ blank 11 frames, first at +0 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 633 | 2100 | 673 / 76 | ⚠ slow switch 633 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1700 |  / 310 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 267 | 2067 | 809 / 100 | ok |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1133 |  / 384 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 767 | 2267 | 973 / 102 | ⚠ slow switch 767 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1529 / 1 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1865 / 120 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1364 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1522 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1633 | 1952 / 630 | ⚠ blank 9 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{d41396 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{91d7f42 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
