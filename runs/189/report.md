# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (28)

- **insets in-tab-goals**: slow switch 2100 ms
- **insets in-tab-me**: slow first reaction 233 ms
- **insets in-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 867 ms
- **insets in-rival**: slow switch 1100 ms
- **insets in-shop**: slow switch 1833 ms
- **insets in-news**: blank 12 frames, first at +0 ms
- **insets in-room**: blank 16 frames, first at +0 ms
- **insets in-room-back**: blank 12 frames, first at +0 ms
- **insets in-hadiths**: blank 6 frames, first at +0 ms
- **insets in-hadiths-back**: blank 9 frames, first at +267 ms; slow switch 1067 ms
- **insets in-lesson**: blank 14 frames, first at +233 ms
- **insets in-streak**: blank 64 frames, first at +0 ms
- insets in-medal-close: could not find ['Continue'] on screen
- **insets in-chest-show**: slow switch 4200 ms
- **regress rg-moment**: blank 64 frames, first at +0 ms
- **regress rg-me**: blank 10 frames, first at +0 ms
- **regress rg-mushaf**: blank 8 frames, first at +0 ms
- **regress rg-play**: slow switch 967 ms
- **regress rg-history-page**: blank 20 frames, first at +333 ms
- **regress rg-learn-with-player**: slow first reaction 733 ms
- **regress rg-moment-away-route**: slow switch 2433 ms
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals
- **fontscale fs13-goals**: slow switch 1967 ms
- **fontscale fs13-goals-no-cut-text**: FAIL, cut with dots: ... | ...
- **fontscale fs13-goals-no-cut-text-2**: FAIL, scrolled: ... | ...
- **fontscale fs13-read**: slow first reaction 200 ms
- **fontscale fs13-lesson-open**: blank 17 frames, first at +100 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| insets | in-tab-goals | tap  | 6x | 0 | 2100 | 2400 | 1259 / 96 | ⚠ slow switch 2100 ms |
| insets | in-tab-learn | tap  | 6x | 0 | 0 | 0 | 1992 / 239 | ok |
| insets | in-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1136 / 1 | ok |
| insets | in-tab-me | tap  | 6x | 233 | None | 833 | 1219 / 1 | ⚠ slow first reaction 233 ms |
| insets | in-tab-read | tap  | 6x | 867 | None | 1000 | 1345 / 344 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 867 ms |
| insets | in-read-bars | tap  | 6x | 0 | 433 | 233 |  /  | ok |
| insets | in-rival | hook sheet:duel | 6x | 0 | 1100 | 1200 | 1164 / 357 | ⚠ slow switch 1100 ms |
| insets | in-rival-back | key KEYCODE_BACK | 6x | 0 | 133 | 133 | 1790 /  | ok |
| insets | in-shop | hook sheet:shop | 6x | 0 | 1833 | 4400 | 2165 / 1253 | ⚠ slow switch 1833 ms |
| insets | in-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  /  | ok |
| insets | in-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 267 |  / 278 | ok |
| insets | in-calendar-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| insets | in-news | route #/news | 6x | 0 | 0 | 1267 | 514 / 269 | ⚠ blank 12 frames, first at +0 ms |
| insets | in-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 2233 |  / 816 | ok |
| insets | in-notifications | route #/notifications | 6x | 0 | 467 | 533 | 1002 / 714 | ok |
| insets | in-notifications-back | key KEYCODE_BACK | 6x | 0 | 133 | 1833 |  / 596 | ok |
| insets | in-room | route #/me/room | 6x | 0 | None | 0 | 413 / 158 | ⚠ blank 16 frames, first at +0 ms |
| insets | in-room-back | key KEYCODE_BACK | 6x | 0 | None | 1433 |  / 543 | ⚠ blank 12 frames, first at +0 ms |
| insets | in-hadiths | route #/hadith | 6x | 0 | None | 467 | 410 / 117 | ⚠ blank 6 frames, first at +0 ms |
| insets | in-hadiths-back | key KEYCODE_BACK | 6x | 0 | 1067 | 1200 |  / 643 | ⚠ blank 9 frames, first at +267 ms; slow switch 1067 ms |
| insets | in-toast | hook qa:toast | 6x | 0 | None | 567 |  /  | ok |
| insets | in-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 1033 |  / 164 | ⚠ blank 14 frames, first at +233 ms |
| insets | in-lesson-quit | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 543 / 239 | ok |
| insets | in-lesson-end-route | route #/goals | 6x | 0 | 0 | 0 | 954 / 112 | ok |
| insets | in-streak | hook moment:streak | 6x | 0 | 0 | 3433 |  / 2701 | ⚠ blank 64 frames, first at +0 ms |
| insets | in-streak-close | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| insets | in-medal | hook moment:medal | 6x | 0 | 233 | 3100 |  / 1949 | ok |
| insets | in-medal-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-chest-show | hook moment:chest | 6x | 0 | 4200 | 5367 |  / 1945 | ⚠ slow switch 4200 ms |
| insets | in-chest-taps | tap  | 6x | 0 | None | 5767 | 8511 /  | ok |
| insets | in-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| insets | in-chest-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| regress | rg-goals | route #/goals | 6x | 0 | 0 | 500 | 1613 / 113 | ok |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 4200 |  / 3153 | ⚠ blank 64 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| regress | rg-me | route #/me | 6x | 0 | 0 | 1233 | 1312 / 293 | ⚠ blank 10 frames, first at +0 ms |
| regress | rg-mushaf | route #/s/2 | 6x | 0 | 0 | 1733 |  / 930 | ⚠ blank 8 frames, first at +0 ms |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 40.3 before, 34.5 after home + back to the app |
| regress | rg-play | hook qa:play | 6x | 0 | 967 | 967 |  / 3159 | ⚠ slow switch 967 ms |
| regress | rg-history-page | route #/s/50 | 6x | 0 | 267 | 5467 |  / 2431 | ⚠ blank 20 frames, first at +333 ms |
| regress | rg-history-page-stays | check | | | | | | ok: opened Qaf while 2:1 plays, after 12 s -> #/s/50/1 |
| regress | rg-learn-with-player | tap  | 6x | 733 | None | 733 | 1199 / 186 | ⚠ slow first reaction 733 ms |
| regress | rg-moment-away | hook moment:medal | 6x | 0 | 267 | 3133 |  / 2053 | ok |
| regress | rg-moment-away-route | route #/ranks | 6x | 0 | 2433 | 2433 | 2059 / 165 | ⚠ slow switch 2433 ms |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals | tap  | 6x | 0 | 0 | 67 | 978 / 91 | ok |
| regress | rg-trim-goals-repaints | check | | | | | | ok: after trim memory + back: goals page contrast 64 |
| regress | rg-trim-me | tap  | 6x | 0 | 0 | 67 | 948 / 1 | ok |
| regress | rg-trim-me-repaints | check | | | | | | ok: after trim memory + back: me page contrast 44.9 |
| regress | rg-trim-ranks | tap  | 6x | None | None | 0 | 1052 / 1 | ok |
| regress | rg-trim-ranks-repaints | check | | | | | | ok: after trim memory + back: ranks page contrast 60.2 |
| regress | rg-trim-learn | tap  | 6x | None | None | 0 | 1064 / 1 | ok |
| regress | rg-trim-learn-repaints | check | | | | | | ok: after trim memory + back: learn page contrast 43.4 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1797 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests | route #/goals | 6x | 0 | 0 | 0 | 1240 / 142 | ok |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals | tap  | 6x | 0 | 1967 | 2300 | 790 / 90 | ⚠ slow switch 1967 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: ... | ... |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ⚠ FAIL: scrolled: ... | ... |
| fontscale | fs13-learn | tap  | 6x | None | None | 0 | 1542 / 1 | ok |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-me | tap  | 6x | 67 | None | 400 | 1126 / 47 | ok |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 200 | None | 1467 |  / 719 | ⚠ slow first reaction 200 ms |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 100 | 867 |  / 300 | ⚠ blank 17 frames, first at +100 ms |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recog/rg-quests: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
recog/rg-quests: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
