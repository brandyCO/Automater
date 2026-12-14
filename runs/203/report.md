# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **lightmain lm-switch-to-dark**: blank 58 frames, first at +2333 ms; slow switch 2333 ms
- **lightmain lm-dark-cold-read**: slow first reaction 967 ms
- **lightmain lm-dark-warm-goals**: slow switch 1800 ms
- **lightmain lm-switch-to-light**: blank 34 frames, first at +1900 ms; slow switch 1900 ms
- **lightmain lm-light-cold-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-goals.jpg)
- **lightmain lm-light-cold-goals**: slow switch 46133 ms
- **lightmain lm-light-cold-me**: blank 12 frames, first at +0 ms
- **lightmain lm-light-cold-read**: slow first reaction 967 ms
- **lightmain lm-light-warm-me**: slow first reaction 433 ms
- **lightmain lm-switch-to-dark**: blank 58 frames, first at +2333 ms; slow switch 2333 ms
- **lightmain lm-light-readable**: FAIL, cold-start dark 21.4 / 34 words light 91.5 / 3 words fewer readable words in light (3 vs 34) | cold-goals dark 74.9 / 119 words light 210.4 / 45 words fewer readable words in light (45 vs 119) | cold-me dark 64.6 / 93 words light 83.6 / 78 words STILL DARK in light (mean 83.6) | cold-read dark 24.0 / 49 words light 221.0 / 28 words fewer readable words in light (28 vs 49) | warm-me dark 64.9 / 92 words light 83.6 / 77 words STILL DARK in light (mean 83.6) | warm-read dark 24.0 / 49 words light 221.0 / 27 words fewer readable words in light (27 vs 49)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2333 | 4267 |  /  | ⚠ blank 58 frames, first at +2333 ms; slow switch 2333 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 200 | 2900 | 972 / 191 | ok |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 2923 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1399 / 1 | ok |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 633 | 1555 / 44 | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 967 | None | 1067 | 1214 / 437 | ⚠ slow first reaction 967 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 1800 | 2200 | 907 / 122 | ⚠ slow switch 1800 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1530 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 | 1347 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 0 | 1460 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 767 |  / 448 | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 1900 | 1900 |  /  | ⚠ blank 34 frames, first at +1900 ms; slow switch 1900 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-lm-light-cold-goals.jpg) |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 46133 | 0 |  / 2875 | ⚠ slow switch 46133 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 | 1046 / 206 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | 0 | 0 | 1651 / 73 | ok |
| lightmain | lm-light-cold-me | tap  | 6x | 0 | 0 | 400 | 1693 / 1 | ⚠ blank 12 frames, first at +0 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 967 | None | 967 |  / 452 | ⚠ slow first reaction 967 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 133 | 4900 | 1301 / 162 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 1741 / 145 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | 0 | 0 | 0 | 1741 / 1 | ok |
| lightmain | lm-light-warm-me | tap  | 6x | 433 | None | 0 | 2077 / 1 | ⚠ slow first reaction 433 ms |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | None | 0 |  / 600 | ok |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2333 | 4267 |  /  | ⚠ blank 58 frames, first at +2333 ms; slow switch 2333 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-start dark 21.4 / 34 words light 91.5 / 3 words fewer readable words in light (3 vs 34) | cold-goals dark 74.9 / 119 words light 210.4 / 45 words fewer readable words in light (45 vs 119) | cold-me dark 64.6 / 93 words light 83.6 / 78 words STILL DARK in light (mean 83.6) | cold-read dark 24.0 / 49 words light 221.0 / 28 words fewer readable words in light (28 vs 49) | warm-me dark 64.9 / 92 words light 83.6 / 77 words STILL DARK in light (mean 83.6) | warm-read dark 24.0 / 49 words light 221.0 / 27 words fewer readable words in light (27 vs 49) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-light: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
