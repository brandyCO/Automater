# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **hadlevel hl-some-me**: slow switch 2433 ms
- **hadlevel hl-card-tiles**: FAIL, tiles: HADITH LEVEL of the Forty Hadith (42) 4 3 2 1 Understoo Met By heart Lived d EDIT PROFILE 6 © @ VA0 055 0° SS SS Badr 9 Followers Following 700 XP to the next l
- **hadlevel hl-tap**: blank 8 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me | tap  | 6x | 0 | 133 | 3167 | 624 / 53 | ok |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me | tap  | 6x | 0 | 2433 | 3500 | 723 / 90 | ⚠ slow switch 2433 ms |
| hadlevel | hl-card-shows | check | | | | | | ok: "42" found on page 1 (shots hl-some-*) |
| hadlevel | hl-card-title | check | | | | | | ok: MAKE YOUR CHARACTER HADITH LEVEL of the Forty Hadith (42) 4 3 2 1 Understoo Met By |
| hadlevel | hl-card-tiles | check | | | | | | ⚠ FAIL: tiles: HADITH LEVEL of the Forty Hadith (42) 4 3 2 1 Understoo Met By heart Lived d EDIT PROFILE 6 © @ VA0 055 0° SS SS Badr 9 Followers Following 700 XP to the next l |
| hadlevel | hl-tap | tap  | 6x | 0 | 0 | 600 | 1949 / 849 | ⚠ blank 8 frames, first at +0 ms |
| hadlevel | hl-tap-opens-cards | check | | | | | | ok: tap on the card -> #/learn/cards |
| hadlevel | hl-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 722 / 167 | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
cut 86px: I do it for Allah, not to be seen
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
