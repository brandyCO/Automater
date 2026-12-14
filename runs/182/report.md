# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (31)

- **cold cold-start-1**: blank 299 frames, first at +0 ms
- **cold cold-start-2**: blank 287 frames, first at +0 ms
- **cold cold-tab-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-cold-tab-goals.jpg)
- **cold cold-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-cold-tab-learn.jpg)
- **cold cold-tab-ranks**: slow switch 4500 ms
- **cold cold-tab-me**: slow first reaction 267 ms
- **cold cold-tab-read**: slow first reaction 1133 ms
- **cold warm-tab-goals**: slow switch 2400 ms
- **cold warm-tab-read**: slow first reaction 1300 ms
- **goals goals-open**: slow switch 2633 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **back back-goals**: nothing changed on screen
- **back back-sheet-close**: slow switch 567 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 27 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-me-open**: slow switch 2167 ms
- **back back-from-goals-open**: slow switch 1867 ms
- **back back-switch-goals**: slow switch 2100 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **rival rv-player**: slow switch 2533 ms
- **rival rv-page-no-bars**: FAIL, rival page: no player bar, TAB BAR over it (4235 lit px)
- **rival fp-shop-no-bars**: FAIL, no player bar, TAB BAR over the page (4235 lit px)
- **rival fp-duel-hook-no-bars**: FAIL, no player bar, TAB BAR over the page (4235 lit px)
- **rival rd-up-rival-clean**: FAIL, rival over Read (bars up): no reader bar, no player bar, TAB BAR
- **rival rd-up-shop-clean**: FAIL, shop over Read (bars up): no reader bar, no player bar, TAB BAR
- **rival rd-hidden-rival-clean**: FAIL, rival over Read (bars hidden): no reader bar, no player bar, TAB BAR
- **rival rd-hidden-shop-clean**: FAIL, shop over Read (bars hidden): no reader bar, no player bar, TAB BAR
- **budget budget-screen-cold-tab-ranks**: FAIL, 221 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-goals**: FAIL, 222 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 100 |  /  | ⚠ blank 299 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 167 |  /  | ⚠ blank 287 frames, first at +0 ms |
| cold | cold-tab-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-cold-tab-goals.jpg) |
| cold | cold-tab-goals | tap  | 6x | 0 | 0 | 2400 |  / 45 | ok |
| cold | cold-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-cold-tab-learn.jpg) |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 500 |  / 71 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 4500 | 4500 | 2284 / 221 | ⚠ slow switch 4500 ms |
| cold | cold-tab-me | tap  | 6x | 267 | None | 1033 | 2192 / 1 | ⚠ slow first reaction 267 ms |
| cold | cold-tab-read | tap  | 6x | 1133 | None | 1267 | 1815 / 633 | ⚠ slow first reaction 1133 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2400 | 2633 | 981 / 222 | ⚠ slow switch 2400 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 2329 / 27 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1927 / 79 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 2188 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 1300 | None | 1400 |  / 630 | ⚠ slow first reaction 1300 ms |
| goals | goals-open | tap  | 6x | 0 | 2633 | 2767 | 1261 / 190 | ⚠ slow switch 2633 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1733 |  / 1537 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [Stage.barCheck NativeUi.update NativeUi.update NativeUi.update Stage.barCheck NativeUi.update Stage.barCheck NativeUi.update NativeUi.update Stage.barCheck Nati] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 604 / 150 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 0 | 1867 | 2822 / 433 | ok |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 567 | 700 | 4584 /  | ⚠ slow switch 567 ms |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 2211 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1367 | 1659 / 1033 | ⚠ blank 27 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2574 / 252 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | None | None | 0 | 1882 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 3033 |  / 469 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2167 | 2233 | 977 / 109 | ⚠ slow switch 2167 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1100 |  / 87 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 100 | 2300 | 1043 / 119 | ok |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 1333 |  / 282 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1867 | 2333 | 665 / 131 | ⚠ slow switch 1867 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1633 |  / 79 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2100 | 2200 | 1054 / 102 | ⚠ slow switch 2100 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 2094 / 115 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 0 | 1536 / 1 | ok |
| back | back-switch-learn | tap  | 6x | None | None | 0 | 1470 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1771 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 1500 |  / 649 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{51f08e8 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{c18a200 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{51f08e8 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity}
  mCurrentFocus=Window{bddbe5e u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| rival | rv-player | hook qa:play | 6x | 0 | 2533 | 2533 |  / 3601 | ⚠ slow switch 2533 ms |
| rival | rv-clear0-toast-0 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| rival | rv-goals | route #/goals | 6x | 0 | 400 | 400 | 971 / 119 | ok |
| rival | rv-goals-has-bars | check | | | | | | ok: Goals itself shows its tab bar (4235 lit px; the check's own sanity) and the player bar |
| rival | rv-page-no-bars | check | | | | | | ⚠ FAIL: rival page: no player bar, TAB BAR over it (4235 lit px) |
| rival | rv-back-to-goals | check | | | | | | ok: rival page + Back -> #/goals |
| rival | fp-shop-no-bars | check | | | | | | ⚠ FAIL: no player bar, TAB BAR over the page (4235 lit px) |
| rival | fp-duel-hook-no-bars | check | | | | | | ⚠ FAIL: no player bar, TAB BAR over the page (4235 lit px) |
| rival | rd-up-rival-clean | check | | | | | | ⚠ FAIL: rival over Read (bars up): no reader bar, no player bar, TAB BAR |
| rival | rd-up-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars up): no reader bar, no player bar, TAB BAR |
| rival | rd-hidden-rival-clean | check | | | | | | ⚠ FAIL: rival over Read (bars hidden): no reader bar, no player bar, TAB BAR |
| rival | rd-hidden-shop-clean | check | | | | | | ⚠ FAIL: shop over Read (bars hidden): no reader bar, no player bar, TAB BAR |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3862 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 71 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 221 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ⚠ FAIL: 222 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 27 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 79 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
cut 184px: The Forty Hadith of An-Nawawi · Part 1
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
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Al-Baqara · 2:8
cut 32px: Al-Baqara · 2:9
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-14 07:15:53.875, startTime: 12-14 07:15:53.958, endTime: 12-14 07:15:54.122, durationMs: 247, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:15:59.337, startTime: 12-14 07:15:59.359, endTime: 12-14 07:15:59.465, durationMs: 128, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:16:47.074, startTime: 12-14 07:16:47.075, endTime: 12-14 07:16:47.176, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 07:26:20.970, startTime: 12-14 07:26:20.974, endTime: 12-14 07:26:21.082, durationMs: 112, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
