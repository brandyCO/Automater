# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **devoted dv-cold-1-me**: blank 1797 frames, first at +5633 ms; slow first reaction 733 ms; slow switch 1967 ms
- **devoted dv-cold-1-chip**: FAIL, no Devoted chip in the top bar on Me
- **devoted dv-cold-2-me**: blank 95 frames, first at +8067 ms; slow first reaction 400 ms; slow switch 1600 ms
- **devoted dv-cold-2-open**: blank 43 frames, first at +0 ms; dark flash at +0 ms
- **devoted dv-cold-2-opens-fast**: FAIL, fresh start -> Me -> Devoted chip: screen changed after 3964 ms (show 2444 ms) -> #/me/devoted
- **devoted dv-cold-2-back**: slow switch 3533 ms
- **devoted dv-open**: blank 13 frames, first at +2300 ms; slow switch 2300 ms
- **devoted dv-step-1-continue**: slow switch 733 ms
- **devoted dv-step-3-continue**: slow switch 3933 ms
- **devoted dv-settings**: blank 10 frames, first at +2367 ms; slow switch 2367 ms
- **devoted dv-settings-back**: blank 12 frames, first at +0 ms; dark flash at +0 ms
- **devoted dv-badge-me**: blank 170 frames, first at +3667 ms; slow first reaction 800 ms; slow switch 9333 ms
- **devoted dv-badge-ranks**: blank 20 frames, first at +0 ms
- **devoted dv-badge-page**: blank 21 frames, first at +4367 ms; slow switch 5067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| devoted | dv-cold-1-me | tap  | 12x | 733 | 1967 | 5633 |  / 15183 | ⚠ blank 1797 frames, first at +5633 ms; slow first reaction 733 ms; slow switch 1967 ms |
| devoted | dv-cold-1-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devoted | dv-cold-2-me | tap  | 12x | 400 | 1600 | 1600 | 5980 / 4524 | ⚠ blank 95 frames, first at +8067 ms; slow first reaction 400 ms; slow switch 1600 ms |
| devoted | dv-cold-2-open | tap  | 12x | 0 | 0 | 2533 | 3964 / 2444 | ⚠ blank 43 frames, first at +0 ms; dark flash at +0 ms |
| devoted | dv-cold-2-opens-fast | check | | | | | | ⚠ FAIL: fresh start -> Me -> Devoted chip: screen changed after 3964 ms (show 2444 ms) -> #/me/devoted |
| devoted | dv-cold-2-back | key KEYCODE_BACK | 12x | 0 | 3533 | 3533 | 4926 / 681 | ⚠ slow switch 3533 ms |
| devoted | dv-me | tap  | 12x | 0 | None | 0 |  /  | ok |
| devoted | dv-open | route #/me/devoted | 12x | 0 | 2300 | 3600 | 2295 / 664 | ⚠ blank 13 frames, first at +2300 ms; slow switch 2300 ms |
| devoted | dv-warm-opens-fast | check | | | | | | ok: warm open: screen changed after 2295 ms |
| devoted | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devoted | dv-step-1-continue | tap  | 12x | 0 | 733 | 1033 | 5384 /  | ⚠ slow switch 733 ms |
| devoted | dv-step-2-continue | tap  | 12x | 0 | None | 567 | 1564 /  | ok |
| devoted | dv-step-3-continue | tap  | 12x | 0 | 3933 | 4033 | 2904 /  | ⚠ slow switch 3933 ms |
| devoted | dv-step-4-continue | tap  | 12x | 0 | None | 800 | 2275 /  | ok |
| devoted | dv-step-5-continue | tap  | 12x | 0 | None | 633 | 1735 /  | ok |
| devoted | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devoted | dv-back | key KEYCODE_BACK | 12x | 0 | 0 | 0 | 1148 / 485 | ok |
| devoted | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devoted | dv-settings | route #/me/settings | 12x | 0 | 2367 | 3400 | 1983 / 1194 | ⚠ blank 10 frames, first at +2367 ms; slow switch 2367 ms |
| devoted | dv-settings-tap | tap  | 12x | 0 | 0 | 633 | 2364 / 1528 | ok |
| devoted | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devoted | dv-settings-back | key KEYCODE_BACK | 12x | 0 | 0 | 933 | 3790 / 929 | ⚠ blank 12 frames, first at +0 ms; dark flash at +0 ms |
| devoted | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| devoted | dv-badge-me | tap  | 12x | 800 | 9333 | 3667 | 7618 / 5936 | ⚠ blank 170 frames, first at +3667 ms; slow first reaction 800 ms; slow switch 9333 ms |
| devoted | dv-badge-goals | tap  | 12x | 0 | 0 | 2233 | 2392 / 76 | ok |
| devoted | dv-badge-ranks | tap  | 12x | 0 | 0 | 1567 | 2340 / 533 | ⚠ blank 20 frames, first at +0 ms |
| devoted | dv-badge-page | route #/me/devoted | 12x | 0 | 5067 | 5533 | 2502 / 2440 | ⚠ blank 21 frames, first at +4367 ms; slow switch 5067 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-cold-1-me: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devoted/dv-cold-1-me: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
