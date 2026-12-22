# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **howmonth hm-ranks**: blank 40 frames, first at +2200 ms; slow first reaction 367 ms; slow switch 3533 ms
- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-how-leagues-block**: FAIL, How sheet Leagues block read to its end
- **howmonth hm-how-boost-block**: FAIL, How sheet: (Boost hours block never on screen)
- **howmonth hm-how-goal-block**: FAIL, How sheet: (League goal block never on screen)
- **howmonth hm-how-reaches-end**: FAIL, How sheet end: 
- **howmonth hm-how-close**: nothing changed on screen
- **howmonth hm-goals-month-card**: FAIL, month card not found; 

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 367 | 3533 | 4200 | 2730 / 1699 | ⚠ blank 40 frames, first at +2200 ms; slow first reaction 367 ms; slow switch 3533 ms |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-how | tap  | 6x | 0 | 0 | 0 | 5357 /  | ok |
| howmonth | hm-how1 | tap  | 6x | 0 | 0 | 3700 | 7311 / 381 | ok |
| howmonth | hm-how2 | tap  | 6x | 0 | 0 | 0 | 8712 /  | ok |
| howmonth | hm-how-leagues-block | check | | | | | | ⚠ FAIL: How sheet Leagues block read to its end |
| howmonth | hm-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (Boost hours block never on screen) |
| howmonth | hm-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (League goal block never on screen) |
| howmonth | hm-how-reaches-end | check | | | | | | ⚠ FAIL: How sheet end:  |
| howmonth | hm-how-close | key KEYCODE_BACK | 6x | None | None | 0 | 9569 / 582 | ⚠ nothing changed on screen |
| howmonth | hm-goals | tap  | 6x | 0 | None | 1000 | 7754 / 57 | ok |
| howmonth | hm-goals-month-card | check | | | | | | ⚠ FAIL: month card not found;  |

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
