# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (62)

- **path path-open**: blank 396 frames, first at -100 ms; slow first reaction 13267 ms
- **path path-scroll**: slow switch 12500 ms
- **path path-course-guidebook**: blank 14 frames, first at +0 ms
- **path path-course-guidebook-opens**: FAIL, book button -> guidebook sheet
- **path path-course-picker-topics-tap**: blank 1 frames, first at -100 ms
- **path path-course-picker-back**: slow switch 567 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- **path path-course-jump-back**: blank 13 frames, first at +0 ms
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 3 frames, first at +133 ms
- **path path-memorise-picker**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **path path-memorise-jump-back**: blank 16 frames, first at +0 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson path-open-playing**: slow first reaction 300 ms
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-2-intro-continue**: slow first reaction 1033 ms; nothing changed on screen
- **lesson lesson-3-option**: nothing changed on screen
- **lesson lesson-4-green-button**: slow first reaction 1433 ms; nothing changed on screen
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
- **mushaf mushaf-play**: nothing changed on screen
- **mushaf mushaf-tap-hide**: slow first reaction 900 ms; nothing changed on screen
- mushaf back-to-recitation: could not find ['recitation', 'Back', 'Return', 'page'] on screen
- **mushaf media-play-with-character**: slow switch 1967 ms
- **offline offline-cold-start**: blank 156 frames, first at +0 ms
- **offline offline-tab-goals**: blank 385 frames, first at +1567 ms; slow switch 14400 ms
- **offline offline-tab-learn**: blank 165 frames, first at -100 ms; slow first reaction 10933 ms; slow switch 10933 ms
- **offline offline-tab-ranks**: blank 106 frames, first at -100 ms; slow first reaction 3433 ms; slow switch 3433 ms
- **offline offline-tab-me**: blank 50 frames, first at -100 ms; slow first reaction 2667 ms; slow switch 2667 ms
- **offline offline-tab-read**: slow first reaction 6333 ms
- **offline offline-news**: blank 30 frames, first at +133 ms
- **x12 x12-cold-start**: blank 252 frames, first at +67 ms
- **x12 x12-tab-goals**: slow first reaction 8600 ms; slow switch 14067 ms
- **x12 x12-tab-ranks**: slow switch 22000 ms
- **x12 x12-tab-read**: slow first reaction 3233 ms
- **lite lite-cold-start**: blank 97 frames, first at +200 ms
- **lite lite-tab-goals**: blank 371 frames, first at +433 ms
- **lite lite-tab-ranks**: blank 38 frames, first at +61367 ms; slow first reaction 61367 ms; slow switch 61367 ms
- **lite lite-tab-me**: blank 18 frames, first at -100 ms; slow first reaction 1433 ms; slow switch 1433 ms
- **lite lite-tab-read**: blank 9 frames, first at -100 ms; slow first reaction 200 ms
- **lite lite-path**: slow switch 1100 ms
- **lite lite-chest**: slow switch 533 ms
- **arabic ar-goals**: blank 140 frames, first at +0 ms
- **arabic ar-learn**: blank 3 frames, first at -100 ms
- **arabic ar-ranks**: blank 39 frames, first at +0 ms
- **arabic ar-me**: blank 10 frames, first at +0 ms
- **arabic ar-news**: blank 12 frames, first at +0 ms
- **arabic ar-notifications**: blank 95 frames, first at +900 ms; slow switch 833 ms
- **arabic ar-read**: blank 9 frames, first at +100 ms
- **arabic ar-room**: blank 42 frames, first at +0 ms; slow switch 1467 ms
- **arabic ar-wardrobe**: slow switch 667 ms
- **arabic ar-note**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 13267 | None | 0 |  /  | ⚠ blank 396 frames, first at -100 ms; slow first reaction 13267 ms |
| path | path-scroll | swipe  | 6x | 0 | 12500 | 5767 | 37160 /  | ⚠ slow switch 12500 ms |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 633 | 2064 / 1752 | ⚠ blank 14 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ⚠ FAIL: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1195 / 922 | ok |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 950 / 678 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 200 | 1824 / 1271 | ⚠ blank 1 frames, first at -100 ms |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 567 | 567 | 2157 / 174 | ⚠ slow switch 567 ms |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 433 |  / 2958 | ⚠ blank 13 frames, first at +0 ms |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 233 | 433 | 855 / 183 | ⚠ blank 3 frames, first at +133 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 767 |  / 852 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 200 | 1630 / 875 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 527 / 160 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 5133 |  /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1307 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 533 |  / 3280 | ⚠ blank 16 frames, first at +0 ms |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | None | 133 |  / 2381 | ok |
| lesson | path-open-playing | tap  | 6x | 300 | None | 300 | 1735 / 919 | ⚠ slow first reaction 300 ms |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 3189 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-1-intro-continue | tap  | 6x | 0 | None | 0 | 1102 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ok: the coachmark button is fully visible |
| lesson | lesson-2-intro-continue | tap  | 6x | 1033 | None | 0 | 925 /  | ⚠ slow first reaction 1033 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | None | None | 0 | 381 /  | ⚠ nothing changed on screen |
| lesson | lesson-4-green-button | tap  | 6x | 1433 | None | 0 | 1287 /  | ⚠ slow first reaction 1433 ms; nothing changed on screen |
| lesson | lesson-5-option | tap  | 6x | None | None | 0 | 6313 /  | ⚠ nothing changed on screen |
| lesson | lesson-6-green-button | tap  | 6x | 0 | None | 0 | 1160 /  | ok |
| lesson | lesson-7-option | tap  | 6x | None | None | 0 | 714 /  | ⚠ nothing changed on screen |
| lesson | lesson-8-option | tap  | 6x | None | None | 0 | 4987 /  | ⚠ nothing changed on screen |
| lesson | lesson-9-option | tap  | 6x | None | None | 0 | 3833 /  | ⚠ nothing changed on screen |
| lesson | lesson-10-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-11-option | tap  | 6x | None | None | 0 | 6840 /  | ⚠ nothing changed on screen |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 | 8425 /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x | None | None | 0 | 2220 /  | ⚠ nothing changed on screen |
| lesson | lesson-14-option | tap  | 6x | None | None | 0 | 4331 /  | ⚠ nothing changed on screen |
| lesson | lesson-15-option | tap  | 6x | None | None | 0 | 5669 /  | ⚠ nothing changed on screen |
| lesson | lesson-16-option | tap  | 6x | None | None | 0 | 4652 /  | ⚠ nothing changed on screen |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 467 |  / 3163 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| mushaf | mushaf-open | route #/s/2 | 6x | 0 | None | 500 |  / 3402 | ok |
| mushaf | mushaf-play | hook qa:play | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-tap-hide | tap  | 6x | 900 | None | 0 |  /  | ⚠ slow first reaction 900 ms; nothing changed on screen |
| mushaf | mushaf-tap-show | tap  | 6x | 0 | None | 233 |  /  | ok |
| mushaf | player-away-goals | tap  | 6x | None | None | 0 | 1843 / 1135 | ok |
| mushaf | back-to-recitation | not found on screen: recitation, Back, Return, page | | | | | | ⚠ |
| mushaf | media-play-with-character | hook qa:play | 6x | 0 | 1967 | 5633 |  / 2311 | ⚠ slow switch 1967 ms |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5733 |  /  | ⚠ blank 156 frames, first at +0 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 14400 | 1567 | 20602 / 15165 | ⚠ blank 385 frames, first at +1567 ms; slow switch 14400 ms |
| offline | offline-tab-learn | tap  | 6x | 10933 | 10933 | 0 | 18978 / 17143 | ⚠ blank 165 frames, first at -100 ms; slow first reaction 10933 ms; slow switch 10933 ms |
| offline | offline-tab-ranks | tap  | 6x | 3433 | 3433 | 3433 | 6818 / 5791 | ⚠ blank 106 frames, first at -100 ms; slow first reaction 3433 ms; slow switch 3433 ms |
| offline | offline-tab-me | tap  | 6x | 2667 | 2667 | 3733 | 6439 / 6099 | ⚠ blank 50 frames, first at -100 ms; slow first reaction 2667 ms; slow switch 2667 ms |
| offline | offline-tab-read | tap  | 6x | 6333 | None | 0 |  / 4952 | ⚠ slow first reaction 6333 ms |
| offline | offline-news | route #/news | 6x | 0 | None | 2333 | 1393 / 1050 | ⚠ blank 30 frames, first at +133 ms |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 33 | 600 | 1337 / 853 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 200 | 3245 /  | ok |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 67 |  /  | ⚠ blank 252 frames, first at +67 ms |
| x12 | x12-tab-goals | tap  | 12x | 8600 | 14067 | 0 |  / 23 | ⚠ slow first reaction 8600 ms; slow switch 14067 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 33 |  / 26541 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 22000 | 5833 |  /  | ⚠ slow switch 22000 ms |
| x12 | x12-tab-me | tap  | 12x | 0 | None | 267 |  /  | ok |
| x12 | x12-tab-read | tap  | 12x | 3233 | None | 4467 |  /  | ⚠ slow first reaction 3233 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 100 | 333 | 5615 / 4247 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 100 | 1413 /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 97 frames, first at +200 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 400 | 433 | 19329 / 14182 | ⚠ blank 371 frames, first at +433 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | None | 0 | 4461 / 4639 | ok |
| lite | lite-tab-ranks | tap  | 6x | 61367 | 61367 | 0 | 64543 / 64485 | ⚠ blank 38 frames, first at +61367 ms; slow first reaction 61367 ms; slow switch 61367 ms |
| lite | lite-tab-me | tap  | 6x | 1433 | 1433 | 2067 | 3832 / 3141 | ⚠ blank 18 frames, first at -100 ms; slow first reaction 1433 ms; slow switch 1433 ms |
| lite | lite-tab-read | tap  | 6x | 200 | None | 200 |  / 3809 | ⚠ blank 9 frames, first at -100 ms; slow first reaction 200 ms |
| lite | lite-path | tap  | 6x | 0 | 1100 | 1100 | 3720 / 3010 | ⚠ slow switch 1100 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5067 | 11411 /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 533 | 5733 |  / 3111 | ⚠ slow switch 533 ms |
| lite | lite-chest-tap | tap  | 6x | None | None | 0 |  /  | ok |
| arabic | ar-goals | route #/goals | 6x | 0 | None | 0 |  /  | ⚠ blank 140 frames, first at +0 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 1500 | 3646 / 320 | ⚠ blank 3 frames, first at -100 ms |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 1300 | 1309 /  | ⚠ blank 39 frames, first at +0 ms |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 333 | 26474 / 1212 | ⚠ blank 10 frames, first at +0 ms |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 1333 | 1069 /  | ⚠ blank 12 frames, first at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 833 | 4567 | 4348 / 4228 | ⚠ blank 95 frames, first at +900 ms; slow switch 833 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | None | 400 |  / 2829 | ⚠ blank 9 frames, first at +100 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | 1467 | 2167 | 1362 / 1186 | ⚠ blank 42 frames, first at +0 ms; slow switch 1467 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 667 | 1167 | 1039 / 543 | ⚠ slow switch 667 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 3467 | 2457 / 1158 | ok |
| arabic | ar-note | hook qa:toast | 6x | 2800 | None | 0 | 1439 /  | ⚠ nothing changed on screen |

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
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 122px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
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
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 78px: Al-Baqara · 2:2
cut 78px: Al-Baqara · 2:3
cut 78px: Al-Baqara · 2:4
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (27 in dumpsys vibrator_manager)

