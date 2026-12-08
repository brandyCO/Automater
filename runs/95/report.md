# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (18)

- **rival rv-open**: slow switch 667 ms
- **rival fp-news**: blank 10 frames, first at +0 ms
- **rival fp-notifications**: blank 13 frames, first at +0 ms
- **rival fp-room**: blank 126 frames, first at +467 ms; dark flash at +0 ms
- **rival fp-room-back**: blank 13 frames, first at -100 ms
- **rival fp-wardrobe**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-hadith**: blank 12 frames, first at +0 ms
- **rival fp-myhadiths**: blank 7 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-shop**: slow switch 2867 ms
- **momscroll ms-goals-chest-open**: blank 7 frames, first at +267 ms
- **momscroll ms-goals-chest-show**: slow switch 633 ms
- momscroll ms-goals-chest-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- momscroll ms-goals-chest-continue-btn: could not find ['Continue'] on screen
- momscroll ms-goals-medal-close: could not find ['Continue'] on screen
- momscroll ms-goals-harvest-continue: could not find ['Alhamdulillah', 'Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **momscroll ms-me-chest-show**: slow switch 767 ms
- **momscroll ms-ranks-medal**: slow switch 1800 ms
- momscroll ms-ranks-medal-close: could not find ['Continue'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| rival | rv-player | hook qa:play | 6x | 0 | None | 633 |  / 1965 | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 333 | 600 | 827 / 87 | ok |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-open | tap  | 6x | 0 | 667 | 1067 | 2506 / 1711 | ⚠ slow switch 667 ms |
| rival | rv-page-no-bars | check | | | | | | ok: rival page: no player bar, no tab bar |
| rival | rv-back | key KEYCODE_BACK | 6x | 0 | 0 | 567 | 1464 /  | ok |
| rival | rv-back-to-goals | check | | | | | | ok: rival page + Back -> #/goals |
| rival | fp-news | route #/news | 6x | 0 | 0 | 667 | 1050 / 825 | ⚠ blank 10 frames, first at +0 ms |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 800 | 544 / 121 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | 0 | 933 | 1920 / 1812 | ⚠ blank 13 frames, first at +0 ms |
| rival | fp-notifications-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 333 | 1000 | 651 / 141 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | 467 | 467 | 365 / 496 | ⚠ blank 126 frames, first at +467 ms; dark flash at +0 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 333 | 967 | 402 / 129 | ⚠ blank 13 frames, first at -100 ms |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 0 | 600 | 852 / 661 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 233 | 1033 | 485 / 158 | ok |
| rival | fp-hadith | route #/hadith/10841 | 6x | 0 | 0 | 733 | 1113 / 923 | ⚠ blank 12 frames, first at +0 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 233 | 1100 | 404 / 152 | ok |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 0 | 533 | 929 / 603 | ⚠ blank 7 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 300 | 1133 | 685 / 136 | ok |
| rival | fp-shop | route sheet:shop | 6x | 0 | 2867 | 2933 | 2028 / 2457 | ⚠ slow switch 2867 ms |
| rival | fp-shop-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 1133 | 4189 /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 267 | 600 | 630 / 474 | ok |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 0 | 433 | 1659 /  | ok |
| rival | rd-up-read | route #/s/1 | 6x | 0 | 0 | 1367 |  / 686 | ok |
| rival | rd-up-rival | hook sheet:duel | 6x | 0 | 400 | 967 | 567 / 135 | ok |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-rival-back | key KEYCODE_BACK | 6x | 0 | 67 | 67 | 1164 /  | ok |
| rival | rd-up-shop | hook sheet:shop | 6x | 0 | 0 | 233 | 458 / 108 | ok |
| rival | rd-up-shop-clean | check | | | | | | ok: shop over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-hidden-read | route #/s/1 | 6x | 0 | None | 1067 |  / 509 | ok |
| rival | rd-hidden-rival | hook sheet:duel | 6x | 0 | 367 | 733 | 775 / 154 | ok |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-back | key KEYCODE_BACK | 6x | 0 | 133 | 133 |  /  | ok |
| rival | rd-hidden-shop | hook sheet:shop | 6x | 0 | 0 | 67 | 665 / 109 | ok |
| rival | rd-hidden-shop-clean | check | | | | | | ok: shop over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 366 /  | ok |
| momscroll | ms-goals-chest-open | route #/goals | 6x | 0 | 500 | 767 | 541 / 57 | ⚠ blank 7 frames, first at +267 ms |
| momscroll | ms-goals-chest-show | hook moment:chest | 6x | 0 | 633 | 2533 |  / 2160 | ⚠ slow switch 633 ms |
| momscroll | ms-goals-chest-taps | tap  | 6x | 0 | None | 5733 | 16740 /  | ok |
| momscroll | ms-goals-chest-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momscroll | ms-goals-chest-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momscroll | ms-goals-medal-open | route #/goals | 6x | 0 | None | 0 |  /  | ok |
| momscroll | ms-goals-medal | hook moment:medal | 6x | 0 | 0 | 5900 | 5735 / 2069 | ok |
| momscroll | ms-goals-medal-close | not found on screen: Continue | | | | | | ⚠ |
| momscroll | ms-goals-harvest-open | route #/goals | 6x | 0 | 0 | 5833 | 10892 /  | ok |
| momscroll | ms-goals-harvest | hook qa:harvest | 6x | 0 | 33 | 33 | 2780 / 2249 | ok |
| momscroll | ms-goals-harvest-continue | not found on screen: Alhamdulillah, Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| momscroll | ms-me-chest-open | route #/me | 6x | 0 | 0 | 133 | 1363 / 622 | ok |
| momscroll | ms-me-chest-show | hook moment:chest | 6x | 0 | 767 | 5467 |  / 1915 | ⚠ slow switch 767 ms |
| momscroll | ms-me-chest-taps | tap  | 6x | 33 | None | 5667 |  /  | ok |
| momscroll | ms-me-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| momscroll | ms-ranks-medal-open | route #/ranks | 6x | 0 | 0 | 200 | 976 / 466 | ok |
| momscroll | ms-ranks-medal | hook moment:medal | 6x | 0 | 1800 | 5867 | 8823 / 2250 | ⚠ slow switch 1800 ms |
| momscroll | ms-ranks-medal-close | not found on screen: Continue | | | | | | ⚠ |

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
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:36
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
