# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (29)

- **path path-course-guidebook**: blank 13 frames, first at +0 ms
- **path path-course-guidebook-opens**: FAIL, book button -> guidebook sheet
- **path path-course-guidebook-close**: blank 18 frames, first at +100 ms
- path path-course-jump: could not find ['Jump', 'JUMP'] on screen
- path path-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **path path-memorise**: blank 2 frames, first at +133 ms
- **path path-memorise-jump-back**: blank 7 frames, first at +0 ms
- path path-memorise-jump-leave: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **lesson lesson-open**: nothing changed on screen
- **lesson lesson-1-coachmark-button-clear**: FAIL, the coachmark button is not visible as a whole (under the player bar?)
- **lesson lesson-2-coachmark-button-clear**: FAIL, the coachmark button is not visible as a whole (under the player bar?)
- **lesson lesson-2-option**: slow first reaction 1067 ms; nothing changed on screen
- **lesson lesson-5-option**: blank 18 frames, first at +267 ms; slow switch 567 ms
- **lesson lesson-12-option**: nothing changed on screen
- **lesson lesson-13-option**: recording unreadable
- **lesson lesson-14-option**: recording unreadable
- **lesson lesson-15-option**: recording unreadable
- **lesson lesson-16-option**: recording unreadable
- lesson lesson-leave-confirm: could not find ['Quit', 'Leave', 'End', 'QUIT', 'LEAVE', 'END'] on screen
- **moments goals-before-moments**: blank 167 frames, first at +2533 ms; slow first reaction 700 ms; slow switch 8100 ms
- **moments duel-sheet**: slow switch 13067 ms
- **moments duel-quest-pages**: blank 10 frames, first at +0 ms
- **moments duel-quest-listen**: slow first reaction 767 ms; slow switch 767 ms
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/1/1 -> #/s/1/1 [Mushaf.paper Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw]
- **moments duel-quest-lessons-goes**: FAIL, "lesson" (lessons): #/s/1/1 -> #/s/1/1 [Mushaf.arm Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 35 frames, first at +0 ms
- **moments streak-close**: nothing changed on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| path | path-open | tap  | 6x | 0 | 0 | 733 | 11491 /  | ok |
| path | path-scroll | swipe  | 6x | 0 | 233 | 5167 | 36400 /  | ok |
| path | path-course-guidebook | tap  | 6x | 0 | 0 | 667 | 1336 / 1256 | ⚠ blank 13 frames, first at +0 ms |
| path | path-course-guidebook-opens | check | | | | | | ⚠ FAIL: book button -> guidebook sheet |
| path | path-course-guidebook-close | key KEYCODE_BACK | 6x | 0 | 100 | 2100 | 1533 / 1399 | ⚠ blank 18 frames, first at +100 ms |
| path | path-course-picker | route #/learn/courses | 6x | 0 | 0 | 0 | 979 / 832 | ok |
| path | path-course-picker-topics-tap | tap  | 6x | 0 | 0 | 0 | 1505 / 1226 | ok |
| path | path-course-picker-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |
| path | path-course-picker-back | route #/learn | 6x | 0 | 133 | 133 | 933 / 108 | ok |
| path | path-course-jump | not found on screen: Jump, JUMP | | | | | | ⚠ |
| path | path-course-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| path | path-memorise | route memorise path | 6x | 0 | 200 | 4133 | 332 / 69 | ⚠ blank 2 frames, first at +133 ms |
| path | path-memorise-guidebook | tap  | 6x | 0 | 0 | 667 |  / 562 | ok |
| path | path-memorise-guidebook-opens | check | | | | | | ok: book button -> guidebook sheet |
| path | path-memorise-guidebook-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| path | path-memorise-picker | route #/learn/courses | 6x | 0 | 0 | 167 | 1548 / 1183 | ok |
| path | path-memorise-picker-no-topics | check | | | | | | ok: no Topics row on Memorise |
| path | path-memorise-picker-back | route #/learn | 6x | 0 | 0 | 0 | 427 / 113 | ok |
| path | path-memorise-scroll | swipe  | 6x | 0 | None | 4800 | 13602 /  | ok |
| path | path-memorise-jump | tap Jump | 6x | 0 | None | 0 | 1288 /  | ok |
| path | path-memorise-jump-back | key KEYCODE_BACK | 6x | 0 | 0 | 233 |  /  | ⚠ blank 7 frames, first at +0 ms |
| path | path-memorise-jump-leave | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| lesson | player-start | hook qa:play | 6x | 0 | None | 500 |  / 2069 | ok |
| lesson | path-open-playing | tap  | 6x | 0 | 0 | 0 | 1165 / 727 | ok |
| lesson | lesson-open | tap START | 6x | None | None | 0 | 6433 /  | ⚠ nothing changed on screen |
| lesson | lesson-1-coachmark-button-clear | check | | | | | | ⚠ FAIL: the coachmark button is not visible as a whole (under the player bar?) |
| lesson | lesson-1-option | tap  | 6x | 0 | None | 0 | 1093 /  | ok |
| lesson | lesson-2-coachmark-button-clear | check | | | | | | ⚠ FAIL: the coachmark button is not visible as a whole (under the player bar?) |
| lesson | lesson-2-option | tap  | 6x | 1067 | None | 0 | 882 /  | ⚠ slow first reaction 1067 ms; nothing changed on screen |
| lesson | lesson-3-option | tap  | 6x | 0 | None | 0 | 1067 /  | ok |
| lesson | lesson-4-option | tap  | 6x | 0 | None | 0 | 1168 /  | ok |
| lesson | lesson-5-option | tap  | 6x | 0 | 567 | 267 | 1446 / 1021 | ⚠ blank 18 frames, first at +267 ms; slow switch 567 ms |
| lesson | lesson-6-intro-continue | tap  | 6x | 0 | None | 133 |  /  | ok |
| lesson | lesson-7-green-button | tap  | 6x | 0 | None | 400 |  /  | ok |
| lesson | lesson-8-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-9-green-button | tap  | 6x | 0 | 167 | 267 |  / 1027 | ok |
| lesson | lesson-10-report | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-10-report-opens | check | | | | | | ok: the report sheet opened |
| lesson | lesson-10-report-reason | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-10-report-send | tap  | 6x | 0 | None | 500 |  /  | ok |
| lesson | lesson-10-report-sent | check | | | | | | ok: Send reached send_report |
| lesson | lesson-11-option | tap  | 6x | 0 | None | 0 |  /  | ok |
| lesson | lesson-12-option | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-13-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-14-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-15-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-16-option | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| lesson | lesson-leave | key KEYCODE_BACK | 6x | 0 | 0 | 233 | 496 / 62 | ok |
| lesson | lesson-leave-confirm | not found on screen: Quit, Leave, End, QUIT, LEAVE, END | | | | | | ⚠ |
| moments | goals-before-moments | tap  | 6x | 700 | 8100 | 2533 | 9142 / 1419 | ⚠ blank 167 frames, first at +2533 ms; slow first reaction 700 ms; slow switch 8100 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 13067 | 0 | 13696 / 13435 | ⚠ slow switch 13067 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 333 | 485 /  | ⚠ blank 10 frames, first at +0 ms |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/1/1 [Mushaf.arm Mushaf.fonts Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 133 | 400 | 551 / 242 | ok |
| moments | duel-quest-listen | tap  | 6x | 767 | 767 | 800 |  /  | ⚠ slow first reaction 767 ms; slow switch 767 ms |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/1/1 -> #/s/1/1 [Mushaf.paper Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 133 | 400 | 460 / 286 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 2633 |  /  | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ⚠ FAIL: "lesson" (lessons): #/s/1/1 -> #/s/1/1 [Mushaf.arm Mushaf.paper Mushaf.paper Mushaf.draw Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 133 | 400 | 597 / 395 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 233 |  /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | None | 3767 |  / 3032 | ⚠ blank 35 frames, first at +0 ms |
| moments | streak-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 |  / 926 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

## crashes.txt

```
EMULATOR DOWN during moments/harvest-moment at 2026-12-07T17:33:50.642Z

```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 122px: Yusuf Abdullah-Rahman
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
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
```
