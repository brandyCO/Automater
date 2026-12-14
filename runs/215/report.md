# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **devoted dv-cold-1-me**: slow switch 3267 ms
- **devoted dv-cold-1-chip**: FAIL, no Devoted chip in the top bar on Me
- **devoted dv-cold-2-me**: blank 24 frames, first at +2000 ms; slow switch 1800 ms
- **devoted dv-cold-2-open**: blank 21 frames, first at +0 ms
- **devoted dv-cold-2-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 2678 ms (show 701 ms) -> #/me/devoted
- **devoted dv-cold-2-back**: blank 21 frames, first at +3600 ms; slow switch 3400 ms
- **devoted dv-me**: blank 33 frames, first at -100 ms; nothing changed on screen
- **devoted dv-open**: blank 3 frames, first at -100 ms
- **devoted dv-step-1-continue**: slow switch 1000 ms
- **devoted dv-step-3-continue**: slow switch 4300 ms
- **devoted dv-settings**: blank 12 frames, first at +0 ms
- **devoted dv-settings-back**: blank 3 frames, first at +0 ms; dark flash at +0 ms
- **devoted dv-badge-me**: blank 40 frames, first at +2733 ms
- **devoted dv-badge-page**: blank 17 frames, first at +0 ms; dark flash at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| devoted | dv-cold-1-me | tap  | 6x | 0 | 3267 | 4000 | 1332 / 226 | ⚠ slow switch 3267 ms |
| devoted | dv-cold-1-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devoted | dv-cold-2-me | tap  | 6x | 0 | 1800 | 5867 | 2051 / 1250 | ⚠ blank 24 frames, first at +2000 ms; slow switch 1800 ms |
| devoted | dv-cold-2-open | tap  | 6x | 0 | 0 | 1567 | 2678 / 701 | ⚠ blank 21 frames, first at +0 ms |
| devoted | dv-cold-2-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 2678 ms (show 701 ms) -> #/me/devoted |
| devoted | dv-cold-2-back | key KEYCODE_BACK | 6x | 0 | 3400 | 3600 | 3576 /  | ⚠ blank 21 frames, first at +3600 ms; slow switch 3400 ms |
| devoted | dv-me | tap  | 6x | None | None | 0 |  /  | ⚠ blank 33 frames, first at -100 ms; nothing changed on screen |
| devoted | dv-open | route #/me/devoted | 6x | 0 | 0 | 833 | 706 / 368 | ⚠ blank 3 frames, first at -100 ms |
| devoted | dv-warm-opens-fast | check | | | | | | ok: warm open: screen changed after 706 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 6x | 0 | 1000 | 1000 | 3722 /  | ⚠ slow switch 1000 ms |
| devoted | dv-step-2-continue | tap  | 6x | 0 | None | 1067 | 1397 /  | ok |
| devoted | dv-step-3-continue | tap  | 6x | 0 | 4300 | 4433 | 2508 /  | ⚠ slow switch 4300 ms |
| devoted | dv-step-4-continue | tap  | 6x | 0 | None | 567 | 1648 /  | ok |
| devoted | dv-step-5-continue | tap  | 6x | 0 | None | 533 | 2108 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 784 / 154 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 6x | 0 | 0 | 533 | 2009 / 908 | ⚠ blank 12 frames, first at +0 ms |
| devoted | dv-settings-tap | tap  | 6x | 0 | 0 | 433 | 2178 / 957 | ok |
| devoted | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devoted | dv-settings-back | key KEYCODE_BACK | 6x | 0 | 0 | 567 | 2176 / 641 | ⚠ blank 3 frames, first at +0 ms; dark flash at +0 ms |
| devoted | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| devoted | dv-badge-me | tap  | 6x | 0 | 233 | 4667 | 3432 / 347 | ⚠ blank 40 frames, first at +2733 ms |
| devoted | dv-badge-goals | tap  | 6x | 0 | 0 | 0 | 2169 / 139 | ok |
| devoted | dv-badge-ranks | tap  | 6x | 0 | 0 | 0 | 1583 / 1 | ok |
| devoted | dv-badge-page | route #/me/devoted | 6x | 0 | 0 | 1233 | 1371 / 522 | ⚠ blank 17 frames, first at +0 ms; dark flash at +0 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
