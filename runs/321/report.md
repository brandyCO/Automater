# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **unittitle ut-card-title-1**: FAIL, path card after a cold Learn open: "9:44 & @- @ 0 0 @ 5/5 START £ Level 1 - Beginner Meet it: each text with its mea"
- **unittitle ut-card-title-2**: FAIL, path card after a cold Learn open: "@- @ 0 0 @ 5/5 START +10 6 @ 9:45 & VA0 @0 0 @ 5/5 @- START S £ +10 GOAL 6 (4) @"
- **unittitle ut-card-title-3**: FAIL, path card after a cold Learn open: "9:46 @- @ 0 0 @ 5/5 START +10 m © (4) © @ VA0 @0 0 @ 5/5 @- START +10 GOAL 6 (4)"
- **unittitle ut-card-title-4**: FAIL, path card after a cold Learn open: "9:47 & @- @ 0 0 @ 5/5 _m +10 m © (4) © @ 9:47 & VA0 @0 0 @ 5/5 @- START +10 GOAL"
- **unittitle ut-ar-learn**: slow switch 2100 ms
- **unittitle ut-learn-back**: slow switch 1667 ms
- **unittitle ut-courses**: blank 6 frames, first at +0 ms; dark flash at +0 ms
- **unittitle ut-topics**: blank 10 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| unittitle | ut-cold-learn-1 | tap  | 6x | 0 | 467 | 2267 | 1617 / 154 | ok |
| unittitle | ut-card-title-1 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:44 & @- @ 0 0 @ 5/5 START £ Level 1 - Beginner Meet it: each text with its mea" |
| unittitle | ut-cold-learn-2 | tap  | 6x | 0 | 0 | 0 | 1697 / 68 | ok |
| unittitle | ut-card-title-2 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "@- @ 0 0 @ 5/5 START +10 6 @ 9:45 & VA0 @0 0 @ 5/5 @- START S £ +10 GOAL 6 (4) @" |
| unittitle | ut-cold-learn-3 | tap  | 6x | 0 | 0 | 0 | 1830 / 168 | ok |
| unittitle | ut-card-title-3 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:46 @- @ 0 0 @ 5/5 START +10 m © (4) © @ VA0 @0 0 @ 5/5 @- START +10 GOAL 6 (4)" |
| unittitle | ut-cold-learn-4 | tap  | 6x | None | None | 0 | 599 / 137 | ok |
| unittitle | ut-card-title-4 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:47 & @- @ 0 0 @ 5/5 _m +10 m © (4) © @ 9:47 & VA0 @0 0 @ 5/5 @- START +10 GOAL" |
| unittitle | ut-ar-learn | tap  | 6x | 0 | 2100 | 2367 | 901 / 100 | ⚠ slow switch 2100 ms |
| unittitle | ut-learn-back | tap  | 6x | 0 | 1667 | 1900 | 627 / 145 | ⚠ slow switch 1667 ms |
| unittitle | ut-courses | route #/learn/courses | 6x | 0 | 0 | 200 | 1228 / 836 | ⚠ blank 6 frames, first at +0 ms; dark flash at +0 ms |
| unittitle | ut-course-list | check | | | | | | ok: course list: 9:49 < Choose a course Topics The Forty Hadith of An-Nawawi Se Memorise Hifz and tasmi’ on the mushaf Understand the Quran The meanings of the ayat, word by wor |
| unittitle | ut-topics | tap  | 6x | 0 | 333 | 700 | 1395 / 834 | ⚠ blank 10 frames, first at +0 ms |
| unittitle | ut-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |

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
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
