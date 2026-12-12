# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (37)

- **rival rv-goals**: slow switch 733 ms
- **rival rv-card**: FAIL, no "This week's rival" card found on Goals
- **rival fp-news**: blank 7 frames, first at +467 ms; dark flash at +0 ms
- **rival fp-notifications**: blank 24 frames, first at +0 ms
- **rival fp-room**: blank 5 frames, first at +0 ms
- **rival fp-wardrobe**: blank 12 frames, first at +0 ms
- **rival fp-hadith**: blank 20 frames, first at +400 ms; dark flash at +0 ms
- **rival fp-hadith-back**: slow switch 567 ms
- **rival fp-myhadiths**: blank 9 frames, first at +100 ms
- **rival fp-shop**: slow switch 1733 ms
- **rival fp-duel-hook**: slow switch 2167 ms
- **rival rd-up-rival**: slow switch 1367 ms
- **rival rd-up-shop**: slow switch 1267 ms
- **momscroll ms-goals-chest-open**: blank 34 frames, first at +0 ms; slow switch 1133 ms
- **momscroll ms-goals-chest-show**: slow switch 867 ms
- momscroll ms-goals-chest-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momscroll ms-goals-chest-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momscroll ms-goals-chest-continue-btn: could not find ['Continue'] on screen
- **momscroll ms-goals-medal**: slow switch 667 ms
- momscroll ms-goals-medal-close: could not find ['Continue'] on screen
- momscroll ms-goals-harvest-continue: could not find ['Alhamdulillah', 'Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **momscroll ms-me-chest-open**: slow switch 2333 ms
- **momscroll ms-me-chest-show**: slow switch 1167 ms
- **momscroll ms-ranks-medal**: slow switch 567 ms
- momscroll ms-ranks-medal-close: could not find ['Continue'] on screen
- **regress rg-goals**: blank 27 frames, first at +0 ms; slow switch 900 ms
- **regress rg-moment**: blank 71 frames, first at +0 ms
- regress rg-moment-close: could not find ['Continue'] on screen
- **regress rg-history-page**: blank 62 frames, first at +300 ms
- **regress rg-learn-with-player**: slow first reaction 300 ms; slow switch 667 ms
- **regress rg-moment-away**: slow switch 600 ms
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-trim-goals-repaints**: FAIL, after trim memory + back: goals page contrast 0
- **regress rg-trim-me-repaints**: FAIL, after trim memory + back: me page contrast 0
- **regress rg-trim-ranks-repaints**: FAIL, after trim memory + back: ranks page contrast 0
- **regress rg-trim-learn-repaints**: FAIL, after trim memory + back: learn page contrast 0
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| rival | rv-player | hook qa:play | 6x | 0 | None | 3800 |  / 5810 | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 733 | 1433 | 4843 / 270 | ⚠ slow switch 733 ms |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-card | check | | | | | | ⚠ FAIL: no "This week's rival" card found on Goals |
| rival | fp-news | route #/news | 6x | 0 | 467 | 1167 | 1463 / 1240 | ⚠ blank 7 frames, first at +467 ms; dark flash at +0 ms |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 400 | 1733 | 606 / 215 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | 0 | 1500 | 2956 / 2729 | ⚠ blank 24 frames, first at +0 ms |
| rival | fp-notifications-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 467 | 1533 | 1124 / 165 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | 0 | 0 | 1451 / 1042 | ⚠ blank 5 frames, first at +0 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 467 | 1667 | 467 / 134 | ok |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 0 | 500 | 1555 / 945 | ⚠ blank 12 frames, first at +0 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 1533 | 703 / 142 | ok |
| rival | fp-hadith | route #/hadith/5545 | 6x | 0 | 400 | 1433 | 1716 / 807 | ⚠ blank 20 frames, first at +400 ms; dark flash at +0 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 567 | 1167 | 592 / 147 | ⚠ slow switch 567 ms |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 100 | 500 | 1578 / 843 | ⚠ blank 9 frames, first at +100 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 0 | 867 | 410 / 120 | ok |
| rival | fp-shop | route sheet:shop | 6x | 0 | 1733 | 1900 | 7804 / 1889 | ⚠ slow switch 1733 ms |
| rival | fp-shop-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 733 | 5442 /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 2167 | 2167 | 3551 / 1690 | ⚠ slow switch 2167 ms |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 0 | 1033 | 2762 /  | ok |
| rival | rd-up-read | route #/s/1 | 6x | 0 | 0 | 1833 |  / 1242 | ok |
| rival | rd-up-rival | hook sheet:duel | 6x | 0 | 1367 | 2000 | 1341 / 461 | ⚠ slow switch 1367 ms |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-up-shop | hook sheet:shop | 6x | 0 | 1267 | 1900 | 3961 / 1035 | ⚠ slow switch 1267 ms |
| rival | rd-up-shop-clean | check | | | | | | ok: shop over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-hidden-read | route #/s/1 | 6x | 0 | None | 2133 |  / 967 | ok |
| rival | rd-hidden-rival | hook sheet:duel | 6x | 0 | 500 | 600 | 813 / 327 | ok |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-hidden-shop | hook sheet:shop | 6x | 0 | 0 | 1067 | 1328 / 432 | ok |
| rival | rd-hidden-shop-clean | check | | | | | | ok: shop over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| momscroll | ms-goals-chest-open | route #/goals | 6x | 0 | 1133 | 1233 | 1892 / 427 | ⚠ blank 34 frames, first at +0 ms; slow switch 1133 ms |
| momscroll | ms-goals-chest-show | hook moment:chest | 6x | 0 | 867 | 1300 | 14129 / 2910 | ⚠ slow switch 867 ms |
| momscroll | ms-goals-chest-taps | tap  | 6x | 0 | None | 5533 | 7846 /  | ok |
| momscroll | ms-goals-chest-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momscroll | ms-goals-chest-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momscroll | ms-goals-chest-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momscroll | ms-goals-medal-open | route #/goals | 6x | 0 | None | 4933 | 5342 /  | ok |
| momscroll | ms-goals-medal | hook moment:medal | 6x | 0 | 667 | 5133 |  / 2177 | ⚠ slow switch 667 ms |
| momscroll | ms-goals-medal-close | not found on screen: Continue | | | | | | ⚠ |
| momscroll | ms-goals-harvest-open | route #/goals | 6x | 0 | None | 5833 | 11046 /  | ok |
| momscroll | ms-goals-harvest | hook qa:harvest | 6x | 0 | 100 | 100 | 2915 / 2666 | ok |
| momscroll | ms-goals-harvest-continue | not found on screen: Alhamdulillah, Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| momscroll | ms-me-chest-open | route #/me | 6x | 0 | 2333 | 2433 | 1487 / 824 | ⚠ slow switch 2333 ms |
| momscroll | ms-me-chest-show | hook moment:chest | 6x | 0 | 1167 | 3800 |  / 2581 | ⚠ slow switch 1167 ms |
| momscroll | ms-me-chest-taps | tap  | 6x | 0 | None | 5667 |  /  | ok |
| momscroll | ms-me-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| momscroll | ms-me-chest-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| momscroll | ms-ranks-medal-open | route #/ranks | 6x | 0 | 0 | 267 | 1276 / 457 | ok |
| momscroll | ms-ranks-medal | hook moment:medal | 6x | 0 | 567 | 5967 | 7626 / 2514 | ⚠ slow switch 567 ms |
| momscroll | ms-ranks-medal-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-goals | route #/goals | 6x | 0 | 900 | 900 | 1530 / 296 | ⚠ blank 27 frames, first at +0 ms; slow switch 900 ms |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 3500 |  / 3546 | ⚠ blank 71 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-me | route #/me | 6x | 0 | 0 | 933 | 660 / 595 | ok |
| regress | rg-mushaf | route #/s/2 | 6x | 0 | 0 | 1600 |  / 1355 | ok |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 40.3 before, 34.5 after home + back to the app |
| regress | rg-play | hook qa:play | 6x | 0 | None | 0 |  / 1160 | ok |
| regress | rg-history-page | route #/s/50 | 6x | 0 | None | 2367 |  / 4070 | ⚠ blank 62 frames, first at +300 ms |
| regress | rg-history-page-stays | check | | | | | | ok: opened Qaf while 2:1 plays, after 12 s -> #/s/50/1 |
| regress | rg-learn-with-player | tap  | 6x | 300 | 667 | 300 | 3269 / 2025 | ⚠ slow first reaction 300 ms; slow switch 667 ms |
| regress | rg-moment-away | hook moment:medal | 6x | 0 | 600 | 3367 |  / 3292 | ⚠ slow switch 600 ms |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: goals page contrast 0 |
| regress | rg-trim-me-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: me page contrast 0 |
| regress | rg-trim-ranks-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: ranks page contrast 0 |
| regress | rg-trim-learn-repaints | check | | | | | | ⚠ FAIL: after trim memory + back: learn page contrast 0 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1797 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests-time-left | check | | | | | | ⚠ FAIL: no "HOURS" on Goals |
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
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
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
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:43
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:45
cut 32px: Al-Baqara · 2:49
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:50
cut 32px: Al-Baqara · 2:51
cut 32px: Al-Baqara · 2:52
cut 32px: Al-Baqara · 2:57
cut 32px: Al-Baqara · 2:58
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
