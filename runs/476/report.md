# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (66)

- **cold cold-start-1**: blank 105 frames, first at +300 ms
- **cold cold-start-2**: blank 143 frames, first at +167 ms
- **cold cold-tab-goals**: slow switch 1733 ms
- **cold cold-tab-read**: slow first reaction 533 ms
- **cold warm-tab-goals**: slow switch 2100 ms
- **cold warm-tab-me**: slow first reaction 267 ms
- **cold warm-tab-read**: slow first reaction 500 ms
- **goals goals-open**: slow switch 2100 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **ranks ranks-open**: slow first reaction 433 ms
- **ranks ranks-tab-global**: slow switch 1067 ms
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **me me-open**: slow switch 1833 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 16 frames, first at +0 ms
- **me me-room-back**: blank 3 frames, first at -100 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 16 frames, first at +0 ms; slow switch 600 ms
- **news news-open**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **news notifications-open**: blank 14 frames, first at +867 ms; slow switch 767 ms
- **news notifications-back**: slow switch 600 ms
- **news notifications-cold**: blank 32 frames, first at +0 ms; slow switch 533 ms
- **back back-sheet-open**: slow switch 1267 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 24 frames, first at +0 ms
- **back back-from-ranks**: blank 5 frames, first at +0 ms
- **back back-from-me-open**: slow switch 2167 ms
- **back back-from-learn-open**: slow switch 2400 ms
- **back back-from-learn**: blank 5 frames, first at +0 ms
- **back back-from-goals-open**: slow switch 2033 ms
- **back back-switch-goals**: slow switch 2200 ms
- **back back-switch-learn**: slow first reaction 300 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **offline offline-cold-start**: blank 102 frames, first at +367 ms
- **offline offline-tab-goals**: slow switch 1900 ms
- **offline offline-tab-read**: slow first reaction 367 ms
- **screens sc-me-back**: blank 4 frames, first at +0 ms
- **screens sc-badges**: blank 6 frames, first at +0 ms
- **screens sc-badges-back**: slow switch 700 ms
- **screens sc-ranks-back**: blank 5 frames, first at +0 ms
- **screens sc-class**: blank 20 frames, first at +0 ms; slow switch 667 ms
- **screens sc-class-back**: blank 4 frames, first at +333 ms
- **screens sc-class-join**: blank 10 frames, first at +0 ms; slow switch 1200 ms
- **screens sc-streak**: slow switch 867 ms
- **screens sc-streak-back**: blank 8 frames, first at +67 ms; slow switch 800 ms
- **screens sc-level-back**: slow switch 933 ms
- **screens sc-cold-me**: blank 27 frames, first at +0 ms; slow switch 900 ms
- **screens sc-cold-badges**: blank 10 frames, first at +0 ms
- **arabic ar-news**: blank 10 frames, first at +0 ms
- **arabic ar-notifications**: blank 16 frames, first at +667 ms
- **arabic ar-read**: blank 3 frames, first at +333 ms; slow switch 800 ms
- **arabic ar-room**: blank 17 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 30 frames, first at -100 ms; slow switch 900 ms
- **arabic ar-streak**: blank 9 frames, first at +100 ms
- **arabic ar-stats**: blank 9 frames, first at +167 ms
- **arabic ar-level**: slow switch 967 ms
- **arabic ar-badges**: blank 5 frames, first at +833 ms; slow switch 567 ms
- **arabic ar-family**: slow switch 1133 ms
- **arabic ar-settings**: blank 19 frames, first at +200 ms
- **arabic ar-class**: slow switch 1000 ms
- **arabic ar-note**: slow switch 733 ms
- **budget budget-screen-warm-tab-me**: FAIL, 176 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4533 |  /  | ⚠ blank 105 frames, first at +300 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5600 |  /  | ⚠ blank 143 frames, first at +167 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 1733 | 2300 | 753 / 124 | ⚠ slow switch 1733 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1105 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1656 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 3167 | 1843 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 533 | None | 600 |  / 265 | ⚠ slow first reaction 533 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2100 | 2100 | 865 / 91 | ⚠ slow switch 2100 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1025 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 200 | 200 | 1128 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 267 | None | 267 | 1510 / 176 | ⚠ slow first reaction 267 ms |
| cold | warm-tab-read | tap  | 6x | 500 | None | 600 |  / 495 | ⚠ slow first reaction 500 ms |
| goals | goals-open | tap  | 6x | 0 | 2100 | 2167 | 688 / 95 | ⚠ slow switch 2100 ms |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 6557 /  | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 6x | 0 | 0 | 633 |  / 715 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.hide Stage.barState NativeUi.show Mushaf.arm NativeUi.u] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 423 / 108 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-open | tap  | 6x | 433 | 433 | 433 | 1455 / 1 | ⚠ slow first reaction 433 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 1538 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 1067 | 0 | 1466 /  | ⚠ slow switch 1067 ms |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 1184 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 600 |  / 39 | ok |
| me | me-open | tap  | 6x | 0 | 1833 | 2433 | 626 / 91 | ⚠ slow switch 1833 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 868 / 378 | ⚠ blank 16 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 446 / 138 | ⚠ blank 3 frames, first at -100 ms |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 600 | 967 | 1131 / 885 | ⚠ blank 16 frames, first at +0 ms; slow switch 600 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 463 / 193 | ok |
| news | news-open | route #/news | 6x | 0 | 433 | 567 | 947 / 519 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| news | notifications-open | route #/notifications | 6x | 0 | 767 | 1867 | 1742 / 1431 | ⚠ blank 14 frames, first at +867 ms; slow switch 767 ms |
| news | notifications-back | key KEYCODE_BACK | 6x | 0 | 600 | 600 | 657 / 252 | ⚠ slow switch 600 ms |
| news | notifications-cold | route #/notifications | 6x | 0 | 533 | 1367 | 923 / 396 | ⚠ blank 32 frames, first at +0 ms; slow switch 533 ms |
| news | news-cold | route #/news | 6x | 0 | 0 | 0 | 360 / 205 | ok |
| back | back-goals | tap  | 6x | 0 | 0 | 1767 |  /  | ok |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1267 | 1667 | 1701 / 791 | ⚠ slow switch 1267 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 267 | 633 | 1931 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1400 | 1799 / 1489 | ⚠ blank 24 frames, first at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1369 / 67 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 954 / 1 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 733 |  / 1 | ⚠ blank 5 frames, first at +0 ms |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 2167 | 3033 | 1057 / 119 | ⚠ slow switch 2167 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 433 |  / 458 | ok |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 2400 | 2400 | 715 / 47 | ⚠ slow switch 2400 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 167 | 867 |  / 548 | ⚠ blank 5 frames, first at +0 ms |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2033 | 2100 | 578 / 101 | ⚠ slow switch 2033 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 333 |  / 206 | ok |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2200 | 2367 | 638 / 80 | ⚠ slow switch 2200 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 798 / 28 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 333 | 1049 / 1 | ok |
| back | back-switch-learn | tap  | 6x | 300 | None | 0 | 906 / 1 | ⚠ slow first reaction 300 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 881 / 1 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 467 |  / 488 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{806ab76 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{dbac286 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 4967 |  /  | ⚠ blank 102 frames, first at +367 ms |
| offline | offline-tab-goals | tap  | 6x | 0 | 1900 | 2200 | 528 / 128 | ⚠ slow switch 1900 ms |
| offline | offline-tab-learn | tap  | 6x | 0 | 0 | 0 | 2396 / 76 | ok |
| offline | offline-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1954 / 526 | ok |
| offline | offline-tab-me | tap  | 6x | 0 | 0 | 633 | 1592 / 148 | ok |
| offline | offline-tab-read | tap  | 6x | 367 | None | 467 |  / 634 | ⚠ slow first reaction 367 ms |
| offline | offline-news | route #/news | 6x | 0 | None | 0 | 553 / 177 | ok |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 33 | 1733 | 1455 / 286 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 167 |  /  | ok |
| screens | sc-me | route #/me | 6x | 0 | 0 | 0 | 1134 / 43 | ok |
| screens | sc-me-back | key KEYCODE_BACK | 6x | 0 | None | 733 |  / 322 | ⚠ blank 4 frames, first at +0 ms |
| screens | sc-badges | route #/me/badges | 6x | 0 | 200 | 467 | 881 / 423 | ⚠ blank 6 frames, first at +0 ms |
| screens | sc-badges-back | key KEYCODE_BACK | 6x | 0 | 700 | 767 |  / 361 | ⚠ slow switch 700 ms |
| screens | sc-goals | route #/goals | 6x | 0 | 67 | 67 | 283 / 57 | ok |
| screens | sc-goals-back | key KEYCODE_BACK | 6x | 0 | 0 | 533 |  / 5 | ok |
| screens | sc-ranks | route #/ranks | 6x | 0 | 0 | 0 | 387 / 37 | ok |
| screens | sc-ranks-back | key KEYCODE_BACK | 6x | 0 | 0 | 667 |  / 259 | ⚠ blank 5 frames, first at +0 ms |
| screens | sc-family | route #/me/family | 6x | 0 | 0 | 300 | 785 / 480 | ok |
| screens | sc-family-back | key KEYCODE_BACK | 6x | 0 | 167 | 633 |  / 265 | ok |
| screens | sc-settings | route #/me/settings | 6x | 0 | None | 467 | 1177 / 697 | ok |
| screens | sc-settings-back | key KEYCODE_BACK | 6x | 0 | None | 967 |  / 188 | ok |
| screens | sc-class | route #/class | 6x | 0 | 667 | 1000 | 639 / 406 | ⚠ blank 20 frames, first at +0 ms; slow switch 667 ms |
| screens | sc-class-back | key KEYCODE_BACK | 6x | 0 | None | 1067 |  / 557 | ⚠ blank 4 frames, first at +333 ms |
| screens | sc-class-join | route #/class/join | 6x | 0 | 1200 | 1333 | 437 / 212 | ⚠ blank 10 frames, first at +0 ms; slow switch 1200 ms |
| screens | sc-class-join-back | key KEYCODE_BACK | 6x | 0 | 0 | 33 |  /  | ok |
| screens | sc-streak | route #/me/streak | 6x | 0 | 867 | 1167 | 768 / 225 | ⚠ slow switch 867 ms |
| screens | sc-streak-back | key KEYCODE_BACK | 6x | 0 | 800 | 933 | 1240 / 374 | ⚠ blank 8 frames, first at +67 ms; slow switch 800 ms |
| screens | sc-level | route #/me/level | 6x | 0 | 0 | 1500 | 1260 / 683 | ok |
| screens | sc-level-back | key KEYCODE_BACK | 6x | 0 | 933 | 1233 | 1006 / 211 | ⚠ slow switch 933 ms |
| screens | sc-cold-me | route #/me | 6x | 0 | 900 | 1900 | 1257 / 720 | ⚠ blank 27 frames, first at +0 ms; slow switch 900 ms |
| screens | sc-cold-badges | route #/me/badges | 6x | 0 | 0 | 733 | 737 /  | ⚠ blank 10 frames, first at +0 ms |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 33 | 531 / 78 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1026 / 170 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 1865 / 1148 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 1333 | 3020 / 646 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 600 | 1244 / 681 | ⚠ blank 10 frames, first at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 433 | 1500 | 1264 / 983 | ⚠ blank 16 frames, first at +667 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 800 | 1733 |  / 1104 | ⚠ blank 3 frames, first at +333 ms; slow switch 800 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 232 / 120 | ⚠ blank 17 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 900 | 1267 | 938 / 688 | ⚠ blank 30 frames, first at -100 ms; slow switch 900 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 633 | 966 / 628 | ⚠ blank 9 frames, first at +100 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 167 | 933 | 1687 / 752 | ⚠ blank 9 frames, first at +167 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 967 | 1200 | 1028 / 305 | ⚠ slow switch 967 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 567 | 1200 | 970 / 596 | ⚠ blank 5 frames, first at +833 ms; slow switch 567 ms |
| arabic | ar-family | route #/me/family | 6x | 0 | 1133 | 1333 | 1195 / 631 | ⚠ slow switch 1133 ms |
| arabic | ar-settings | route #/me/settings | 6x | 0 | 200 | 1167 | 1353 / 873 | ⚠ blank 19 frames, first at +200 ms |
| arabic | ar-class | route #/class | 6x | 0 | 1000 | 1333 | 951 / 414 | ⚠ slow switch 1000 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 472 / 84 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 333 | 5244 / 606 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 733 | 733 |  /  | ⚠ slow switch 733 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3373 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 91 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ⚠ FAIL: 176 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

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
createTime: 12-25 09:17:31.807, startTime: 12-25 09:17:31.829, endTime: 12-25 09:17:32.014, durationMs: 207, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:23:21.399, startTime: 12-25 09:23:21.399, endTime: 12-25 09:23:21.506, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:23:35.053, startTime: 12-25 09:23:35.054, endTime: 12-25 09:23:35.155, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-25 09:23:51.571, startTime: 12-25 09:23:51.572, endTime: 12-25 09:23:51.674, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
