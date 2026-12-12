# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **cold cold-start-1**: blank 288 frames, first at +233 ms
- **cold cold-start-2**: blank 281 frames, first at +500 ms
- **cold cold-tab-goals**: blank 144 frames, first at +1433 ms; slow switch 6467 ms
- **cold cold-tab-read**: slow first reaction 4000 ms
- **cold warm-tab-goals**: slow switch 1533 ms
- **cold warm-tab-me**: slow first reaction 633 ms
- **cold warm-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 3000 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 233 |  /  | ⚠ blank 288 frames, first at +233 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 500 |  /  | ⚠ blank 281 frames, first at +500 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 6467 | 1433 | 6148 / 5834 | ⚠ blank 144 frames, first at +1433 ms; slow switch 6467 ms |
| cold | cold-tab-learn | tap  | 6x | None | None | 0 | 6778 / 592 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 5233 | 56162 / 1 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 1767 | 2893 / 251 | ok |
| cold | cold-tab-read | tap  | 6x | 4000 | None | 4067 |  / 1870 | ⚠ slow first reaction 4000 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 1533 | 1967 | 1041 / 158 | ⚠ slow switch 1533 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1693 / 96 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1194 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 633 | None | 0 | 1641 / 1 | ⚠ slow first reaction 633 ms |
| cold | warm-tab-read | tap  | 6x | 3000 | None | 3100 |  / 1018 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 3000 ms |
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB BB BB AA BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3396 ms vs baseline 3748 (run 126 on 730dbe6a (the build Marwan has, 8 Dec); start:first-screen and fps:lesson from runs 127/128 on 474d607d (the old build has no such number); screen times dropped 12 Dec 10:00 (tab clock changed: starts after the bar prep and after the adb tap command); re-measured on 730dbe6a in the next run) |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-12 10:05:29.366, startTime: 12-12 10:05:29.374, endTime: 12-12 10:05:29.506, durationMs: 140, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
