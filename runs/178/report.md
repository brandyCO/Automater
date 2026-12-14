# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **back back-goals**: blank 12 frames, first at +4167 ms; slow first reaction 1167 ms; slow switch 4567 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 11 frames, first at +0 ms
- **back back-from-ranks-open**: slow first reaction 233 ms
- **back back-from-ranks**: blank 11 frames, first at +0 ms
- **back back-from-me-open**: slow switch 1833 ms
- **back back-from-me**: slow switch 16267 ms
- **back back-from-learn-open**: slow switch 633 ms
- **back back-from-goals-open**: slow switch 633 ms
- **back back-from-goals**: blank 14 frames, first at +0 ms
- **back back-switch-me**: slow first reaction 400 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 1167 | 4567 | 4567 | 1551 / 904 | ⚠ blank 12 frames, first at +4167 ms; slow first reaction 1167 ms; slow switch 4567 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | None | 0 | 48930 /  | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 15314 / 1 | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 600 | 1428 / 542 | ⚠ blank 11 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2094 / 163 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 233 | None | 0 | 2166 / 1 | ⚠ slow first reaction 233 ms |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1900 |  / 668 | ⚠ blank 11 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1833 | 3700 | 1344 / 188 | ⚠ slow switch 1833 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 16267 | 0 | 2722 / 1 | ⚠ slow switch 16267 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 633 | 2900 | 1175 / 79 | ⚠ slow switch 633 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1600 |  / 800 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 633 | 2200 | 886 / 93 | ⚠ slow switch 633 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1600 |  / 148 | ⚠ blank 14 frames, first at +0 ms |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 333 | 1933 | 608 / 61 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 2238 / 1 | ok |
| back | back-switch-me | tap  | 6x | 400 | None | 0 | 1752 / 1 | ⚠ slow first reaction 400 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 2009 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1487 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 900 | 2236 / 28 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=null
  mCurrentFocus=Window{e8376d5 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=null
  mCurrentFocus=Window{24e4f56 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
