# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **back back-goals**: blank 44 frames, first at +3033 ms; slow first reaction 933 ms; slow switch 4500 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 13 frames, first at +0 ms
- **back back-from-ranks**: blank 16 frames, first at +0 ms
- **back back-from-me-open**: slow switch 1333 ms
- **back back-from-me**: slow switch 9833 ms
- **back back-from-learn-open**: slow switch 1333 ms
- **back back-from-goals-open**: slow switch 1500 ms
- **back back-from-goals**: blank 10 frames, first at +0 ms
- **back back-switch-goals**: slow switch 1633 ms
- **back back-after-switches**: blank 13 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **path path-open**: blank 59 frames, first at +3667 ms; slow first reaction 1767 ms; slow switch 3567 ms
- **path path-course-guidebook**: blank 16 frames, first at +0 ms
- **path path-course-picker**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 15 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 35 frames, first at +833 ms
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 933 | 4500 | 4500 | 2847 / 1968 | ⚠ blank 44 frames, first at +3033 ms; slow first reaction 933 ms; slow switch 4500 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 0 | 0 | 41374 / 41270 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 133 | 69803 / 43982 | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 833 | 1438 / 632 | ⚠ blank 13 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2246 / 215 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1647 / 79 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1467 |  / 453 | ⚠ blank 16 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1333 | 3000 | 1541 / 220 | ⚠ slow switch 1333 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 9833 | 0 | 1535 / 456 | ⚠ slow switch 9833 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1333 | 1767 | 1040 / 68 | ⚠ slow switch 1333 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1433 |  / 245 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1500 | 1600 | 835 / 102 | ⚠ slow switch 1500 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1433 |  / 1 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1633 | 1633 | 969 / 62 | ⚠ slow switch 1633 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1377 / 1 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 2229 / 139 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1075 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 2171 / 73 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1200 |  / 1 | ⚠ blank 13 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{310def3 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{f421e5e u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{310def3 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{4c893d6 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| path | path-open | tap  | 6x | 1767 | 3567 | 5633 | 2928 / 2126 | ⚠ blank 59 frames, first at +3667 ms; slow first reaction 1767 ms; slow switch 3567 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 2171 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5000 | 39009 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 933 | 2149 / 892 | ⚠ blank 16 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 631 / 167 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 267 | 1454 / 824 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 400 | 1840 / 1045 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 917 / 124 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 1833 |  / 468 | ⚠ blank 15 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 2000 | 1208 / 69 | ⚠ blank 35 frames, first at +833 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 1433 | 26703 / 91 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1642 / 610 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 618 / 131 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4833 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 3133 |  / 1 | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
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

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-12 16:01:58.493, startTime: 12-12 16:01:58.497, endTime: 12-12 16:01:58.644, durationMs: 151, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 16:03:58.305, startTime: 12-12 16:03:58.305, endTime: 12-12 16:03:58.411, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 16:04:31.129, startTime: 12-12 16:04:31.129, endTime: 12-12 16:04:31.231, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 16:07:13.111, startTime: 12-12 16:07:13.112, endTime: 12-12 16:07:13.242, durationMs: 131, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
