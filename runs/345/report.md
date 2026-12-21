# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (13)

- **gapless gl-hooks**: nothing changed on screen
- **gapless gl-player**: recording unreadable
- **gapless gl-reader**: nothing changed on screen
- **gapless gl-play-fatiha**: slow switch 3067 ms
- **gapless gl-pause**: nothing changed on screen
- **gapless gl-resume**: nothing changed on screen
- **gapless gl-next**: nothing changed on screen
- **gapless gl-prev**: nothing changed on screen
- **gapless gl-next-prev**: FAIL, ayah 2:9 -> next 2:12 -> previous 2:13
- **gapless gl-repeat-ayah**: FAIL, repeat Ayah on 2:19: positions 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12; restarts of ayat 
- **gapless gl-qurancom-alafasy**: nothing changed on screen
- **gapless gl-qurancom-alafasy-plays-and-lights**: FAIL, 8 distinct lit words; positions 1:3:1 1:3:2 1:4:3 1:5:1 1:5:4 1:5:4 1:6:3 1:7:1 1:7:4; chain files 1 (must be 0: whole-surah file)
- **gapless gl-mp3quran-nufais**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| gapless | gl-hooks | hook qa:chain-log | 6x | None | None | 0 |  / 766 | ⚠ nothing changed on screen |
| gapless | gl-player | hook qa:player | 6x |  |  |  |  /  | ⚠ recording unreadable |
| gapless | gl-reader | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-play-fatiha | hook  | 6x | 0 | 3067 | 3067 |  / 2290 | ⚠ slow switch 3067 ms |
| gapless | gl-audio-clock-runs | check | | | | | | ok: 13 files laid; audio context running |
| gapless | gl-joins-sample-exact | check | | | | | | ok: 11 sample-exact joins (1>2 2>3 3>4 4>5 5>6 6>7 1>2 2>3 3>4 4>5 5>6); late: none; restarts 1 |
| gapless | gl-into-next-surah | check | | | | | | ok: Al-Fatiha ended at 92701 ms; next "playing" 7832 ms later; positions reached 2:6:4 |
| gapless | gl-words-lit | check | | | | | | ok: 26 distinct lit words in 32 samples |
| gapless | gl-no-stall | check | | | | | | ok: waiting/error events: none |
| gapless | gl-pause | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-resume | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-pause-resume | check | | | | | | ok: before {"s":2,"a":6,"w":9}, paused {"s":2,"a":6,"w":11} / {"s":2,"a":6,"w":11}, resumed at ayah 6 from 13.6985s, then {"s":2,"a":9,"w":1} |
| gapless | gl-next | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-prev | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-next-prev | check | | | | | | ⚠ FAIL: ayah 2:9 -> next 2:12 -> previous 2:13 |
| gapless | gl-more | tap  | 6x | 0 | 0 | 2400 |  / 766 | ok |
| gapless | gl-repeat-ayah | tap  | 6x | 0 | 0 | 1467 |  /  | ok |
| gapless | gl-repeat-ayah | check | | | | | | ⚠ FAIL: repeat Ayah on 2:19: positions 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12 2:19:12; restarts of ayat  |
| gapless | gl-more-2 | tap  | 6x | 0 | None | 1300 |  / 611 | ok |
| gapless | gl-repeat-off | tap  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-sheet | tap  | 6x | 0 | None | 1833 |  / 748 | ok |
| gapless | gl-pick-muaiqly | tap  | 6x | 0 | None | 0 |  /  | ok |
| gapless | gl-switch-reciter | check | | | | | | ok: at 2:19: new voice from ayah 19 (ah.com/data/MaherAlMuaiqly128kbps/002019.mp3); old voice files after the switch 0; positions 2:19:16 2:19:19 2:20:3 2:20:5 2:20:6 2:20:10 2:20:13 2:20:17 |
| gapless | gl-switch-joins-exact | check | | | | | | ok: after the switch: 1 sample-exact joins, late none |
| gapless | gl-qurancom-alafasy | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-qurancom-alafasy-plays-and-lights | check | | | | | | ⚠ FAIL: 8 distinct lit words; positions 1:3:1 1:3:2 1:4:3 1:5:1 1:5:4 1:5:4 1:6:3 1:7:1 1:7:4; chain files 1 (must be 0: whole-surah file) |
| gapless | gl-mp3quran-nufais | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| gapless | gl-mp3quran-nufais-plays-and-lights | check | | | | | | ok: 7 distinct lit words; positions 1:1:- 1:3:2 1:4:2 1:4:3 1:5:3 1:5:4 1:6:3 1:6:3 1:7:3; chain files 0 (must be 0: whole-surah file) |
| gapless | gl-stop | hook  | 6x | 0 | None | 0 |  /  | ok |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:19 · Muaiqly ▾
cut 78px: 2:20 · Muaiqly ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
