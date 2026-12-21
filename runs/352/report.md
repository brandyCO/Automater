# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **gapless gl-hooks**: recording unreadable
- **gapless gl-player**: recording unreadable
- **gapless gl-reader**: recording unreadable
- **gapless gl-play-fatiha**: slow switch 12267 ms
- **gapless gl-next-prev**: FAIL, ayah 2:6 -> next 2:6 -> previous 2:5

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| gapless | gl-hooks | hook qa:chain-log | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-player | hook qa:player | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-reader | route #/s/1/1 | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-play-fatiha | hook  | 6x | 0 | 12267 | 0 |  / 1153 | ⚠ slow switch 12267 ms |
| gapless | gl-audio-clock-runs | check | | | | | | ok: 13 files laid; audio context running |
| gapless | gl-joins-sample-exact | check | | | | | | ok: 11 sample-exact joins (1>2 2>3 3>4 4>5 5>6 6>7 1>2 2>3 3>4 4>5 5>6); late: none; restarts 1 |
| gapless | gl-into-next-surah | check | | | | | | ok: Al-Fatiha ended at 98092 ms; next "playing" 8249 ms later; positions reached 2:5:6 |
| gapless | gl-words-lit | check | | | | | | ok: 26 distinct lit words in 32 samples |
| gapless | gl-no-stall | check | | | | | | ok: waiting/error events: none |
| gapless | gl-pause-resume | check | | | | | | ok: before {"s":2,"a":5,"w":8}, paused {"s":2,"a":5,"w":8} / {"s":2,"a":5,"w":8}, resumed at ayah 5 from 10.6739s, then {"s":2,"a":6,"w":4} |
| gapless | gl-next-prev | check | | | | | | ⚠ FAIL: ayah 2:6 -> next 2:6 -> previous 2:5 |
| gapless | gl-more | tap  | 6x | 0 | 0 | 1267 |  / 745 | ok |
| gapless | gl-repeat-ayah | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| gapless | gl-repeat-ayah | check | | | | | | ok: repeat Ayah on 2:7: positions 2:7:8 2:7:11 2:7:12 2:7:4 2:7:7 2:7:9 2:7:12 2:7:3 2:7:6 2:7:8; restarts of ayat 7,7 |
| gapless | gl-more-2 | tap  | 6x | 0 | 0 | 1467 |  / 775 | ok |
| gapless | gl-repeat-off | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| gapless | gl-sheet | tap  | 6x | 0 | 0 | 2033 |  / 883 | ok |
| gapless | gl-pick-muaiqly | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| gapless | gl-switch-reciter | check | | | | | | ok: picked at 2:15: new voice from ayah 16 (ah.com/data/MaherAlMuaiqly128kbps/002016.mp3); old voice files after the switch 0; positions 2:17:6 2:17:7 2:17:11 2:17:13 2:17:17 2:18:3 2:18:6 2:19:4 |
| gapless | gl-switch-joins-exact | check | | | | | | ok: after the switch: 3 sample-exact joins, late none |
| gapless | gl-qurancom-alafasy | hook  | 6x | 0 | None | 433 |  /  | ok |
| gapless | gl-qurancom-alafasy-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:2 1:4:1 1:4:3 1:5:2 1:5:4 1:6:2 1:6:3 1:7:2 1:7:6; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-mp3quran-nufais | hook  | 6x | 0 | None | 367 |  /  | ok |
| gapless | gl-mp3quran-nufais-plays-and-lights | check | | | | | | ok: 9 distinct lit words; positions 1:3:2 1:4:1 1:4:3 1:5:2 1:5:4 1:6:2 1:6:3 1:7:2 1:7:5; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-stop | hook  | 6x | 0 | None | 633 |  /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
gapless/gl-play-fatiha: [error] Object
gapless/gl-play-fatiha: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:16 · Muaiqly ▾
cut 78px: 2:17 · Muaiqly ▾
cut 78px: 2:18 · Muaiqly ▾
cut 78px: 2:19 · Muaiqly ▾
cut 78px: ↻ Al-Baqara
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
