# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **devlite dv-cold-1-chip**: FAIL, no Devoted chip in the top bar on Me
- **devlite dv-cold-2-chip**: FAIL, no Devoted chip in the top bar on Me
- **devlite dv-open**: blank 19 frames, first at +0 ms
- **devlite dv-warm-opens-fast**: FAIL, warm open: screen changed after 3313 ms
- **devlite dv-settings**: blank 12 frames, first at +0 ms
- **devlite dv-settings-back**: blank 15 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| devlite | dv-cold-1-me | tap  | 6x | 0 | 100 | 3467 | 932 / 80 | ok |
| devlite | dv-cold-1-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devlite | dv-cold-2-me | tap  | 6x | 0 | 67 | 3300 | 904 / 105 | ok |
| devlite | dv-cold-2-chip | check | | | | | | ⚠ FAIL: no Devoted chip in the top bar on Me |
| devlite | dv-me | tap  | 6x | 0 | None | 0 | 1126 /  | ok |
| devlite | dv-open | route #/me/devoted | 6x | 0 | 0 | 2667 | 3313 / 1023 | ⚠ blank 19 frames, first at +0 ms |
| devlite | dv-warm-opens-fast | check | | | | | | ⚠ FAIL: warm open: screen changed after 3313 ms |
| devlite | dv-opens | check | | | | | | ok: #/me/devoted -> #/me/devoted |
| devlite | dv-step-1-continue | tap  | 6x | 0 | 333 | 867 | 1995 /  | ok |
| devlite | dv-step-2-continue | tap  | 6x | 0 | None | 367 | 2085 /  | ok |
| devlite | dv-step-3-continue | tap  | 6x | 0 | None | 3133 | 1883 /  | ok |
| devlite | dv-step-4-continue | tap  | 6x | 0 | None | 400 | 1336 /  | ok |
| devlite | dv-step-5-continue | tap  | 6x | 0 | None | 400 | 1297 /  | ok |
| devlite | dv-no-raw-text | check | | | | | | ok: no raw keys, undefined or NaN on any step |
| devlite | dv-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 632 / 175 | ok |
| devlite | dv-back-to-me | check | | | | | | ok: Me -> Devoted -> back -> #/me |
| devlite | dv-settings | route #/me/settings | 6x | 0 | 0 | 633 | 1617 / 1054 | ⚠ blank 12 frames, first at +0 ms |
| devlite | dv-settings-tap | tap  | 6x | 0 | 0 | 500 | 1562 / 963 | ok |
| devlite | dv-settings-opens | check | | | | | | ok: settings Devoted row -> #/me/devoted |
| devlite | dv-settings-back | key KEYCODE_BACK | 6x | 0 | 0 | 933 | 1924 / 587 | ⚠ blank 15 frames, first at +0 ms |
| devlite | dv-back-to-settings | check | | | | | | ok: settings -> Devoted -> back -> #/me/settings |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
