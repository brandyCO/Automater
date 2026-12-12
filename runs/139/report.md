# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (11)

- **cold cold-start-1**: blank 135 frames, first at +333 ms
- **cold cold-start-2**: blank 114 frames, first at +333 ms
- **cold cold-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 867 ms
- **cold warm-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 333 ms
- **me me-open**: slow switch 1567 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 16 frames, first at +0 ms
- **me me-room-back**: blank 3 frames, first at -100 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 5 frames, first at +0 ms; dark flash at +0 ms
- **budget budget-screen-cold-tab-ranks**: FAIL, 91 ms vs baseline 1 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 4833 |  /  | ⚠ blank 135 frames, first at +333 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5433 |  /  | ⚠ blank 114 frames, first at +333 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 233 | 1767 | 835 / 117 | ok |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1713 / 78 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1402 / 91 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 300 | 1607 / 74 | ok |
| cold | cold-tab-read | tap  | 6x | 867 | None | 933 | 1392 / 120 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 867 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 167 | 1700 | 738 / 70 | ok |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1333 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 989 / 27 | ok |
| cold | warm-tab-me | tap  | 6x | 133 | None | 0 | 1087 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 333 | None | 633 |  / 273 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 333 ms |
| me | me-open | tap  | 6x | 0 | 1567 | 1867 | 560 / 103 | ⚠ slow switch 1567 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1075 / 569 | ⚠ blank 16 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 281 / 173 | ⚠ blank 3 frames, first at -100 ms |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 167 | 733 | 1361 / 722 | ⚠ blank 5 frames, first at +0 ms; dark flash at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 521 / 182 | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 3409 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 78 ms vs baseline 63 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 91 ms vs baseline 1 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 74 ms vs baseline 44 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 70 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 1 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 27 ms vs baseline 74 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 65 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (1 in dumpsys vibrator_manager)

```
createTime: 12-12 12:08:05.272, startTime: 12-12 12:08:05.274, endTime: 12-12 12:08:05.446, durationMs: 174, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
