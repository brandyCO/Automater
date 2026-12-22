# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **howmonth hm-ranks**: slow switch 1767 ms
- howmonth hm-ranks2-moment-0: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-1: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- howmonth hm-ranks2-moment-2: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **howmonth hm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar nb-hide","screen":"scre (bar-probe.txt, shots/probe-hm-goals.jpg)
- **howmonth hm-pace-tap-chooses**: FAIL, a tap on the Steady option sets a pace
- **howmonth hm-ranks2**: nothing changed on screen
- **howmonth hm-goals2**: nothing changed on screen
- **howmonth hm-month-no-raw-plural**: FAIL, days-left line: (not read)
- **howmonth hm-goals-month-card-ar**: FAIL, month card (ar): 

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| howmonth | hm-ranks | tap  | 6x | 0 | 1767 | 2200 | 642 / 74 | ⚠ slow switch 1767 ms |
| howmonth | hm-ranks2-moment-0 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-1 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-ranks2-moment-2 | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| howmonth | hm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar nb-hide","screen":"scre (bar-probe.txt, shots/probe-hm-goals.jpg) |
| howmonth | hm-goals | tap  | 6x | 0 | 0 | 0 | 2176 /  | ok |
| howmonth | hm-pace-tap-chooses | check | | | | | | ⚠ FAIL: a tap on the Steady option sets a pace |
| howmonth | hm-ranks2 | tap  | 6x | None | None | 0 | 8070 /  | ⚠ nothing changed on screen |
| howmonth | hm-goals2 | tap  | 6x | None | None | 0 | 11559 / 4720 | ⚠ nothing changed on screen |
| howmonth | hm-month-no-raw-plural | check | | | | | | ⚠ FAIL: days-left line: (not read) |
| howmonth | hm-goals-month-card-ar | check | | | | | | ⚠ FAIL: month card (ar):  |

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
