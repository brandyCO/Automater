# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (42)

- **path path-course-guidebook-opens**: FAIL, book button -> guidebook sheet
- **path path-course-picker**: blank 8 frames, first at +67 ms
- **path path-course-picker-topics-tap**: blank 3 frames, first at -100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 12 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 79 frames, first at +400 ms; slow switch 3033 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson path-open-playing**: slow first reaction 333 ms
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 1933 ms; nothing changed on screen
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
- **lesson lesson-back-asks**: FAIL, Back mid-lesson: no quit sheet (left at once?)
- **lesson long-open**: blank 186 frames, first at +267 ms
- **lesson long-15-option**: nothing changed on screen
- **lesson long-17-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **lesson long-17-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved 0 px
- **lesson long-18-option**: slow first reaction 967 ms
- **lesson long-answers-stay**: FAIL, options above the "Well done!" sheet moved ? px
- **lesson long-24-option**: recording unreadable
- **lesson long-25-check**: nothing changed on screen
- **lesson long-26-option**: recording unreadable
- **lesson long-27-check**: nothing changed on screen
- **lesson long-28-option**: nothing changed on screen
- **lesson long-29-check**: nothing changed on screen
- **lesson long-30-option**: recording unreadable
- **notes note-short**: slow switch 533 ms
- **notes note-long**: slow switch 600 ms
- **popups popups-goals**: blank 9 frames, first at +733 ms; slow switch 1033 ms
- **welcome welcome-goals**: nothing changed on screen
- **welcome welcome-back**: blank 12 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 0 | 0 | 0 | 8670 / 7633 | ok |
| path | path-scroll | swipe  | 6x | 0 | 0 | 4233 | 40665 / 3873 | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 0 | 9323 /  | ok |
| path | path-course-guidebook-opens | check | | | | | | ⚠ FAIL: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 900 |  / 903 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | None | 333 | 939 / 381 | ⚠ blank 8 frames, first at +67 ms |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 67 | 1599 / 1142 | ⚠ blank 3 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 433 | 433 | 1034 / 181 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 1533 |  / 1835 | ⚠ blank 12 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 3033 | 3033 | 3447 / 2920 | ⚠ blank 79 frames, first at +400 ms; slow switch 3033 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 900 | 1324 / 799 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 1170 / 720 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 294 / 74 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 5367 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1747 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 1033 |  / 908 | ok |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | None | 167 |  / 2701 | ok |
| lesson | path-open-playing | tap  | 6x | 333 | None | 333 | 2772 / 1411 | ⚠ slow first reaction 333 ms |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 11789 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 2254 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 1933 | None | 0 | 1949 /  | ⚠ slow first reaction 1933 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 12362 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 0 | None | 0 | 1879 /  | ok |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 13381 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 2308 /  | ok |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 4623 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 | 11489 /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 | 5326 /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 | 5687 /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 13215 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 5856 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 | 5625 /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 | 2198 /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 6421 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 1533 |  / 1348 | ok |
| lesson | lesson-back-asks | check | | | | | | ⚠ FAIL: Back mid-lesson: no quit sheet (left at once?) |
| lesson | long-open | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 167 |  / 610 | ⚠ blank 186 frames, first at +267 ms |
| lesson | long-1-intro-continue | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-2-green-button | tap  | 6x | 0 | None | 100 |  /  | ok |
| lesson | long-3-any-green | tap  | 6x | 0 | None | 300 |  /  | ok |
| lesson | long-4-option | tap  | 6x | 0 | None | 1200 |  /  | ok |
| lesson | long-5-intro-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-6-intro-continue | tap  | 6x | 0 | 233 | 300 |  /  | ok |
| lesson | long-7-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-9-green-button | tap  | 6x | 0 | None | 67 |  /  | ok |
| lesson | long-10-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-10-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | long-10-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-10-report-send | tap  | 6x | 0 | None | 933 |  /  | ok |
| lesson | long-10-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | long-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-12-sheet-continue | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-13-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-14-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| lesson | long-15-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-16-green-button | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| lesson | long-17-scroll-hadith | swipe  | 6x | 0 | None | 800 |  /  | ok |
| lesson | long-17-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| lesson | long-17-scroll-options | swipe  | 6x | 0 | None | 733 |  /  | ok |
| lesson | long-17-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved 0 px |
| lesson | long-18-option | tap  | 6x | 967 | None | 967 |  /  | ⚠ slow first reaction 967 ms |
| lesson | long-19-green-button | tap  | 6x | 0 | None | 267 |  /  | ok |
| lesson | long-answers-stay | check | | | | | | ⚠ FAIL: options above the "Well done!" sheet moved ? px |
| lesson | long-20-sheet-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| lesson | long-21-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-22-green-button | tap  | 6x | 0 | None | 333 |  /  | ok |
| lesson | long-23-sheet-continue | tap  | 6x | 0 | 0 | 300 |  /  | ok |
| lesson | long-24-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-25-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-26-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-27-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-28-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-29-check | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | long-30-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | long-leave | key KEYCODE_BACK | 6x | 0 | None | 0 |  /  | ok |
| lesson | long-back-asks | check | | | | | | ok: Back mid-lesson shows the quit sheet |
| lesson | long-leave-confirm | tap  | 6x | 0 | 0 | 1300 | 1522 / 670 | ok |
| notes | goals-for-notes | tap  | 6x | 0 | 0 | 533 | 1972 / 1745 | ok |
| notes | note-short | hook qa:toast | 6x | 0 | 533 | 533 | 10180 /  | ⚠ slow switch 533 ms |
| notes | note-continue | tap  | 6x | 0 | 0 | 0 | 6927 /  | ok |
| notes | note-long | hook qa:toast-long | 6x | 0 | 600 | 933 | 7361 /  | ⚠ slow switch 600 ms |
| notes | note-long-continue | tap  | 6x | 0 | 0 | 0 | 6001 /  | ok |
| popups | popups-goals | route #/goals | 6x | 0 | 1033 | 1367 | 8732 / 600 | ⚠ blank 9 frames, first at +733 ms; slow switch 1033 ms |
| popups | popups-one-at-a-time | check | | | | | | ok: never both on screen |
| popups | popups-gifts-first | check | | | | | | ok: gift calendar at 65 s, Ramadan teaser at 212 s |
| popups | popups-ramadan-after-close | check | | | | | | ok: the teaser came after the calendar closed |
| welcome | welcome-goals | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| welcome | welcome-back | hook qa:welcome-back | 6x | 0 | 0 | 600 | 30136 / 596 | ⚠ blank 12 frames, first at +0 ms |
| welcome | welcome-shows | check | | | | | | ok: the welcome is up 13648 ms after the sign-in round began |
| welcome | welcome-ready-after-pull | check | | | | | | ok: first pull done at 9857 ms; the push (8 s) started at 9932 ms (pull 2 x 3 s) |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ok: Continue was not lit while the pull ran |
| welcome | welcome-continue-unlocked | check | | | | | | ok: after the pull: Continue lit |
| welcome | welcome-continue | tap  | 6x | 0 | 0 | 467 |  /  | ok |
| welcome | welcome-continue-closes | check | | | | | | ok: Continue after the pull closes the welcome |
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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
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
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:71
cut 32px: Al-Baqara · 2:72
cut 32px: Al-Baqara · 2:73
cut 32px: Al-Baqara · 2:74
cut 32px: Al-Baqara · 2:75
cut 32px: Al-Baqara · 2:76
cut 32px: Al-Baqara · 2:77
cut 32px: Al-Baqara · 2:78
cut 32px: Al-Baqara · 2:79
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:80
cut 32px: Al-Baqara · 2:81
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```

## Vibrations asked for by the app (37 in dumpsys vibrator_manager)

```
createTime: 12-12 08:20:03.695, startTime: 12-12 08:20:03.969, endTime: 12-12 08:20:04.178, durationMs: 483, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:20:57.212, startTime: 12-12 08:20:57.213, endTime: 12-12 08:20:57.320, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:22:46.944, startTime: 12-12 08:22:46.947, endTime: 12-12 08:22:47.048, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:24:50.184, startTime: 12-12 08:24:50.186, endTime: 12-12 08:24:50.286, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:14.408, startTime: 12-12 08:28:14.411, endTime: 12-12 08:28:14.687, durationMs: 279, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:28:50.298, startTime: 12-12 08:28:50.301, endTime: 12-12 08:28:50.417, durationMs: 119, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:29:54.674, startTime: 12-12 08:29:54.677, endTime: 12-12 08:29:54.778, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:31:35.786, startTime: 12-12 08:31:35.791, endTime: 12-12 08:31:35.895, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:37:39.978, startTime: 12-12 08:37:39.979, endTime: 12-12 08:37:40.080, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:37:52.544, startTime: 12-12 08:37:52.544, endTime: 12-12 08:37:52.670, durationMs: 126, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:03.773, startTime: 12-12 08:38:03.773, endTime: 12-12 08:38:03.873, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:15.873, startTime: 12-12 08:38:15.874, endTime: 12-12 08:38:15.975, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:28.796, startTime: 12-12 08:38:28.799, endTime: 12-12 08:38:28.899, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:40.504, startTime: 12-12 08:38:40.505, endTime: 12-12 08:38:40.605, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:38:52.037, startTime: 12-12 08:38:52.037, endTime: 12-12 08:38:52.139, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:02.651, startTime: 12-12 08:39:02.651, endTime: 12-12 08:39:02.753, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:13.972, startTime: 12-12 08:39:13.973, endTime: 12-12 08:39:14.077, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:24.433, startTime: 12-12 08:39:24.434, endTime: 12-12 08:39:24.538, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:36.384, startTime: 12-12 08:39:36.384, endTime: 12-12 08:39:36.486, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:39:48.935, startTime: 12-12 08:39:48.936, endTime: 12-12 08:39:49.037, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:40:00.227, startTime: 12-12 08:40:00.228, endTime: 12-12 08:40:00.351, durationMs: 123, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:40:10.379, startTime: 12-12 08:40:10.379, endTime: 12-12 08:40:10.480, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:40:21.992, startTime: 12-12 08:40:21.992, endTime: 12-12 08:40:22.114, durationMs: 122, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:40:33.943, startTime: 12-12 08:40:33.946, endTime: 12-12 08:40:34.049, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:42:35.891, startTime: 12-12 08:42:35.892, endTime: 12-12 08:42:35.995, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:43:18.950, startTime: 12-12 08:43:18.950, endTime: 12-12 08:43:19.051, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:43:33.176, startTime: 12-12 08:43:33.177, endTime: 12-12 08:43:33.278, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:44:56.318, startTime: 12-12 08:44:56.319, endTime: 12-12 08:44:56.426, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:45:09.261, startTime: 12-12 08:45:09.262, endTime: 12-12 08:45:09.362, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:45:22.771, startTime: 12-12 08:45:22.771, endTime: 12-12 08:45:22.963, durationMs: 192, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:47:07.182, startTime: 12-12 08:47:07.183, endTime: 12-12 08:47:07.283, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:48:45.257, startTime: 12-12 08:48:45.257, endTime: 12-12 08:48:45.358, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:50:10.043, startTime: 12-12 08:50:10.044, endTime: 12-12 08:50:10.151, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:51:59.871, startTime: 12-12 08:51:59.872, endTime: 12-12 08:51:59.973, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:54:54.088, startTime: 12-12 08:54:54.088, endTime: 12-12 08:54:54.193, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:57:09.787, startTime: 12-12 08:57:09.787, endTime: 12-12 08:57:09.893, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-12 08:59:15.431, startTime: 12-12 08:59:15.431, endTime: 12-12 08:59:15.532, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
