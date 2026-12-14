# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **lightmain lm-dark-cold-goals**: slow first reaction 900 ms; slow switch 6000 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-read**: slow first reaction 2233 ms
- **lightmain lm-dark-warm-read**: slow first reaction 2000 ms
- **lightmain lm-switch-to-light**: slow switch 21867 ms
- **lightmain lm-light-cold-goals**: slow switch 6933 ms
- **lightmain lm-light-cold-ranks**: slow first reaction 1967 ms
- **lightmain lm-light-cold-me**: slow first reaction 600 ms
- **lightmain lm-light-cold-read**: slow first reaction 200 ms
- **lightmain lm-light-readable**: FAIL, cold-start dark 21.4 / 35 words light 229.2 / 14 words fewer readable words in light (14 vs 35) | warm-me dark 64.6 / 86 words light None / 0 words fewer readable words in light (0 vs 86) | warm-read dark 21.4 / 35 words light None / 0 words fewer readable words in light (0 vs 35)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | None | 567 |  / 1 | ok |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 900 | 6000 | 3333 | 1667 / 115 | ⚠ slow first reaction 900 ms; slow switch 6000 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 | 2615 / 1 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | 0 | 0 | 0 | 2512 / 1 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 633 | 4220 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 2233 | None | 2333 |  / 119 | ⚠ slow first reaction 2233 ms |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 133 | 2067 | 1260 / 249 | ok |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 | 2950 / 3 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 0 | 0 | 0 | 2896 / 1 | ok |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | 0 | 1000 | 2355 / 155 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 2000 | None | 2133 |  / 468 | ⚠ slow first reaction 2000 ms |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 21867 | 0 |  /  | ⚠ slow switch 21867 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 6933 | 0 | 1909 / 250 | ⚠ slow switch 6933 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 2247 / 67 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | 1967 | None | 0 | 2081 / 1 | ⚠ slow first reaction 1967 ms |
| lightmain | lm-light-cold-me | tap  | 6x | 600 | None | 0 | 2339 / 1 | ⚠ slow first reaction 600 ms |
| lightmain | lm-light-cold-read | tap  | 6x | 200 | None | 200 |  / 490 | ⚠ slow first reaction 200 ms |
| lightmain | lm-light-warm-goals | tap  | 6x | 0 | 0 | 3433 | 1202 / 127 | ok |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 0 | 2288 / 1 | ok |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 | 2392 / 191 | ok |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/ranks -> #/ranks |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-start dark 21.4 / 35 words light 229.2 / 14 words fewer readable words in light (14 vs 35) | warm-me dark 64.6 / 86 words light None / 0 words fewer readable words in light (0 vs 86) | warm-read dark 21.4 / 35 words light None / 0 words fewer readable words in light (0 vs 35) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-dark-cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-light-cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
