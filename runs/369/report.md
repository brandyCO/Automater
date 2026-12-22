# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **hadlevel hl-none-me**: slow switch 567 ms
- **hadlevel hl-card-tiles**: FAIL, tiles: HADITH LEVEL of the Forty Hadith (42) 3 Understoo 2 1 Met By heart Lived d a ? @ 9:30 Ww 05 ED a 0° Amina Test - You Badr 7 Followers Following Level 6 700 XP t
- **hadlevel hl-tap**: blank 18 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me | tap  | 6x | 0 | 567 | 5567 | 1489 / 471 | ⚠ slow switch 567 ms |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me | tap  | 6x | 0 | 0 | 3067 | 839 / 77 | ok |
| hadlevel | hl-card-shows | check | | | | | | ok: "42" found on page 1 (shots hl-some-*) |
| hadlevel | hl-card-title | check | | | | | | ok: MAKE YOUR CHARACTER HADITH LEVEL of the Forty Hadith (42) 3 Understoo 2 1 Met By h |
| hadlevel | hl-card-tiles | check | | | | | | ⚠ FAIL: tiles: HADITH LEVEL of the Forty Hadith (42) 3 Understoo 2 1 Met By heart Lived d a ? @ 9:30 Ww 05 ED a 0° Amina Test - You Badr 7 Followers Following Level 6 700 XP t |
| hadlevel | hl-tap | tap  | 6x | 0 | None | 1067 | 2706 / 1335 | ⚠ blank 18 frames, first at +0 ms |
| hadlevel | hl-tap-opens-cards | check | | | | | | ok: tap on the card -> #/learn/cards |
| hadlevel | hl-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 514 / 176 | ok |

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
