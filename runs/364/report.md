# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **boost bo-ranks**: blank 13 frames, first at +1933 ms
- **boost bo-league-goal-card**: FAIL, League goal card found; 9:55 VAG 5) aA v League Friends Global Badr league Top 3 move up - Ends in 3d8h Next 2x XP: after Maghrib - 6:00 PM a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 5
- **boost bo-ranks-top-again**: blank 26 frames, first at -100 ms; slow first reaction 767 ms; slow switch 767 ms
- **boost bo-ranks-fps-open**: blank 3 frames, first at -100 ms
- **boost bo-goals-month-card**: FAIL, month card not found; 9:59 IL Ww 25 ED a 0° 2° Yusuf You Abdullah-Rahman @ 340 @ 365 > NEXT UP Light today’s flame Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > SEVEN DAYS OF GIFTS Today's gift is waiti
- **boost bo-stats**: blank 24 frames, first at +0 ms
- **boost bo-news**: slow switch 733 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah Understand O the Quran - 1h Khadija Bint ... Friend Won the Mas
- **boost bo-news-month-row**: FAIL, Won the MashaAllah @ badae - 10:01 940 < News Maryam @ 7 day friend
- **boost bo-path-off**: blank 9 frames, first at +667 ms; slow switch 967 ms
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 10:04 IL VAG aA v League Friends Global Badr league Top 3 move up - Ends in 3d7h a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass 
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-path-idle**: nothing changed on screen
- **boost bo-on-mypath-coach-0-continue**: blank 20 frames, first at +1133 ms; slow first reaction 1133 ms; slow switch 1933 ms
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 0 | 0 | 2367 | 1230 / 296 | ⚠ blank 13 frames, first at +1933 ms |
| boost | bo-ranks-next-line | check | | | | | | ok: hero: 9:53 IL VAG 5) aA v League Friends Global Badr league Top 3 move up - Ends in 3d8h Next 2x XP: after Maghrib 6:00 PM G € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yusuf Abdullah-Rahman -  |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; 9:55 VAG 5) aA v League Friends Global Badr league Top 3 move up - Ends in 3d8h Next 2x XP: after Maghrib - 6:00 PM a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 5 |
| boost | bo-ranks-top-again | tap  | 6x | 767 | 767 | 900 | 2111 / 848 | ⚠ blank 26 frames, first at -100 ms; slow first reaction 767 ms; slow switch 767 ms |
| boost | bo-ranks-fps-open | tap  | 6x | 0 | 0 | 0 | 1820 / 5 | ⚠ blank 3 frames, first at -100 ms |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | 0 | 3333 | 4922 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 0 | 0 | 1485 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 9:59 IL Ww 25 ED a 0° 2° Yusuf You Abdullah-Rahman @ 340 @ 365 > NEXT UP Light today’s flame Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > SEVEN DAYS OF GIFTS Today's gift is waiti |
| boost | bo-goals-top | tap  | 6x | 0 | 0 | 0 | 1256 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | 0 | 0 | 0 | 1573 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 0 | 3300 |  /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 1233 | 2403 / 2204 | ⚠ blank 24 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. az 10:01 940 < Stats & badges This week This month All time 0 0 min Pages read Listened A page counts after 1% min on screen, neve |
| boost | bo-news | route #/news | 6x | 0 | 733 | 1333 | 896 / 419 | ⚠ slow switch 733 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah Understand O the Quran - 1h Khadija Bint ... Friend Won the Mas |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah @ badae - 10:01 940 < News Maryam @ 7 day friend |
| boost | bo-path-off | route #/learn | 6x | 0 | 967 | 967 | 2147 / 925 | ⚠ blank 9 frames, first at +667 ms; slow switch 967 ms |
| boost | bo-path-off-cancel-0 | tap  | 6x | 0 | None | 0 | 2233 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 0 | 2567 | 829 / 1 | ok |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost: 10:04 IL VAG aA v League Friends Global Badr league Top 3 move up - Ends in 3d7h a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass  |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 770 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 0 | 3133 | 12149 /  | ok |
| boost | bo-on-goals | tap  | 6x | 0 | 0 | 0 | 1815 / 128 | ok |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 0 | 3133 |  /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 0 | 0 | 1395 / 230 | ok |
| boost | bo-on-course-chip | check | | | | | | ok: course path during the maghrib boost: TART 00 == v * * 2x XP - Maghrib - 53 min START LESS |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 67 | 67 | 359 / 51 | ok |
| boost | bo-on-mypath-coach-0-continue | tap  | 6x | 1133 | 1933 | 3100 | 2496 / 2014 | ⚠ blank 20 frames, first at +1133 ms; slow first reaction 1133 ms; slow switch 1933 ms |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the maghrib boost: no chip read |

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
