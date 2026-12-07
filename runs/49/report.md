# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (40)

- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-scroll**: slow switch 6167 ms
- **shop shop-back-button**: slow switch 4033 ms
- **back back-goals**: nothing changed on screen
- **back back-sheet-open**: nothing changed on screen
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 27 frames, first at +3067 ms
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me
- **back back-from-ranks**: blank 10 frames, first at +0 ms
- **back back-from-me-open**: slow switch 1433 ms
- **back back-from-me**: blank 7 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 1367 ms
- **back back-from-goals-open**: blank 2 frames, first at +1867 ms; slow switch 1933 ms
- **back back-switch-goals**: slow switch 1433 ms
- **back back-home-exit**: slow switch 1867 ms
- **path path-open**: slow switch 1767 ms
- **path path-course-guidebook**: blank 11 frames, first at +0 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 9 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 39 frames, first at +800 ms
- **path path-memorise-jump-back**: blank 7 frames, first at +0 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-1-intro-continue**: slow first reaction 1400 ms; nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 2000 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-5-option**: nothing changed on screen
- **lesson lesson-7-option**: nothing changed on screen
- **lesson lesson-8-option**: nothing changed on screen
- **lesson lesson-9-option**: nothing changed on screen
- **lesson lesson-10-option**: nothing changed on screen
- **lesson lesson-11-option**: nothing changed on screen
- **lesson lesson-12-option**: nothing changed on screen
- **lesson lesson-13-option**: nothing changed on screen
- **lesson lesson-14-option**: nothing changed on screen
- **lesson lesson-15-option**: nothing changed on screen
- **lesson lesson-16-option**: nothing changed on screen
- lesson lesson-leave-confirm: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **notes note-long**: slow switch 567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| shop | me-open-2 | tap  | 6x | 0 | 0 | 0 | 15825 /  | ok |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 433 | 3995 / 1804 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 6167 | 0 | 15120 /  | ⚠ slow switch 6167 ms |
| shop | shop-back-button | tap  | 6x | 0 | 4033 | 4033 | 1256 / 1172 | ⚠ slow switch 4033 ms |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | None | 400 | 1727 /  | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1573 /  | ok |
| back | back-goals | tap  | 6x | None | None | 0 | 1608 /  | ⚠ nothing changed on screen |
| back | back-sheet-open | hook sheet:duel | 6x | None | None | 0 | 1029 /  | ⚠ nothing changed on screen |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 3933 | 2509 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 4467 | 3266 /  | ⚠ blank 27 frames, first at +3067 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 433 | 2333 | 1030 / 798 | ok |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1310 / 780 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 2533 |  / 1726 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1433 | 1500 | 2990 / 2460 | ⚠ slow switch 1433 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1933 |  / 858 | ⚠ blank 7 frames, first at +0 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1367 | 2000 | 2886 / 2420 | ⚠ slow switch 1367 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1867 |  / 1399 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1933 | 1933 | 3254 / 2491 | ⚠ blank 2 frames, first at +1867 ms; slow switch 1933 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1633 |  / 1615 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1433 | 1500 | 3105 / 2369 | ⚠ slow switch 1433 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1356 / 835 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1480 / 1145 | ok |
| back | back-switch-learn | tap  | 6x | None | None | 0 | 1459 / 907 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1034 / 794 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  / 1446 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-exit | key KEYCODE_BACK | 6x | 0 | 1867 | 2400 |  /  | ⚠ slow switch 1867 ms |
| back | back-home-leaves-app | check | | | | | | ok: home + back -> focus mCurrentFocus=Window{cb0b775 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| path | path-open | tap  | 6x | 0 | 1767 | 2267 | 2982 / 2355 | ⚠ slow switch 1767 ms |
| path | path-scroll | swipe  | 6x | 0 | None | 5133 | 35975 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 367 | 633 | 1616 / 1455 | ⚠ blank 11 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 67 | 464 / 117 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1197 / 833 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 200 | 1225 / 908 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 67 | 300 | 372 / 123 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 |  / 1202 | ⚠ blank 9 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 300 | 2100 | 618 / 83 | ⚠ blank 39 frames, first at +800 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 1067 |  / 894 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1093 / 682 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 644 / 136 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4733 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1156 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 1544 | ⚠ blank 7 frames, first at +0 ms |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | None | 300 |  / 2516 | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 600 | 1347 / 618 | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 5333 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 1400 | None | 0 | 1123 /  | ⚠ slow first reaction 1400 ms; nothing changed on screen |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2000 | None | 0 | 1439 /  | ⚠ slow first reaction 2000 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1366 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 1695 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 1427 /  | ok |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 10613 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 | 9606 /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 | 3524 /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 1678 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 8202 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 3200 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 1267 |  / 1231 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| notes | goals-for-notes | tap  | 6x | 0 | 0 | 0 | 1196 / 652 | ok |
| notes | note-short | hook qa:toast | 6x | 0 | 367 | 367 | 5751 /  | ok |
| notes | note-continue | tap  | 6x | 0 | None | 0 | 3689 /  | ok |
| notes | note-long | hook qa:toast-long | 6x | 0 | 567 | 633 | 7562 /  | ⚠ slow switch 567 ms |
| notes | note-long-continue | tap  | 6x | 0 | 0 | 133 | 564 /  | ok |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:15
cut 32px: Al-Baqara · 2:16
cut 32px: Al-Baqara · 2:17
cut 32px: Al-Baqara · 2:18
cut 32px: Al-Baqara · 2:19
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:20
cut 32px: Al-Baqara · 2:21
cut 32px: Al-Baqara · 2:22
cut 32px: Al-Baqara · 2:23
cut 32px: Al-Baqara · 2:24
cut 32px: Al-Baqara · 2:25
cut 32px: Al-Baqara · 2:26
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (12 in dumpsys vibrator_manager)

```
createTime: 12-07 19:43:10.415, startTime: 12-07 19:43:10.421, endTime: 12-07 19:43:10.537, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:45:06.031, startTime: 12-07 19:45:06.033, endTime: 12-07 19:45:06.179, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:54:52.948, startTime: 12-07 19:54:52.956, endTime: 12-07 19:54:53.061, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:55:21.356, startTime: 12-07 19:55:21.356, endTime: 12-07 19:55:21.460, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:56:33.647, startTime: 12-07 19:56:33.647, endTime: 12-07 19:56:33.789, durationMs: 142, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:58:31.497, startTime: 12-07 19:58:31.497, endTime: 12-07 19:58:31.602, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:00:22.540, startTime: 12-07 20:00:22.547, endTime: 12-07 20:00:22.647, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:00:47.224, startTime: 12-07 20:00:47.225, endTime: 12-07 20:00:47.330, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:01:51.716, startTime: 12-07 20:01:51.716, endTime: 12-07 20:01:51.817, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:02:36.925, startTime: 12-07 20:02:36.925, endTime: 12-07 20:02:37.028, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:07:57.241, startTime: 12-07 20:07:57.241, endTime: 12-07 20:07:57.343, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:08:46.082, startTime: 12-07 20:08:46.085, endTime: 12-07 20:08:46.189, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
