# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **regress rg-goals**: blank 23 frames, first at +0 ms; slow switch 767 ms
- **regress rg-moment**: blank 74 frames, first at +0 ms
- **regress rg-play**: slow switch 1700 ms
- **regress rg-history-page**: blank 26 frames, first at +267 ms
- **regress rg-moment-away-route**: slow switch 3167 ms
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-trim-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar nb-hide","screen":"scre (bar-probe.txt, shots/probe-rg-trim-goals.jpg)
- **regress rg-quests**: blank 11 frames, first at +0 ms
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals
- **regress rc-1-lesson**: nothing changed on screen
- **regress rc-2-lesson**: blank 52 frames, first at +0 ms; slow switch 1733 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| regress | rg-goals | route #/goals | 6x | 0 | 767 | 867 | 1611 / 406 | ⚠ blank 23 frames, first at +0 ms; slow switch 767 ms |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 3100 |  / 2846 | ⚠ blank 74 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | tap  | 6x | 0 | None | 1167 | 6482 /  | ok |
| regress | rg-me | route #/me | 6x | 0 | 0 | 533 | 987 / 167 | ok |
| regress | rg-mushaf | route #/s/2 | 6x | 0 | 0 | 1633 |  / 1514 | ok |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 34.9 before, 34.9 after home + back to the app |
| regress | rg-play | hook qa:play | 6x | 0 | 1700 | 1700 |  / 2594 | ⚠ slow switch 1700 ms |
| regress | rg-history-page | route #/s/50 | 6x | 0 | 167 | 5700 |  / 2907 | ⚠ blank 26 frames, first at +267 ms |
| regress | rg-history-page-stays | check | | | | | | ok: opened Qaf while 2:1 plays, after 12 s -> #/s/50/1 |
| regress | rg-learn-with-player | tap  | 6x | 0 | 367 | 1133 | 803 / 198 | ok |
| regress | rg-moment-away | hook moment:medal | 6x | 0 | 267 | 3133 |  / 1958 | ok |
| regress | rg-moment-away-route | route #/ranks | 6x | 0 | 3167 | 3167 | 1695 / 120 | ⚠ slow switch 3167 ms |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar nb-hide","screen":"scre (bar-probe.txt, shots/probe-rg-trim-goals.jpg) |
| regress | rg-trim-goals | tap  | 6x | 0 | 0 | 0 | 1690 /  | ok |
| regress | rg-trim-goals-repaints | check | | | | | | ok: after trim memory + back: goals page contrast 64 |
| regress | rg-trim-me | tap  | 6x | 0 | 0 | 100 | 1763 / 180 | ok |
| regress | rg-trim-me-repaints | check | | | | | | ok: after trim memory + back: me page contrast 46.7 |
| regress | rg-trim-ranks | tap  | 6x | None | None | 0 | 1152 / 48 | ok |
| regress | rg-trim-ranks-repaints | check | | | | | | ok: after trim memory + back: ranks page contrast 63.9 |
| regress | rg-trim-learn | tap  | 6x | None | None | 0 | 1252 / 255 | ok |
| regress | rg-trim-learn-repaints | check | | | | | | ok: after trim memory + back: learn page contrast 41.8 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1798 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests | route #/goals | 6x | 0 | 0 | 533 | 1510 / 318 | ⚠ blank 11 frames, first at +0 ms |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
| regress | rc-1-lesson | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| regress | rc-1-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/h1/0 |
| regress | rc-2-lesson | route #/learn/c/arbain/h1/0 | 6x | 0 | 1733 | 1733 |  / 886 | ⚠ blank 52 frames, first at +0 ms; slow switch 1733 ms |
| regress | rc-2-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/h1/0 |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
