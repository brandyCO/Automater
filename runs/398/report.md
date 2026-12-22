# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-how-close**: blank 8 frames, first at +0 ms
- **boost bo-ranks-again**: slow switch 1867 ms
- **boost bo-league-goal-card**: FAIL, League goal card not found; e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 13 @ R
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 6 0 65/5 @ Devoted a o° Y> —--9- © rival &. Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm
- **boost bo-stats**: blank 30 frames, first at +0 ms
- **boost bo-news**: slow switch 933 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah ¥ Understand thn 12:44 VA0 < News Waiting for Ibrahim today vA 
- **boost bo-news-month-row**: FAIL, Won the MashaAllah \ @ Rajab badge- 5h 12:44 VA0 6 < News fa @ 7 da
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-goals**: slow first reaction 300 ms
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 0 | 67 | 2500 | 807 / 117 | ok |
| boost | bo-ranks-next-line | check | | | | | | ok: hero: 12:16 e + @ 5/5 fald League Friends Global Badr league - Top 3 move up - Ends in 3d5h Next 2x XP: after Maghrib - 6:00 PM © Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You ® 340 Abdullah-Rahman © @ 365° Read 50 pages this week 25 XP to pass Yusuf €3 Abdullah- |
| boost | bo-ranks-2-moment-0 | tap Continue | 6x | 0 | 0 | 0 | 11151 /  | ok |
| boost | bo-how | tap  | 6x | None | None | 0 | 1463 /  | ok |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 6x | 0 | None | 1133 |  / 710 | ⚠ blank 8 frames, first at +0 ms |
| boost | bo-ranks-again | tap  | 6x | 0 | 1867 | 2200 | 915 / 184 | ⚠ slow switch 1867 ms |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card not found; e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 13 @ R |
| boost | bo-ranks-top-again | tap  | 6x | None | None | 0 | 944 / 15 | ok |
| boost | bo-ranks-fps-open | tap  | 6x | 0 | 0 | 0 | 1112 / 28 | ok |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | None | 1500 | 5176 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 0 | 0 | 1907 / 1 | ok |
| boost | bo-pace-steady | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 6x | None | None | 0 | 2038 / 55 | ok |
| boost | bo-goals-2 | tap  | 6x | None | None | 0 | 1590 / 31 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 6 0 65/5 @ Devoted a o° Y> —--9- © rival &. Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm |
| boost | bo-goals-top | tap  | 6x | 0 | 0 | 0 | 1486 / 57 | ok |
| boost | bo-goals-fps-open | tap  | 6x | 0 | 0 | 0 | 1402 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 0 | 3367 |  /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 1633 | 2204 / 1373 | ⚠ blank 30 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its 6 © @ < Stats & badges This week This month All time 0 0 min Pages read Listened A page counts after 1% min on screen, never by swiping p |
| boost | bo-news | route #/news | 6x | 0 | 933 | 1300 | 1267 / 464 | ⚠ slow switch 933 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah ¥ Understand thn 12:44 VA0 < News Waiting for Ibrahim today vA  |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah \ @ Rajab badge- 5h 12:44 VA0 6 < News fa @ 7 da |
| boost | bo-path-off | route #/learn | 6x | 0 | 0 | 0 | 765 / 132 | ok |
| boost | bo-path-off-cancel-0 | tap  | 6x | 0 | None | 0 | 1556 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 67 | 2533 | 508 / 167 | ok |
| boost | bo-on-ranks-pill | check | | | | | | ok: hero during the maghrib boost: eague Friends Global = 340 2x XP - Maghrib - 55 min ‘atima A 6 |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 10021 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 0 | 3600 | 11560 /  | ok |
| boost | bo-on-goals | tap  | 6x | 300 | None | 300 | 1890 / 1 | ⚠ slow first reaction 300 ms |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 0 | 3700 |  /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 0 | 0 | 1304 / 103 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 0 | 0 | 1211 / 142 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ok: My path during the maghrib boost: w some? START an 2x XP - Maghrib - 51 min GOAL 6 (4) |

## errors.txt

```
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
