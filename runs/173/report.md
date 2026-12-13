# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (23)

- **back back-goals**: blank 322 frames, first at +4500 ms; slow first reaction 3933 ms
- **back back-sheet-open**: blank 3 frames, first at -100 ms
- **back back-sheet-close**: blank 13 frames, first at +0 ms
- **back back-sheet**: FAIL, Goals -> duel sheet -> back -> #/s/1/1
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 30 frames, first at +167 ms
- **back back-pushed-back**: blank 11 frames, first at +500 ms
- **back back-pushed**: FAIL, Me -> streak screen -> back -> #/s/1/1
- **back back-from-ranks-open**: slow first reaction 433 ms; slow switch 1133 ms
- **back back-from-me-open**: slow switch 1667 ms
- **back back-from-me**: slow switch 1500 ms
- **back back-from-learn-open**: slow switch 1200 ms
- **back back-switch-goals**: slow switch 2300 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **path path-open**: blank 45 frames, first at +5867 ms; slow first reaction 3700 ms; slow switch 5767 ms
- **path path-course-guidebook**: blank 14 frames, first at +0 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- path path-memorise-jump: could not find ['Jump', 'JUMP'] on screen
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **pathup pu-path**: slow switch 567 ms
- **pathup pu-goals**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **pathup pu-goals-back**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 3933 | None | 4500 |  / 1 | ⚠ blank 322 frames, first at +4500 ms; slow first reaction 3933 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 0 | 0 | 1936 /  | ⚠ blank 3 frames, first at -100 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 433 | 13502 / 4870 | ⚠ blank 13 frames, first at +0 ms |
| back | back-sheet | check | | | | | | ⚠ FAIL: Goals -> duel sheet -> back -> #/s/1/1 |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1867 | 2650 / 2032 | ⚠ blank 30 frames, first at +167 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 133 | 4700 |  / 1960 | ⚠ blank 11 frames, first at +500 ms |
| back | back-pushed | check | | | | | | ⚠ FAIL: Me -> streak screen -> back -> #/s/1/1 |
| back | back-from-ranks-open | tap  | 6x | 433 | 1133 | 2967 | 1037 / 90 | ⚠ slow first reaction 433 ms; slow switch 1133 ms |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1533 |  / 548 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1667 | 3467 | 783 / 171 | ⚠ slow switch 1667 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 1500 | 3433 |  / 818 | ⚠ slow switch 1500 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1200 | 2833 | 2004 / 210 | ⚠ slow switch 1200 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 3933 |  / 2508 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 500 | 2200 | 2192 / 180 | ok |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 2200 |  / 985 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2300 | 2400 | 1236 / 70 | ⚠ slow switch 2300 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1669 / 1 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1560 / 1 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1584 / 160 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1767 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 2533 |  / 689 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{85acbc5 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{2dae8ee u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| path | path-open | tap  | 6x | 3700 | 5767 | 5867 | 2473 / 1958 | ⚠ blank 45 frames, first at +5867 ms; slow first reaction 3700 ms; slow switch 5767 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 3066 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5367 | 40411 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 467 | 1133 | 2827 / 1225 | ⚠ blank 14 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 952 / 217 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1731 / 437 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 100 | 1908 / 1275 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 857 / 220 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 3433 |  / 1253 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 3200 | 1301 / 1 | ok |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 1367 | 14341 / 279 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1986 / 900 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 485 / 212 | ok |
| path | path-memorise-start | tap  | 6x | 0 | None | 0 | 2088 /  | ok |
| path | path-memorise-start-bubble-opens | check | | | | | | ok: START bubble at 540,1066.5: #/learn -> #/learn; the Start lesson card / step opened |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| pathup | pu-path | tap  | 6x | 0 | 567 | 2267 | 1236 / 90 | ⚠ slow switch 567 ms |
| pathup | pu-no-friend-face-errors | check | | | | | | ok: no friend or face errors in the log (faces need a database update that is not live) |
| pathup | pu-goals | tap  | 6x | 0 | 0 | 1700 | 1837 / 7 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| pathup | pu-return-to-path | tap  | 6x | 0 | 0 | 0 | 2077 / 1 | ok |
| pathup | pu-goals-back | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| pathup | pu-goals-focus | tap  | 6x | None | None | 0 | 1530 / 35 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-13 21:52:15.715, startTime: 12-13 21:52:15.722, endTime: 12-13 21:52:15.850, durationMs: 135, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:54:55.201, startTime: 12-13 21:54:55.220, endTime: 12-13 21:54:55.325, durationMs: 124, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:55:52.357, startTime: 12-13 21:55:52.357, endTime: 12-13 21:55:52.458, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 21:59:36.396, startTime: 12-13 21:59:36.398, endTime: 12-13 21:59:36.543, durationMs: 147, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 22:02:48.297, startTime: 12-13 22:02:48.298, endTime: 12-13 22:02:48.402, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
