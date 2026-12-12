# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **goalsprof prof-goals-1-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-prof-goals-1.jpg)
- **goalsprof prof-read-2**: recording unreadable
- **goalsprof prof-goals-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/me","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-prof-goals-2.jpg)
- **goalsprof prof-read-3**: slow first reaction 1300 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| goalsprof | prof-goals-1-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-prof-goals-1.jpg) |
| goalsprof | prof-goals-1 | tap  | 6x | 0 | 0 | 0 |  / 1 | ok |
| goalsprof | prof-read-2 | tap  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| goalsprof | prof-goals-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/me","html":"nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-prof-goals-2.jpg) |
| goalsprof | prof-goals-2 | tap  | 6x | 0 | 0 | 1567 | 1453 / 119 | ok |
| goalsprof | prof-read-3 | tap  | 6x | 1300 | None | 1367 |  / 685 | ⚠ slow first reaction 1300 ms |
| goalsprof | prof-goals-3 | tap  | 6x | 0 | 100 | 2733 | 687 / 102 | ok |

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
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
