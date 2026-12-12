# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (37)

- **back back-goals**: blank 34 frames, first at +2200 ms; slow first reaction 2200 ms; slow switch 3333 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-open**: blank 20 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-me-open**: slow switch 1133 ms
- **back back-from-me**: blank 13 frames, first at +15233 ms; slow switch 15233 ms
- **back back-from-learn-open**: slow switch 1433 ms
- **back back-from-goals-open**: slow switch 1633 ms
- **back back-switch-goals**: slow switch 1333 ms
- **back back-switch-learn**: slow first reaction 300 ms
- **back back-after-switches**: blank 12 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **path path-open**: blank 62 frames, first at +2300 ms; slow first reaction 2300 ms; slow switch 4367 ms
- **path path-course-guidebook**: blank 18 frames, first at +0 ms; slow switch 600 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 34 frames, first at +1200 ms
- **path path-memorise-jump-back**: blank 14 frames, first at +0 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson player-start**: slow switch 4167 ms
- **lesson path-open-playing-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-playing.jpg)
- **lesson path-open-playing**: nothing changed on screen
- **lesson path-open-again-0-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-0.jpg)
- **lesson path-open-again-0**: nothing changed on screen
- **lesson path-open-again-1-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-1.jpg)
- **lesson path-open-again-1**: nothing changed on screen
- **lesson path-open-again-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-2.jpg)
- **lesson path-open-again-2**: nothing changed on screen
- lesson lesson-open: could not find ['START', 'Start'] on screen
- **lesson long-open**: blank 60 frames, first at +1033 ms
- **lesson long-2-option**: nothing changed on screen
- **lesson long-5-scroll-hadith**: nothing changed on screen
- **lesson long-5-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px
- **lesson long-5-scroll-options**: recording unreadable
- **lesson long-5-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **lesson long-17-check**: nothing changed on screen
- **lesson long-answers-stay**: FAIL, options above the "Excellent!" sheet moved ? px
- **lesson long-26-option**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 2200 | 3333 | 3767 | 3102 / 2391 | ⚠ blank 34 frames, first at +2200 ms; slow first reaction 2200 ms; slow switch 3333 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | None | 0 | 6590 /  | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | None | 0 | 2933 / 68 | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1767 | 2040 / 1189 | ⚠ blank 20 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2315 / 258 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1735 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 3500 |  / 1160 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1133 | 3067 | 832 / 176 | ⚠ slow switch 1133 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 15233 | 0 | 2076 / 892 | ⚠ blank 13 frames, first at +15233 ms; slow switch 15233 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1433 | 1867 | 1770 / 130 | ⚠ slow switch 1433 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 2033 |  / 565 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1633 | 1967 | 1067 / 85 | ⚠ slow switch 1633 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1500 |  / 1 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1333 | 1733 | 835 / 201 | ⚠ slow switch 1333 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1923 / 122 | ok |
| back | back-switch-me | tap  | 6x | 100 | None | 0 | 1917 / 97 | ok |
| back | back-switch-learn | tap  | 6x | 300 | 300 | 300 | 2077 / 140 | ⚠ slow first reaction 300 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1634 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 2533 |  / 798 | ⚠ blank 12 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{d042050 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{bd55c18 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| path | path-open | tap  | 6x | 2300 | 4367 | 4600 | 3431 / 2350 | ⚠ blank 62 frames, first at +2300 ms; slow first reaction 2300 ms; slow switch 4367 ms |
| path | path-coach-continue | tap  | 6x | 0 | None | 0 | 2122 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | None | 5033 | 39490 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 600 | 1300 | 3627 / 1949 | ⚠ blank 18 frames, first at +0 ms; slow switch 600 ms |
| path | path-course-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1007 / 217 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1483 / 637 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 567 | 2370 / 1705 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 0 | 0 | 1000 / 195 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 3667 |  / 960 | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 0 | 2333 | 1010 / 55 | ⚠ blank 34 frames, first at +1200 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 1433 | 30083 / 328 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1468 / 750 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 1015 / 219 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 5667 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 2685 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 2200 |  / 378 | ⚠ blank 14 frames, first at +0 ms |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | 4167 | 4167 |  / 4460 | ⚠ slow switch 4167 ms |
| lesson | lesson-clear0-toast-0 | tap  | 6x | 0 | 0 | 5800 |  /  | ok |
| lesson | path-open-playing-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-playing.jpg) |
| lesson | path-open-playing | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | path-open-again-0-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-0.jpg) |
| lesson | path-open-again-0 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | path-open-again-1-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-1.jpg) |
| lesson | path-open-again-1 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | path-open-again-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"reciting","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel" (bar-probe.txt, shots/probe-path-open-again-2.jpg) |
| lesson | path-open-again-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-open | not found on screen: START, Start | | | | | | ⚠ |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 267 | 3033 |  / 570 | ⚠ blank 60 frames, first at +1033 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 167 |  /  | ok |
| lesson | long-2-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-3-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-4-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-5-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-5-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved 0 px, hadith moved ? px, options moved ? px |
| lesson | long-5-scroll-options | swipe  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-5-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| lesson | long-6-option | tap  | 6x | 0 | None | 1233 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | 200 | 200 |  / 1410 | ok |
| lesson | long-8-report | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-8-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-8-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-8-report-send | tap  | 6x | 0 | 0 | 633 |  /  | ok |
| lesson | long-8-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-9-option | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-10-sheet-continue | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| lesson | long-11-option | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-12-option | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-13-green-button | tap  | 6x | 0 | None | 600 |  /  | ok |
| lesson | long-14-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-15-intro-continue | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-16-intro-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-17-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-18-option | tap  | 6x | 0 | None | 1200 |  /  | ok |
| lesson | long-19-green-button | tap  | 6x | 0 | None | 367 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Excellent!" sheet moved ? px |
| lesson | long-20-sheet-continue | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| lesson | long-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-24-option | tap  | 6x | 0 | None | 1300 |  /  | ok |
| lesson | long-25-green-button | tap  | 6x | 0 | None | 467 |  /  | ok |
| lesson | long-26-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-27-green-button | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-28-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-29-green-button | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-30-sheet-continue | tap  | 6x | 0 | 133 | 300 |  /  | ok |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1967 | 2525 / 961 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
back/back-sheet-close: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:10
cut 32px: Al-Baqara · 2:11
cut 32px: Al-Baqara · 2:12
cut 32px: Al-Baqara · 2:13
cut 32px: Al-Baqara · 2:14
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:68
cut 32px: Al-Baqara · 2:69
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (36 in dumpsys vibrator_manager)

