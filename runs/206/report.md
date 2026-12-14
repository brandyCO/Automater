# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **duelq dq-goals-0-origin**: blank 16 frames, first at +0 ms; slow switch 533 ms
- **duelq dq-goals-0-duel**: slow switch 767 ms
- **duelq dq-goals-pages**: blank 8 frames, first at +367 ms
- **duelq dq-goals-1-duel**: slow switch 667 ms
- **duelq dq-goals-listen**: blank 8 frames, first at +233 ms
- **duelq dq-goals-4-origin**: nothing changed on screen
- **duelq dq-read-1-origin**: recording unreadable
- **duelq dq-read-2-origin**: nothing changed on screen
- **duelq dq-read-2-duel**: slow switch 733 ms
- **duelq dq-read-3-duel**: slow switch 1100 ms
- **duelq dq-read-adhkar-goes**: FAIL, #/s/1/1 -> duel -> "adhkar" (adhkar) -> #/s/1/1 [Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm]
- **duelq dq-read-4-origin**: nothing changed on screen
- **devoted dv-cold-1-chip**: FAIL, no Devoted chip in the top bar on Me
- **devoted dv-cold-2-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-dv-cold-2-me.jpg)
- **devoted dv-cold-2-open**: blank 9 frames, first at +0 ms
- **devoted dv-cold-2-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 2982 ms (show 779 ms) -> #/me/devoted
- **devoted dv-cold-2-back**: slow switch 2933 ms
- **devoted dv-me**: slow first reaction 467 ms; nothing changed on screen
- **devoted dv-open**: blank 5 frames, first at +0 ms; dark flash at +0 ms
- **devoted dv-step-1-continue**: slow switch 1067 ms
- **devoted dv-settings**: blank 10 frames, first at +300 ms
- **devoted dv-settings-back**: blank 3 frames, first at +0 ms; dark flash at +0 ms
- **devoted dv-badge-goals**: slow first reaction 267 ms
- **devoted dv-badge-page**: blank 11 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| duelq | dq-goals-0-origin | route #/goals | 6x | 0 | 533 | 533 | 1444 / 410 | ⚠ blank 16 frames, first at +0 ms; slow switch 533 ms |
| duelq | dq-goals-0-duel | hook sheet:duel | 6x | 0 | 767 | 1267 | 1501 / 687 | ⚠ slow switch 767 ms |
| duelq | dq-goals-pages | tap  | 6x | 0 | 0 | 1900 | 11645 /  | ⚠ blank 8 frames, first at +367 ms |
| duelq | dq-goals-pages-goes | check | | | | | | ok: #/goals -> duel -> "pages" (pages) -> #/s/1/1 [Mushaf.arm Mushaf.fonts Mushaf.draw Mushaf.draw Mushaf.arm Mushaf.draw] |
| duelq | dq-goals-1-origin | route #/goals | 6x | 0 | 0 | 567 | 633 / 92 | ok |
| duelq | dq-goals-1-duel | hook sheet:duel | 6x | 0 | 667 | 667 | 1326 / 601 | ⚠ slow switch 667 ms |
| duelq | dq-goals-listen | tap  | 6x | 0 | 0 | 3833 | 1979 /  | ⚠ blank 8 frames, first at +233 ms |
| duelq | dq-goals-listen-goes | check | | | | | | ok: #/goals -> duel -> "Listen" (listen) -> #/s/1/1 [Stage.barState NativeUi.show Mushaf.arm NativeUi.update NativeUi.move Mushaf.paper] |
| duelq | dq-goals-2-origin | route #/goals | 6x | 0 | 0 | 0 | 901 / 124 | ok |
| duelq | dq-goals-2-duel | hook sheet:duel | 6x | 0 | 0 | 0 | 1392 / 320 | ok |
| duelq | dq-goals-lessons | tap  | 6x | 0 | 0 | 0 | 4343 / 1257 | ok |
| duelq | dq-goals-lessons-goes | check | | | | | | ok: #/goals -> duel -> "lessons" (lessons) -> #/learn [NativeUi.update Stage.parts Stage.parts Stage.parts Stage.track Stage.act] |
| duelq | dq-goals-3-origin | route #/goals | 6x | 0 | 0 | 0 | 781 / 275 | ok |
| duelq | dq-goals-3-duel | hook sheet:duel | 6x | 0 | 0 | 0 | 1047 / 252 | ok |
| duelq | dq-goals-adhkar | tap  | 6x | 0 | 0 | 2300 | 3687 / 2495 | ok |
| duelq | dq-goals-adhkar-goes | check | | | | | | ok: #/goals -> duel -> "adhkar" (adhkar) -> #/goals [NativeUi.art NativeUi.art NativeUi.art NativeUi.art NativeUi.show NativeUi.move] |
| duelq | dq-goals-4-origin | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| duelq | dq-goals-4-duel | hook sheet:duel | 6x | 0 | 0 | 0 | 1212 / 279 | ok |
| duelq | dq-read-0-origin | route #/s/1/1 | 6x | 0 | 0 | 1167 |  / 487 | ok |
| duelq | dq-read-0-duel | hook sheet:duel | 6x | 0 | 0 | 500 | 511 / 226 | ok |
| duelq | dq-read-pages | tap  | 6x | 0 | 0 | 1933 |  / 1900 | ok |
| duelq | dq-read-pages-goes | check | | | | | | ok: #/s/1/1 -> duel -> "pages" (pages) -> #/s/1/1 [NativeUi.move Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| duelq | dq-read-1-origin | route #/s/1/1 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| duelq | dq-read-1-duel | hook sheet:duel | 6x | 0 | 100 | 567 | 471 / 257 | ok |
| duelq | dq-read-listen | tap  | 6x | 0 | 0 | 4900 |  / 2413 | ok |
| duelq | dq-read-listen-goes | check | | | | | | ok: #/s/1/1 -> duel -> "Listen" (listen) -> #/s/1/1 [PlaybackService.show NativeUi.update Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm] |
| duelq | dq-read-2-origin | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| duelq | dq-read-2-duel | hook sheet:duel | 6x | 0 | 733 | 1300 | 1406 / 813 | ⚠ slow switch 733 ms |
| duelq | dq-read-lessons | tap  | 6x | 0 | 0 | 1567 | 2650 / 869 | ok |
| duelq | dq-read-lessons-goes | check | | | | | | ok: #/s/1/1 -> duel -> "lessons" (lessons) -> #/learn [PlaybackService.show NativeUi.update NativeUi.update PlaybackService.show NativeUi.update PlaybackService.show] |
| duelq | dq-read-3-origin | route #/s/1/1 | 6x | 0 | 0 | 3133 | 1292 /  | ok |
| duelq | dq-read-3-duel | hook sheet:duel | 6x | 0 | 1100 | 1600 | 1232 / 244 | ⚠ slow switch 1100 ms |
| duelq | dq-read-adhkar | tap  | 6x | 0 | 0 | 1600 | 963 / 768 | ok |
| duelq | dq-read-adhkar-goes | check | | | | | | ⚠ FAIL: #/s/1/1 -> duel -> "adhkar" (adhkar) -> #/s/1/1 [Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm] |
| duelq | dq-read-4-origin | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| duelq | dq-read-4-duel | hook sheet:duel | 6x | 0 | 67 | 367 | 558 / 206 | ok |
| devoted | dv-cold-1-me | tap  | 6x | 0 | 267 | 2833 | 770 / 118 | ok |
| devoted | dv-cold-1-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devoted | dv-cold-2-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-dv-cold-2-me.jpg) |
| devoted | dv-cold-2-me | tap  | 6x | 0 | 233 | 2700 | 762 / 107 | ok |
| devoted | dv-cold-2-open | tap  | 6x | 0 | 0 | 733 | 2982 / 779 | ⚠ blank 9 frames, first at +0 ms |
| devoted | dv-cold-2-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 2982 ms (show 779 ms) -> #/me/devoted |
| devoted | dv-cold-2-back | key KEYCODE_BACK | 6x | 0 | 2933 | 2933 | 3185 / 1169 | ⚠ slow switch 2933 ms |
| devoted | dv-me | tap  | 6x | 467 | None | 0 |  /  | ⚠ slow first reaction 467 ms; nothing changed on screen |
| devoted | dv-open | route #/me/devoted | 6x | 0 | 0 | 733 | 1089 / 452 | ⚠ blank 5 frames, first at +0 ms; dark flash at +0 ms |
| devoted | dv-warm-opens-fast | check | | | | | | ok: warm open: screen changed after 1089 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 6x | 0 | 1067 | 1133 | 2700 /  | ⚠ slow switch 1067 ms |
| devoted | dv-step-2-continue | tap  | 6x | 0 | None | 400 | 1448 /  | ok |
| devoted | dv-step-3-continue | tap  | 6x | 0 | None | 2800 | 1584 /  | ok |
| devoted | dv-step-4-continue | tap  | 6x | 0 | None | 300 | 1000 /  | ok |
| devoted | dv-step-5-continue | tap  | 6x | 0 | None | 333 | 1144 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 556 / 156 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 6x | 0 | 300 | 1033 | 1455 / 832 | ⚠ blank 10 frames, first at +300 ms |
| devoted | dv-settings-tap | tap  | 6x | 0 | 0 | 300 | 1447 / 1077 | ok |
| devoted | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devoted | dv-settings-back | key KEYCODE_BACK | 6x | 0 | 0 | 433 | 1465 / 384 | ⚠ blank 3 frames, first at +0 ms; dark flash at +0 ms |
| devoted | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| devoted | dv-badge-me | tap  | 6x | 0 | 133 | 3167 | 808 / 133 | ok |
| devoted | dv-badge-goals | tap  | 6x | 267 | None | 267 | 1234 / 1 | ⚠ slow first reaction 267 ms |
| devoted | dv-badge-ranks | tap  | 6x | None | None | 0 | 1507 / 1 | ok |
| devoted | dv-badge-page | route #/me/devoted | 6x | 0 | 0 | 3700 | 1447 / 571 | ⚠ blank 11 frames, first at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-cold-2-open: [error] Object
devoted/dv-open: [error] Object
devoted/dv-settings-tap: [error] Object
devoted/dv-badge-page: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 32px: Al-Baqara · 2:1 · loading…
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 46px: Jumada al-Akhirah
cut 46px: Rabi’ al-Awwal
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Faatiha · 1:1
cut 78px: Al-Faatiha · 1:1 · loading…
cut 78px: Al-Faatiha · 1:2
cut 78px: Al-Faatiha · 1:3
cut 78px: Al-Faatiha · 1:4
cut 78px: Al-Faatiha · 1:5
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
