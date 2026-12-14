# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (31)

- **shop me-open-2**: blank 104 frames, first at +4267 ms; slow first reaction 1100 ms; slow switch 1833 ms
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-open-hook**: slow switch 19400 ms
- **news news-open**: blank 6 frames, first at +667 ms; dark flash at +667 ms
- **news notifications-open**: blank 30 frames, first at +1033 ms; slow switch 767 ms
- **news notifications-back**: slow switch 633 ms
- **news notifications-cold**: blank 62 frames, first at +700 ms; slow switch 1633 ms
- **news news-cold**: blank 9 frames, first at +233 ms; slow switch 533 ms
- **back back-sheet-open**: slow switch 567 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 29 frames, first at +0 ms
- **back back-from-me-open**: slow switch 1967 ms
- **back back-from-learn**: blank 10 frames, first at +0 ms
- **back back-from-goals-open**: slow switch 1867 ms
- **back back-switch-goals**: slow switch 1867 ms
- **back back-after-switches**: blank 8 frames, first at +0 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **rival rv-player**: slow switch 16467 ms
- **rival rv-open**: slow switch 900 ms
- **rival fp-room**: blank 20 frames, first at +0 ms
- **rival fp-wardrobe**: blank 3 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-hadith**: blank 11 frames, first at +0 ms
- **rival fp-myhadiths**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-shop-no-bars**: FAIL, no player bar, TAB BAR over the page (7948 lit px)
- **rival fp-duel-hook**: slow switch 767 ms
- **rival rd-up-rival**: slow switch 1067 ms
- **rival rd-up-shop**: slow switch 3233 ms
- **rival rd-up-shop-clean**: FAIL, shop over Read (bars up): no reader bar, no player bar, TAB BAR
- **rival rd-hidden-read**: slow switch 567 ms
- **rival rd-hidden-shop-clean**: FAIL, shop over Read (bars hidden): no reader bar, no player bar, TAB BAR

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| shop | me-open-2 | tap  | 6x | 1100 | 1833 | 4267 | 4482 / 3885 | ⚠ blank 104 frames, first at +4267 ms; slow first reaction 1100 ms; slow switch 1833 ms |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 19400 | 0 | 24360 / 880 | ⚠ slow switch 19400 ms |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5667 | 18146 /  | ok |
| shop | shop-back-button | tap  | 6x | 0 | 0 | 0 |  / 1 | ok |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | None | 0 | 26154 / 24727 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| news | news-open | route #/news | 6x | 0 | 0 | 1567 | 1896 / 972 | ⚠ blank 6 frames, first at +667 ms; dark flash at +667 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 767 | 2600 | 2389 / 2166 | ⚠ blank 30 frames, first at +1033 ms; slow switch 767 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 633 | 633 | 715 / 231 | ⚠ slow switch 633 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 1633 | 3333 | 973 / 436 | ⚠ blank 62 frames, first at +700 ms; slow switch 1633 ms |
| news | news-cold | route #/news | 6x | 0 | 533 | 533 | 1409 / 777 | ⚠ blank 9 frames, first at +233 ms; slow switch 533 ms |
| back | back-goals | tap  | 6x | 0 | 0 | 2133 |  /  | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 567 | 567 | 2738 / 469 | ⚠ slow switch 567 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2150 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 1314 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1500 | 2040 / 1341 | ⚠ blank 29 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2208 / 97 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1265 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1467 |  / 588 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1967 | 3633 | 1261 / 227 | ⚠ slow switch 1967 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1000 |  / 580 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 100 | 2400 | 1609 / 147 | ok |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 321 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1867 | 2267 | 1093 / 145 | ⚠ slow switch 1867 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 689 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1867 | 2300 | 1467 / 92 | ⚠ slow switch 1867 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1263 / 186 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1529 / 88 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1581 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1646 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1733 | 2128 / 1 | ⚠ blank 8 frames, first at +0 ms |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{9177fea u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{563e666 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| rival | rv-player | hook qa:play | 6x | 0 | 16467 | 0 |  / 1604 | ⚠ slow switch 16467 ms |
| rival | rv-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 367 | 767 | 839 / 137 | ok |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-open | tap  | 6x | 0 | 900 | 900 | 3906 / 691 | ⚠ slow switch 900 ms |
| rival | rv-page-no-bars | check | | | | | | ok: rival page: no player bar, no tab bar |
| rival | rv-back | key KEYCODE_BACK | 6x | 0 | 0 | 1033 | 2649 /  | ok |
| rival | rv-back-to-goals | check | | | | | | ok: rival page + Back -> #/goals |
| rival | fp-news | route #/news | 6x | 0 | 0 | 0 | 1416 / 611 | ok |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 1200 | 586 / 196 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | 0 | 433 | 676 / 452 | ok |
| rival | fp-notifications-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 0 | 1300 | 493 / 183 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | 0 | 0 | 1452 / 507 | ⚠ blank 20 frames, first at +0 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 1100 | 877 / 185 | ok |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 0 | 500 | 1615 / 498 | ⚠ blank 3 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 1000 | 592 / 159 | ok |
| rival | fp-hadith | route #/hadith/11288 | 6x | 0 | 0 | 567 | 1781 / 468 | ⚠ blank 11 frames, first at +0 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 | 865 / 195 | ok |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 0 | 500 | 1503 / 334 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-myhadiths-back | key KEYCODE_BACK | 6x | 0 | 0 | 1100 | 821 / 204 | ok |
| rival | fp-shop | route sheet:shop | 6x | 0 | 0 | 533 | 1668 / 524 | ok |
| rival | fp-shop-no-bars | check | | | | | | ⚠ FAIL: no player bar, TAB BAR over the page (7948 lit px) |
| rival | fp-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 1300 | 2672 /  | ok |
| rival | fp-duel-hook | route sheet:duel | 6x | 0 | 767 | 833 | 1103 / 296 | ⚠ slow switch 767 ms |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-back | key KEYCODE_BACK | 6x | 0 | 267 | 833 | 2914 /  | ok |
| rival | rd-up-read | route #/s/1 | 6x | 0 | 0 | 1667 |  / 1292 | ok |
| rival | rd-up-rival | hook sheet:duel | 6x | 0 | 1067 | 1867 | 1103 / 377 | ⚠ slow switch 1067 ms |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-rival-back | key KEYCODE_BACK | 6x | 0 | 100 | 100 |  /  | ok |
| rival | rd-up-shop | hook sheet:shop | 6x | 0 | 3233 | 3533 | 1191 / 266 | ⚠ slow switch 3233 ms |
| rival | rd-up-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars up): no reader bar, no player bar, TAB BAR |
| rival | rd-up-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 |  /  | ok |
| rival | rd-hidden-read | route #/s/1 | 6x | 0 | 567 | 1633 |  / 557 | ⚠ slow switch 567 ms |
| rival | rd-hidden-rival | hook sheet:duel | 6x | 0 | 367 | 800 | 807 / 176 | ok |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rd-hidden-shop | hook sheet:shop | 6x | 0 | 0 | 400 | 991 / 392 | ok |
| rival | rd-hidden-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars hidden): no reader bar, no player bar, TAB BAR |
| rival | rd-hidden-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:41
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-14 09:59:54.042, startTime: 12-14 09:59:54.049, endTime: 12-14 09:59:54.179, durationMs: 137, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
