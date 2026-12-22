# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **boost bo-ranks**: blank 108 frames, first at +2100 ms; slow switch 567 ms
- **boost bo-ranks-next-line**: FAIL, hero: 9:01 e e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d9h ) a ©) Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25 XP to pass Yusuf @ Abdullah-Rahman - about 3 pages Fa
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-how-close**: blank 5 frames, first at +0 ms
- **boost bo-ranks-again**: slow switch 1933 ms
- **boost bo-league-goal-card**: FAIL, League goal card found; 9:06 e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 1
- **boost bo-goals-month-card**: FAIL, month card not found; 9:11 & 6 0 65/5 @ Devoted a o° 2° Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches nes Start a journey (Khatm, Juz 
- **boost bo-stats**: blank 29 frames, first at +0 ms
- **boost bo-stats-hijri-shelf**: FAIL, shelf not found; 
- **boost bo-news**: slow switch 633 ms
- **boost bo-news-unit-row**: FAIL, (no "Finished unit" row read)
- **boost bo-news-month-row**: FAIL, (no "Won the" row read)
- **boost bo-on-ranks**: blank 26 frames, first at +1533 ms; slow first reaction 267 ms; slow switch 1000 ms
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 9:17 & e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d8h ) = = J Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this 
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-goals**: blank 3 frames, first at -100 ms
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 12x | 0 | 567 | 5767 | 4385 / 3838 | ⚠ blank 108 frames, first at +2100 ms; slow switch 567 ms |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero: 9:01 e e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d9h ) a ©) Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25 XP to pass Yusuf @ Abdullah-Rahman - about 3 pages Fa |
| boost | bo-how | tap  | 12x | 0 | 0 | 0 | 4368 /  | ok |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 12x | 0 | None | 2800 |  / 436 | ⚠ blank 5 frames, first at +0 ms |
| boost | bo-ranks-again | tap  | 12x | 0 | 1933 | 2000 | 1381 / 263 | ⚠ slow switch 1933 ms |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; 9:06 e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 1 |
| boost | bo-ranks-top-again | tap  | 12x | None | None | 0 | 1247 / 95 | ok |
| boost | bo-ranks-fps-open | tap  | 12x | None | None | 0 | 1326 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 12x | 0 | None | 1600 | 4780 /  | ok |
| boost | bo-goals | tap  | 12x | 0 | 0 | 0 | 1585 / 75 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 9:11 & 6 0 65/5 @ Devoted a o° 2° Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches nes Start a journey (Khatm, Juz  |
| boost | bo-goals-top | tap  | 12x | 0 | 0 | 0 | 1675 / 137 | ok |
| boost | bo-goals-fps-open | tap  | 12x | 0 | 0 | 0 | 1062 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 12x | 0 | 0 | 3433 |  /  | ok |
| boost | bo-stats | route #/me/stats | 12x | 0 | 0 | 1367 | 1804 / 1387 | ⚠ blank 29 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ⚠ FAIL: shelf not found;  |
| boost | bo-news | route #/news | 12x | 0 | 633 | 1033 | 1060 / 678 | ⚠ slow switch 633 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: (no "Finished unit" row read) |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: (no "Won the" row read) |
| boost | bo-path-off | route #/learn | 12x | 0 | 0 | 0 | 1426 / 265 | ok |
| boost | bo-path-off-cancel-0 | tap  | 12x | 0 | None | 0 | 2322 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 12x | 267 | 1000 | 2767 | 1480 / 984 | ⚠ blank 26 frames, first at +1533 ms; slow first reaction 267 ms; slow switch 1000 ms |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost: 9:17 & e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d8h ) = = J Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this  |
| boost | bo-on-ranks-idle | hook  | 12x | None | None | 0 | 693 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 12x | 0 | 0 | 3600 | 5020 /  | ok |
| boost | bo-on-goals | tap  | 12x | 0 | 0 | 67 | 1383 / 66 | ⚠ blank 3 frames, first at -100 ms |
| boost | bo-on-goals-scroll | swipe  | 12x | 0 | 0 | 3800 | 4801 /  | ok |
| boost | bo-on-path | route #/learn | 12x | 0 | 0 | 0 | 1893 / 217 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 12x | 0 | 0 | 0 | 1335 / 224 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
