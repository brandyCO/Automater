# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (28)

- **moments goals-before-moments**: blank 9 frames, first at +2067 ms; slow switch 2367 ms
- **moments duel-sheet**: slow switch 1033 ms
- **moments duel-reopen**: nothing changed on screen
- **moments duel-quest-lessons-goes**: FAIL, "lessons" (lessons): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments duel-reopen**: nothing changed on screen
- **moments duel-reopen**: nothing changed on screen
- **moments duel-quest-pages**: nothing changed on screen
- **moments duel-reopen**: nothing changed on screen
- **moments streak-moment**: blank 49 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1467 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 46 frames, first at +4300 ms; slow switch 4300 ms
- **moments goals-before-chests-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/2/17","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen":" (bar-probe.txt, shots/probe-goals-before-chests.jpg)
- **moments chest-2-taps**: slow first reaction 1333 ms
- **moments mo-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/2/17","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen":"screen scre (bar-probe.txt, shots/probe-mo-goals.jpg)
- **moments mo-day7-continue**: FAIL, no Continue on the Day 7 screen (see shots)
- **moments mo-day7-back**: nothing changed on screen
- **moments mo-day7-again**: nothing changed on screen
- **moments mo-day7-skip**: blank 17 frames, first at +600 ms
- **moments mo-day7-skip-shows-buttons**: FAIL, no Continue 0.7 s after a tap mid-film
- **moments mo-day7-back2**: nothing changed on screen
- **moments mo-lesson**: nothing changed on screen
- **moments fin-1-scroll-hadith**: nothing changed on screen
- **moments fin-1-hadith-scrolls-alone**: FAIL, swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px
- **moments fin-1-scroll-options**: nothing changed on screen
- **moments fin-1-options-scroll-alone**: FAIL, swipe in the options: question/bar moved ? px, hadith moved ? px
- **moments mo-lesson-end**: FAIL, no end page (pick 1)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| moments | goals-before-moments | tap  | 6x | 0 | 2367 | 2467 | 734 / 185 | ⚠ blank 9 frames, first at +2067 ms; slow switch 2367 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 1033 | 1533 | 1878 / 1044 | ⚠ slow switch 1033 ms |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 2167 | 2147 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/goals -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | None | None | 0 | 427 / 241 | ⚠ nothing changed on screen |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 1533 |  / 1003 | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ⚠ FAIL: "lessons" (lessons): #/s/1/1 -> #/s/1/1 [NativeUi.update NativeUi.move Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | None | None | 0 | 334 / 212 | ⚠ nothing changed on screen |
| moments | duel-quest-adhkar | tap  | 6x | 0 | 0 | 4533 |  / 819 | ok |
| moments | duel-quest-adhkar-goes | check | | | | | | ok: "adhkar" (adhkar): #/s/1/1 -> #/s/1/1 [Mushaf.draw Mushaf.arm Mushaf.arm PlaybackService.show NativeUi.update Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | None | None | 0 | 1255 / 247 | ⚠ nothing changed on screen |
| moments | duel-quest-pages | tap  | 6x | None | None | 0 | 1928 /  | ⚠ nothing changed on screen |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/s/1/1 -> #/s/1/1 [NativeUi.update PlaybackService.show Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | None | None | 0 | 1684 /  | ⚠ nothing changed on screen |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 67 | 233 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 4133 |  / 1440 | ⚠ blank 49 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | 0 | 467 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 367 |  / 226 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 67 | 3433 |  / 2011 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1467 | 2033 |  / 2223 | ⚠ slow switch 1467 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 4300 | 5900 |  / 2774 | ⚠ blank 46 frames, first at +4300 ms; slow switch 4300 ms |
| moments | streak-close-2 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| moments | goals-before-chests-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/2/17","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen":" (bar-probe.txt, shots/probe-goals-before-chests.jpg) |
| moments | goals-before-chests | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 267 | 1167 |  / 1081 | ok |
| moments | chest-1-taps | tap  | 6x | 100 | None | 5533 |  /  | ok |
| moments | chest-1-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| moments | chest-1-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| moments | chest-2-show | hook moment:chest | 6x | 0 | 233 | 1500 |  / 515 | ok |
| moments | chest-2-taps | tap  | 6x | 1333 | None | 5967 |  /  | ⚠ slow first reaction 1333 ms |
| moments | chest-2-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| moments | chest-2-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| moments | mo-complete-file | check | | | | | | ok: complete: /data/user/0/com.brandyco.ayahstudio/cache/moments/complete4-15zofw5.suit |
| moments | mo-day7-file | check | | | | | | ok: day7: /data/user/0/com.brandyco.ayahstudio/cache/moments/day7orig-1sips5e.suit |
| moments | mo-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/2/17","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen":"screen scre (bar-probe.txt, shots/probe-mo-goals.jpg) |
| moments | mo-goals | tap  | 6x | 0 | 433 | 5800 |  / 1340 | ok |
| moments | mo-day7 | hook moment:streak7 | 6x | 0 | None | 5600 |  /  | ok |
| moments | mo-day7-continue | check | | | | | | ⚠ FAIL: no Continue on the Day 7 screen (see shots) |
| moments | mo-day7-back | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | mo-day7-again | hook moment:streak7 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | mo-day7-skip | tap  | 6x | 0 | 0 | 5467 |  / 122 | ⚠ blank 17 frames, first at +600 ms |
| moments | mo-day7-skip-shows-buttons | check | | | | | | ⚠ FAIL: no Continue 0.7 s after a tap mid-film |
| moments | mo-day7-back2 | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | mo-lesson | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | fin-1-scroll-hadith | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | fin-1-hadith-scrolls-alone | check | | | | | | ⚠ FAIL: swipe in the hadith: question/bar moved ? px, hadith moved ? px, options moved ? px |
| moments | fin-1-scroll-options | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | fin-1-options-scroll-alone | check | | | | | | ⚠ FAIL: swipe in the options: question/bar moved ? px, hadith moved ? px |
| moments | fin-2-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-3-green-button | tap  | 6x | 0 | None | 233 |  /  | ok |
| moments | fin-4-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-5-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-6-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-7-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-9-report-close | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | fin-10-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| moments | mo-lesson-end | check | | | | | | ⚠ FAIL: no end page (pick 1) |
| budget | budget-fps-moments | check | | | | | | ok: 5.4 fps vs baseline 4 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/chest-2-continue: [error] Object
moments/chest-2-continue: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
cut 78px: 2:10 · Alafasy ▾
cut 78px: 2:11 · Alafasy ▾
cut 78px: 2:12 · Alafasy ▾
cut 78px: 2:13 · Alafasy ▾
cut 78px: 2:14 · Alafasy ▾
cut 78px: 2:15 · Alafasy ▾
cut 78px: 2:16 · Alafasy ▾
cut 78px: 2:17 · Alafasy ▾
cut 78px: 2:18 · Alafasy ▾
cut 78px: 2:19 · Alafasy ▾
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
