# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **cold cold-start-1**: blank 282 frames, first at +167 ms
- **cold cold-start-2**: blank 300 frames, first at +167 ms
- **cold cold-tab-goals**: blank 35 frames, first at +1967 ms; slow switch 3133 ms
- **cold cold-tab-read**: slow first reaction 1600 ms
- **cold warm-tab-goals**: slow switch 2167 ms
- **cold warm-tab-read**: blank 1 frames, first at -100 ms; slow first reaction 600 ms
- **ranks ranks-open**: slow switch 1700 ms
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: blank 8 frames, first at +0 ms
- **me me-open**: slow switch 1767 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 17 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- **me me-wardrobe**: blank 5 frames, first at +0 ms; dark flash at +0 ms
- **recog rc-1-lesson**: blank 15 frames, first at +167 ms
- **recog rc-2-lesson**: blank 16 frames, first at +33 ms
- **budget budget-screen-cold-tab-ranks**: FAIL, 219 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 67 |  /  | ⚠ blank 282 frames, first at +167 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 167 |  /  | ⚠ blank 300 frames, first at +167 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 3133 | 3133 | 1738 / 1464 | ⚠ blank 35 frames, first at +1967 ms; slow switch 3133 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 16191 / 1 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 3076 / 219 | ok |
| cold | cold-tab-me | tap  | 6x | 133 | None | 3167 | 3575 / 44 | ok |
| cold | cold-tab-read | tap  | 6x | 1600 | None | 1667 | 994 / 113 | ⚠ slow first reaction 1600 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2167 | 2433 | 908 / 81 | ⚠ slow switch 2167 ms |
| cold | warm-tab-learn | tap  | 6x | None | None | 0 | 1250 / 1 | ok |
| cold | warm-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1138 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 0 | 1206 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 600 | None | 633 |  / 364 | ⚠ blank 1 frames, first at -100 ms; slow first reaction 600 ms |
| ranks | ranks-open | tap  | 6x | 0 | 1700 | 2167 | 756 / 259 | ⚠ slow switch 1700 ms |
| ranks | ranks-tab-friends | tap Friends | 6x | 0 | 0 | 0 | 2183 /  | ok |
| ranks | ranks-tab-global | tap Global | 6x | 0 | 0 | 0 | 1208 /  | ok |
| ranks | ranks-tab-boards | tap Boards | 6x | 0 | None | 0 | 1277 /  | ok |
| ranks | ranks-tab-league | tap League | 6x | 0 | 0 | 0 | 892 /  | ok |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 6x | 0 | 0 | 1567 |  / 552 | ⚠ blank 8 frames, first at +0 ms |
| me | me-open | tap  | 6x | 0 | 1767 | 2000 | 769 / 96 | ⚠ slow switch 1767 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 887 / 420 | ⚠ blank 17 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 243 / 133 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | tap Wardrobe,wardrobe,Outfits | 6x | 0 | 167 | 500 | 1328 / 598 | ⚠ blank 5 frames, first at +0 ms; dark flash at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 460 / 141 | ok |
| recog | rc-1-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 967 |  / 442 | ⚠ blank 15 frames, first at +167 ms |
| recog | rc-1-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/a1/1 |
| recog | rc-2-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 833 |  / 241 | ⚠ blank 16 frames, first at +33 ms |
| recog | rc-2-no-recogniser-crash | check | | | | | | ok: fresh start -> lesson -> 12 s later #/learn/c/arbain/a1/1 |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| budget | budget-start-first-screen | check | | | | | | ok: 2936 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ⚠ FAIL: 219 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 44 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 81 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 0px:  · 14 people
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (5 in dumpsys vibrator_manager)

```
createTime: 12-14 09:59:47.928, startTime: 12-14 09:59:47.933, endTime: 12-14 09:59:48.110, durationMs: 183, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:00:01.216, startTime: 12-14 10:00:01.217, endTime: 12-14 10:00:01.318, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:00:14.128, startTime: 12-14 10:00:14.128, endTime: 12-14 10:00:14.231, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:00:26.382, startTime: 12-14 10:00:26.383, endTime: 12-14 10:00:26.484, durationMs: 102, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-14 10:05:06.246, startTime: 12-14 10:05:06.296, endTime: 12-14 10:05:06.396, durationMs: 150, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
