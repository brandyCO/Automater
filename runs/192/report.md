# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **back back-goals**: blank 13 frames, first at +4567 ms; slow first reaction 700 ms; slow switch 1767 ms
- **back back-sheet-open**: slow switch 4533 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 25 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-ranks**: blank 10 frames, first at +0 ms
- **back back-from-learn**: blank 11 frames, first at +0 ms
- **back back-from-goals-open**: slow switch 2033 ms
- **back back-switch-goals**: slow switch 1900 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **rival rv-player**: slow switch 2167 ms
- **rival rv-goals**: slow switch 567 ms
- **rival rv-open**: slow switch 533 ms
- **rival fp-news**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **rival fp-notifications**: blank 22 frames, first at +0 ms; slow switch 733 ms
- **rival fp-notifications-no-bars**: FAIL, no player bar, TAB BAR over the page (13096 lit px)
- **rival fp-room**: blank 22 frames, first at +0 ms
- **rival fp-room-back**: blank 3 frames, first at -100 ms
- **rival fp-wardrobe**: blank 20 frames, first at +0 ms; slow switch 667 ms
- **rival fp-hadith**: blank 15 frames, first at +0 ms
- **rival fp-myhadiths**: blank 9 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| back | back-goals | tap  | 6x | 700 | 1767 | 5000 | 1369 / 649 | ⚠ blank 13 frames, first at +4567 ms; slow first reaction 700 ms; slow switch 1767 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 4533 | 4533 | 29784 /  | ⚠ slow switch 4533 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 100 | 100 | 16086 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 14127 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1433 | 2113 / 1184 | ⚠ blank 25 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2299 / 186 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 1135 / 36 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 1767 |  / 261 | ⚠ blank 10 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 67 | 2733 | 859 / 85 | ok |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1600 |  / 495 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 100 | 2200 | 689 / 120 | ok |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1833 |  / 79 | ⚠ blank 11 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2033 | 2100 | 750 / 127 | ⚠ slow switch 2033 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 700 |  / 386 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1900 | 2267 | 764 / 128 | ⚠ slow switch 1900 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1452 / 1 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1714 / 46 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1201 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1664 / 53 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1267 |  / 142 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{64b2652 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{7de788d u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| rival | rv-player | hook qa:play | 6x | 0 | 2167 | 2167 |  / 3058 | ⚠ slow switch 2167 ms |
| rival | rv-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 567 | 1700 | 1065 / 216 | ⚠ slow switch 567 ms |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-open | tap  | 6x | 0 | 533 | 633 | 1742 / 357 | ⚠ slow switch 533 ms |
| rival | rv-page-no-bars | check | | | | | | ok: rival page: no player bar, no tab bar |
| rival | rv-back | key KEYCODE_BACK | 6x | 0 | 100 | 100 | 1002 / 195 | ok |
| rival | rv-back-to-goals | check | | | | | | ok: rival page + Back -> #/goals |
| rival | fp-news | route #/news | 6x | 0 | 200 | 1000 | 1531 / 814 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| rival | fp-news-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-news-back | key KEYCODE_BACK | 6x | 0 | 300 | 1600 | 553 / 200 | ok |
| rival | fp-notifications | route #/notifications | 6x | 0 | 733 | 1300 | 2380 / 1963 | ⚠ blank 22 frames, first at +0 ms; slow switch 733 ms |
| rival | fp-notifications-no-bars | check | | | | | | ⚠ FAIL: no player bar, TAB BAR over the page (13096 lit px) |
| rival | fp-notifications-back | key KEYCODE_BACK | 6x | 0 | 0 | 1333 | 582 / 229 | ok |
| rival | fp-room | route #/me/room | 6x | 0 | None | 0 | 1240 / 552 | ⚠ blank 22 frames, first at +0 ms |
| rival | fp-room-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-room-back | key KEYCODE_BACK | 6x | 0 | 0 | 1067 | 230 / 163 | ⚠ blank 3 frames, first at -100 ms |
| rival | fp-wardrobe | route #/me/wardrobe | 6x | 0 | 667 | 1200 | 1198 / 993 | ⚠ blank 20 frames, first at +0 ms; slow switch 667 ms |
| rival | fp-wardrobe-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 1167 | 680 / 106 | ok |
| rival | fp-hadith | route #/hadith/6268 | 6x | 0 | 500 | 833 | 1556 / 879 | ⚠ blank 15 frames, first at +0 ms |
| rival | fp-hadith-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-hadith-back | key KEYCODE_BACK | 6x | 0 | 0 | 1167 | 389 / 120 | ok |
| rival | fp-myhadiths | route #/hadith | 6x | 0 | 300 | 367 | 1359 / 421 | ⚠ blank 9 frames, first at +0 ms |
| rival | fp-myhadiths-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-shop-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | fp-duel-hook-no-bars | check | | | | | | ok: no player bar, no tab bar |
| rival | rd-up-rival-clean | check | | | | | | ok: rival over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-up-shop-clean | check | | | | | | ok: shop over Read (bars up): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-rival-clean | check | | | | | | ok: rival over Read (bars hidden): no reader bar, no player bar, no tab bar |
| rival | rd-hidden-shop-clean | check | | | | | | ok: shop over Read (bars hidden): no reader bar, no player bar, no tab bar |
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
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:29
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:30
cut 32px: Al-Baqara · 2:31
cut 32px: Al-Baqara · 2:32
cut 32px: Al-Baqara · 2:33
cut 32px: Al-Baqara · 2:34
cut 32px: Al-Baqara · 2:35
cut 32px: Al-Baqara · 2:36
cut 32px: Al-Baqara · 2:37
cut 32px: Al-Baqara · 2:38
cut 32px: Al-Baqara · 2:39
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:40
cut 32px: Al-Baqara · 2:41
cut 32px: Al-Baqara · 2:42
cut 32px: Al-Baqara · 2:43
cut 32px: Al-Baqara · 2:44
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:50
cut 32px: Al-Baqara · 2:51
cut 32px: Al-Baqara · 2:52
cut 32px: Al-Baqara · 2:53
cut 32px: Al-Baqara · 2:54
cut 32px: Al-Baqara · 2:55
cut 32px: Al-Baqara · 2:56
cut 32px: Al-Baqara · 2:57
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