```
createTime: 12-12 14:24:07.186, startTime: 12-12 14:24:07.192, endTime: 12-12 14:24:07.314, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:26:52.046, startTime: 12-12 14:26:52.080, endTime: 12-12 14:26:52.225, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:27:53.883, startTime: 12-12 14:27:53.884, endTime: 12-12 14:27:54.000, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:30:36.362, startTime: 12-12 14:30:36.366, endTime: 12-12 14:30:36.489, durationMs: 126, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:34:45.237, startTime: 12-12 14:34:45.238, endTime: 12-12 14:34:45.338, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:36:26.426, startTime: 12-12 14:36:26.427, endTime: 12-12 14:36:26.528, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:39:23.163, startTime: 12-12 14:39:23.164, endTime: 12-12 14:39:23.344, durationMs: 180, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:40:07.197, startTime: 12-12 14:40:07.198, endTime: 12-12 14:40:07.300, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:40:21.436, startTime: 12-12 14:40:21.437, endTime: 12-12 14:40:21.539, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:41:33.927, startTime: 12-12 14:41:33.927, endTime: 12-12 14:41:34.080, durationMs: 153, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:41:54.035, startTime: 12-12 14:41:54.036, endTime: 12-12 14:41:54.196, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=DOUBLE_CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:41:55.103, startTime: 12-12 14:41:55.108, endTime: 12-12 14:41:55.212, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:41:55.300, startTime: 12-12 14:41:55.303, endTime: 12-12 14:41:55.406, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:42:12.293, startTime: 12-12 14:42:12.294, endTime: 12-12 14:42:12.395, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:42:26.652, startTime: 12-12 14:42:26.652, endTime: 12-12 14:42:26.756, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:42:52.046, startTime: 12-12 14:42:52.046, endTime: 12-12 14:42:52.147, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:43:11.583, startTime: 12-12 14:43:11.584, endTime: 12-12 14:43:11.685, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:43:31.984, startTime: 12-12 14:43:31.984, endTime: 12-12 14:43:32.086, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:43:44.158, startTime: 12-12 14:43:44.158, endTime: 12-12 14:43:44.259, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:44:56.534, startTime: 12-12 14:44:56.535, endTime: 12-12 14:44:56.637, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:45:14.238, startTime: 12-12 14:45:14.239, endTime: 12-12 14:45:14.339, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:45:31.588, startTime: 12-12 14:45:31.629, endTime: 12-12 14:45:31.736, durationMs: 148, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:45:47.051, startTime: 12-12 14:45:47.051, endTime: 12-12 14:45:47.152, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:46:23.526, startTime: 12-12 14:46:23.527, endTime: 12-12 14:46:23.629, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:46:46.556, startTime: 12-12 14:46:46.565, endTime: 12-12 14:46:46.666, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:47:11.729, startTime: 12-12 14:47:11.730, endTime: 12-12 14:47:11.837, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:47:26.168, startTime: 12-12 14:47:26.169, endTime: 12-12 14:47:26.270, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:47:39.274, startTime: 12-12 14:47:39.274, endTime: 12-12 14:47:39.377, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:48:54.809, startTime: 12-12 14:48:54.809, endTime: 12-12 14:48:54.914, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:49:14.862, startTime: 12-12 14:49:14.863, endTime: 12-12 14:49:14.963, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:49:35.540, startTime: 12-12 14:49:35.541, endTime: 12-12 14:49:35.643, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:55:14.897, startTime: 12-12 14:55:14.898, endTime: 12-12 14:55:14.999, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:55:32.156, startTime: 12-12 14:55:32.156, endTime: 12-12 14:55:32.260, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:55:52.255, startTime: 12-12 14:55:52.259, endTime: 12-12 14:55:52.372, durationMs: 117, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:57:18.878, startTime: 12-12 14:57:18.880, endTime: 12-12 14:57:18.981, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 14:57:43.214, startTime: 12-12 14:57:43.214, endTime: 12-12 14:57:43.315, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
