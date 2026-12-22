# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-how-leagues-block**: FAIL, How sheet Leagues block read to its end
- **howmonth hm-pace-steady**: blank 10 frames, first at +0 ms; dark flash at +0 ms
- **howmonth hm-ranks2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn/1","html":"","dialogs":[],"nav":"tabbar","at702":["div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div. (bar-probe.txt, shots/probe-hm-ranks2.jpg)
- **howmonth hm-goals2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn/1","html":"","dialogs":[],"nav":"tabbar","at702":["div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div. (bar-probe.txt, shots/probe-hm-goals2.jpg)
- **howmonth hm-goals-month-card**: FAIL, month card not found; 4:57 & VA0 Al-Faatiha eco 1:1 Learn 1 new ayah - Listen Ca SS A 4 eG BA 39 ad | sat 22-4 2 Ey ie 1. In the name of Allah, the Entirely Merciful, the Especially Merciful Your turn | know it, practise 1

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 0 | 100 | 2500 | 699 / 109 | ok |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-how | tap  | 6x | 0 | 0 | 800 | 3217 /  | ok |
| howmonth | hm-how1 | tap  | 6x | 0 | 0 | 2733 | 5956 / 300 | ok |
| howmonth | hm-how-leagues-block | check | | | | | | ⚠ FAIL: How sheet Leagues block read to its end |
| howmonth | hm-how-boost-block | check | | | | | | ok: How sheet: Boost hours: 2x XP For an hour after Fajr and an hour after Maghrib, by your own prayer times, XP counts double. A lesson started inside the hour counts in full. Not on to |
| howmonth | hm-how-goal-block | check | | | | | | ok: How sheet: Each week your whole league works toward one XP total (200 XP a player). When the league reaches it, everyone who earned XP that week opens 50 Light. 4:37 @ VA0 Sahaba's journey in |
| howmonth | hm-how-reaches-end | check | | | | | | ok: How sheet end: rd updates by itself. Numbers are checked on our server: they can only grow as fast as real time allows, and dhikr taps and Light are never ranked. XP measures effort in the app, not reward with Allah |
| howmonth | hm-how-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 9416 /  | ok |
| howmonth | hm-goals | tap  | 6x | 0 | None | 0 | 1750 / 192 | ok |
| howmonth | hm-pace-steady | tap  | 6x | 0 | 0 | 1833 | 2838 / 1704 | ⚠ blank 10 frames, first at +0 ms; dark flash at +0 ms |
| howmonth | hm-pace-steady2 | tap  | 6x | 0 | None | 233 |  /  | ok |
| howmonth | hm-ranks2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn/1","html":"","dialogs":[],"nav":"tabbar","at702":["div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div. (bar-probe.txt, shots/probe-hm-ranks2.jpg) |
| howmonth | hm-ranks2 | tap  | 6x | 0 | None | 200 | 1352 /  | ok |
| howmonth | hm-goals2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn/1","html":"","dialogs":[],"nav":"tabbar","at702":["div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div.screen.screen-learn.learn","div. (bar-probe.txt, shots/probe-hm-goals2.jpg) |
| howmonth | hm-goals2 | tap  | 6x | 0 | None | 0 | 1329 /  | ok |
| howmonth | hm-goals-month-card | check | | | | | | ⚠ FAIL: month card not found; 4:57 & VA0 Al-Faatiha eco 1:1 Learn 1 new ayah - Listen Ca SS A 4 eG BA 39 ad | sat 22-4 2 Ey ie 1. In the name of Allah, the Entirely Merciful, the Especially Merciful Your turn | know it, practise 1 |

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
