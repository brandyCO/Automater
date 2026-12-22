# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **boost bo-ranks**: blank 19 frames, first at +1967 ms
- **boost bo-ranks-next-line**: FAIL, hero: 10:38 4 VA0 e n® @0 0 @ 5/5 League Friends Global = 340 ‘atima A 600 555 510 You Abdullah-Rahman ® 340 © @ 365 @ y Read 50 pages this week _ 25 XP to pass Yusuf ( Abdullah-Rahman about 3 pages League goal 4.9k / 2.8k XP tot Your league reached its goal! 6 (%) 
- **boost bo-how**: nothing changed on screen
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-ranks-again**: slow switch 2067 ms
- **boost bo-ranks-top-again**: blank 3 frames, first at -100 ms
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 6 0 65/5 @ Devoted a &. Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘'Amma) > Toda
- **boost bo-goals-fps-open**: blank 3 frames, first at -100 ms
- **boost bo-stats**: blank 22 frames, first at +0 ms
- **boost bo-news**: slow switch 933 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah 11:05 VA0 ® < News fa @ 6 day friend streak Waiting for Ibrahim
- **boost bo-news-month-row**: FAIL, Won the MashaAllah VA0 < News Maryam @ 7 day friend streak You both
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 12x | 0 | 133 | 2600 | 1182 / 240 | ⚠ blank 19 frames, first at +1967 ms |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero: 10:38 4 VA0 e n® @0 0 @ 5/5 League Friends Global = 340 ‘atima A 600 555 510 You Abdullah-Rahman ® 340 © @ 365 @ y Read 50 pages this week _ 25 XP to pass Yusuf ( Abdullah-Rahman about 3 pages League goal 4.9k / 2.8k XP tot Your league reached its goal! 6 (%)  |
| boost | bo-ranks-2-moment-0 | tap Continue | 12x | 0 | 0 | 0 | 3863 /  | ok |
| boost | bo-how | tap  | 12x | None | None | 0 | 1714 /  | ⚠ nothing changed on screen |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 12x | 0 | 0 | 1800 |  / 635 | ok |
| boost | bo-ranks-again | tap  | 12x | 0 | 2067 | 2167 | 854 / 241 | ⚠ slow switch 2067 ms |
| boost | bo-league-goal-card | check | | | | | | ok: League goal card found; League goal / 2.8k XP foe Your league reached its goal! A TOP 3 MOVE UP Fatima 4 @600 @@ Az-Zahra a @555 @) Omar Khadija 4 @510 Bint Khu... SAFE 4 ( Ibrahim =m 6 a @ 10:49 4} VA0 e @ 0 $0 @ 5/5 n® League Friends |
| boost | bo-ranks-top-again | tap  | 12x | 0 | 0 | 133 | 1818 / 1 | ⚠ blank 3 frames, first at -100 ms |
| boost | bo-ranks-fps-open | tap  | 12x | 0 | 0 | 0 | 1420 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 12x | 0 | 0 | 3767 | 10015 /  | ok |
| boost | bo-goals | tap  | 12x | None | None | 0 | 1034 / 25 | ok |
| boost | bo-pace-steady | tap  | 12x | None | None | 0 | 12893 /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 12x | None | None | 0 | 1884 / 167 | ok |
| boost | bo-goals-2 | tap  | 12x | None | None | 0 | 1568 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 6 0 65/5 @ Devoted a &. Yusuf You Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘'Amma) > Toda |
| boost | bo-goals-top | tap  | 12x | 0 | 0 | 0 | 1451 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 12x | 0 | 0 | 0 | 1936 / 1 | ⚠ blank 3 frames, first at -100 ms |
| boost | bo-goals-scroll | swipe  | 12x | 0 | 0 | 3900 | 5687 /  | ok |
| boost | bo-stats | route #/me/stats | 12x | 0 | 0 | 1433 | 2422 / 1970 | ⚠ blank 22 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. 6 © @ 11:04 VA0 < Stats & badges Pages read Listened A page counts after 1% min on screen, never by swiping past. Counted on this  |
| boost | bo-news | route #/news | 12x | 0 | 933 | 1933 | 1078 / 595 | ⚠ slow switch 933 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah 11:05 VA0 ® < News fa @ 6 day friend streak Waiting for Ibrahim |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah VA0 < News Maryam @ 7 day friend streak You both |
| boost | bo-path-off | route #/learn | 12x | 0 | 0 | 0 | 2010 / 244 | ok |
| boost | bo-path-off-cancel-0 | tap  | 12x | 0 | None | 0 | 2841 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 12x | 0 | 133 | 2133 | 1258 / 82 | ok |
| boost | bo-on-ranks-pill | check | | | | | | ok: hero during the maghrib boost: eague Friends Global = 340 2x XP - Maghrib - 54 min ‘atima A d |
| boost | bo-on-ranks-idle | hook  | 12x | None | None | 0 | 1527 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 12x | 0 | 0 | 3467 | 9909 /  | ok |
| boost | bo-on-goals | tap  | 12x | 0 | 0 | 233 | 2207 / 1 | ok |
| boost | bo-on-goals-scroll | swipe  | 12x | 0 | 367 | 4167 | 6021 /  | ok |
| boost | bo-on-path | route #/learn | 12x | 0 | 0 | 0 | 2689 / 91 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 12x | 0 | 0 | 0 | 2427 / 293 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ok: My path during the maghrib boost: w some? START an 2x XP - Maghrib - 49 min GOAL 6 (4) |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
