# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **regress rg-goals**: blank 27 frames, first at +0 ms
- **regress rg-moment**: blank 78 frames, first at +0 ms
- regress rg-moment-close: could not find ['Continue'] on screen
- **regress rg-mushaf**: blank 13 frames, first at +267 ms
- **regress rg-play**: slow switch 3300 ms
- **regress rg-history-page**: blank 33 frames, first at +833 ms; slow switch 567 ms
- **regress rg-moment-away-route**: slow switch 3133 ms
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals
- **fontscale fs13-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/50/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg)
- **fontscale fs13-goals**: slow first reaction 4567 ms; slow switch 5133 ms
- **fontscale fs13-learn-no-cut-text**: FAIL, cut with dots: Hadit...
- **fontscale fs13-learn-no-cut-text-2**: FAIL, scrolled: Hadit...
- **fontscale fs13-me**: blank 3 frames, first at -100 ms
- **fontscale fs13-read**: slow first reaction 233 ms
- **fontscale fs13-lesson-open**: blank 24 frames, first at +167 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| regress | rg-goals | route #/goals | 6x | 0 | None | 0 |  /  | ⚠ blank 27 frames, first at +0 ms |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 3867 | 21669 / 3461 | ⚠ blank 78 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-me | route #/me | 6x | 0 | 0 | 567 | 1653 / 139 | ok |
| regress | rg-mushaf | route #/s/2 | 6x | 0 | 267 | 5000 |  / 2015 | ⚠ blank 13 frames, first at +267 ms |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 34.5 before, 34.5 after home + back to the app |
| regress | rg-play | hook qa:play | 6x | 0 | 3300 | 3533 |  / 3474 | ⚠ slow switch 3300 ms |
| regress | rg-history-page | route #/s/50 | 6x | 0 | 567 | 3200 |  / 10937 | ⚠ blank 33 frames, first at +833 ms; slow switch 567 ms |
| regress | rg-history-page-stays | check | | | | | | ok: opened Qaf while 2:1 plays, after 12 s -> #/s/50/1 |
| regress | rg-learn-with-player | tap  | 6x | 0 | 0 | 1300 | 966 / 1 | ok |
| regress | rg-moment-away | hook moment:medal | 6x | 0 | 433 | 3333 |  / 3409 | ok |
| regress | rg-moment-away-route | route #/ranks | 6x | 0 | 3133 | 3400 | 1610 / 105 | ⚠ slow switch 3133 ms |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals | tap  | 6x | None | None | 0 | 1491 / 1 | ok |
| regress | rg-trim-goals-repaints | check | | | | | | ok: after trim memory + back: goals page contrast 47.2 |
| regress | rg-trim-me | tap  | 6x | 0 | 0 | 233 | 2011 / 1 | ok |
| regress | rg-trim-me-repaints | check | | | | | | ok: after trim memory + back: me page contrast 44.9 |
| regress | rg-trim-ranks | tap  | 6x | None | None | 0 | 1890 / 1 | ok |
| regress | rg-trim-ranks-repaints | check | | | | | | ok: after trim memory + back: ranks page contrast 60.2 |
| regress | rg-trim-learn | tap  | 6x | 0 | 0 | 0 | 2105 / 134 | ok |
| regress | rg-trim-learn-repaints | check | | | | | | ok: after trim memory + back: learn page contrast 43.7 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1797 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests | route #/goals | 6x | 0 | 0 | 0 | 1756 / 313 | ok |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/50/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg) |
| fontscale | fs13-goals | tap  | 6x | 4567 | 5133 | 5133 |  / 6979 | ⚠ slow first reaction 4567 ms; slow switch 5133 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-learn | tap  | 6x | 0 | 0 | 0 | 2349 / 78 | ok |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: Hadit... |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ⚠ FAIL: scrolled: Hadit... |
| fontscale | fs13-me | tap  | 6x | 0 | 0 | 1267 | 1470 / 1 | ⚠ blank 3 frames, first at -100 ms |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 233 | None | 3633 |  / 1373 | ⚠ slow first reaction 233 ms |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 167 | 1433 |  / 554 | ⚠ blank 24 frames, first at +167 ms |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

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
cut 102px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 312px: The Forty Hadith of An-Nawawi · Part 2
cut 312px: The Forty Hadith of An-Nawawi · Part 3
cut 312px: The Forty Hadith of An-Nawawi · Part 4
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Alafasy ▾
cut 64px: Fatima Az-Zahra
cut 73px: Khadija Bint Khuwaylid
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
cut 96px: Yusuf Abdullah-Rahman
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
