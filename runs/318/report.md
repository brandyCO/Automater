# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **unittitle ut-cold-learn-1-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-1.jpg)
- **unittitle ut-cold-learn-1**: slow switch 9100 ms
- **unittitle ut-card-title-1**: FAIL, path card after a cold Learn open: "9:02 © 5 125) © oF es @ 22) bre © 2 fe agile @ 9:02 Ores 5 at 125) il oF es @ OS"
- **unittitle ut-cold-learn-2-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-2.jpg)
- **unittitle ut-card-title-2**: FAIL, path card after a cold Learn open: "9:03 © 5 125) © oF es @ 22) bre © 2 fe agile @ VA0 Ores 5 at 125) il oF es @ OS "
- **unittitle ut-cold-learn-3-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-3.jpg)
- **unittitle ut-cold-learn-3**: slow switch 967 ms
- **unittitle ut-card-title-3**: FAIL, path card after a cold Learn open: "9:04 © 5 125) © @ 22) bre © 2 fe agile 9:04 VA0 @ re @ 5 & © © bie @ 92-5 2 Ac \"
- **unittitle ut-ar-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-ar-learn.jpg)
- **unittitle ut-ar-learn**: slow switch 8100 ms
- **unittitle ut-learn-back-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-learn-back.jpg)
- **unittitle ut-courses**: blank 29 frames, first at +0 ms
- **unittitle ut-topics**: blank 22 frames, first at +0 ms; slow switch 733 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| unittitle | ut-cold-learn-1-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-1.jpg) |
| unittitle | ut-cold-learn-1 | tap  | 6x | 0 | 9100 | 567 |  /  | ⚠ slow switch 9100 ms |
| unittitle | ut-card-title-1 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:02 © 5 125) © oF es @ 22) bre © 2 fe agile @ 9:02 Ores 5 at 125) il oF es @ OS" |
| unittitle | ut-cold-learn-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-2.jpg) |
| unittitle | ut-cold-learn-2 | tap  | 6x | 0 | None | 167 |  /  | ok |
| unittitle | ut-card-title-2 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:03 © 5 125) © oF es @ 22) bre © 2 fe agile @ VA0 Ores 5 at 125) il oF es @ OS " |
| unittitle | ut-cold-learn-3-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-cold-learn-3.jpg) |
| unittitle | ut-cold-learn-3 | tap  | 6x | 0 | 967 | 567 |  /  | ⚠ slow switch 967 ms |
| unittitle | ut-card-title-3 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:04 © 5 125) © @ 22) bre © 2 fe agile 9:04 VA0 @ re @ 5 & © © bie @ 92-5 2 Ac \" |
| unittitle | ut-ar-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-ar-learn.jpg) |
| unittitle | ut-ar-learn | tap  | 6x | 0 | 8100 | 233 |  / 1 | ⚠ slow switch 8100 ms |
| unittitle | ut-learn-back-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.openi (bar-probe.txt, shots/probe-ut-learn-back.jpg) |
| unittitle | ut-learn-back | tap  | 6x | 0 | 467 | 233 |  / 5233 | ok |
| unittitle | ut-courses | route #/learn/courses | 6x | 0 | None | 967 | 1428 / 1128 | ⚠ blank 29 frames, first at +0 ms |
| unittitle | ut-course-list | check | | | | | | ok: course list: 9:06 4 < Choose a course Topics The Forty Hadith of An-Nawawi Se Memorise Hifz and tasmi’ on the mushaf Understand the Quran The meanings of the ayat, word by w |
| unittitle | ut-topics | tap  | 6x | 0 | 733 | 1033 | 2222 / 1802 | ⚠ blank 22 frames, first at +0 ms; slow switch 733 ms |
| unittitle | ut-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-3: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-3: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
