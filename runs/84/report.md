# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (25)

- **rival rv-goals-has-bars**: FAIL, Goals itself shows its tab bar (0 lit px; the check's own sanity) and the player bar
- **rival rv-card**: FAIL, no "This week's rival" card found on Goals
- **rival fp-news**: slow switch 4100 ms
- **rival fp-news-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (1745 lit px)
- **rival fp-notifications-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (4222 lit px)
- **rival fp-notifications-back**: slow switch 3000 ms
- **rival fp-room-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (4222 lit px)
- **rival fp-wardrobe**: slow switch 1467 ms
- **rival fp-wardrobe-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (4222 lit px)
- **rival fp-hadith-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (4222 lit px)
- **rival fp-myhadiths-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (4222 lit px)
- **rival fp-myhadiths-back**: slow switch 3533 ms
- **rival fp-shop-no-bars**: FAIL, PLAYER BAR over the page, TAB BAR over the page (1738 lit px)
- **rival fp-duel-hook**: slow switch 1067 ms
- **momscroll ms-goals-chest-open**: blank 35 frames, first at +0 ms; slow switch 1167 ms
- **momscroll ms-goals-chest-show**: slow switch 1367 ms
- momscroll ms-goals-chest-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- momscroll ms-goals-medal-close: could not find ['Continue'] on screen
- **momscroll ms-goals-harvest-open**: nothing changed on screen
- momscroll ms-goals-harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **momscroll ms-me-chest-show**: slow switch 767 ms
- **momscroll ms-me-chest-taps**: slow first reaction 1467 ms
- momscroll ms-me-chest-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **momscroll ms-ranks-medal-open**: slow switch 3967 ms
- momscroll ms-ranks-medal-close: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| rival | rv-player | hook qa:play | 6x | 0 | None | 3467 |  / 6868 | ok |
| rival | rv-clear0-toast-0 | tap  | 6x | 0 | None | 0 |  /  | ok |
| rival | rv-goals | tap  | 6x | 0 | None | 1900 |  /  | ok |
| rival | rv-goals-has-bars | check | | | | | | ⚠ FAIL: Goals itself shows its tab bar (0 lit px; the check's own sanity) and the player bar |
| rival | rv-card | check | | | | | | ⚠ FAIL: no "This week's rival" card found on Goals |
| rival | fp-news | route #/news | 6x | 0 | 4100 | 4100 | 1486 / 1048 | ⚠ slow switch 4100 ms |
| rival | fp-news-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (1745 lit px) |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 100 | 3933 |  / 1575 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | None | 5900 | 6930 / 5338 | ok |
| rival | fp-notifications-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (4222 lit px) |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 3000 | 3200 |  / 1369 | ⚠ slow switch 3000 ms |
| rival | fp-room | route #/me/room | 6x | 0 | None | 400 | 2360 / 1547 | ok |
| rival | fp-room-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (4222 lit px) |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | None | 4033 |  / 1189 | ok |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 1467 | 2267 | 1670 / 976 | ⚠ slow switch 1467 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (4222 lit px) |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 3267 |  / 733 | ok |
| rival | fp-hadith | route #/hadith/5346 | 6x | 0 | None | 5267 | 4849 / 4443 | ok |
| rival | fp-hadith-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (4222 lit px) |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | None | 2867 |  / 724 | ok |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | None | 1533 | 1297 / 677 | ok |
| rival | fp-myhadiths-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (4222 lit px) |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 3533 | 3700 |  / 1213 | ⚠ slow switch 3533 ms |
| rival | fp-shop | route sheet:shop | 6x | 0 | 0 | 4133 | 3332 / 2488 | ok |
| rival | fp-shop-no-bars | check | | | | | | ⚠ FAIL: PLAYER BAR over the page, TAB BAR over the page (1738 lit px) |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 333 | 569 /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 1067 | 4167 | 1706 / 864 | ⚠ slow switch 1067 ms |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 100 | 100 |  /  | ok |
| momscroll | ms-goals-chest-open | route #/goals | 6x | 0 | 1167 | 1267 | 2060 / 1510 | ⚠ blank 35 frames, first at +0 ms; slow switch 1167 ms |
| momscroll | ms-goals-chest-show | hook moment:chest | 6x | 0 | 1367 | 5633 |  / 2797 | ⚠ slow switch 1367 ms |
| momscroll | ms-goals-chest-taps | tap  | 6x | 100 | None | 5800 | 10713 /  | ok |
| momscroll | ms-goals-chest-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| momscroll | ms-goals-medal-open | route #/goals | 6x | 0 | None | 5467 | 4566 /  | ok |
| momscroll | ms-goals-medal | hook moment:medal | 6x | 0 | 467 | 3367 | 7605 / 2597 | ok |
| momscroll | ms-goals-medal-close | not found on screen: Continue | | | | | | ⚠ |
| momscroll | ms-goals-harvest-open | route #/goals | 6x | None | None | 0 | 2110 /  | ⚠ nothing changed on screen |
| momscroll | ms-goals-harvest | hook qa:harvest | 6x | 0 | 367 | 467 | 5634 /  | ok |
| momscroll | ms-goals-harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| momscroll | ms-me-chest-open | route #/me | 6x | 0 | 0 | 233 | 7359 /  | ok |
| momscroll | ms-me-chest-show | hook moment:chest | 6x | 0 | 767 | 1533 |  / 3170 | ⚠ slow switch 767 ms |
| momscroll | ms-me-chest-taps | tap  | 6x | 1467 | None | 5633 |  /  | ⚠ slow first reaction 1467 ms |
| momscroll | ms-me-chest-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| momscroll | ms-ranks-medal-open | route #/ranks | 6x | 0 | 3967 | 3967 | 1469 / 951 | ⚠ slow switch 3967 ms |
| momscroll | ms-ranks-medal | hook moment:medal | 6x | 0 | 233 | 5933 | 5497 / 2611 | ok |
| momscroll | ms-ranks-medal-close | not found on screen: Continue | | | | | | ⚠ |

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
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
