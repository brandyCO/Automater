# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **goals goals-open**: blank 76 frames, first at +4300 ms; slow first reaction 400 ms; slow switch 2667 ms
- **goals goals-top-go**: nothing changed on screen
- **devoted dv-me**: slow switch 1933 ms
- **devoted dv-open**: blank 15 frames, first at +18767 ms; dark flash at +18767 ms; slow switch 18767 ms
- **devoted dv-step-1-continue**: slow switch 1100 ms
- **devoted dv-step-3-continue**: slow switch 2733 ms
- **devoted dv-settings**: blank 6 frames, first at +0 ms
- **devoted dv-settings-row**: FAIL, no "Devoted" row in settings after scrolling

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 400 | 2667 | 4300 | 3554 / 2964 | ⚠ blank 76 frames, first at +4300 ms; slow first reaction 400 ms; slow switch 2667 ms |
| goals | goals-top-read | route #/goals | 6x | 0 | 0 | 1800 | 14193 /  | ok |
| goals | goals-read | tap  | 6x | 0 | 0 | 1433 |  / 1057 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.art NativeUi.art NativeUi.art NativeUi.art Stage.barCheck NativeUi.update NativeUi.art NativeUi.art NativeUi.update NativeUi.art NativeUi.art NativeUi.] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 767 | 511 / 153 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| devoted | dv-me | tap  | 6x | 0 | 1933 | 3033 | 670 / 104 | ⚠ slow switch 1933 ms |
| devoted | dv-open | route #/me/devoted | 6x | 0 | 18767 | 0 | 31510 / 31150 | ⚠ blank 15 frames, first at +18767 ms; dark flash at +18767 ms; slow switch 18767 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 6x | 0 | 1100 | 1100 | 2447 /  | ⚠ slow switch 1100 ms |
| devoted | dv-step-2-continue | tap  | 6x | 0 | None | 500 | 1209 /  | ok |
| devoted | dv-step-3-continue | tap  | 6x | 0 | 2733 | 3133 | 2038 /  | ⚠ slow switch 2733 ms |
| devoted | dv-step-4-continue | tap  | 6x | 0 | None | 233 | 1485 /  | ok |
| devoted | dv-step-5-continue | tap  | 6x | 0 | None | 400 | 1085 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 969 / 183 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 6x | 0 | 0 | 633 | 1640 / 994 | ⚠ blank 6 frames, first at +0 ms |
| devoted | dv-settings-row | check | | | | | | ⚠ FAIL: no "Devoted" row in settings after scrolling |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/goals-top-go: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/goals-top-go: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-open: [error] Object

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

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-14 07:26:33.281, startTime: 12-14 07:26:33.291, endTime: 12-14 07:26:33.416, durationMs: 135, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
