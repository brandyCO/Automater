# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **gapless gl-hooks**: nothing changed on screen
- **gapless gl-player**: nothing changed on screen
- **gapless gl-reader**: recording unreadable
- **gapless gl-play-fatiha**: slow switch 3133 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| gapless | gl-hooks | hook qa:chain-log | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-player | hook qa:player | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-reader | route #/s/1/1 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-play-fatiha | hook  | 6x | 0 | 3133 | 3267 |  / 2245 | ⚠ slow switch 3133 ms |
| gapless | gl-audio-clock-runs | check | | | | | | ok: 13 files laid; audio context running |
| gapless | gl-joins-sample-exact | check | | | | | | ok: 11 sample-exact joins (1>2 2>3 3>4 4>5 5>6 6>7 1>2 2>3 3>4 4>5 5>6); late: none; restarts 1 |
| gapless | gl-into-next-surah | check | | | | | | ok: Al-Fatiha ended at 90349 ms; next "playing" 8469 ms later; positions reached 2:5:6 |
| gapless | gl-words-lit | check | | | | | | ok: 26 distinct lit words in 32 samples |
| gapless | gl-no-stall | check | | | | | | ok: waiting/error events: none |
| gapless | gl-pause-resume | check | | | | | | ok: before {"s":2,"a":5,"w":8}, paused {"s":2,"a":5,"w":8} / {"s":2,"a":5,"w":8}, resumed at ayah 5 from 11.3806s, then {"s":2,"a":6,"w":4} |
| gapless | gl-next-prev | check | | | | | | ok: ayah 2:8 -> next 2:9 -> previous 2:8 |
| gapless | gl-more | tap  | 6x | 0 | 0 | 2500 |  / 731 | ok |
| gapless | gl-repeat-ayah | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| gapless | gl-repeat-ayah | check | | | | | | ok: repeat Ayah on 2:12: positions 2:12:7 2:12:1 2:12:4 2:12:7 2:12:2 2:12:5 2:12:7 2:12:2 2:12:5 2:12:7; restarts of ayat 12,12,12,12 |
| gapless | gl-more-2 | tap  | 6x | 0 | 0 | 800 |  / 750 | ok |
| gapless | gl-repeat-off | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| gapless | gl-sheet | tap  | 6x | 0 | 0 | 1900 |  / 612 | ok |
| gapless | gl-pick-muaiqly | tap  | 6x | 0 | 0 | 2867 |  / 1903 | ok |
| gapless | gl-switch-reciter | check | | | | | | ok: picked at 2:23: new voice from ayah 23 (ah.com/data/MaherAlMuaiqly128kbps/002023.mp3); old voice files after the switch 0; positions 2:23:15 2:23:17 2:23:20 2:24:4 2:24:7 2:24:11 2:24:13 2:25:3 |
| gapless | gl-switch-joins-exact | check | | | | | | ok: after the switch: 2 sample-exact joins, late none |
| gapless | gl-qurancom-alafasy | hook  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-qurancom-alafasy-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:1 1:3:2 1:4:3 1:5:1 1:5:4 1:6:1 1:6:3 1:7:2 1:7:5; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-mp3quran-nufais | hook  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-mp3quran-nufais-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:2 1:4:1 1:4:3 1:5:3 1:5:4 1:6:2 1:6:3 1:7:3 1:7:6; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-stop | hook  | 6x | 0 | None | 1233 |  /  | ok |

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
cut 78px: 2:23 · Muaiqly ▾
cut 78px: 2:24 · Muaiqly ▾
cut 78px: 2:25 · Muaiqly ▾
cut 78px: ↻ Al-Baqara
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
