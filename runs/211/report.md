# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **goals goals-open**: blank 156 frames, first at +6900 ms; slow first reaction 6900 ms; slow switch 12100 ms
- **goals goals-top-read**: nothing changed on screen
- **goals goals-read**: blank 11 frames, first at +0 ms
- **goals goals-top-go**: nothing changed on screen
- **goals goals-go**: blank 88 frames, first at +0 ms
- **devoted dv-cold-1-me**: slow first reaction 500 ms; slow switch 600 ms
- **devoted dv-cold-1-chip**: FAIL, no Devoted chip in the top bar on Me
- **devoted dv-cold-2-me**: blank 51 frames, first at +3667 ms; slow switch 5367 ms
- **devoted dv-cold-2-open**: blank 54 frames, first at +0 ms
- **devoted dv-cold-2-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 4053 ms (show 3303 ms) -> #/me/devoted
- **devoted dv-cold-2-back**: slow switch 3000 ms
- **devoted dv-me**: nothing changed on screen
- **devoted dv-open**: blank 14 frames, first at +100 ms
- **devoted dv-step-1-continue**: slow switch 900 ms
- **devoted dv-step-3-continue**: slow switch 2767 ms
- **devoted dv-settings**: blank 26 frames, first at +0 ms
- **devoted dv-settings-back**: blank 17 frames, first at +0 ms
- **devoted dv-badge-me**: blank 109 frames, first at +8200 ms; slow first reaction 667 ms; slow switch 1500 ms
- **devoted dv-badge-page**: blank 8 frames, first at +0 ms; dark flash at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 12x | 6900 | 12100 | 0 | 7708 / 1 | ⚠ blank 156 frames, first at +6900 ms; slow first reaction 6900 ms; slow switch 12100 ms |
| goals | goals-top-read | route #/goals | 12x | None | None | 0 | 855 / 1 | ⚠ nothing changed on screen |
| goals | goals-read | tap  | 12x | 0 | 0 | 5900 |  / 1885 | ⚠ blank 11 frames, first at +0 ms |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 908 / 434 | ok |
| goals | goals-read-back-to-goals | check | | | | | | ok: read + back -> #/goals |
| goals | goals-top-go | route #/goals | 12x | None | None | 0 | 8430 /  | ⚠ nothing changed on screen |
| goals | goals-go | tap  | 12x | 0 | 0 | 4000 | 4491 / 3826 | ⚠ blank 88 frames, first at +0 ms |
| goals | goals-go-goes | check | | | | | | ok: go: #/goals -> #/learn/1 [NativeUi.update NativeUi.update NativeUi.update Shell.freeze NativeUi.hide Shell.thaw Stage.barCheck Stage.barOff NativeUi.art NativeUi.show NativeUi.move Nativ] |
| goals | goals-go-back | key KEYCODE_BACK | 12x | 0 | None | 300 |  /  | ok |
| goals | goals-go-back2 | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 1490 / 656 | ok |
| goals | goals-go-back-to-goals | check | | | | | | ok: go + back -> #/goals |
| devoted | dv-cold-1-me | tap  | 12x | 500 | 600 | 3300 | 2264 / 243 | ⚠ slow first reaction 500 ms; slow switch 600 ms |
| devoted | dv-cold-1-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devoted | dv-cold-2-me | tap  | 12x | 0 | 5367 | 5467 | 3200 / 2292 | ⚠ blank 51 frames, first at +3667 ms; slow switch 5367 ms |
| devoted | dv-cold-2-open | tap  | 12x | 0 | 0 | 2333 | 4053 / 3303 | ⚠ blank 54 frames, first at +0 ms |
| devoted | dv-cold-2-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 4053 ms (show 3303 ms) -> #/me/devoted |
| devoted | dv-cold-2-back | key KEYCODE_BACK | 12x | 0 | 3000 | 3000 | 3251 / 1161 | ⚠ slow switch 3000 ms |
| devoted | dv-me | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| devoted | dv-open | route #/me/devoted | 12x | 0 | 100 | 1067 | 1571 / 946 | ⚠ blank 14 frames, first at +100 ms |
| devoted | dv-warm-opens-fast | check | | | | | | ok: warm open: screen changed after 1571 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 12x | 0 | 900 | 900 | 2995 /  | ⚠ slow switch 900 ms |
| devoted | dv-step-2-continue | tap  | 12x | 0 | None | 767 | 1312 /  | ok |
| devoted | dv-step-3-continue | tap  | 12x | 0 | 2767 | 2833 | 1895 /  | ⚠ slow switch 2767 ms |
| devoted | dv-step-4-continue | tap  | 12x | 0 | None | 333 | 1608 /  | ok |
| devoted | dv-step-5-continue | tap  | 12x | 0 | None | 500 | 1432 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 1004 / 251 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 12x | 0 | 0 | 1433 | 2671 / 1829 | ⚠ blank 26 frames, first at +0 ms |
| devoted | dv-settings-tap | tap  | 12x | 0 | 0 | 367 | 2099 / 1652 | ok |
| devoted | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devoted | dv-settings-back | key KEYCODE_BACK | 12x | 0 | 0 | 1000 | 2087 / 796 | ⚠ blank 17 frames, first at +0 ms |
| devoted | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| devoted | dv-badge-me | tap  | 12x | 667 | 1500 | 1500 | 5347 / 4075 | ⚠ blank 109 frames, first at +8200 ms; slow first reaction 667 ms; slow switch 1500 ms |
| devoted | dv-badge-goals | tap  | 12x | 0 | 0 | 2867 | 1603 / 272 | ok |
| devoted | dv-badge-ranks | tap  | 12x | 0 | 0 | 0 | 1119 / 71 | ok |
| devoted | dv-badge-page | route #/me/devoted | 12x | 0 | 0 | 833 | 1041 / 555 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-cold-2-open: [error] Object
devoted/dv-open: [error] Object
devoted/dv-settings-tap: [error] Object
devoted/dv-badge-page: [error] Object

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
createTime: 12-14 10:10:57.453, startTime: 12-14 10:10:57.459, endTime: 12-14 10:10:57.603, durationMs: 151, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:13:22.134, startTime: 12-14 10:13:22.146, endTime: 12-14 10:13:22.285, durationMs: 151, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
