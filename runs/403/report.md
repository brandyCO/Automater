# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **howmonth hm-ranks**: slow switch 1967 ms
- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-how-leagues-block**: FAIL, How sheet Leagues block read to its end
- **howmonth hm-how-boost-block**: FAIL, How sheet: (Boost hours block never on screen)
- **howmonth hm-how-goal-block**: FAIL, How sheet: (League goal block never on screen)
- **howmonth hm-goals**: slow switch 2033 ms
- **howmonth hm-pace-steady**: nothing changed on screen
- **howmonth hm-pace-steady2**: nothing changed on screen
- **howmonth hm-goals-month-card**: FAIL, month card not found; 

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 0 | 1967 | 2400 | 751 / 150 | ⚠ slow switch 1967 ms |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-how | tap  | 6x | 0 | 0 | 967 | 8174 /  | ok |
| howmonth | hm-how-leagues-block | check | | | | | | ⚠ FAIL: How sheet Leagues block read to its end |
| howmonth | hm-how-boost-block | check | | | | | | ⚠ FAIL: How sheet: (Boost hours block never on screen) |
| howmonth | hm-how-goal-block | check | | | | | | ⚠ FAIL: How sheet: (League goal block never on screen) |
| howmonth | hm-how-reaches-end | check | | | | | | ok: How sheet end:  330 ® 285 10 Bilal ® 240 11 @ Aisha v BOTTOM 3 MOVE DOWN Ws vy @®195 12 Salman Ws vy ®150 13 Ruqayya 14 Anas vy ®105 When the week ends, the top 3 move up a tier and the bottom 3 move down. aa GC a @ |
| howmonth | hm-how-close | key KEYCODE_BACK | 6x | 0 | None | 867 |  / 263 | ok |
| howmonth | hm-goals | tap  | 6x | 0 | 2033 | 2533 | 591 / 79 | ⚠ slow switch 2033 ms |
| howmonth | hm-pace-steady | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| howmonth | hm-pace-steady2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| howmonth | hm-ranks2 | tap  | 6x | 0 | 0 | 0 | 1626 / 1 | ok |
| howmonth | hm-goals2 | tap  | 6x | None | None | 0 | 932 / 40 | ok |
| howmonth | hm-goals-month-card | check | | | | | | ⚠ FAIL: month card not found;  |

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
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
