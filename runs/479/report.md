# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (59)

- **cold cold-start-1**: blank 154 frames, first at +0 ms
- **cold cold-start-2**: blank 169 frames, first at +200 ms
- **cold cold-tab-goals**: slow switch 2633 ms
- **cold cold-tab-me**: slow first reaction 167 ms
- **cold cold-tab-read**: slow first reaction 1467 ms
- **cold warm-tab-goals**: slow switch 2033 ms
- **cold warm-tab-me**: slow first reaction 500 ms
- **goals goals-open**: slow switch 2033 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 9 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-tab-global**: slow switch 1967 ms
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 8 frames, first at +0 ms
- **me me-open**: slow switch 2033 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 21 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 19 frames, first at +0 ms; slow switch 633 ms
- **news news-open**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **news notifications-open**: blank 20 frames, first at +1033 ms; slow switch 767 ms
- **news notifications-back**: slow switch 633 ms
- **news notifications-cold**: blank 56 frames, first at +400 ms; slow switch 1000 ms
- **offline offline-cold-start**: blank 183 frames, first at +0 ms
- **offline offline-tab-goals**: blank 15 frames, first at +2200 ms; slow switch 2700 ms
- **offline offline-tab-me**: slow first reaction 567 ms
- **offline offline-tab-read**: slow first reaction 833 ms
- **screens sc-me**: blank 28 frames, first at +0 ms; slow switch 933 ms
- **screens sc-badges**: blank 8 frames, first at +0 ms
- **screens sc-badges-back**: slow switch 1200 ms
- **screens sc-goals**: slow switch 1100 ms
- **screens sc-family**: slow switch 533 ms
- **screens sc-settings**: blank 9 frames, first at +0 ms
- **screens sc-settings-back**: blank 8 frames, first at +467 ms
- **screens sc-class**: blank 26 frames, first at +0 ms; slow switch 867 ms
- **screens sc-class-back**: blank 8 frames, first at +400 ms
- **screens sc-class-join**: blank 11 frames, first at +0 ms; slow switch 1733 ms
- **screens sc-streak**: blank 19 frames, first at +1100 ms; slow switch 1733 ms
- **screens sc-streak-back**: slow switch 567 ms
- **screens sc-level-back**: slow switch 1633 ms
- **screens sc-cold-me**: blank 36 frames, first at +0 ms; slow switch 1200 ms
- **screens sc-cold-badges**: blank 51 frames, first at +467 ms
- **arabic ar-me**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **arabic ar-news**: blank 165 frames, first at +0 ms
- **arabic ar-notifications**: blank 26 frames, first at +133 ms
- **arabic ar-read**: blank 12 frames, first at +367 ms; slow switch 2433 ms
- **arabic ar-room**: blank 17 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 24 frames, first at +333 ms; slow switch 1133 ms
- **arabic ar-streak**: blank 27 frames, first at +267 ms
- **arabic ar-stats**: blank 20 frames, first at +0 ms
- **arabic ar-level**: slow switch 1367 ms
- **arabic ar-badges**: blank 14 frames, first at +1133 ms; slow switch 967 ms
- **arabic ar-family**: slow switch 1433 ms
- **arabic ar-settings**: blank 14 frames, first at +900 ms; slow switch 900 ms
- **arabic ar-class**: slow switch 1067 ms
- **budget budget-start-first-screen**: FAIL, 4581 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)
- **budget budget-screen-warm-tab-me**: FAIL, 132 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5967 |  /  | ⚠ blank 154 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5833 |  /  | ⚠ blank 169 frames, first at +200 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2633 | 3267 | 1373 / 142 | ⚠ slow switch 2633 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2911 / 79 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1574 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 167 | 167 | 167 | 2930 / 69 | ⚠ slow first reaction 167 ms |
| cold | cold-tab-read | tap  | 6x | 1467 | None | 1567 |  / 414 | ⚠ slow first reaction 1467 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2033 | 2133 | 655 / 154 | ⚠ slow switch 2033 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1826 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1481 / 90 | ok |
| cold | warm-tab-me | tap  | 6x | 500 | None | 500 | 1787 / 132 | ⚠ slow first reaction 500 ms |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 833 |  / 134 | ok |
| goals | goals-open | tap  | 6x | 0 | 2033 | 2167 | 867 / 124 | ⚠ slow switch 2033 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 1400 |  / 1334 | ⚠ blank 9 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update Stage.barCheck NativeUi.update NativeUi.update Stage.barCheck NativeUi.update Stage.barCheck NativeUi.update Stage.barCheck Stage.barCheck Nativ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 551 / 122 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 13353 /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | 0 | 0 | 0 | 1511 / 96 | ok |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 1962 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 1967 | 0 | 1452 /  | ⚠ slow switch 1967 ms |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1240 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 2667 |  / 1032 | ⚠ blank 8 frames, first at +0 ms |
| me | me-open | tap  | 6x | 0 | 2033 | 2800 | 987 / 145 | ⚠ slow switch 2033 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1115 / 558 | ⚠ blank 21 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 312 / 154 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 633 | 1200 | 1779 / 1200 | ⚠ blank 19 frames, first at +0 ms; slow switch 633 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1287 / 300 | ok |
| news | news-open | route #/news | 6x | 0 | 200 | 600 | 1669 / 675 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 767 | 2200 | 1977 / 1594 | ⚠ blank 20 frames, first at +1033 ms; slow switch 767 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 633 | 633 | 890 / 176 | ⚠ slow switch 633 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 1000 | 3267 | 1559 / 932 | ⚠ blank 56 frames, first at +400 ms; slow switch 1000 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 1309 / 41 | ok |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 183 frames, first at +0 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 2700 | 2900 | 740 / 62 | ⚠ blank 15 frames, first at +2200 ms; slow switch 2700 ms |
| offline | offline-tab-learn | tap  | 6x | None | None | 0 | 2700 / 54 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2043 / 75 | ok |
| offline | offline-tab-me | tap  | 6x | 567 | None | 567 | 1739 / 1 | ⚠ slow first reaction 567 ms |
| offline | offline-tab-read | tap  | 6x | 833 | None | 900 |  / 122 | ⚠ slow first reaction 833 ms |
| offline | offline-news | route #/news | 6x | 0 | 0 | 333 | 923 / 201 | ok |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 67 | 2800 | 3571 / 536 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 500 |  /  | ok |
| screens | sc-me | route #/me | 6x | 0 | 933 | 2133 | 1138 / 504 | ⚠ blank 28 frames, first at +0 ms; slow switch 933 ms |
| screens | sc-me-back | key KEYCODE_BACK | 6x | 0 | None | 867 |  / 159 | ok |
| screens | sc-badges | route #/me/badges | 6x | 0 | 267 | 567 | 1447 / 860 | ⚠ blank 8 frames, first at +0 ms |
| screens | sc-badges-back | key KEYCODE_BACK | 6x | 0 | 1200 | 1300 |  / 401 | ⚠ slow switch 1200 ms |
| screens | sc-goals | route #/goals | 6x | 0 | 1100 | 1100 | 901 / 109 | ⚠ slow switch 1100 ms |
| screens | sc-goals-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 |  / 362 | ok |
| screens | sc-ranks | route #/ranks | 6x | 0 | 267 | 267 | 780 / 56 | ok |
| screens | sc-ranks-back | key KEYCODE_BACK | 6x | 0 | 0 | 1067 |  / 393 | ok |
| screens | sc-family | route #/me/family | 6x | 0 | 533 | 533 | 1236 / 648 | ⚠ slow switch 533 ms |
| screens | sc-family-back | key KEYCODE_BACK | 6x | 0 | 133 | 900 |  / 101 | ok |
| screens | sc-settings | route #/me/settings | 6x | 0 | None | 833 | 1895 / 786 | ⚠ blank 9 frames, first at +0 ms |
| screens | sc-settings-back | key KEYCODE_BACK | 6x | 0 | None | 1567 |  / 831 | ⚠ blank 8 frames, first at +467 ms |
| screens | sc-class | route #/class | 6x | 0 | 867 | 1300 | 805 / 434 | ⚠ blank 26 frames, first at +0 ms; slow switch 867 ms |
| screens | sc-class-back | key KEYCODE_BACK | 6x | 0 | None | 1533 |  / 783 | ⚠ blank 8 frames, first at +400 ms |
| screens | sc-class-join | route #/class/join | 6x | 0 | 1733 | 1900 | 387 / 275 | ⚠ blank 11 frames, first at +0 ms; slow switch 1733 ms |
| screens | sc-class-join-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| screens | sc-streak | route #/me/streak | 6x | 0 | 1733 | 1833 | 1393 / 841 | ⚠ blank 19 frames, first at +1100 ms; slow switch 1733 ms |
| screens | sc-streak-back | key KEYCODE_BACK | 6x | 0 | 567 | 800 | 1992 / 78 | ⚠ slow switch 567 ms |
| screens | sc-level | route #/me/level | 6x | 0 | 0 | 2600 | 1387 / 491 | ok |
| screens | sc-level-back | key KEYCODE_BACK | 6x | 0 | 1633 | 1800 | 1018 / 251 | ⚠ slow switch 1633 ms |
| screens | sc-cold-me | route #/me | 6x | 0 | 1200 | 3567 | 2295 / 1520 | ⚠ blank 36 frames, first at +0 ms; slow switch 1200 ms |
| screens | sc-cold-badges | route #/me/badges | 6x | 0 | 300 | 2667 | 2660 / 2543 | ⚠ blank 51 frames, first at +467 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 1100 | 1795 / 410 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1432 / 241 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 2247 / 102 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 2267 | 2546 / 253 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 5600 | 9360 / 7498 | ⚠ blank 165 frames, first at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 133 | 1500 | 1642 / 1457 | ⚠ blank 26 frames, first at +133 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 2433 | 2533 |  / 1590 | ⚠ blank 12 frames, first at +367 ms; slow switch 2433 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 641 / 310 | ⚠ blank 17 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1133 | 1633 | 1140 / 673 | ⚠ blank 24 frames, first at +333 ms; slow switch 1133 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 1667 | 1592 / 881 | ⚠ blank 27 frames, first at +267 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 1233 | 1996 / 1628 | ⚠ blank 20 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1367 | 1367 | 1006 / 377 | ⚠ slow switch 1367 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 967 | 1667 | 1278 / 830 | ⚠ blank 14 frames, first at +1133 ms; slow switch 967 ms |
| arabic | ar-family | route #/me/family | 6x | 0 | 1433 | 2700 | 1646 / 757 | ⚠ slow switch 1433 ms |
| arabic | ar-settings | route #/me/settings | 6x | 0 | 900 | 1467 | 2281 / 1239 | ⚠ blank 14 frames, first at +900 ms; slow switch 900 ms |
| arabic | ar-class | route #/class | 6x | 0 | 1067 | 1400 | 942 / 363 | ⚠ slow switch 1067 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 728 / 147 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 433 | 17064 / 538 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4581 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 79 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 69 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 154 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 90 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ⚠ FAIL: 132 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 100px: App icon: Emerald garden
cut 100px: Ayah of the day
cut 107px: Your character shines brighter
cut 112px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 136px: Khadija Bint Khuwaylid
cut 234px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 96px: أيقونة التطبيق: الحديقة الزمردية
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-25 10:26:11.409, startTime: 12-25 10:26:11.425, endTime: 12-25 10:26:11.556, durationMs: 146, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 10:37:23.104, startTime: 12-25 10:37:23.104, endTime: 12-25 10:37:23.207, durationMs: 104, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 10:37:40.959, startTime: 12-25 10:37:40.959, endTime: 12-25 10:37:41.060, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 10:38:04.524, startTime: 12-25 10:38:04.524, endTime: 12-25 10:38:04.625, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
