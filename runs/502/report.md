# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **suitmoments sm-complete-file**: FAIL, complete: undefined
- **suitmoments sm-day7-file**: FAIL, day7: undefined
- **suitmoments sm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-sm-goals.jpg)
- **suitmoments sm-day7**: blank 17 frames, first at +0 ms
- **suitmoments sm-day7-again**: blank 23 frames, first at +0 ms
- **suitmoments sm-day7-skip-shows-buttons**: FAIL, no Continue 0.9 s after a tap mid-film

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| suitmoments | sm-complete-file | check | | | | | | ⚠ FAIL: complete: undefined |
| suitmoments | sm-day7-file | check | | | | | | ⚠ FAIL: day7: undefined |
| suitmoments | sm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening","div.mushaf-page.opening"], (bar-probe.txt, shots/probe-sm-goals.jpg) |
| suitmoments | sm-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| suitmoments | sm-day7 | hook moment:streak7 | 6x | 0 | 0 | 5300 |  / 1813 | ⚠ blank 17 frames, first at +0 ms |
| suitmoments | sm-day7-continue | check | | | | | | ok: Continue under the film |
| suitmoments | sm-day7-close | tap  | 6x | 0 | 0 | 133 |  /  | ok |
| suitmoments | sm-day7-again | hook moment:streak7 | 6x | 0 | 0 | 5267 |  / 1108 | ⚠ blank 23 frames, first at +0 ms |
| suitmoments | sm-day7-skip | tap  | 6x | 0 | 0 | 400 |  /  | ok |
| suitmoments | sm-day7-skip-shows-buttons | check | | | | | | ⚠ FAIL: no Continue 0.9 s after a tap mid-film |
| suitmoments | sm-lesson | route #/learn/c/arbain/h1/0 | 6x | 0 | None | 0 |  /  | ok |
| suitmoments | sm-lesson-run | check | | | | | | ok: the lesson runs |
| suitmoments | sm-complete-continue | check | | | | | | ok: Continue on the end page |
| suitmoments | sm-complete-next | tap  | 6x | 0 | 0 | 0 |  /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
suitmoments/: [error] Object
suitmoments/: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
