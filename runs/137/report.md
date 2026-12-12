# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **rival rv-player**: slow switch 2633 ms
- **rival rv-open**: slow switch 867 ms
- **rival fp-news**: blank 5 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-notifications**: blank 29 frames, first at +0 ms
- **rival fp-room**: blank 33 frames, first at +0 ms
- **rival fp-room-back**: blank 3 frames, first at -100 ms
- **rival fp-wardrobe**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-hadith**: blank 20 frames, first at +0 ms; slow switch 667 ms
- **rival fp-myhadiths**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-shop**: slow switch 3367 ms
- **rival rd-up-rival**: slow switch 867 ms
- **rival rd-hidden-read**: slow switch 533 ms
- **regress rg-moment**: blank 67 frames, first at +0 ms
- regress rg-moment-close: could not find ['Continue'] on screen
- **regress rg-mushaf**: blank 12 frames, first at +0 ms
- **regress rg-play**: slow switch 8000 ms
- **regress rg-history-page**: blank 11 frames, first at +767 ms
- **regress rg-moment-away-route**: slow switch 3267 ms
- regress rg-moment-away-close: could not find ['Continue'] on screen
- **regress rg-trim-me**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **regress rg-quests-time-left**: FAIL, no "HOURS" on Goals

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| rival | rv-player | hook qa:play | 6x | 0 | 2633 | 2833 |  / 2281 | ⚠ slow switch 2633 ms |
| rival | rv-goals | route #/goals | 6x | 0 | 267 | 1067 | 296 / 107 | ok |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-open | tap  | 6x | 0 | 867 | 867 | 3420 / 1347 | ⚠ slow switch 867 ms |
| rival | rv-page-no-bars | check | | | | | | ok: rival page: no player bar, no tab bar |
| rival | rv-back | key KEYCODE_BACK | 6x | 0 | 167 | 700 | 1639 /  | ok |
| rival | rv-back-to-goals | check | | | | | | ok: rival page + Back -> #/goals |
| rival | fp-news | route #/news | 6x | 0 | 0 | 633 | 1175 / 671 | ⚠ blank 5 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 867 | 362 / 90 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | 133 | 1333 | 2499 / 2294 | ⚠ blank 29 frames, first at +0 ms |
| rival | fp-notifications-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 0 | 633 | 724 / 149 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | 0 | 0 | 1403 / 967 | ⚠ blank 33 frames, first at +0 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 1000 | 516 / 86 | ⚠ blank 3 frames, first at -100 ms |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 267 | 500 | 1081 / 477 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 800 | 617 / 122 | ok |
| rival | fp-hadith | route #/hadith/64703 | 6x | 0 | 667 | 967 | 1096 / 528 | ⚠ blank 20 frames, first at +0 ms; slow switch 667 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 | 590 / 110 | ok |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 233 | 400 | 1255 / 362 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 0 | 833 | 335 / 92 | ok |
| rival | fp-shop | route sheet:shop | 6x | 0 | 3367 | 3433 | 9187 / 3338 | ⚠ slow switch 3367 ms |
| rival | fp-shop-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 1133 | 2609 /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 467 | 533 | 776 / 121 | ok |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 0 | 367 | 2264 /  | ok |
| rival | rd-up-read | route #/s/1 | 6x | 0 | 367 | 1600 |  / 1237 | ok |
| rival | rd-up-rival | hook sheet:duel | 6x | 0 | 867 | 1600 | 889 / 156 | ⚠ slow switch 867 ms |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-rival-back | key KEYCODE_BACK | 6x | 0 | 67 | 67 |  /  | ok |
| rival | rd-up-shop | hook sheet:shop | 6x | 0 | 267 | 367 | 282 / 109 | ok |
| rival | rd-up-shop-clean | check | | | | | | ok: shop over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  /  | ok |
| rival | rd-hidden-read | route #/s/1 | 6x | 0 | 533 | 1567 |  / 483 | ⚠ slow switch 533 ms |
| rival | rd-hidden-rival | hook sheet:duel | 6x | 0 | 500 | 1200 | 795 / 150 | ok |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-hidden-shop | hook sheet:shop | 6x | 0 | 0 | 0 | 738 / 135 | ok |
| rival | rd-hidden-shop-clean | check | | | | | | ok: shop over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| regress | rg-goals | route #/goals | 6x | 0 | 0 | 633 | 2803 / 52 | ok |
| regress | rg-moment | hook moment:streak | 6x | 0 | 0 | 5433 | 8795 / 2824 | ⚠ blank 67 frames, first at +0 ms |
| regress | rg-back-during-moment | check | | | | | | ok: Goals + streak moment + back -> #/goals |
| regress | rg-moment-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-me | route #/me | 6x | 0 | 0 | 333 | 691 / 136 | ok |
| regress | rg-mushaf | route #/s/2 | 6x | 0 | 0 | 1667 |  / 688 | ⚠ blank 12 frames, first at +0 ms |
| regress | rg-mushaf-not-blank-after-resume | check | | | | | | ok: page contrast 40.3 before, 40.3 after home + back to the app |
| regress | rg-play | hook qa:play | 6x | 0 | 8000 | 233 |  / 521 | ⚠ slow switch 8000 ms |
| regress | rg-history-page | route #/s/50 | 6x | 0 | 367 | 5800 |  / 3334 | ⚠ blank 11 frames, first at +767 ms |
| regress | rg-history-page-stays | check | | | | | | ok: opened Qaf while 2:1 plays, after 12 s -> #/s/50/1 |
| regress | rg-learn-with-player | tap  | 6x | 0 | 0 | 867 | 694 / 181 | ok |
| regress | rg-moment-away | hook moment:medal | 6x | 0 | 267 | 3033 |  / 2112 | ok |
| regress | rg-moment-away-route | route #/ranks | 6x | 0 | 3267 | 3667 | 1004 / 89 | ⚠ slow switch 3267 ms |
| regress | rg-moment-away-close | not found on screen: Continue | | | | | | ⚠ |
| regress | rg-trim-goals | tap  | 6x | 0 | 0 | 267 | 1501 / 172 | ok |
| regress | rg-trim-goals-repaints | check | | | | | | ok: after trim memory + back: goals page contrast 63.2 |
| regress | rg-trim-me | tap  | 6x | 0 | 0 | 467 | 1506 / 147 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| regress | rg-trim-me-repaints | check | | | | | | ok: after trim memory + back: me page contrast 44.9 |
| regress | rg-trim-ranks | tap  | 6x | 0 | 0 | 0 | 1049 / 23 | ok |
| regress | rg-trim-ranks-repaints | check | | | | | | ok: after trim memory + back: ranks page contrast 60.2 |
| regress | rg-trim-learn | tap  | 6x | 0 | None | 0 | 914 / 5 | ok |
| regress | rg-trim-learn-repaints | check | | | | | | ok: after trim memory + back: learn page contrast 51.3 |
| regress | rg-ranks-offline-kept | check | | | | | | ok: offline flag change -> outbox {"who":"11111111-1111-4111-8111-111111111111","q":[{"key":"set:flag","fn":"rank_set_flag","args":{"code":"LB"},"at":1797 |
| regress | rg-ranks-offline-sent | check | | | | | | ok: 25 s after the connection came back -> outbox (empty) |
| regress | rg-quests | route #/goals | 6x | 0 | 0 | 0 | 1029 / 118 | ok |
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
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:41
cut 32px: Al-Baqara · 2:42
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:45
cut 32px: Al-Baqara · 2:46
cut 32px: Al-Baqara · 2:47
cut 32px: Al-Baqara · 2:48
cut 32px: Al-Baqara · 2:49
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:57
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:61
cut 32px: Al-Baqara · 2:66
cut 32px: Al-Baqara · 2:67
cut 32px: Al-Baqara · 2:68
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:74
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
