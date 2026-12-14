# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **lightmain lm-switch-to-dark**: slow switch 2067 ms
- **lightmain lm-dark-cold-goals**: slow switch 2067 ms
- **lightmain lm-dark-cold-learn**: blank 3 frames, first at -100 ms
- **lightmain lm-dark-cold-read**: slow first reaction 933 ms
- **lightmain lm-dark-warm-goals**: slow switch 2067 ms
- **lightmain lm-dark-warm-learn**: blank 1 frames, first at -100 ms
- **lightmain lm-dark-warm-me**: slow first reaction 633 ms
- **lightmain lm-dark-warm-read**: slow first reaction 767 ms
- **lightmain lm-switch-to-light**: slow switch 15233 ms
- **lightmain lm-light-cold-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-goals.jpg)
- **lightmain lm-light-cold-goals**: slow switch 16200 ms
- **lightmain lm-light-cold-ranks**: slow first reaction 367 ms
- **lightmain lm-light-cold-me**: slow first reaction 333 ms
- **lightmain lm-light-warm-read**: slow first reaction 4133 ms
- **lightmain lm-switch-to-dark**: slow switch 2067 ms
- **lightmain lm-light-readable**: FAIL, cold-goals dark 74.9 / 116 words light 210.4 / 45 words fewer readable words in light (45 vs 116) | cold-read dark 24.0 / 50 words light 221.0 / 25 words fewer readable words in light (25 vs 50) | warm-read dark 24.0 / 50 words light 221.0 / 27 words fewer readable words in light (27 vs 50)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2067 | 2067 |  /  | ⚠ slow switch 2067 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2067 | 2567 | 701 / 198 | ⚠ slow switch 2067 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1513 / 64 | ⚠ blank 3 frames, first at -100 ms |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1290 / 52 | ok |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 1167 | 1562 / 51 | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 933 | None | 1000 |  / 396 | ⚠ slow first reaction 933 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2067 | 2400 | 662 / 192 | ⚠ slow switch 2067 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 1623 / 1 | ⚠ blank 1 frames, first at -100 ms |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1327 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 633 | None | 0 | 1068 / 1 | ⚠ slow first reaction 633 ms |
| lightmain | lm-dark-warm-read | tap  | 6x | 767 | None | 833 |  / 165 | ⚠ slow first reaction 767 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 15233 | 0 |  /  | ⚠ slow switch 15233 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-goals.jpg) |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 16200 | 0 |  / 623 | ⚠ slow switch 16200 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 718 / 62 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 367 | 367 | 367 | 1377 / 1 | ⚠ slow first reaction 367 ms |
| lightmain | lm-light-cold-me | tap  | 6x | 333 | None | 600 | 1152 / 58 | ⚠ slow first reaction 333 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | 0 | 3767 |  / 300 | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3967 | 998 / 106 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1416 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 1390 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 0 | 0 | 0 | 1650 / 1 | ok |
| lightmain | lm-light-warm-read | tap  | 6x | 4133 | None | 4133 |  / 354 | ⚠ slow first reaction 4133 ms |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2067 | 2067 |  /  | ⚠ slow switch 2067 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-goals dark 74.9 / 116 words light 210.4 / 45 words fewer readable words in light (45 vs 116) | cold-read dark 24.0 / 50 words light 221.0 / 25 words fewer readable words in light (25 vs 50) | warm-read dark 24.0 / 50 words light 221.0 / 27 words fewer readable words in light (27 vs 50) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
