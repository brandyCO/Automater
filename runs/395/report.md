# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **hadlevel hl-none-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-hl-none-me.jpg)
- **hadlevel hl-some-me-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-hl-some-me.jpg)
- **hadlevel hl-card-shows**: FAIL, "42" not found (shots hl-some-*)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-hl-none-me.jpg) |
| hadlevel | hl-none-me | tap  | 6x | 0 | None | 100 |  /  | ok |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-hl-some-me.jpg) |
| hadlevel | hl-some-me | tap  | 6x | 0 | 267 | 133 |  /  | ok |
| hadlevel | hl-card-shows | check | | | | | | ⚠ FAIL: "42" not found (shots hl-some-*) |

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
