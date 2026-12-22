# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **boost bo-ranks**: slow switch 1867 ms
- **boost bo-how**: slow first reaction 3033 ms; slow switch 3033 ms
- **boost bo-how-boost-block**: FAIL, How sheet: (not read)
- **boost bo-how-goal-block**: FAIL, How sheet: (not read)
- **boost bo-pace-steady**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 10:53 6° 055 a o° Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches nes Start a journey (Khatm, Juz ‘'Amma) > SEVEN DAYS OF GIFTS Today's gift is waiting @ A
- **boost bo-stats**: blank 15 frames, first at +0 ms
- **boost bo-news**: slow switch 833 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah Understand the Quran - 1h ZN Khadija Bint «» Friend VA0 < News 
- **boost bo-news-month-row**: FAIL, Won the MashaAllah Rajab badge- 5h Ibrahim Friend Finished VA0 < Ne
- **boost bo-on-ranks**: slow switch 1900 ms
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 0 | 1867 | 2333 | 680 / 96 | ⚠ slow switch 1867 ms |
| boost | bo-ranks-next-line | check | | | | | | ok: hero: 10:34 e + @ 5/5 fald League Friends Global Badr league - Top 3 move up - Ends in 3d7h Next 2x XP: after Maghrib 6:00 PM € © Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You ® 340 Abdullah-Rahman © @ 365° Read 50 pages this week 25 XP to pass Yusuf €3 Abdullah- |
| boost | bo-ranks-2-moment-0 | tap Continue | 6x | 0 | 0 | 0 | 9503 /  | ok |
| boost | bo-how | tap  | 6x | 3033 | 3033 | 5333 | 10757 / 400 | ⚠ slow first reaction 3033 ms; slow switch 3033 ms |
| boost | bo-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (not read) |
| boost | bo-how-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 3342 /  | ok |
| boost | bo-league-goal-card | check | | | | | | ok: League goal card found; League goal 4.9k / 2.8k XP fot Your league reached its goal! A TOP 3 MOVE UP Fatima 4 @600 Az-Zahra =m 6 a @ yN e 0 0 @ 5/5 n® League Friends Global ‘atima A dija B uwa 555 600 510 You Yusuf Abdullah-Rahman ® 34 |
| boost | bo-ranks-top-again | tap  | 6x | 0 | None | 300 | 1598 / 262 | ok |
| boost | bo-ranks-fps-open | tap  | 6x | 0 | 0 | 0 | 1112 / 1 | ok |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | 0 | 4067 | 5679 /  | ok |
| boost | bo-goals | tap  | 6x | None | None | 0 | 1077 / 1 | ok |
| boost | bo-pace-steady | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-goals-again | tap  | 6x | 0 | 0 | 0 | 1265 / 1 | ok |
| boost | bo-goals-2 | tap  | 6x | None | None | 0 | 1166 / 7 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 10:53 6° 055 a o° Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches nes Start a journey (Khatm, Juz ‘'Amma) > SEVEN DAYS OF GIFTS Today's gift is waiting @ A |
| boost | bo-goals-top | tap  | 6x | 0 | 0 | 0 | 1171 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | 0 | 0 | 0 | 1646 / 3 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 0 | 3533 | 13931 /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 500 | 933 | 1347 / 617 | ⚠ blank 15 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. @ 6 © @ 10:55 VA0 < Stats & badges 0 0 min Pages read Listened A page counts after 1% min on screen, never by swiping past. Counte |
| boost | bo-news | route #/news | 6x | 0 | 833 | 1467 | 893 / 406 | ⚠ slow switch 833 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah Understand the Quran - 1h ZN Khadija Bint «» Friend VA0 < News  |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah Rajab badge- 5h Ibrahim Friend Finished VA0 < Ne |
| boost | bo-path-off | route #/learn | 6x | 0 | 0 | 0 | 1055 / 198 | ok |
| boost | bo-path-off-cancel-0 | tap  | 6x | 0 | None | 0 | 2467 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 1900 | 2300 | 1014 / 63 | ⚠ slow switch 1900 ms |
| boost | bo-on-ranks-pill | check | | | | | | ok: hero during the maghrib boost: eague Friends Global = 340 2x XP - Maghrib - 55 min ‘atima A d |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 7160 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 0 | 2100 | 11770 /  | ok |
| boost | bo-on-goals | tap  | 6x | 0 | 0 | 200 | 1470 / 184 | ok |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 0 | 3667 | 16719 /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 0 | 0 | 1793 / 137 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 0 | 0 | 371 / 52 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ok: My path during the maghrib boost: w some? START an 2x XP - Maghrib - 51 min GOAL 6 (4) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
