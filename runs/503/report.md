# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **suitmoments sm-goals**: slow switch 1800 ms
- **suitmoments sm-day7**: nothing changed on screen
- **suitmoments sm-day7-continue**: FAIL, no Continue on the Day 7 screen 8 s in (see shots)
- **suitmoments sm-day7-skip-shows-buttons**: FAIL, no Continue 0.9 s after a tap mid-film
- **suitmoments sm-lesson**: nothing changed on screen
- **suitmoments sm-complete-continue**: FAIL, no Continue on the end page

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| suitmoments | sm-complete-file | check | | | | | | ok: complete: /data/user/0/com.brandyco.ayahstudio/cache/moments/complete4-1sndc86.suit |
| suitmoments | sm-day7-file | check | | | | | | ok: day7: /data/user/0/com.brandyco.ayahstudio/cache/moments/day7orig-1ybtfol.suit |
| suitmoments | sm-goals | tap  | 6x | 0 | 1800 | 2167 | 890 / 115 | ⚠ slow switch 1800 ms |
| suitmoments | sm-day7 | hook moment:streak7 | 6x | None | None | 0 | 1976 /  | ⚠ nothing changed on screen |
| suitmoments | sm-day7-continue | check | | | | | | ⚠ FAIL: no Continue on the Day 7 screen 8 s in (see shots) |
| suitmoments | sm-day7-skip-shows-buttons | check | | | | | | ⚠ FAIL: no Continue 0.9 s after a tap mid-film |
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
