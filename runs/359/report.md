# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **boost bo-ranks**: slow switch 767 ms
- **boost bo-ranks-next-line**: FAIL, hero: 
- **boost bo-league-goal-card**: FAIL, League goal card found; 9:10 & LAST WEEK'S LEAGUE 410 of 15, XP You moved up to Badr Top three move up. A new league starts today © Amina Test 9:10 & VA0 A Ai . LAST WEEK'S LEAGUE #2 410 XP of 15, You moved up to Badr Top th
- **boost bo-ranks-top-again-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg)
- **boost bo-ranks-fps-open**: nothing changed on screen
- **boost bo-goals-month-card**: FAIL, month card not found; 9:27 & 61 0 655 0” Choose your pace Start small and steady. You can change any goal later. Gentle Read 1 page - 33 dhikr Steady Read 2 pages - Memorise 1 ayah - 100 dhikr - Morning & evening adhkar De
- **boost bo-goals-scroll**: slow switch 600 ms
- **boost bo-stats**: blank 79 frames, first at +0 ms
- **boost bo-news**: slow switch 1000 ms
- **boost bo-news-month-row**: FAIL, Won the MashaAllah @ a badge - VA0 < News WS Ar today vA Challenge 
- **boost bo-on-ranks-pill**: FAIL, hero during the maghrib boost: 
- **boost bo-on-course-chip**: FAIL, course path during the maghrib boost: no chip read
- **boost bo-on-mypath-chip**: FAIL, My path during the maghrib boost: no chip read

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| boost | bo-ranks | tap  | 6x | 133 | 767 | 4600 | 1246 / 108 | ⚠ slow switch 767 ms |
| boost | bo-ranks-next-line | check | | | | | | ⚠ FAIL: hero:  |
| boost | bo-league-goal-card | check | | | | | | ⚠ FAIL: League goal card found; 9:10 & LAST WEEK'S LEAGUE 410 of 15, XP You moved up to Badr Top three move up. A new league starts today © Amina Test 9:10 & VA0 A Ai . LAST WEEK'S LEAGUE #2 410 XP of 15, You moved up to Badr Top th |
| boost | bo-ranks-top-again-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-bo-ranks-top-again.jpg) |
| boost | bo-ranks-top-again | tap  | 6x | 0 | 0 | 0 | 7904 /  | ok |
| boost | bo-ranks-fps-open | tap  | 6x | None | None | 0 | 4074 /  | ⚠ nothing changed on screen |
| boost | bo-ranks-scroll | swipe  | 6x | 0 | 0 | 4267 | 7196 /  | ok |
| boost | bo-goals | tap  | 6x | 0 | 0 | 867 | 2453 / 1 | ok |
| boost | bo-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 9:27 & 61 0 655 0” Choose your pace Start small and steady. You can change any goal later. Gentle Read 1 page - 33 dhikr Steady Read 2 pages - Memorise 1 ayah - 100 dhikr - Morning & evening adhkar De |
| boost | bo-goals-top | tap  | 6x | None | None | 0 | 1619 / 1 | ok |
| boost | bo-goals-fps-open | tap  | 6x | None | None | 0 | 2163 / 1 | ok |
| boost | bo-goals-scroll | swipe  | 6x | 0 | 600 | 4400 | 20847 /  | ⚠ slow switch 600 ms |
| boost | bo-stats | route #/me/stats | 6x | 0 | 0 | 3467 | 5061 / 4042 | ⚠ blank 79 frames, first at +0 ms |
| boost | bo-stats-hijri-shelf | check | | | | | | ok: shelf found; Hijri month badges 6 © @ 9:32 VA0 < Stats & badges 0 min 141 ON Surahs finish... Listened Al-Faatiha A page counts after 1% min on screen, never by swiping past. Counted on this device. Share my week Your  |
| boost | bo-news | route #/news | 6x | 0 | 1000 | 2700 | 1656 / 748 | ⚠ slow switch 1000 ms |
| boost | bo-news-unit-row | check | | | | | | ok: Finished unit 3 of Understand MashaAllah the Quran - 1h VA0 < News vA Challenge Maryam @ 7 da |
| boost | bo-news-month-row | check | | | | | | ⚠ FAIL: Won the MashaAllah @ a badge - VA0 < News WS Ar today vA Challenge  |
| boost | bo-path-off | route #/learn | 6x | 0 | 0 | 0 | 2301 / 184 | ok |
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
cut 84px: Surahs finished
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
