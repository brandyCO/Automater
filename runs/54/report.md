# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (40)

- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-scroll**: slow switch 10133 ms
- **shop shop-back-button**: slow switch 4500 ms
- **shop shop-open-again**: slow switch 6000 ms
- **back back-goals**: nothing changed on screen
- **back back-sheet-open**: nothing changed on screen
- **back back-sheet-close**: slow switch 5467 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 24 frames, first at +1100 ms
- **back back-pushed-back**: slow switch 1267 ms
- **back back-pushed**: FAIL, Goals -> streak screen -> back -> #/me
- **back back-from-me-open**: slow switch 1533 ms
- **back back-from-learn-open**: slow switch 1267 ms
- **back back-from-goals-open**: slow switch 1833 ms
- **back back-switch-goals**: slow switch 1433 ms
- **back back-after-switches**: blank 10 frames, first at +0 ms
- **path path-open**: blank 14 frames, first at +1600 ms; slow switch 2067 ms
- **path path-course-guidebook**: blank 14 frames, first at +0 ms
- **path path-course-picker-topics-tap**: blank 3 frames, first at -100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 43 frames, first at +100 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson lesson-open**: nothing changed on screen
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
- **notes note-short**: slow switch 933 ms
- **notes note-long**: slow switch 667 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| shop | me-open-2 | tap  | 6x | 0 | 0 | 0 | 7325 /  | ok |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 0 | 4160 / 1577 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 10133 | 0 | 22835 /  | ⚠ slow switch 10133 ms |
| shop | shop-back-button | tap  | 6x | 0 | 4500 | 4500 | 1975 / 2042 | ⚠ slow switch 4500 ms |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 6000 | 0 | 3871 / 4090 | ⚠ slow switch 6000 ms |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1316 /  | ok |
| back | back-goals | tap  | 6x | None | None | 0 | 1808 /  | ⚠ nothing changed on screen |
| back | back-sheet-open | hook sheet:duel | 6x | None | None | 0 | 1958 /  | ⚠ nothing changed on screen |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 5467 | 5467 | 1036 / 707 | ⚠ slow switch 5467 ms |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 2267 | 1226 /  | ⚠ blank 24 frames, first at +1100 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 1267 | 1267 | 13234 / 1233 | ⚠ slow switch 1267 ms |
| back | back-pushed | check | | | | | | ⚠ FAIL: Goals -> streak screen -> back -> #/me |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 16353 / 15812 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  / 7018 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1533 | 1533 | 3834 / 2542 | ⚠ slow switch 1533 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1567 |  / 1565 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1267 | 2000 | 2986 / 2465 | ⚠ slow switch 1267 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1933 |  / 1369 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1833 | 1833 | 3387 / 2419 | ⚠ slow switch 1833 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1367 |  / 1408 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1433 | 1800 | 3375 / 2413 | ⚠ slow switch 1433 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 2302 / 1295 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 976 / 789 | ok |
| back | back-switch-learn | tap  | 6x | None | None | 0 | 2005 / 1314 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1931 / 1341 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 2233 |  / 2458 | ⚠ blank 10 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-exit | key KEYCODE_BACK | 6x | 0 | 267 | 433 |  /  | ok |
| back | back-home-leaves-app | check | | | | | | ok: home + back -> focus mCurrentFocus=Window{5e6d081 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{d613fd9 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| path | path-open | tap  | 6x | 0 | 2067 | 2567 | 4538 / 2656 | ⚠ blank 14 frames, first at +1600 ms; slow switch 2067 ms |
| path | path-scroll | swipe  | 6x | 0 | None | 5067 | 38615 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 1000 | 2671 / 2092 | ⚠ blank 14 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 567 | 665 / 175 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1690 / 1234 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 300 | 1694 / 1436 | ⚠ blank 3 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 367 | 433 | 514 / 121 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 1329 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 400 | 2200 | 656 / 145 | ⚠ blank 43 frames, first at +100 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 1600 |  / 1011 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 167 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1128 / 909 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 490 / 124 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 5000 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1421 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 2533 |  / 1595 | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | None | 100 |  / 2588 | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 1133 | 1917 / 1024 | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 11224 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 1529 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 2000 | None | 0 | 1631 /  | ⚠ slow first reaction 2000 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 10909 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1020 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 9317 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 2586 /  | ok |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 7453 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 | 2832 /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 | 8891 /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 | 7915 /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 9331 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 12766 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 | 10362 /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 | 2099 /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 5374 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 1400 |  / 1279 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| notes | goals-for-notes | tap  | 6x | 0 | 0 | 0 | 1599 / 530 | ok |
| notes | note-short | hook qa:toast | 6x | 0 | 933 | 933 | 10143 /  | ⚠ slow switch 933 ms |
| notes | note-continue | tap  | 6x | 0 | 0 | 0 | 10957 /  | ok |
| notes | note-long | hook qa:toast-long | 6x | 0 | 667 | 667 | 6238 /  | ⚠ slow switch 667 ms |
| notes | note-long-continue | tap  | 6x | 0 | 0 | 0 | 919 /  | ok |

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
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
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
createTime: 12-07 19:55:29.263, startTime: 12-07 19:55:29.271, endTime: 12-07 19:55:29.406, durationMs: 143, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 19:57:27.735, startTime: 12-07 19:57:27.807, endTime: 12-07 19:57:27.908, durationMs: 174, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:21.826, startTime: 12-07 20:10:21.873, endTime: 12-07 20:10:22.000, durationMs: 175, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:10:55.152, startTime: 12-07 20:10:55.153, endTime: 12-07 20:10:55.255, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:12:54.506, startTime: 12-07 20:12:54.592, endTime: 12-07 20:12:54.701, durationMs: 196, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:15:29.852, startTime: 12-07 20:15:29.854, endTime: 12-07 20:15:29.997, durationMs: 145, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:17:23.904, startTime: 12-07 20:17:23.905, endTime: 12-07 20:17:24.007, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:17:50.670, startTime: 12-07 20:17:50.685, endTime: 12-07 20:17:50.788, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:19:18.588, startTime: 12-07 20:19:18.613, endTime: 12-07 20:19:18.715, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:20:42.928, startTime: 12-07 20:20:42.929, endTime: 12-07 20:20:43.031, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:27:13.193, startTime: 12-07 20:27:13.194, endTime: 12-07 20:27:13.301, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 20:28:37.730, startTime: 12-07 20:28:37.731, endTime: 12-07 20:28:37.832, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