```
createTime: 12-07 18:03:39.542, startTime: 12-07 18:03:39.547, endTime: 12-07 18:03:39.577, durationMs: 34, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:03:54.097, startTime: 12-07 18:03:54.098, endTime: 12-07 18:03:54.105, durationMs: 8, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:03:55.126, startTime: 12-07 18:03:55.126, endTime: 12-07 18:03:55.138, durationMs: 13, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:03:56.517, startTime: 12-07 18:03:56.518, endTime: 12-07 18:03:56.531, durationMs: 13, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:06:19.078, startTime: 12-07 18:06:19.091, endTime: 12-07 18:06:19.196, durationMs: 118, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:07:53.410, startTime: 12-07 18:07:53.411, endTime: 12-07 18:07:53.513, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:10:43.516, startTime: 12-07 18:10:43.517, endTime: 12-07 18:10:43.625, durationMs: 110, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:13:19.558, startTime: 12-07 18:13:19.559, endTime: 12-07 18:13:19.667, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:16:12.605, startTime: 12-07 18:16:12.606, endTime: 12-07 18:16:12.713, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:17:08.508, startTime: 12-07 18:17:08.513, endTime: 12-07 18:17:08.651, durationMs: 143, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:18:39.691, startTime: 12-07 18:18:39.691, endTime: 12-07 18:18:39.799, durationMs: 108, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:20:01.611, startTime: 12-07 18:20:01.612, endTime: 12-07 18:20:01.713, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:33:53.143, startTime: 12-07 18:33:53.143, endTime: 12-07 18:33:53.150, durationMs: 8, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:33:59.097, startTime: 12-07 18:33:59.098, endTime: 12-07 18:33:59.147, durationMs: 51, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=50}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=50}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:01.934, startTime: 12-07 18:34:01.934, endTime: 12-07 18:34:01.970, durationMs: 37, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=30}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=30}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:02.392, startTime: 12-07 18:34:02.396, endTime: 12-07 18:34:02.417, durationMs: 26, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=20}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=20}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:02.932, startTime: 12-07 18:34:02.932, endTime: 12-07 18:34:02.944, durationMs: 13, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=12}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=12}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:41.964, startTime: 12-07 18:34:41.968, endTime: 12-07 18:34:41.978, durationMs: 14, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=6}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:44.511, startTime: 12-07 18:34:44.512, endTime: 12-07 18:34:44.519, durationMs: 8, status: cancelled_by_user, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:45.715, startTime: 12-07 18:34:45.716, endTime: 12-07 18:34:45.765, durationMs: 50, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=50}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=50}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:54.572, startTime: 12-07 18:34:54.573, endTime: 12-07 18:34:54.608, durationMs: 36, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=30}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=30}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:55.568, startTime: 12-07 18:34:55.570, endTime: 12-07 18:34:55.591, durationMs: 23, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=20}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=20}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:34:57.135, startTime: 12-07 18:34:57.135, endTime: 12-07 18:34:57.150, durationMs: 15, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=1.0, frequencyHz=0.0, duration=12}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=-1.0, frequencyHz=0.0, duration=12}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: -1, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:36:40.376, startTime: 12-07 18:36:40.376, endTime: 12-07 18:36:40.477, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:40:22.225, startTime: 12-07 18:40:22.226, endTime: 12-07 18:40:22.234, durationMs: 9, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:40:22.735, startTime: 12-07 18:40:22.735, endTime: 12-07 18:40:22.737, durationMs: 2, status: cancelled_superseded, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=16}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-07 18:40:22.736, startTime: 12-07 18:40:22.737, endTime: 12-07 18:40:22.760, durationMs: 23, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=22}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
