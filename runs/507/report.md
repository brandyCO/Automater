# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **suitmoments sm-day7-file**: FAIL, day7: null
- **suitmoments sm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel (bar-probe.txt, shots/probe-sm-goals.jpg)
- **suitmoments sm-day7**: blank 16 frames, first at +0 ms
- **suitmoments sm-lesson**: nothing changed on screen
- **suitmoments sm-complete-continue**: FAIL, no Continue on the end page

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| suitmoments | sm-complete-file | check | | | | | | ok: complete: /data/user/0/com.brandyco.ayahstudio/cache/moments/complete4-taly74.suit |
| suitmoments | sm-day7-file | check | | | | | | ⚠ FAIL: day7: null |
| suitmoments | sm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["div.done-row","a.chip","button.primary.brand-btn","button.primary.brand-btn","button.primary.brand-btn"],"w":360,"h":734,"cel (bar-probe.txt, shots/probe-sm-goals.jpg) |
| suitmoments | sm-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| suitmoments | sm-day7 | hook moment:streak7 | 6x | 0 | 0 | 4967 |  / 2774 | ⚠ blank 16 frames, first at +0 ms |
| suitmoments | sm-day7-film | check | | | | | | ok: the Day 7 film played |
| suitmoments | sm-day7-continue | check | | | | | | ok: Continue under the film |
| suitmoments | sm-day7-close | tap  | 6x | 0 | 0 | 267 |  /  | ok |
| suitmoments | sm-day7-skip-shows-buttons | check | | | | | | ok: a tap mid-film shows Continue at once |
| suitmoments | sm-day7-close2 | tap  | 6x | 0 | 0 | 67 |  /  | ok |
| suitmoments | sm-lesson | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| suitmoments | sm-lesson-run | check | | | | | | ok: the lesson runs |
| suitmoments | sm-complete-continue | check | | | | | | ⚠ FAIL: no Continue on the end page |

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
