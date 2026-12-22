# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **howmonth hm-ranks**: slow switch 2067 ms
- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-how-leagues-block**: FAIL, How sheet Leagues block read to its end

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 0 | 2067 | 2667 | 1297 / 128 | ⚠ slow switch 2067 ms |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-how | tap  | 6x | 0 | 0 | 400 | 1934 /  | ok |
| howmonth | hm-how1 | tap  | 6x | 0 | 0 | 2667 | 11224 / 517 | ok |
| howmonth | hm-how-leagues-block | check | | | | | | ⚠ FAIL: How sheet Leagues block read to its end |
| howmonth | hm-how-boost-block | check | | | | | | ok: How sheet: Boost hours: 2x XP For an hour after Fajr and an hour after Maghrib, by your own prayer times, XP counts double. A lesson started inside the hour counts in full. Not on to |
| howmonth | hm-how-goal-block | check | | | | | | ok: How sheet: Each week your whole league works toward one XP total (200 XP a player). When the league reaches it, everyone who earned XP that week opens 50 Light. € When does my XP show? A few  |
| howmonth | hm-how-reaches-end | check | | | | | | ok: How sheet end: rd updates by itself. Numbers are checked on our server: they can only grow as fast as real time allows, and dhikr taps and Light are never ranked. XP measures effort in the app, not reward with Allah |
| howmonth | hm-how-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 4262 /  | ok |
| howmonth | hm-goals | tap  | 6x | 0 | 0 | 67 | 1597 / 1 | ok |
| howmonth | hm-pace-steady | tap  | 6x | 0 | None | 2300 | 3772 /  | ok |
| howmonth | hm-pace-tap-chooses | check | | | | | | ok: a tap on the Steady option sets a pace |
| howmonth | hm-ranks2 | tap  | 6x | 0 | 0 | 1433 | 1591 / 1 | ok |
| howmonth | hm-goals2 | tap  | 6x | None | None | 0 | 1504 / 1 | ok |
| howmonth | hm-goals-month-card | check | | | | | | ok: month card found; MONTHLY CHALLENGE Meet 30 goals in Rajab 0/30 {n, plural, one {# day left} other {# days left}} ®@ 6:06 6° 655 ag 0° Subhan Allah €& 0/100 +10 More goals (3) Every goal today 0/6 = Tasbih + My own goal MONTH |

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
