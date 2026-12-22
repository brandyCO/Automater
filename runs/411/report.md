# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **howmonth hm-ranks**: slow switch 2200 ms
- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-hm-goals.jpg)
- **howmonth hm-pace-tap-chooses**: FAIL, a tap on the Steady option sets a pace
- **howmonth hm-ranks2**: nothing changed on screen
- **howmonth hm-goals2**: slow first reaction 2467 ms
- **howmonth hm-goals-month-card-ar**: FAIL, month card (ar):  أخرى (3) كل أهداف اليوم 6/0 204 ~ © 5١ 90 + هدق الخاص تحدى الشهر حقق 30 هدفا 9 رجب 30/0 log: بقى‎ مناقس هذا الأسبوع 8 Yusuf Abdullah-Rahman 3408 365 © ©‏ هه ؟ 7:50 4 ه 0 556 د' )8 أهداف أخرى )3( كل أهدا

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 0 | 2200 | 2200 | 856 / 176 | ⚠ slow switch 2200 ms |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-hm-goals.jpg) |
| howmonth | hm-goals | tap  | 6x | 0 | 0 | 0 | 1740 /  | ok |
| howmonth | hm-pace-tap-chooses | check | | | | | | ⚠ FAIL: a tap on the Steady option sets a pace |
| howmonth | hm-ranks2 | tap  | 6x | None | None | 0 | 5170 /  | ⚠ nothing changed on screen |
| howmonth | hm-goals2 | tap  | 6x | 2467 | None | 0 | 1122 / 1 | ⚠ slow first reaction 2467 ms |
| howmonth | hm-month-no-raw-plural | check | | | | | | ok: days-left line: (not read) |
| howmonth | hm-goals-month-card-ar | check | | | | | | ⚠ FAIL: month card (ar):  أخرى (3) كل أهداف اليوم 6/0 204 ~ © 5١ 90 + هدق الخاص تحدى الشهر حقق 30 هدفا 9 رجب 30/0 log: بقى‎ مناقس هذا الأسبوع 8 Yusuf Abdullah-Rahman 3408 365 © ©‏ هه ؟ 7:50 4 ه 0 556 د' )8 أهداف أخرى )3( كل أهدا |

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
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
