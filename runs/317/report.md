# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **unittitle ut-card-title-1**: FAIL, path card after a cold Learn open: "9:00 @- @ 0 0 @ 5/5 START Level 1 - Beginner Meet it: each text with its meaning"
- **unittitle ut-cold-learn-2**: slow switch 1967 ms
- **unittitle ut-card-title-2**: FAIL, path card after a cold Learn open: "9:01 @- @ 0 0 @ 5/5 START = +10 6 (a)? VA0 @- @0 0 @ 5/5 START +10 GOAL 6 (4) @"
- **unittitle ut-card-title-3**: FAIL, path card after a cold Learn open: "@- @ 0 0 @ 5/5 START +10 6 (4) © @ @0 0 @ 5/5 @- START S +10 GOAL 6 (4) @"
- **unittitle ut-ar-learn**: slow first reaction 467 ms; slow switch 633 ms
- **unittitle ut-learn-back**: slow first reaction 967 ms; slow switch 3133 ms
- **unittitle ut-topics**: blank 13 frames, first at +0 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| unittitle | ut-cold-learn-1 | tap  | 6x | 0 | 167 | 2367 | 2324 / 162 | ok |
| unittitle | ut-card-title-1 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:00 @- @ 0 0 @ 5/5 START Level 1 - Beginner Meet it: each text with its meaning" |
| unittitle | ut-cold-learn-2 | tap  | 6x | 0 | 1967 | 2400 | 897 / 183 | ⚠ slow switch 1967 ms |
| unittitle | ut-card-title-2 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:01 @- @ 0 0 @ 5/5 START = +10 6 (a)? VA0 @- @0 0 @ 5/5 START +10 GOAL 6 (4) @" |
| unittitle | ut-cold-learn-3 | tap  | 6x | 0 | 200 | 2333 | 2313 / 170 | ok |
| unittitle | ut-card-title-3 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "@- @ 0 0 @ 5/5 START +10 6 (4) © @ @0 0 @ 5/5 @- START S +10 GOAL 6 (4) @" |
| unittitle | ut-ar-learn | tap  | 6x | 467 | 633 | 2367 | 1648 / 211 | ⚠ slow first reaction 467 ms; slow switch 633 ms |
| unittitle | ut-learn-back | tap  | 6x | 967 | 3133 | 3133 | 522 / 78 | ⚠ slow first reaction 967 ms; slow switch 3133 ms |
| unittitle | ut-courses | route #/learn/courses | 6x | 0 | 0 | 0 | 1195 / 645 | ok |
| unittitle | ut-course-list | check | | | | | | ok: course list: 9:04 < Choose a course Topics The Forty Hadith of An-Nawawi Se Memorise Hifz and tasmi’ on the mushaf Understand the Quran The meanings of the ayat, word by wor |
| unittitle | ut-topics | tap  | 6x | 0 | 433 | 700 | 1751 / 1227 | ⚠ blank 13 frames, first at +0 ms |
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
