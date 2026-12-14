# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (31)

- **rival rv-player**: slow switch 2667 ms
- **rival rv-open**: slow switch 900 ms
- **rival rv-back-to-goals**: FAIL, rival page + Back -> #/s/1/1
- **rival fp-news**: blank 5 frames, first at +1167 ms; slow switch 1000 ms
- **rival fp-news-back**: blank 11 frames, first at +400 ms
- **rival fp-notifications**: slow switch 933 ms
- **rival fp-room**: blank 7 frames, first at +1333 ms; slow switch 600 ms
- **rival fp-room-back**: blank 18 frames, first at +0 ms; slow switch 1833 ms
- **rival fp-wardrobe**: slow switch 1167 ms
- **rival fp-hadith**: blank 17 frames, first at +1533 ms; slow switch 567 ms
- **rival fp-hadith-back**: blank 12 frames, first at +567 ms
- **rival fp-myhadiths**: blank 9 frames, first at +667 ms; slow switch 533 ms
- **rival fp-shop**: slow switch 2567 ms
- **rival fp-shop-no-bars**: FAIL, no player bar, TAB BAR over the page (7948 lit px)
- **rival fp-duel-hook**: slow switch 1500 ms
- **rival rd-up-read**: slow switch 600 ms
- **rival rd-up-rival**: slow switch 1433 ms
- **rival rd-up-shop-clean**: FAIL, shop over Read (bars up): no reader bar, no player bar, TAB BAR
- **rival rd-hidden-shop-clean**: FAIL, shop over Read (bars hidden): no reader bar, no player bar, TAB BAR
- **duelq dq-goals-0-origin**: blank 29 frames, first at +133 ms; slow switch 1100 ms
- **duelq dq-goals-0-duel**: slow switch 833 ms
- **duelq dq-goals-1-duel**: slow switch 667 ms
- **duelq dq-read-0-duel**: slow switch 600 ms
- **duelq dq-read-1-origin**: recording unreadable
- **duelq dq-read-2-origin**: nothing changed on screen
- **duelq dq-read-2-duel**: slow switch 1100 ms
- **devoted dv-me**: blank 28 frames, first at +2000 ms; slow switch 1833 ms
- **devoted dv-open**: blank 13 frames, first at +49067 ms; slow switch 49067 ms
- **devoted dv-step-1-continue**: slow switch 1633 ms
- **devoted dv-settings**: blank 9 frames, first at +0 ms
- **devoted dv-settings-back**: blank 6 frames, first at +400 ms; dark flash at +400 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| rival | rv-player | hook qa:play | 6x | 0 | 2667 | 2667 |  / 3625 | ⚠ slow switch 2667 ms |
| rival | rv-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 433 | 1267 | 831 / 164 | ok |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-open | tap  | 6x | 0 | 900 | 1433 | 3586 / 867 | ⚠ slow switch 900 ms |
| rival | rv-page-no-bars | check | | | | | | ok: rival page: no player bar, no tab bar |
| rival | rv-back | key KEYCODE_BACK | 6x | 0 | None | 1333 |  / 45 | ok |
| rival | rv-back-to-goals | check | | | | | | ⚠ FAIL: rival page + Back -> #/s/1/1 |
| rival | fp-news | route #/news | 6x | 0 | 1000 | 1667 | 1225 / 324 | ⚠ blank 5 frames, first at +1167 ms; slow switch 1000 ms |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 2200 |  / 969 | ⚠ blank 11 frames, first at +400 ms |
| rival | fp-notifications | route #/notifications | 6x | 0 | 933 | 2000 | 1636 / 1294 | ⚠ slow switch 933 ms |
| rival | fp-notifications-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 200 | 1400 |  / 352 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | 600 | 1333 | 1260 / 457 | ⚠ blank 7 frames, first at +1333 ms; slow switch 600 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 1833 | 1833 |  / 732 | ⚠ blank 18 frames, first at +0 ms; slow switch 1833 ms |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 1167 | 1300 | 768 / 168 | ⚠ slow switch 1167 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 2200 |  / 1123 | ok |
| rival | fp-hadith | route #/hadith/5350 | 6x | 0 | 567 | 2233 | 1408 / 550 | ⚠ blank 17 frames, first at +1533 ms; slow switch 567 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 233 | 3133 |  / 1200 | ⚠ blank 12 frames, first at +567 ms |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 533 | 1067 | 551 / 250 | ⚠ blank 9 frames, first at +667 ms; slow switch 533 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 300 | 2267 |  / 1099 | ok |
| rival | fp-shop | route sheet:shop | 6x | 0 | 2567 | 3267 | 3696 / 1963 | ⚠ slow switch 2567 ms |
| rival | fp-shop-no-bars | check | | | | | | ⚠ FAIL: no player bar, TAB BAR over the page (7948 lit px) |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 |  /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 1500 | 2100 | 1658 / 407 | ⚠ slow switch 1500 ms |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 0 | 533 | 2773 /  | ok |
| rival | rd-up-read | route #/s/1 | 6x | 0 | 600 | 1600 |  / 744 | ⚠ slow switch 600 ms |
| rival | rd-up-rival | hook sheet:duel | 6x | 0 | 1433 | 2033 | 1617 / 410 | ⚠ slow switch 1433 ms |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-rival-back | key KEYCODE_BACK | 6x | 0 | 200 | 367 | 2172 /  | ok |
| rival | rd-up-shop | hook sheet:shop | 6x | 0 | 300 | 1133 | 1161 / 414 | ok |
| rival | rd-up-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars up): no reader bar, no player bar, TAB BAR |
| rival | rd-up-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 800 |  /  | ok |
| rival | rd-hidden-read | route #/s/1 | 6x | 0 | None | 1033 |  / 551 | ok |
| rival | rd-hidden-rival | hook sheet:duel | 6x | 0 | 500 | 1067 | 1103 / 262 | ok |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-back | key KEYCODE_BACK | 6x | 0 | 333 | 333 |  /  | ok |
| rival | rd-hidden-shop | hook sheet:shop | 6x | 0 | 0 | 267 | 1018 / 326 | ok |
| rival | rd-hidden-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars hidden): no reader bar, no player bar, TAB BAR |
| rival | rd-hidden-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| duelq | dq-goals-0-origin | route #/goals | 6x | 0 | 1100 | 1100 | 1690 / 417 | ⚠ blank 29 frames, first at +133 ms; slow switch 1100 ms |
| duelq | dq-goals-0-duel | hook sheet:duel | 6x | 0 | 833 | 833 | 2707 / 918 | ⚠ slow switch 833 ms |
| duelq | dq-goals-pages | tap  | 6x | 0 | 0 | 1733 | 3040 / 1980 | ok |
| duelq | dq-goals-pages-goes | check | | | | | | ok: #/goals -> duel -> "pages" (pages) -> #/s/1/1 [Mushaf.paper Mushaf.fonts Mushaf.draw Mushaf.draw Mushaf.arm Mushaf.draw] |
| duelq | dq-goals-1-origin | route #/goals | 6x | 0 | 0 | 0 | 538 / 67 | ok |
| duelq | dq-goals-1-duel | hook sheet:duel | 6x | 0 | 667 | 767 | 1022 / 183 | ⚠ slow switch 667 ms |
| duelq | dq-goals-listen | tap  | 6x | 0 | 0 | 3133 | 4032 / 1428 | ok |
| duelq | dq-goals-listen-goes | check | | | | | | ok: #/goals -> duel -> "Listen" (listen) -> #/s/1/1 [NativeUi.show Stage.barState NativeUi.hide Mushaf.arm NativeUi.update NativeUi.move] |
| duelq | dq-goals-2-origin | route #/goals | 6x | 0 | 0 | 0 | 660 / 119 | ok |
| duelq | dq-goals-2-duel | hook sheet:duel | 6x | 0 | 0 | 100 | 1687 / 131 | ok |
| duelq | dq-goals-lessons | tap  | 6x | 0 | 0 | 533 | 4773 / 1113 | ok |
| duelq | dq-goals-lessons-goes | check | | | | | | ok: #/goals -> duel -> "lessons" (lessons) -> #/learn [Stage.move Stage.parts Stage.parts Stage.track Stage.act Stage.parts] |
| duelq | dq-goals-3-origin | route #/goals | 6x | 0 | 0 | 0 | 1354 / 251 | ok |
| duelq | dq-goals-3-duel | hook sheet:duel | 6x | 0 | 0 | 0 | 1954 / 362 | ok |
| duelq | dq-read-0-origin | route #/s/1/1 | 6x | 0 | 133 | 500 |  / 420 | ok |
| duelq | dq-read-0-duel | hook sheet:duel | 6x | 0 | 600 | 733 | 650 / 347 | ⚠ slow switch 600 ms |
| duelq | dq-read-pages | tap  | 6x | 0 | 0 | 2800 | 2193 /  | ok |
| duelq | dq-read-pages-goes | check | | | | | | ok: #/s/1/1 -> duel -> "pages" (pages) -> #/s/1/1 [Mushaf.arm NativeUi.update NativeUi.move Mushaf.paper Mushaf.paper Mushaf.draw] |
| duelq | dq-read-1-origin | route #/s/1/1 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| duelq | dq-read-1-duel | hook sheet:duel | 6x | 0 | 467 | 933 | 570 / 392 | ok |
| duelq | dq-read-listen | tap  | 6x | 0 | 0 | 5533 |  / 3122 | ok |
| duelq | dq-read-listen-goes | check | | | | | | ok: #/s/1/1 -> duel -> "Listen" (listen) -> #/s/1/1 [PlaybackService.show NativeUi.update Mushaf.arm Mushaf.arm Mushaf.arm Mushaf.arm] |
| duelq | dq-read-2-origin | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| duelq | dq-read-2-duel | hook sheet:duel | 6x | 0 | 1100 | 1933 | 1260 / 530 | ⚠ slow switch 1100 ms |
| devoted | dv-me | tap  | 6x | 0 | 1833 | 4267 | 1528 / 1101 | ⚠ blank 28 frames, first at +2000 ms; slow switch 1833 ms |
| devoted | dv-open | route #/me/devoted | 6x | 0 | 49067 | 0 | 13236 /  | ⚠ blank 13 frames, first at +49067 ms; slow switch 49067 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 6x | 0 | 1633 | 1633 | 3466 /  | ⚠ slow switch 1633 ms |
| devoted | dv-step-2-continue | tap  | 6x | 0 | None | 1000 | 1489 /  | ok |
| devoted | dv-step-3-continue | tap  | 6x | 0 | None | 4267 | 2890 /  | ok |
| devoted | dv-step-4-continue | tap  | 6x | 0 | None | 467 | 1326 /  | ok |
| devoted | dv-step-5-continue | tap  | 6x | 0 | None | 333 | 1366 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 | 846 / 202 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 6x | 0 | 0 | 633 | 1784 / 818 | ⚠ blank 9 frames, first at +0 ms |
| devoted | dv-settings-tap | tap  | 6x | 0 | 0 | 467 | 1689 / 1084 | ok |
| devoted | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devoted | dv-settings-back | key KEYCODE_BACK | 6x | 0 | 400 | 733 | 1794 / 1 | ⚠ blank 6 frames, first at +400 ms; dark flash at +400 ms |
| devoted | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
rival/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
rival/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
duelq/rd-hidden-shop-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
duelq/rd-hidden-shop-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-open: [error] Object
devoted/dv-settings-tap: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 184px: The Forty Hadith of An-Nawawi · Part 1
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
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:45
cut 32px: Al-Baqara · 2:48
cut 32px: Al-Baqara · 2:49
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:50
cut 32px: Al-Baqara · 2:54
cut 32px: Al-Baqara · 2:55
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 46px: Jumada al-Akhirah
cut 46px: Rabi’ al-Awwal
cut 78px: Al-Baqara · 2:1 · loading…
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
