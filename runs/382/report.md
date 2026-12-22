# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **boost bo-ranks**: blank 31 frames, first at +2300 ms; slow first reaction 500 ms; slow switch 3333 ms
- boost bo-ranks-2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'] on screen
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-league-goal-card**: FAIL, League goal card found; League goal XP Your league reached its goal! A TOP 3 MOVE UP MS 10:49 e Ww 5/5 League Friends Global Vm ~ ® Fatima Az-Zahra Khadija Bint You Abdullah- Rahmad ©) «340 © ® 365° Read 50 pages this week SD 25 XP to 
- **boost bo-ranks-top-again**: blank 14 frames, first at +0 ms
- **boost bo-ranks-fps-open**: blank 14 frames, first at +0 ms
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 11:01 4 WV 25 ED a 0° buy & payso 1 Morning & evening adhkar Devoted Read 5 pages - Memorise 3 ayat - 300 dhikr - Morning & evening adhkar This week's Duel ends in3 days » rival a 2° You Yusuf Abdulla
- **boost bo-stats**: blank 23 frames, first at +0 ms
- **boost bo-news**: slow switch 633 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah Understand the Quran - 1h < News vA Challenge Maryam 7 day frie
- **boost bo-news-month-row**: FAIL, (no "Won the" row read)
- **boost bo-path-off**: slow switch 933 ms
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 11:08 4 fa League Friends Global Badr league - Top 3 move up - Ends in 3d6h a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yusuf
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-goals**: slow first reaction 767 ms; slow switch 767 ms
- **boost bo-on-path**: blank 15 frames, first at +0 ms
- **boost bo-on-path-idle**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 500 | 3333 | 3333 | 1453 / 820 | ⚠ blank 31 frames, first at +2300 ms; slow first reaction 500 ms; slow switch 3333 ms |
| boost | bo-ranks-next-line | check | | | | | | ok: hero: 10:35 4 fa League Friends Global Badr league - Top 3 move up - Ends in 3d7h Next 2x XP: after Maghrib - 6:00 PM € Fatima Az-Zahra Khadija Bint Khuwaylid You Yusuf Abdullah-Rahman (Fe @ 340 365° Read 50 pages this week SD 25 XP to pass Yusuf wi) Abdullah-Rahman |
| boost | bo-ranks-2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah, متابعة | | | | | | ⚠ |
| boost | bo-ranks-2-moment-1 | tap Continue | 6x | 0 | 0 | 667 | 2143 /  | ok |
| boost | bo-how | tap  | 6x | 0 | 0 | 1700 | 1959 / 366 | ok |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 4490 /  | ok |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; League goal XP Your league reached its goal! A TOP 3 MOVE UP MS 10:49 e Ww 5/5 League Friends Global Vm ~ ® Fatima Az-Zahra Khadija Bint You Abdullah- Rahmad ©) «340 © ® 365° Read 50 pages this week SD 25 XP to  |
| boost | bo-ranks-top-again | tap  | 6x | 0 | 0 | 467 | 2296 / 460 | ⚠ blank 14 frames, first at +0 ms |
| boost | bo-ranks-fps-open | tap  | 6x | 0 | 0 | 467 | 1930 / 1 | ⚠ blank 14 frames, first at +0 ms |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | 0 | 3900 | 6156 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 0 | 0 | 2174 / 1 | ok |
| boost | bo-pace-steady | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 6x | 0 | 0 | 0 | 2254 / 17 | ok |
| boost | bo-goals-2 | tap  | 6x | 0 | 0 | 0 | 1796 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 11:01 4 WV 25 ED a 0° buy & payso 1 Morning & evening adhkar Devoted Read 5 pages - Memorise 3 ayat - 300 dhikr - Morning & evening adhkar This week's Duel ends in3 days » rival a 2° You Yusuf Abdulla |
| boost | bo-goals-top | tap  | 6x | None | None | 0 | 1405 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | None | None | 0 | 1322 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 0 | 3700 |  /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 1467 | 1806 / 1184 | ⚠ blank 23 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. GC) eK Rajab 0/30 11:04 < Stats & badges A page counts after 1% min on screen, never by swiping past. Counted on this device. Your |
| boost | bo-news | route #/news | 6x | 0 | 633 | 1767 | 1290 / 601 | ⚠ slow switch 633 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah Understand the Quran - 1h < News vA Challenge Maryam 7 day frie |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: (no "Won the" row read) |
| boost | bo-path-off | route #/learn | 6x | 0 | 933 | 933 | 1601 / 646 | ⚠ slow switch 933 ms |
| boost | bo-path-off-cancel-0 | tap  | 6x | 0 | None | 0 | 2039 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 0 | 2900 | 1160 / 204 | ok |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the maghrib boost: 11:08 4 fa League Friends Global Badr league - Top 3 move up - Ends in 3d6h a € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yusuf |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 8177 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 0 | 4200 | 10065 /  | ok |
| boost | bo-on-goals | tap  | 6x | 767 | 767 | 767 | 1989 / 1 | ⚠ slow first reaction 767 ms; slow switch 767 ms |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 0 | 4400 | 13747 /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 500 | 500 | 1795 / 164 | ⚠ blank 15 frames, first at +0 ms |
| boost | bo-on-course-chip | check | | | | | | ok: course path during the maghrib boost:  FF START == v * 2x XP - Maghrib - 52 min START LESS |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 0 | 0 | 504 / 101 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ok: My path during the maghrib boost: know some? START 2x XP - Maghrib - 50 min = CONTINUE |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/bo-path-off-cancel-0: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
boost/bo-on-path-idle: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
