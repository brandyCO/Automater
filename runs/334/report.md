# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **fontsig fs-goals**: slow switch 2067 ms
- **fontsig fs-1-goals**: nothing changed on screen
- **fontsig fs-2-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-2-goals.jpg)
- **fontsig fs-2-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-2-ranks.jpg)
- **fontsig fs-3-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-3-goals.jpg)
- **fontsig fs-3-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-3-ranks.jpg)
- **fontsig fs-4-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-4-goals.jpg)
- **fontsig fs-4-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-4-ranks.jpg)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontsig | fs-goals | tap  | 6x | 0 | 2067 | 2500 | 737 / 68 | ⚠ slow switch 2067 ms |
| fontsig | fs-lang-1-ar | hook qa:lang-ar | 6x | 0 | 0 | 0 | 15547 /  | ok |
| fontsig | fs-1-goals | tap  | 6x | None | None | 0 | 2163 /  | ⚠ nothing changed on screen |
| fontsig | fs-1-ranks | tap  | 6x | 0 | 0 | 0 | 1439 /  | ok |
| fontsig | fs-1-learn | tap  | 6x | 0 | 0 | 5233 | 2348 /  | ok |
| fontsig | fs-lang-2-en | hook qa:lang-en | 6x | 0 | None | 5700 | 11501 /  | ok |
| fontsig | fs-2-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-2-goals.jpg) |
| fontsig | fs-2-goals | tap  | 6x | 0 | None | 5733 |  /  | ok |
| fontsig | fs-2-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-2-ranks.jpg) |
| fontsig | fs-2-ranks | tap  | 6x | 0 | None | 5633 |  /  | ok |
| fontsig | fs-2-learn | tap  | 6x | 0 | None | 5967 |  /  | ok |
| fontsig | fs-lang-3-ar | hook qa:lang-ar | 6x | 0 | None | 5833 | 13428 /  | ok |
| fontsig | fs-3-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-3-goals.jpg) |
| fontsig | fs-3-goals | tap  | 6x | 0 | None | 5567 |  /  | ok |
| fontsig | fs-3-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-3-ranks.jpg) |
| fontsig | fs-3-ranks | tap  | 6x | 0 | None | 5567 |  /  | ok |
| fontsig | fs-3-learn | tap  | 6x | 0 | None | 5700 |  /  | ok |
| fontsig | fs-lang-4-en | hook qa:lang-en | 6x | 0 | None | 5900 | 11526 /  | ok |
| fontsig | fs-4-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-4-goals.jpg) |
| fontsig | fs-4-goals | tap  | 6x | 0 | None | 5800 |  /  | ok |
| fontsig | fs-4-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-fs-4-ranks.jpg) |
| fontsig | fs-4-ranks | tap  | 6x | 0 | None | 5667 |  /  | ok |
| fontsig | fs-4-learn | tap  | 6x | 0 | None | 5833 |  /  | ok |
| fontsig | fs-lang-5-ar | hook qa:lang-ar | 6x | 0 | None | 5633 | 14835 /  | ok |
| fontsig | fs-5-goals | tap  | 6x | 0 | None | 5933 |  /  | ok |
| fontsig | fs-5-ranks | tap  | 6x | 0 | None | 5733 |  /  | ok |
| fontsig | fs-5-learn | tap  | 6x | 0 | None | 5633 |  /  | ok |
| fontsig | fs-lang-6-en | hook qa:lang-en | 6x | 0 | None | 5933 | 9071 /  | ok |
| fontsig | fs-6-goals | tap  | 6x | 0 | None | 5667 |  /  | ok |
| fontsig | fs-6-ranks | tap  | 6x | 0 | None | 5667 |  /  | ok |
| fontsig | fs-6-learn | tap  | 6x | 0 | None | 5700 |  /  | ok |
| fontsig | fs-lang-7-ar | hook qa:lang-ar | 6x | 0 | None | 5967 | 13546 /  | ok |
| fontsig | fs-7-goals | tap  | 6x | 0 | None | 5800 |  /  | ok |
| fontsig | fs-7-ranks | tap  | 6x | 0 | None | 5600 |  /  | ok |
| fontsig | fs-7-learn | tap  | 6x | 0 | None | 5567 |  /  | ok |
| fontsig | fs-lang-8-en | hook qa:lang-en | 6x | 0 | None | 5500 | 10679 /  | ok |
| fontsig | fs-8-goals | tap  | 6x | 0 | None | 5833 |  /  | ok |
| fontsig | fs-8-ranks | tap  | 6x | 0 | None | 5600 |  /  | ok |
| fontsig | fs-8-learn | tap  | 6x | 0 | None | 5933 |  /  | ok |
| fontsig | fs-lang-9-ar | hook qa:lang-ar | 6x | 0 | None | 5567 | 14579 /  | ok |
| fontsig | fs-9-goals | tap  | 6x | 0 | None | 5533 |  /  | ok |
| fontsig | fs-9-ranks | tap  | 6x | 0 | None | 5400 |  /  | ok |
| fontsig | fs-9-learn | tap  | 6x | 0 | None | 5800 |  /  | ok |
| fontsig | fs-lang-10-en | hook qa:lang-en | 6x | 0 | None | 5767 | 11714 /  | ok |
| fontsig | fs-10-goals | tap  | 6x | 0 | None | 5533 |  /  | ok |
| fontsig | fs-10-ranks | tap  | 6x | 0 | None | 5933 |  /  | ok |
| fontsig | fs-10-learn | tap  | 6x | 0 | None | 5467 |  /  | ok |
| fontsig | fs-goals-2 | tap  | 6x | 0 | None | 5867 |  /  | ok |
| fontsig | fs-app-survives | check | | | | | | ok: same pid 5476 through 22 page boots (10 language switches + bare reloads) |
| fontsig | fs-no-sigbus | check | | | | | | ok: no Fatal signal / SIGBUS in logcat |
| fontsig | fs-fonts-untouched | check | | | | | | ok: cache/ui-*.ttf: same size, inode and mtime after every reload |
| fontsig | fs-end | shot  | 6x | 0 | None | 5600 |  /  | ok |

## errors.txt

```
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
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
