# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **lightmain lm-switch-to-dark**: nothing changed on screen
- **lightmain lm-dark-cold-goals**: slow switch 2067 ms
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-warm-goals**: slow switch 2133 ms
- **lightmain lm-dark-warm-ranks**: slow first reaction 367 ms
- **lightmain lm-switch-to-light**: slow switch 2000 ms
- **lightmain lm-light-cold-goals**: blank 13 frames, first at +2433 ms; slow switch 2333 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals | tap  | 6x | 0 | 2067 | 2633 | 844 / 144 | ⚠ slow switch 2067 ms |
| lightmain | lm-dark-cold-learn | tap  | 6x | 0 | 0 | 0 | 1687 / 50 | ok |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 | 1989 / 54 | ok |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | 0 | 0 | 1000 | 9887 /  | ok |
| lightmain | lm-dark-cold-read | tap  | 6x | 0 | 0 | 567 |  / 24 | ok |
| lightmain | lm-dark-warm-goals | tap  | 6x | 0 | 2133 | 2567 | 741 / 119 | ⚠ slow switch 2133 ms |
| lightmain | lm-dark-warm-learn | tap  | 6x | 0 | 0 | 0 | 1338 / 1 | ok |
| lightmain | lm-dark-warm-ranks | tap  | 6x | 367 | 367 | 367 | 1544 / 1 | ⚠ slow first reaction 367 ms |
| lightmain | lm-dark-warm-me | tap  | 6x | 0 | None | 567 | 2078 / 1 | ok |
| lightmain | lm-dark-warm-read | tap  | 6x | 0 | 0 | 700 |  / 459 | ok |
| lightmain | lm-dark-read-swipe | swipe  | 6x | 0 | None | 2067 |  /  | ok |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | 0 | None | 1967 |  /  | ok |
| lightmain | lm-switch-to-light | hook  | 6x | 0 | 2000 | 2000 |  /  | ⚠ slow switch 2000 ms |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | 0 | 2333 | 2867 | 1428 / 123 | ⚠ blank 13 frames, first at +2433 ms; slow switch 2333 ms |
| lightmain | lm-light-cold-learn | tap  | 6x | 0 | 0 | 0 | 1255 / 1 | ok |
| lightmain | lm-light-cold-ranks | tap  | 6x | None | None | 0 | 2166 / 74 | ok |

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
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
