# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **boost bo-ranks**: blank 165 frames, first at +2600 ms; slow first reaction 200 ms; slow switch 900 ms
- boost bo-ranks-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'] on screen
- boost bo-ranks-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'] on screen
- boost bo-ranks-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah', 'متابعة'] on screen
- **boost bo-ranks-next-line**: FAIL, hero: LAST WEEK'S LEAGUE #2 «410 of 15 You moved up to Badr Top three move up. A new league starts today © Amina Test VA0 Nie LAST WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr Top three move up. A new league starts today © Amina Test
- **boost bo-league-goal-card**: FAIL, League goal card found; LAST WEEK'S LEAGUE . #2 410 of 15° a You moved up to Badr Top three move up. A new league starts today © Amina Test 9:04 4 VA0 NU @ = LAST WEEK'S LEAGUE #2 410 of 15° You moved up to Badr Top three mo
- **boost bo-ranks-top-again-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg)
- **boost bo-ranks-fps-open**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 9:18 6 0 65/5 Devoted a You Yusuf Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > Today
- **boost bo-stats**: blank 61 frames, first at +0 ms
- **boost bo-news**: slow switch 1000 ms
- **boost bo-news-unit-row**: FAIL, Finished unit 3 of MashaAllah Understand the Quran - 1h VA0 < News vA Challenge Maryam @ 7 da
- **boost bo-news-month-row**: FAIL, Won the MashaAllah @ a badge - Ibrahim Friend Ciniehad 9:24 & VA0 <
- **boost bo-on-ranks**: slow switch 633 ms
- **boost bo-on-ranks-idle**: nothing changed on screen
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-path-idle**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 12x | 200 | 900 | 2600 | 7081 / 6235 | ⚠ blank 165 frames, first at +2600 ms; slow first reaction 200 ms; slow switch 900 ms |
| boost | bo-ranks-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah, متابعة | | | | | | ⚠ |
| boost | bo-ranks-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah, متابعة | | | | | | ⚠ |
| boost | bo-ranks-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah, متابعة | | | | | | ⚠ |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero: LAST WEEK'S LEAGUE #2 «410 of 15 You moved up to Badr Top three move up. A new league starts today © Amina Test VA0 Nie LAST WEEK'S LEAGUE #2 410 of 15 XP You moved up to Badr Top three move up. A new league starts today © Amina Test |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; LAST WEEK'S LEAGUE . #2 410 of 15° a You moved up to Badr Top three move up. A new league starts today © Amina Test 9:04 4 VA0 NU @ = LAST WEEK'S LEAGUE #2 410 of 15° You moved up to Badr Top three mo |
| boost | bo-ranks-top-again-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg) |
| boost | bo-ranks-top-again | tap  | 12x | 0 | 0 | 0 | 10455 /  | ok |
| boost | bo-ranks-fps-open | tap  | 12x | None | None | 0 | 11688 /  | ⚠ nothing changed on screen |
| boost | bo-ranks-scroll | swipe  | 12x | 0 | 0 | 2867 | 4664 /  | ok |
| boost | bo-goals | tap  | 12x | 0 | 0 | 733 | 1403 / 140 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 9:18 6 0 65/5 Devoted a You Yusuf Abdullah-Rahman @ 340 @ 365 E> Yusuf Abdullah-Rahman leads by 25 NEXT UP Light today’s flame @ Read one page and it catches Start a journey (Khatm, Juz ‘Amma) > Today |
| boost | bo-goals-top | tap  | 12x | 0 | 0 | 0 | 1944 / 115 | ok |
| boost | bo-goals-fps-open | tap  | 12x | 0 | 0 | 0 | 1240 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 12x | 0 | 0 | 3800 | 6811 /  | ok |
| boost | bo-stats | route #/me/stats | 12x | 0 | 0 | 2467 | 3612 / 2966 | ⚠ blank 61 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges Meet your goals through a Hijri month to win its badge. July 6 © @ 9:23 & < Stats & badges A page counts after 1% min on screen, never by swiping past. Counted on this device. Your golde |
| boost | bo-news | route #/news | 12x | 0 | 1000 | 1333 | 1130 / 771 | ⚠ slow switch 1000 ms |
| boost | bo-news-unit-row | check | | | | | | ⚠ FAIL: Finished unit 3 of MashaAllah Understand the Quran - 1h VA0 < News vA Challenge Maryam @ 7 da |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah @ a badge - Ibrahim Friend Ciniehad 9:24 & VA0 < |
| boost | bo-path-off | route #/learn | 12x | 0 | 0 | 0 | 1617 / 212 | ok |
| boost | bo-path-off-cancel-0 | tap  | 12x | 0 | None | 0 | 3037 /  | ok |
| boost | bo-no-chip-outside | check | | | | | | ok: course path outside a boost: no chip |
| boost | bo-on-ranks | tap  | 12x | 0 | 633 | 1867 | 645 / 75 | ⚠ slow switch 633 ms |
| boost | bo-on-ranks-pill | check | | | | | | ok: hero during the maghrib boost: eague Friends Global = 340 2x XP - Maghrib - 55 min ‘atima A d |
| boost | bo-on-ranks-idle | hook  | 12x | None | None | 0 | 6866 /  | ⚠ nothing changed on screen |
| boost | bo-on-ranks-scroll | swipe  | 12x | 0 | 0 | 3367 | 5070 /  | ok |
| boost | bo-on-goals | tap  | 12x | 0 | 0 | 333 | 1177 / 1 | ok |
| boost | bo-on-goals-scroll | swipe  | 12x | 0 | 0 | 3300 | 12236 /  | ok |
| boost | bo-on-path | route #/learn | 12x | 0 | 0 | 0 | 2000 / 125 | ok |
| boost | bo-on-course-chip | check | | | | | | ⚠ FAIL: course path during the maghrib boost: no chip read |
| boost | bo-on-path-idle | hook  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| boost | bo-on-mypath | route #/learn | 12x | 0 | 0 | 0 | 804 / 222 | ok |
| boost | bo-on-mypath-chip | check | | | | | | ok: My path during the maghrib boost: w some? START an 2x XP - Maghrib - 48 min GOAL 6 (4) |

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
