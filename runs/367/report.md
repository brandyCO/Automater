# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (27)

- **cold cold-start-1**: blank 171 frames, first at +0 ms
- **cold cold-start-2**: blank 152 frames, first at +0 ms
- **cold cold-tab-goals**: slow switch 2233 ms
- **cold cold-tab-read**: slow first reaction 900 ms
- **cold warm-tab-goals**: slow switch 2100 ms
- **cold warm-tab-me**: slow first reaction 1067 ms
- **x12 x12-cold-start**: blank 196 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 39 frames, first at +2933 ms; slow first reaction 300 ms; slow switch 800 ms
- **x12 x12-tab-me**: slow switch 1533 ms
- **x12 x12-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 2133 ms
- **lite lite-cold-start**: blank 168 frames, first at +0 ms
- **lite lite-tab-goals**: slow switch 2300 ms
- **lite lite-tab-me**: slow first reaction 633 ms; slow switch 833 ms
- **lite lite-tab-read**: slow first reaction 800 ms
- **lite lite-path**: slow switch 2167 ms
- **lite lite-path-scroll**: nothing changed on screen
- **arabic ar-news**: blank 8 frames, first at +0 ms; dark flash at +0 ms
- **arabic ar-notifications**: blank 27 frames, first at +1133 ms; slow switch 1033 ms
- **arabic ar-read**: blank 7 frames, first at +400 ms
- **arabic ar-room**: blank 23 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 24 frames, first at +200 ms; slow switch 1000 ms
- **arabic ar-stats**: blank 24 frames, first at +0 ms
- **arabic ar-level**: slow switch 1400 ms
- **arabic ar-badges**: slow switch 1200 ms
- **arabic ar-shop**: slow switch 1133 ms
- **arabic ar-note**: slow switch 700 ms
- **budget budget-start-first-screen**: FAIL, 4854 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5700 |  /  | ⚠ blank 171 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5867 |  /  | ⚠ blank 152 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2233 | 2933 | 830 / 215 | ⚠ slow switch 2233 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 1694 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | None | None | 0 | 1634 / 2 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 3767 | 2396 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 900 | None | 1000 |  / 308 | ⚠ slow first reaction 900 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2100 | 2467 | 698 / 85 | ⚠ slow switch 2100 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 1907 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1904 / 102 | ok |
| cold | warm-tab-me | tap  | 6x | 1067 | None | 0 | 2186 / 38 | ⚠ slow first reaction 1067 ms |
| cold | warm-tab-read | tap  | 6x | 0 | 0 | 867 |  / 331 | ok |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 100 |  /  | ⚠ blank 196 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 300 | 800 | 4633 | 2350 / 1434 | ⚠ blank 39 frames, first at +2933 ms; slow first reaction 300 ms; slow switch 800 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | 0 | 0 | 2366 / 86 | ok |
| x12 | x12-tab-ranks | tap  | 12x | 0 | 0 | 0 | 2029 / 295 | ok |
| x12 | x12-tab-me | tap  | 12x | 100 | 1533 | 1033 | 1934 / 1 | ⚠ slow switch 1533 ms |
| x12 | x12-tab-read | tap  | 12x | 2133 | None | 2267 |  / 489 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 2133 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 300 | 1000 | 3058 / 1810 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 433 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5600 |  /  | ⚠ blank 168 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 2300 | 2733 | 849 / 196 | ⚠ slow switch 2300 ms |
| lite | lite-tab-learn | tap  | 6x | 0 | 0 | 0 | 3864 / 422 | ok |
| lite | lite-tab-ranks | tap  | 6x | None | None | 0 | 1545 / 1 | ok |
| lite | lite-tab-me | tap  | 6x | 633 | 833 | 833 | 1535 / 23 | ⚠ slow first reaction 633 ms; slow switch 833 ms |
| lite | lite-tab-read | tap  | 6x | 800 | None | 900 |  / 386 | ⚠ slow first reaction 800 ms |
| lite | lite-path | tap  | 6x | 0 | 2167 | 2300 | 1974 / 108 | ⚠ slow switch 2167 ms |
| lite | lite-path-scroll | swipe  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lite | lite-chest | hook moment:chest | 6x | 0 | 0 | 2100 |  / 1955 | ok |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 900 |  /  | ok |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 2333 | 386 / 136 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 2032 / 158 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 2637 / 172 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 900 | 1496 / 181 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 800 | 1376 / 592 | ⚠ blank 8 frames, first at +0 ms; dark flash at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1033 | 2500 | 2795 / 1976 | ⚠ blank 27 frames, first at +1133 ms; slow switch 1033 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 133 | 3167 |  / 1983 | ⚠ blank 7 frames, first at +400 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 668 / 328 | ⚠ blank 23 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1000 | 1433 | 1000 / 418 | ⚠ blank 24 frames, first at +200 ms; slow switch 1000 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 1200 | 986 / 422 | ok |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 900 | 2176 / 1599 | ⚠ blank 24 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1400 | 1733 | 1257 / 472 | ⚠ slow switch 1400 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 1200 | 1200 | 755 / 281 | ⚠ slow switch 1200 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 1271 / 168 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 1133 | 4533 | 4337 / 1016 | ⚠ slow switch 1133 ms |
| arabic | ar-note | hook qa:toast | 6x | 0 | 700 | 700 |  /  | ⚠ slow switch 700 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4854 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 2 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 85 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 102 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 38 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/lite-chest-tap: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/lite-chest-tap: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 85px: Khadija Bint Khuwaylid
cut 96px: أيقونة التطبيق: الحديقة الزمردية
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (3 in dumpsys vibrator_manager)

```
createTime: 12-22 09:07:33.151, startTime: 12-22 09:07:33.157, endTime: 12-22 09:07:33.289, durationMs: 138, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:10:14.271, startTime: 12-22 09:10:14.272, endTime: 12-22 09:10:14.374, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-22 09:10:14.906, startTime: 12-22 09:10:14.907, endTime: 12-22 09:10:15.008, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
