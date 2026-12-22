# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **hadlevel hl-some-me**: blank 39 frames, first at +3400 ms; slow first reaction 667 ms; slow switch 1400 ms
- **hadlevel hl-card-tiles**: FAIL, tiles: HADITH LEVEL of the Forty Hadith (42) 4 3 6 © @ 10:53 4 e laud A) 1 > 0 @ 5/5 (@ Devoted SA Amina Test - You Badr 7 9 Followers Following Level 6 700 XP to the 
- **hadlevel hl-tap**: blank 11 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| hadlevel | hl-none-me | tap  | 6x | 0 | 133 | 3433 | 1249 / 244 | ok |
| hadlevel | hl-no-card-without-progress | check | | | | | | ok: no Arba'in progress: no "42"; no hadith level words |
| hadlevel | hl-some-me | tap  | 6x | 667 | 1400 | 4767 | 2364 / 1255 | ⚠ blank 39 frames, first at +3400 ms; slow first reaction 667 ms; slow switch 1400 ms |
| hadlevel | hl-card-shows | check | | | | | | ok: "42" found on page 1 (shots hl-some-*) |
| hadlevel | hl-card-title | check | | | | | | ok: MAKE YOUR CHARACTER HADITH LEVEL of the Forty Hadith (42) 4 3 6 © @ 10:53 4 e laud |
| hadlevel | hl-card-tiles | check | | | | | | ⚠ FAIL: tiles: HADITH LEVEL of the Forty Hadith (42) 4 3 6 © @ 10:53 4 e laud A) 1 > 0 @ 5/5 (@ Devoted SA Amina Test - You Badr 7 9 Followers Following Level 6 700 XP to the  |
| hadlevel | hl-tap | tap  | 6x | 0 | 0 | 933 | 2584 / 1606 | ⚠ blank 11 frames, first at +0 ms |
| hadlevel | hl-tap-opens-cards | check | | | | | | ok: tap on the card -> #/learn/cards |
| hadlevel | hl-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 828 / 215 | ok |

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
