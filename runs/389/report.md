# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **boost bo-ranks**: slow switch 1633 ms
- **boost bo-ranks-next-line**: FAIL, hero: 
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-how-close**: recording unreadable
- **boost bo-league-goal-card**: FAIL, League goal card not found; 
- **boost bo-ranks-fps-open**: recording unreadable
- **boost bo-ranks-scroll**: recording unreadable
- **boost bo-goals-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-bo-goals.jpg)
- **boost bo-goals**: CRASH / app closed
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
| boost | bo-ranks | tap  | 12x | 0 | 1633 | 2067 | 480 / 96 | ⚠ slow switch 1633 ms |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero:  |
| boost | bo-ranks-2-moment-0 | tap Continue | 12x | 0 | 0 | 100 | 7073 /  | ok |
| boost | bo-how | tap  | 12x | 0 | 0 | 1800 | 2539 / 363 | ok |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 12x |  |  |  | 14783 /  | ⚠ recording unreadable |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card not found;  |
| boost | bo-ranks-top-again | tap  | 12x | 0 | None | 0 | 54595 / 1 | ok |
| boost | bo-ranks-fps-open | tap  | 12x |  |  |  | 31048 / 1 | ⚠ recording unreadable |
| boost | bo-ranks-scroll | swipe  | 12x |  |  |  |  /  | ⚠ recording unreadable |
| boost | bo-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-bo-goals.jpg) |
| boost | bo-goals | tap  | 12x | 0 | 0 | 4567 | 20157 /  | ⚠ CRASH / app closed |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found;  |
| boost | bo-stats-hijri-shelf | check | | | | | | ⚠ FAIL: shelf not found;  |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: (no "Finished unit" row read) |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: (no "Won the" row read) |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost:  |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

## crashes.txt

```
boost/bo-goals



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
