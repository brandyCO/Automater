# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (33)

- **lightmain lm-switch-to-dark**: blank 31 frames, first at +2100 ms; slow switch 2100 ms
- **lightmain lm-dark-cold-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar auto nb-hide","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-pa (bar-probe.txt, shots/probe-lm-dark-cold-goals.jpg)
- **lightmain lm-dark-cold-goals**: nothing changed on screen
- **lightmain lm-dark-cold-learn-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-cold-learn.jpg)
- **lightmain lm-dark-cold-learn**: CRASH / app closed; nothing changed on screen
- **lightmain lm-dark-cold-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar auto nb-hide","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-pa (bar-probe.txt, shots/probe-lm-dark-cold-ranks.jpg)
- **lightmain lm-dark-cold-ranks**: nothing changed on screen
- **lightmain lm-dark-cold-me-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg)
- **lightmain lm-dark-cold-me**: CRASH / app closed; nothing changed on screen
- **lightmain lm-dark-cold-read**: nothing changed on screen
- **lightmain lm-dark-warm-goals-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-warm-goals.jpg)
- **lightmain lm-dark-warm-goals**: CRASH / app closed; nothing changed on screen
- **lightmain lm-dark-warm-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg)
- **lightmain lm-dark-warm-learn**: nothing changed on screen
- **lightmain lm-dark-warm-ranks**: CRASH / app closed; nothing changed on screen
- **lightmain lm-dark-warm-me**: nothing changed on screen
- **lightmain lm-dark-warm-read**: CRASH / app closed; nothing changed on screen
- **lightmain lm-dark-read-swipe**: nothing changed on screen
- **lightmain lm-dark-read-swipe-back**: CRASH / app closed; nothing changed on screen
- **lightmain lm-switch-to-light**: nothing changed on screen
- **lightmain lm-light-cold-goals**: nothing changed on screen
- **lightmain lm-light-cold-learn**: CRASH / app closed; nothing changed on screen
- **lightmain lm-light-cold-me**: CRASH / app closed; nothing changed on screen
- **lightmain lm-light-warm-goals**: CRASH / app closed; nothing changed on screen
- **lightmain lm-light-warm-learn**: blank 3 frames, first at -100 ms
- **lightmain lm-light-warm-ranks**: nothing changed on screen
- **lightmain lm-light-warm-me**: CRASH / app closed; nothing changed on screen
- **lightmain lm-light-warm-read**: blank 3 frames, first at -100 ms
- **lightmain lm-light-read-swipe**: nothing changed on screen
- **lightmain lm-light-read-swipe-back**: CRASH / app closed; nothing changed on screen
- **lightmain lm-switch-to-dark**: blank 31 frames, first at +2100 ms; slow switch 2100 ms
- **lightmain lm-switch-to-dark-same-place**: FAIL, dark: undefined -> #/s/1/1
- **lightmain lm-light-readable**: FAIL, cold-learn dark 230.2 / 107 words light 91.3 / 5 words fewer readable words in light (5 vs 107) | cold-me dark 230.2 / 107 words light 91.3 / 6 words fewer readable words in light (6 vs 107) | warm-goals dark 230.2 / 107 words light 91.3 / 6 words fewer readable words in light (6 vs 107) | warm-me dark 229.8 / 106 words light 91.3 / 5 words fewer readable words in light (5 vs 106)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2100 | 3133 |  /  | ⚠ blank 31 frames, first at +2100 ms; slow switch 2100 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-dark-cold-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar auto nb-hide","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-pa (bar-probe.txt, shots/probe-lm-dark-cold-goals.jpg) |
| lightmain | lm-dark-cold-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-cold-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-cold-learn.jpg) |
| lightmain | lm-dark-cold-learn | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-dark-cold-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar auto nb-hide","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-pa (bar-probe.txt, shots/probe-lm-dark-cold-ranks.jpg) |
| lightmain | lm-dark-cold-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-cold-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-cold-me.jpg) |
| lightmain | lm-dark-cold-me | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-dark-cold-read | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-lm-dark-warm-goals.jpg) |
| lightmain | lm-dark-warm-goals | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-dark-warm-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-lm-dark-warm-learn.jpg) |
| lightmain | lm-dark-warm-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-dark-warm-me | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-warm-read | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-dark-read-swipe | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-dark-read-swipe-back | swipe  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-switch-to-light | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-switch-to-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| lightmain | lm-light-cold-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-cold-learn | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-light-cold-ranks | tap  | 6x | 0 | None | 167 |  /  | ok |
| lightmain | lm-light-cold-me | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-light-cold-read | tap  | 6x | 0 | None | 2833 |  /  | ok |
| lightmain | lm-light-warm-goals | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-light-warm-learn | tap  | 6x | 0 | 0 | 3400 |  /  | ⚠ blank 3 frames, first at -100 ms |
| lightmain | lm-light-warm-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-warm-me | tap  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-light-warm-read | tap  | 6x | 0 | 0 | 2567 |  / 5093 | ⚠ blank 3 frames, first at -100 ms |
| lightmain | lm-light-read-swipe | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lightmain | lm-light-read-swipe-back | swipe  | 6x | None | None | 0 |  /  | ⚠ CRASH / app closed; nothing changed on screen |
| lightmain | lm-switch-to-dark | hook  | 6x | 0 | 2100 | 3133 |  / 1 | ⚠ blank 31 frames, first at +2100 ms; slow switch 2100 ms |
| lightmain | lm-switch-to-dark-same-place | check | | | | | | ⚠ FAIL: dark: undefined -> #/s/1/1 |
| lightmain | lm-light-readable | check | | | | | | ⚠ FAIL: cold-learn dark 230.2 / 107 words light 91.3 / 5 words fewer readable words in light (5 vs 107) | cold-me dark 230.2 / 107 words light 91.3 / 6 words fewer readable words in light (6 vs 107) | warm-goals dark 230.2 / 107 words light 91.3 / 6 words fewer readable words in light (6 vs 107) | warm-me dark 229.8 / 106 words light 91.3 / 5 words fewer readable words in light (5 vs 106) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## crashes.txt

```
lightmain/lm-dark-cold-learn


lightmain/lm-dark-cold-me


lightmain/lm-dark-warm-goals


lightmain/lm-dark-warm-ranks


lightmain/lm-dark-warm-read


lightmain/lm-dark-read-swipe-back


lightmain/lm-light-cold-learn


lightmain/lm-light-cold-me


lightmain/lm-light-warm-goals


lightmain/lm-light-warm-me


lightmain/lm-light-read-swipe-back



```

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lightmain/lm-switch-to-dark: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 0px: 0
cut 0px: 1. Al-Faatiha
cut 0px: 5/5
cut 0px: Juz 1 · Page 1
cut 0px: Listen
cut 0px: Memorise
cut 100px: Ayah of the day
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
