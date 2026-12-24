# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **coursekeys ck-path-opens-old-courseSeen**: FAIL, course path with an old courseSeen: 25 words read; coursekeys/ck-path: [error] [qa] native screen failed course-path TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator))
- **console console-no-screen-failed**: FAIL, 1 native screen failures (screen-failed.txt): course-path TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator))

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| coursekeys | ck-away | route #/me | 6x | 0 | 367 | 467 | 964 / 143 | ok |
| coursekeys | ck-path | route #/learn | 6x | 0 | 0 | 0 | 2559 / 187 | ok |
| coursekeys | ck-path-opens-old-courseSeen | check | | | | | | ⚠ FAIL: course path with an old courseSeen: 25 words read; coursekeys/ck-path: [error] [qa] native screen failed course-path TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator)) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ⚠ FAIL: 1 native screen failures (screen-failed.txt): course-path TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator)) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
coursekeys/ck-path: [error] [qa] native screen failed course-path TypeError: object is not iterable (cannot read property Symbol(Symbol.iterator))
    at Ee (https://localhost/assets/courseSpaced-CifZk8-l.js:2:10642)
    at u (https://localhost/assets/courseModel-DlpaUiMd.js:2:4554)
    at https://localhost/assets/courseModel-DlpaUiMd.js:2:5426
    at Array.forEach (<anonymous>)
    at https://localhost/assets/courseModel-DlpaUiMd.js:2:5392
    at Array.forEach 

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
