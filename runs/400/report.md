# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **boost bo-ranks**: blank 33 frames, first at +3467 ms; slow first reaction 967 ms; slow switch 1067 ms
- **boost bo-ranks-next-line**: FAIL, hero: 1:22 e n® @1 0 @ 5/5 League Friends Global 340 = ‘atima A 600 555 510 You Abdullah-Rahman ® 340 © @ 365 @ y Read 50 pages this week _ 25 XP to pass Yusuf ( Abdullah-Rahman about 3 pages League goal 4.9k / 2.8k XP tot Your league reached its goal! 6 (%) @
- **boost bo-ranks-2-moment-0**: slow switch 533 ms
- **boost bo-how**: nothing changed on screen
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-ranks-again**: slow first reaction 400 ms; slow switch 1833 ms
- **boost bo-league-goal-card**: FAIL, League goal card not found; 2:00 e @1 0 @ 5/5 fald League Friends Global Amina Test You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 13 @ R
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 
- **boost bo-stats-hijri-shelf**: FAIL, shelf not found; 
- **boost bo-news-unit-row**: FAIL, (no "Finished unit" row read)
- **boost bo-news-month-row**: FAIL, (no "Won the" row read)
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 12x | 967 | 1067 | 4967 | 2293 / 1170 | ⚠ blank 33 frames, first at +3467 ms; slow first reaction 967 ms; slow switch 1067 ms |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero: 1:22 e n® @1 0 @ 5/5 League Friends Global 340 = ‘atima A 600 555 510 You Abdullah-Rahman ® 340 © @ 365 @ y Read 50 pages this week _ 25 XP to pass Yusuf ( Abdullah-Rahman about 3 pages League goal 4.9k / 2.8k XP tot Your league reached its goal! 6 (%) @ |
| boost | bo-ranks-2-moment-0 | tap Continue | 12x | 0 | 533 | 767 | 10817 /  | ⚠ slow switch 533 ms |
| boost | bo-how | tap  | 12x | None | None | 0 | 1468 /  | ⚠ nothing changed on screen |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 12x | 0 | None | 4867 |  / 910 | ok |
| boost | bo-ranks-again | tap  | 12x | 400 | 1833 | 1967 | 862 / 125 | ⚠ slow first reaction 400 ms; slow switch 1833 ms |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card not found; 2:00 e @1 0 @ 5/5 fald League Friends Global Amina Test You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 13 @ R |
| boost | bo-ranks-top-again | tap  | 12x | 0 | 0 | 2133 | 1599 / 75 | ok |
| boost | bo-ranks-fps-open | tap  | 12x | None | None | 0 | 1634 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 12x | 0 | None | 1433 | 5066 /  | ok |
| boost | bo-goals | tap  | 12x | 0 | 0 | 0 | 1428 / 70 | ok |
| boost | bo-pace-steady | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 12x | 0 | 0 | 0 | 1410 / 1 | ok |
| boost | bo-goals-2 | tap  | 12x | None | None | 0 | 2056 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found;  |
| boost | bo-stats-hijri-shelf | check | | | | | | ⚠ FAIL: shelf not found;  |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: (no "Finished unit" row read) |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: (no "Won the" row read) |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost:  |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
