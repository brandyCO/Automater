# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (12)

- **store st-en-goals**: slow switch 2067 ms
- **store st-en-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-st-en-learn.jpg)
- **store st-en-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-st-en-me.jpg)
- **store st-en-mushaf**: blank 12 frames, first at +0 ms
- **store st-en-hadith**: blank 10 frames, first at +0 ms
- **store st-en-tasbih**: slow switch 733 ms
- **store st-ar-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/17/105","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen" (bar-probe.txt, shots/probe-st-ar-goals.jpg)
- **store st-ar-me**: slow first reaction 200 ms; slow switch 2900 ms
- **store st-ar-mushaf**: slow switch 733 ms
- **store st-ar-mushaf-bars**: slow switch 567 ms
- **store st-ar-hadith**: blank 11 frames, first at +0 ms
- **store st-ar-tasbih**: slow switch 600 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |
| store | st-en-goals | tap  | 1x | 0 | 2067 | 2567 | 702 / 68 | ⚠ slow switch 2067 ms |
| store | st-en-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-st-en-learn.jpg) |
| store | st-en-learn | tap  | 1x | 0 | 0 | 600 |  /  | ok |
| store | st-en-ranks | tap  | 1x | 0 | 0 | 5533 | 2049 / 61 | ok |
| store | st-en-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-st-en-me.jpg) |
| store | st-en-me | tap  | 1x | 0 | 0 | 0 | 6897 /  | ok |
| store | st-en-mushaf | route #/s/18 | 1x | 0 | 0 | 3667 |  / 1650 | ⚠ blank 12 frames, first at +0 ms |
| store | st-en-mushaf-bars | route  | 1x | 0 | 400 | 300 |  /  | ok |
| store | st-en-hadith | route #/hadith | 1x | 0 | 0 | 933 | 531 / 102 | ⚠ blank 10 frames, first at +0 ms |
| store | st-en-tasbih | route #/me/tasbih | 1x | 0 | 733 | 733 | 6325 / 275 | ⚠ slow switch 733 ms |
| store | st-ar-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/17/105","html":"nbar","dialogs":[],"nav":"tabbar","at702":["span.tab-av","path","rect","path","path"],"w":360,"h":734,"cel":0,"body":"mushaf-mode tabs-up","bars":[{"cls":"tabbar","screen" (bar-probe.txt, shots/probe-st-ar-goals.jpg) |
| store | st-ar-goals | tap  | 1x | 0 | 133 | 0 |  /  | ok |
| store | st-ar-learn | tap  | 1x | 0 | 0 | 0 | 900 / 87 | ok |
| store | st-ar-ranks | tap  | 1x | 0 | 0 | 0 | 1387 / 1 | ok |
| store | st-ar-me | tap  | 1x | 200 | 2900 | 2333 | 1379 / 1 | ⚠ slow first reaction 200 ms; slow switch 2900 ms |
| store | st-ar-mushaf | route #/s/18 | 1x | 0 | 733 | 2000 |  / 385 | ⚠ slow switch 733 ms |
| store | st-ar-mushaf-bars | route  | 1x | 0 | 567 | 200 |  /  | ⚠ slow switch 567 ms |
| store | st-ar-hadith | route #/hadith | 1x | 0 | 0 | 833 | 235 / 81 | ⚠ blank 11 frames, first at +0 ms |
| store | st-ar-tasbih | route #/me/tasbih | 1x | 0 | 600 | 3567 | 2413 / 154 | ⚠ slow switch 600 ms |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
store/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
store/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
store/st-en-tasbih: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
store/st-en-tasbih: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
