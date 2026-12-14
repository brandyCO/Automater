# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **lite lite-cold-start**: blank 130 frames, first at +0 ms
- **lite lite-tab-me**: slow first reaction 367 ms
- **lite lite-tab-read**: slow first reaction 933 ms
- **lite lite-path**: blank 5 frames, first at +1967 ms; dark flash at +1967 ms
- **lite lite-chest-tap**: slow first reaction 667 ms
- **devlite dv-cold-1-open**: blank 13 frames, first at +0 ms
- **devlite dv-cold-1-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 3296 ms (show 993 ms) -> #/me/devoted
- **devlite dv-cold-1-back**: slow switch 3067 ms
- **devlite dv-cold-2-open**: blank 9 frames, first at +0 ms
- **devlite dv-cold-2-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 3906 ms (show 1104 ms) -> #/me/devoted
- **devlite dv-me**: slow first reaction 167 ms; nothing changed on screen
- **devlite dv-open**: slow switch 1933 ms
- **devlite dv-step-1-continue**: slow switch 800 ms
- **devlite dv-step-3-continue**: slow switch 2667 ms
- **devlite dv-settings**: blank 11 frames, first at +400 ms
- **devlite dv-settings-back**: blank 5 frames, first at +267 ms; dark flash at +267 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 4333 |  /  | ⚠ blank 130 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 167 | 2333 | 668 / 176 | ok |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 2303 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1343 / 63 | ok |
| lite | lite-tab-me | tap  | 6x | 367 | None | 367 | 1290 / 1 | ⚠ slow first reaction 367 ms |
| lite | lite-tab-read | tap  | 6x | 933 | None | 1100 | 1326 / 478 | ⚠ slow first reaction 933 ms |
| lite | lite-path | tap  | 6x | 0 | 200 | 2133 | 559 / 59 | ⚠ blank 5 frames, first at +1967 ms; dark flash at +1967 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5200 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 300 | 2533 |  / 2242 | ok |
| lite | lite-chest-tap | tap  | 6x | 667 | None | 5567 |  /  | ⚠ slow first reaction 667 ms |
| devlite | dv-cold-1-me | tap  | 6x | 0 | 100 | 3000 | 620 / 136 | ok |
| devlite | dv-cold-1-open | tap  | 6x | 0 | 0 | 2033 | 3296 / 993 | ⚠ blank 13 frames, first at +0 ms |
| devlite | dv-cold-1-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 3296 ms (show 993 ms) -> #/me/devoted |
| devlite | dv-cold-1-back | key KEYCODE_BACK | 6x | 0 | 3067 | 3067 | 1570 / 153 | ⚠ slow switch 3067 ms |
| devlite | dv-cold-2-me | tap  | 6x | 0 | 33 | 2900 | 1547 / 179 | ok |
| devlite | dv-cold-2-open | tap  | 6x | 0 | 0 | 700 | 3906 / 1104 | ⚠ blank 9 frames, first at +0 ms |
| devlite | dv-cold-2-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 3906 ms (show 1104 ms) -> #/me/devoted |
| devlite | dv-cold-2-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1773 / 376 | ok |
| devlite | dv-me | tap  | 6x | 167 | None | 0 |  /  | ⚠ slow first reaction 167 ms; nothing changed on screen |
| devlite | dv-open | route #/me/devoted | 6x | 0 | 1933 | 2433 | 1095 / 531 | ⚠ slow switch 1933 ms |
| devlite | dv-warm-opens-fast | check | | | | | | ok: warm open: screen changed after 1095 ms |
| devlite | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devlite | dv-step-1-continue | tap  | 6x | 0 | 800 | 867 | 1730 /  | ⚠ slow switch 800 ms |
| devlite | dv-step-2-continue | tap  | 6x | 0 | None | 433 | 1346 /  | ok |
| devlite | dv-step-3-continue | tap  | 6x | 0 | 2667 | 2767 | 1699 /  | ⚠ slow switch 2667 ms |
| devlite | dv-step-4-continue | tap  | 6x | 0 | None | 367 | 1396 /  | ok |
| devlite | dv-step-5-continue | tap  | 6x | 0 | None | 533 | 1405 /  | ok |
| devlite | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devlite | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 370 / 106 | ok |
| devlite | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devlite | dv-settings | route #/me/settings | 6x | 0 | 400 | 1233 | 1962 / 1138 | ⚠ blank 11 frames, first at +400 ms |
| devlite | dv-settings-tap | tap  | 6x | 0 | 0 | 300 | 1369 / 718 | ok |
| devlite | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devlite | dv-settings-back | key KEYCODE_BACK | 6x | 0 | 267 | 500 | 2168 / 172 | ⚠ blank 5 frames, first at +267 ms; dark flash at +267 ms |
| devlite | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lite/lite-cold-start: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
lite/lite-cold-start: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devlite/dv-cold-1-open: [error] Object
devlite/dv-cold-2-open: [error] Object
devlite/dv-open: [error] Object
devlite/dv-settings-tap: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 46px: Jumada al-Akhirah
cut 46px: Rabi’ al-Awwal
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (2 in dumpsys vibrator_manager)

```
createTime: 12-14 10:01:54.297, startTime: 12-14 10:01:54.302, endTime: 12-14 10:01:54.502, durationMs: 204, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:01:54.521, startTime: 12-14 10:01:54.522, endTime: 12-14 10:01:54.622, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
