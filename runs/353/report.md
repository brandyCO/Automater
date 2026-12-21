# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **gapless gl-hooks**: recording unreadable
- **gapless gl-player**: recording unreadable
- **gapless gl-reader**: nothing changed on screen
- **gapless gl-play-fatiha**: slow switch 1933 ms
- **gapless gl-repeat-ayah**: FAIL, repeat Ayah on 2:10: positions 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9; restarts of ayat 

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| gapless | gl-hooks | hook qa:chain-log | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-player | hook qa:player | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-reader | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-play-fatiha | hook  | 6x | 0 | 1933 | 2067 |  / 1785 | ⚠ slow switch 1933 ms |
| gapless | gl-audio-clock-runs | check | | | | | | ok: 13 files laid; audio context running |
| gapless | gl-joins-sample-exact | check | | | | | | ok: 11 sample-exact joins (1>2 2>3 3>4 4>5 5>6 6>7 1>2 2>3 3>4 4>5 5>6); late: none; restarts 1 |
| gapless | gl-into-next-surah | check | | | | | | ok: Al-Fatiha ended at 88173 ms; next "playing" 8061 ms later; positions reached 2:5:6 |
| gapless | gl-words-lit | check | | | | | | ok: 26 distinct lit words in 32 samples |
| gapless | gl-no-stall | check | | | | | | ok: waiting/error events: none |
| gapless | gl-pause-resume | check | | | | | | ok: before {"s":2,"a":5,"w":8}, paused {"s":2,"a":5,"w":8} / {"s":2,"a":5,"w":8}, resumed at ayah 5 from 10.4713s, then {"s":2,"a":6,"w":4} |
| gapless | gl-next-prev | check | | | | | | ok: ayah 2:6 -> next 2:7 -> previous 2:6 |
| gapless | gl-more | tap  | 6x | 0 | 0 | 1467 |  / 755 | ok |
| gapless | gl-repeat-ayah | tap  | 6x | 0 | 0 | 4500 |  /  | ok |
| gapless | gl-repeat-ayah | check | | | | | | ⚠ FAIL: repeat Ayah on 2:10: positions 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9 2:10:9; restarts of ayat  |
| gapless | gl-more-2 | tap  | 6x | 0 | None | 800 |  / 545 | ok |
| gapless | gl-repeat-off | tap  | 6x | 0 | None | 67 |  /  | ok |
| gapless | gl-sheet | tap  | 6x | 0 | None | 1567 |  / 625 | ok |
| gapless | gl-pick-muaiqly | tap  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-switch-reciter | check | | | | | | ok: picked at 2:10: new voice from ayah 10 (ah.com/data/MaherAlMuaiqly128kbps/002010.mp3); old voice files after the switch 0; positions 2:11:7 2:11:11 2:12:1 2:12:5 2:13:1 2:13:6 2:13:8 2:13:11 |
| gapless | gl-switch-joins-exact | check | | | | | | ok: after the switch: 3 sample-exact joins, late none |
| gapless | gl-qurancom-alafasy | hook  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-qurancom-alafasy-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:1 1:3:2 1:4:3 1:5:1 1:5:4 1:6:1 1:6:3 1:7:1 1:7:4; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-mp3quran-nufais | hook  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-mp3quran-nufais-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:1 1:3:2 1:4:3 1:5:1 1:5:4 1:6:1 1:6:3 1:7:1 1:7:4; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-stop | hook  | 6x | 0 | None | 0 |  /  | ok |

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
cut 78px: 2:10 · Muaiqly ▾
cut 78px: 2:11 · Muaiqly ▾
cut 78px: 2:12 · Muaiqly ▾
cut 78px: 2:13 · Muaiqly ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
