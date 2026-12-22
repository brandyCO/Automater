# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **boost bo-ranks**: blank 32 frames, first at +2433 ms; slow switch 2333 ms
- **boost bo-league-goal-card**: FAIL, League goal card found; ~ SS —S> “Last WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr Top three move up. A new league starts today G Amina Test Continue . & ~ \\ — “Last WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr
- **boost bo-ranks-top-again-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg)
- **boost bo-ranks-fps-open**: nothing changed on screen
- **boost bo-goals**: blank 16 frames, first at +0 ms
- **boost bo-goals-month-card**: FAIL, month card not found; 9:14 & Ww 25 ED a This week's Duel ends in3 days » rival You Yusuf Abdullah-Rahman @ 340 @ 365 NEXT UP Light today’s flame Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > SEVEN DAYS 
- **boost bo-goals-fps-open**: slow first reaction 267 ms
- **boost bo-stats**: blank 23 frames, first at +0 ms
- **boost bo-news**: slow switch 667 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah Understand O the Quran - 1h Khadija Bint ... Friend Won the Mas
- **boost bo-news-month-row**: FAIL, Won the MashaAllah Lar 9:18 & < News Maryam @ 7 day friend streak Y
- **boost bo-path-off**: blank 21 frames, first at +333 ms; slow switch 1033 ms
- **boost bo-on-ranks-pill**: FAIL, hero during the fajr boost: 9:24 fa League Friends Global Badr league - Top 3 move up - Ends in 3d8h “dm 4 4 € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yu
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-path-idle**: nothing changed on screen
- **boost bo-on-mypath-coach-0-continue**: blank 26 frames, first at +833 ms; slow first reaction 833 ms; slow switch 1700 ms
- **boost bo-on-mypath-chip**: FAIL, My path during the fajr boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 0 | 2333 | 3500 | 1408 / 1177 | ⚠ blank 32 frames, first at +2433 ms; slow switch 2333 ms |
| boost | bo-ranks-next-line | check | | | | | | ok: hero: 8:59 fa League Friends Global Badr league - Top 3 move up - Ends in 3d9h Next 2x XP: after Maghrib 6:00 PM a G € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yusuf Abdullah-Rahman - about 3  |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; ~ SS —S> “Last WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr Top three move up. A new league starts today G Amina Test Continue . & ~ \\ — “Last WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr |
| boost | bo-ranks-top-again-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg) |
| boost | bo-ranks-top-again | tap  | 6x | 0 | 0 | 0 | 11014 /  | ok |
| boost | bo-ranks-fps-open | tap  | 6x | None | None | 0 | 8700 /  | ⚠ nothing changed on screen |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | 0 | 3467 | 5464 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 0 | 1100 | 2338 / 818 | ⚠ blank 16 frames, first at +0 ms |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 9:14 & Ww 25 ED a This week's Duel ends in3 days » rival You Yusuf Abdullah-Rahman @ 340 @ 365 NEXT UP Light today’s flame Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > SEVEN DAYS  |
| boost | bo-goals-top | tap  | 6x | 0 | 0 | 0 | 1704 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | 267 | 267 | 267 | 1404 / 1 | ⚠ slow first reaction 267 ms |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 0 | 3400 |  /  | ok |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 1400 | 2070 / 1625 | ⚠ blank 23 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. 0:17 & < Stats & badges 0 0 min Pages read Listened A page counts after 1% min on screen, never by swiping past. Counted on this d |
| boost | bo-news | route #/news | 6x | 0 | 667 | 1400 | 780 / 382 | ⚠ slow switch 667 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah Understand O the Quran - 1h Khadija Bint ... Friend Won the Mas |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah Lar 9:18 & < News Maryam @ 7 day friend streak Y |
| boost | bo-path-off | route #/learn | 6x | 0 | 1033 | 1033 | 1836 / 1063 | ⚠ blank 21 frames, first at +333 ms; slow switch 1033 ms |
| boost | bo-path-off-cancel-0 | tap  | 6x | 0 | None | 0 | 1761 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 6x | 0 | 0 | 2100 | 822 / 132 | ok |
| boost | bo-on-ranks-pill | check | | | | | | ⚠ FAIL: hero during the fajr boost: 9:24 fa League Friends Global Badr league - Top 3 move up - Ends in 3d8h “dm 4 4 € Fatima Az-Zahra Khadija Bint Khuwaylid Yusuf You 340 Abdullah-Rahman 365° Read 50 pages this week SD 25 XP to pass Yu |
| boost | bo-on-ranks-idle | hook  | 6x | None | None | 0 | 10305 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 6x | 0 | 0 | 3200 | 10968 /  | ok |
| boost | bo-on-goals | tap  | 6x | 0 | 0 | 1067 | 967 / 91 | ok |
| boost | bo-on-goals-scroll | swipe  | 6x | 0 | 0 | 3600 |  /  | ok |
| boost | bo-on-path | route #/learn | 6x | 0 | 0 | 0 | 2063 / 91 | ok |
| boost | bo-on-course-chip | check | | | | | | ok: course path during the fajr boost:  FF START == v * 2x XP - Fajr - 51 min START LESS |
| boost | bo-on-path-idle | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 6x | 0 | 300 | 300 | 524 / 96 | ok |
| boost | bo-on-mypath-coach-0-continue | tap  | 6x | 833 | 1700 | 2400 | 2314 / 1408 | ⚠ blank 26 frames, first at +833 ms; slow first reaction 833 ms; slow switch 1700 ms |
| boost | bo-on-mypath-chip | check | | | | | | ⚠ FAIL: My path during the fajr boost: no chip read |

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
