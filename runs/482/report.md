# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (62)

- **cold cold-start-1**: blank 117 frames, first at +467 ms
- **cold cold-start-2**: blank 136 frames, first at +300 ms
- **cold cold-tab-goals**: slow first reaction 267 ms; slow switch 1967 ms
- **cold warm-tab-goals**: slow switch 2033 ms
- **cold warm-tab-learn**: slow first reaction 367 ms
- **cold warm-tab-me**: slow first reaction 333 ms
- **cold warm-tab-read**: blank 6 frames, first at +500 ms; slow first reaction 500 ms
- **goals goals-open**: slow switch 2233 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-tab-global**: slow switch 1800 ms
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow switch 2133 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 19 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 21 frames, first at +0 ms; slow switch 767 ms
- **news news-open**: blank 3 frames, first at +0 ms
- **news notifications-open**: blank 25 frames, first at +733 ms; slow switch 733 ms
- **news notifications-back**: slow switch 567 ms
- **news notifications-cold**: blank 45 frames, first at +0 ms; slow switch 633 ms
- **back back-sheet-open**: slow switch 667 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 16 frames, first at +0 ms
- **back back-from-ranks**: blank 7 frames, first at +0 ms
- **back back-from-me-open**: slow switch 2167 ms
- **back back-from-learn-open**: slow switch 1967 ms
- **back back-from-goals-open**: slow switch 1933 ms
- **back back-switch-goals**: slow switch 1967 ms
- **back back-switch-me**: slow first reaction 433 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **offline offline-cold-start**: blank 126 frames, first at +100 ms
- **offline offline-tab-goals**: slow switch 2133 ms
- **offline offline-tab-read**: slow first reaction 467 ms
- **screens sc-badges**: blank 8 frames, first at +0 ms
- **screens sc-ranks**: slow switch 900 ms
- **screens sc-settings**: blank 5 frames, first at +0 ms
- **screens sc-class**: blank 22 frames, first at +0 ms; slow switch 733 ms
- **screens sc-class-back**: blank 6 frames, first at +333 ms
- **screens sc-class-join**: blank 12 frames, first at +0 ms; slow switch 1600 ms
- **screens sc-streak**: blank 6 frames, first at +733 ms; slow switch 1200 ms
- **screens sc-streak-back**: blank 4 frames, first at +0 ms; slow switch 567 ms
- **screens sc-level**: blank 35 frames, first at +1300 ms
- **screens sc-level-back**: slow switch 1233 ms
- **screens sc-cold-me**: blank 29 frames, first at +0 ms; slow switch 967 ms
- **screens sc-cold-badges**: blank 23 frames, first at +300 ms
- **arabic ar-news**: blank 90 frames, first at +0 ms
- **arabic ar-notifications**: blank 20 frames, first at +1000 ms; slow switch 1000 ms
- **arabic ar-read**: slow switch 2167 ms
- **arabic ar-room**: blank 21 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 35 frames, first at +233 ms; slow switch 1400 ms
- **arabic ar-streak**: blank 22 frames, first at +1000 ms; slow switch 700 ms
- **arabic ar-stats**: blank 18 frames, first at +0 ms
- **arabic ar-level**: slow switch 1000 ms
- **arabic ar-badges**: blank 7 frames, first at +900 ms; slow switch 700 ms
- **arabic ar-family**: slow switch 1033 ms
- **arabic ar-settings**: blank 16 frames, first at +467 ms
- **arabic ar-class**: slow switch 867 ms
- **arabic ar-note**: slow switch 1167 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5367 |  /  | ⚠ blank 117 frames, first at +467 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5333 |  /  | ⚠ blank 136 frames, first at +300 ms |
| cold | cold-tab-goals | tap  | 6x | 267 | 1967 | 2367 | 591 / 169 | ⚠ slow first reaction 267 ms; slow switch 1967 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 1266 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1462 / 59 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 0 | 2008 / 64 | ok |
| cold | cold-tab-read | tap  | 6x | 0 | 0 | 1000 |  / 447 | ok |
| cold | warm-tab-goals | tap  | 6x | 0 | 2033 | 2133 | 699 / 115 | ⚠ slow switch 2033 ms |
| cold | warm-tab-learn | tap  | 6x | 367 | None | 0 | 1917 / 1 | ⚠ slow first reaction 367 ms |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1389 / 65 | ok |
| cold | warm-tab-me | tap  | 6x | 333 | None | 333 | 1193 / 1 | ⚠ slow first reaction 333 ms |
| cold | warm-tab-read | tap  | 6x | 500 | 500 | 1533 |  / 277 | ⚠ blank 6 frames, first at +500 ms; slow first reaction 500 ms |
| goals | goals-open | tap  | 6x | 0 | 2233 | 2233 | 651 / 89 | ⚠ slow switch 2233 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 533 |  / 871 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.hide St] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 486 / 105 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 | 6479 /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | 0 | 0 | 0 | 1847 / 1 | ok |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 1212 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 1800 | 0 | 1160 /  | ⚠ slow switch 1800 ms |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1590 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 1433 |  / 195 | ok |
| me | me-open | tap  | 6x | 0 | 2133 | 3033 | 823 / 147 | ⚠ slow switch 2133 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 993 / 461 | ⚠ blank 19 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 451 / 96 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 767 | 1267 | 1594 / 1205 | ⚠ blank 21 frames, first at +0 ms; slow switch 767 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1154 / 1 | ok |
| news | news-open | route #/news | 6x | 0 | 400 | 1100 | 970 / 515 | ⚠ blank 3 frames, first at +0 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 733 | 2000 | 2068 / 1702 | ⚠ blank 25 frames, first at +733 ms; slow switch 733 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 567 | 567 | 637 / 137 | ⚠ slow switch 567 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 633 | 1833 | 1208 / 1 | ⚠ blank 45 frames, first at +0 ms; slow switch 633 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 818 / 230 | ok |
| back | back-goals | tap  | 6x | 0 | 0 | 1633 |  /  | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 667 | 1133 | 2386 / 745 | ⚠ slow switch 667 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 67 | 467 | 3175 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 800 | 1348 / 767 | ⚠ blank 16 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1941 / 195 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 67 | None | 0 | 1735 / 66 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 733 |  / 42 | ⚠ blank 7 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2167 | 3467 | 698 / 156 | ⚠ slow switch 2167 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 900 |  / 375 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 1967 | 2300 | 495 / 121 | ⚠ slow switch 1967 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 967 |  / 442 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 1933 | 2267 | 594 / 77 | ⚠ slow switch 1933 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 733 |  / 480 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 1967 | 2100 | 1280 / 94 | ⚠ slow switch 1967 ms |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1421 / 1 | ok |
| back | back-switch-me | tap  | 6x | 433 | None | 433 | 1701 / 15 | ⚠ slow first reaction 433 ms |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1591 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | 0 | 0 | 0 | 1268 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 967 | 1491 / 94 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{7a61e11 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{1367685 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 5600 |  /  | ⚠ blank 126 frames, first at +100 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 2133 | 2867 | 1007 / 69 | ⚠ slow switch 2133 ms |
| offline | offline-tab-learn | tap  | 6x | 0 | 0 | 0 | 1840 / 1 | ok |
| offline | offline-tab-ranks | tap  | 6x | None | None | 0 | 1224 / 1 | ok |
| offline | offline-tab-me | tap  | 6x | 0 | 0 | 667 | 1369 / 1 | ok |
| offline | offline-tab-read | tap  | 6x | 467 | None | 567 |  / 425 | ⚠ slow first reaction 467 ms |
| offline | offline-news | route #/news | 6x | 0 | None | 0 | 643 / 167 | ok |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 333 | 2500 | 1473 / 425 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 333 |  /  | ok |
| screens | sc-me | route #/me | 6x | 0 | 0 | 600 | 1193 / 62 | ok |
| screens | sc-me-back | key KEYCODE_BACK | 6x | 0 | None | 633 |  / 225 | ok |
| screens | sc-badges | route #/me/badges | 6x | 0 | 367 | 667 | 825 / 443 | ⚠ blank 8 frames, first at +0 ms |
| screens | sc-badges-back | key KEYCODE_BACK | 6x | 0 | 133 | 1167 |  / 554 | ok |
| screens | sc-goals | route #/goals | 6x | 0 | 400 | 400 | 205 / 99 | ok |
| screens | sc-goals-back | key KEYCODE_BACK | 6x | 0 | 0 | 800 |  / 23 | ok |
| screens | sc-ranks | route #/ranks | 6x | 0 | 900 | 900 | 552 / 42 | ⚠ slow switch 900 ms |
| screens | sc-ranks-back | key KEYCODE_BACK | 6x | 0 | 267 | 700 |  / 116 | ok |
| screens | sc-family | route #/me/family | 6x | 0 | 433 | 433 | 843 / 423 | ok |
| screens | sc-family-back | key KEYCODE_BACK | 6x | 0 | 267 | 1133 |  / 499 | ok |
| screens | sc-settings | route #/me/settings | 6x | 0 | None | 267 | 1094 / 461 | ⚠ blank 5 frames, first at +0 ms |
| screens | sc-settings-back | key KEYCODE_BACK | 6x | 0 | None | 1067 |  / 156 | ok |
| screens | sc-class | route #/class | 6x | 0 | 733 | 1067 | 750 / 495 | ⚠ blank 22 frames, first at +0 ms; slow switch 733 ms |
| screens | sc-class-back | key KEYCODE_BACK | 6x | 0 | None | 1167 |  / 441 | ⚠ blank 6 frames, first at +333 ms |
| screens | sc-class-join | route #/class/join | 6x | 0 | 1600 | 1600 | 475 / 162 | ⚠ blank 12 frames, first at +0 ms; slow switch 1600 ms |
| screens | sc-class-join-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| screens | sc-streak | route #/me/streak | 6x | 0 | 1200 | 1400 | 1020 / 346 | ⚠ blank 6 frames, first at +733 ms; slow switch 1200 ms |
| screens | sc-streak-back | key KEYCODE_BACK | 6x | 0 | 567 | 800 | 1676 / 353 | ⚠ blank 4 frames, first at +0 ms; slow switch 567 ms |
| screens | sc-level | route #/me/level | 6x | 0 | 0 | 2700 | 1404 / 741 | ⚠ blank 35 frames, first at +1300 ms |
| screens | sc-level-back | key KEYCODE_BACK | 6x | 0 | 1233 | 1400 | 899 / 154 | ⚠ slow switch 1233 ms |
| screens | sc-cold-me | route #/me | 6x | 0 | 967 | 2767 | 1205 / 1121 | ⚠ blank 29 frames, first at +0 ms; slow switch 967 ms |
| screens | sc-cold-badges | route #/me/badges | 6x | 0 | 0 | 1633 | 1939 / 1273 | ⚠ blank 23 frames, first at +300 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 0 | 1153 / 120 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1066 / 122 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1628 / 148 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 1233 | 1368 / 93 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 4267 | 5684 / 3659 | ⚠ blank 90 frames, first at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1000 | 2200 | 2158 / 1905 | ⚠ blank 20 frames, first at +1000 ms; slow switch 1000 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 2167 | 2233 |  / 771 | ⚠ slow switch 2167 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 459 / 193 | ⚠ blank 21 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1400 | 1767 | 1362 / 1003 | ⚠ blank 35 frames, first at +233 ms; slow switch 1400 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 700 | 1733 | 1927 / 1362 | ⚠ blank 22 frames, first at +1000 ms; slow switch 700 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 1133 | 2115 / 1266 | ⚠ blank 18 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1000 | 1100 | 1086 / 374 | ⚠ slow switch 1000 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 700 | 1333 | 920 / 721 | ⚠ blank 7 frames, first at +900 ms; slow switch 700 ms |
| arabic | ar-family | route #/me/family | 6x | 0 | 1033 | 2133 | 1222 / 598 | ⚠ slow switch 1033 ms |
| arabic | ar-settings | route #/me/settings | 6x | 0 | 467 | 1233 | 1361 / 673 | ⚠ blank 16 frames, first at +467 ms |
| arabic | ar-class | route #/class | 6x | 0 | 867 | 1333 | 710 / 373 | ⚠ slow switch 867 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 635 / 109 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 200 | 8253 / 912 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 1167 | 1167 |  /  | ⚠ slow switch 1167 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3322 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 59 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 64 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 115 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 65 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
news/notifications-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
news/notifications-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/sc-cold-badges: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
createTime: 12-25 14:42:45.653, startTime: 12-25 14:42:45.699, endTime: 12-25 14:42:45.923, durationMs: 271, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:52:07.186, startTime: 12-25 14:52:07.187, endTime: 12-25 14:52:07.289, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:52:21.427, startTime: 12-25 14:52:21.427, endTime: 12-25 14:52:21.529, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 14:52:38.414, startTime: 12-25 14:52:38.414, endTime: 12-25 14:52:38.519, durationMs: 105, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
