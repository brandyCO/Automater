# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **boost bo-ranks-next-line**: FAIL, hero: 1:20 4 e e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d4h 2 J Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25 XP to pass Yusuf @ Abdullah-Rahman - about 3 pages Fat
- boost bo-ranks-2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'] on screen
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-league-goal-card**: FAIL, League goal card not found; 1:34 e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 1
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 1:43 6° O° 65/5 F ae Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘'Amma) > SEVEN D
- **boost bo-stats**: blank 27 frames, first at +0 ms
- **boost bo-stats-hijri-shelf**: FAIL, shelf not found; 
- **boost bo-news**: slow switch 900 ms
- **boost bo-news-unit-row**: FAIL, (no "Finished unit" row read)
- **boost bo-news-month-row**: FAIL, (no "Won the" row read)
- **boost bo-on-ranks**: slow switch 2267 ms
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 1:49 e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d4h 2 Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25 
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-path**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 12x | 0 | 167 | 2633 | 744 / 226 | ok |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero: 1:20 4 e e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d4h 2 J Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25 XP to pass Yusuf @ Abdullah-Rahman - about 3 pages Fat |
| boost | bo-ranks-2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah, متابعة | | | | | | ⚠ |
| boost | bo-ranks-2-moment-1 | tap Continue | 12x | 0 | 0 | 1500 | 8994 /  | ok |
| boost | bo-how | tap  | 12x | None | None | 0 | 1171 /  | ok |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 12x | 0 | None | 1000 |  / 923 | ok |
| boost | bo-ranks-again | tap  | 12x | 0 | 100 | 1867 | 749 / 191 | ok |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card not found; 1:34 e @ 0 0 @ 5/5 fald League Friends Global _ Amina Test 8 You ® 340 25 XP to pass Yusuf Abdullah-Rahman - ... ® 330 10 Bilal ® 285 11 Aisha ® 240 v BOTTOM 3 MOVE DOWN v 12 @ Salman Ws @ 195 ® 150 1 |
| boost | bo-ranks-top-again | tap  | 12x | 0 | None | 0 | 1809 / 1 | ok |
| boost | bo-ranks-fps-open | tap  | 12x | None | None | 0 | 1503 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 12x | 0 | None | 1200 | 4848 /  | ok |
| boost | bo-goals | tap  | 12x | None | None | 0 | 1033 / 1 | ok |
| boost | bo-pace-steady | tap  | 12x | None | None | 0 | 7093 /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 12x | 0 | 0 | 0 | 1409 / 57 | ok |
| boost | bo-goals-2 | tap  | 12x | 0 | 0 | 0 | 1027 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 1:43 6° O° 65/5 F ae Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘'Amma) > SEVEN D |
| boost | bo-goals-top | tap  | 12x | 0 | 0 | 0 | 1241 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 12x | 0 | 0 | 0 | 1261 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 12x | 0 | 0 | 4500 |  /  | ok |
| boost | bo-stats | route #/me/stats | 12x | 0 | 0 | 1467 | 2342 / 1799 | ⚠ blank 27 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ⚠ FAIL: shelf not found;  |
| boost | bo-news | route #/news | 12x | 0 | 900 | 900 | 1215 / 462 | ⚠ slow switch 900 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: (no "Finished unit" row read) |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: (no "Won the" row read) |
| boost | bo-path-off | route #/learn | 12x | 0 | 0 | 0 | 1379 / 280 | ok |
| boost | bo-path-off-cancel-0 | tap  | 12x | 0 | None | 0 | 1994 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 12x | 0 | 2267 | 2267 | 1052 / 167 | ⚠ slow switch 2267 ms |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost: 1:49 e 0 0 @ 5/5 fald League Friends Global Badr league Top 3 move up - Ends in 3d4h 2 Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf @ ® 340 © Abdullah-Rahman @Q@ @ 365° Read 50 pages this week 25  |
| boost | bo-on-ranks-idle | hook  | 12x | None | None | 0 | 10626 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 12x | 0 | 0 | 3700 | 10856 /  | ok |
| boost | bo-on-goals | tap  | 12x | 0 | None | 0 | 1502 / 1 | ok |
| boost | bo-on-goals-scroll | swipe  | 12x | 0 | 300 | 3600 | 4994 /  | ok |
| boost | bo-on-path | route #/learn | 12x | 0 | 0 | 267 | 2921 / 218 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 12x | 0 | 0 | 0 | 427 / 126 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
