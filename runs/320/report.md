# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **unittitle ut-card-title-1**: FAIL, path card after a cold Learn open: "9:46 & @- @ 0 0 @ 5/5 START Level 1 - Beginner Meet it: each text with its meani"
- **unittitle ut-card-title-2**: FAIL, path card after a cold Learn open: "9:48 & @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:48 & VA0 @- @0 0 @ 5/5 START +10 G"
- **unittitle ut-card-title-3**: FAIL, path card after a cold Learn open: "9:49 @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:49 VA0 @- @0 0 @ 5/5 START +10 GOAL "
- **unittitle ut-card-title-4**: FAIL, path card after a cold Learn open: "9:49 @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:49 @- @0 0 @ 5/5 START +10 GOAL 6 (4"
- **unittitle ut-ar-learn**: slow first reaction 867 ms; slow switch 2200 ms
- **unittitle ut-learn-back**: blank 14 frames, first at +2767 ms; slow first reaction 600 ms; slow switch 3233 ms
- **unittitle ut-topics**: blank 28 frames, first at +0 ms; dark flash at +0 ms; slow switch 1433 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| unittitle | ut-cold-learn-1 | tap  | 6x | 0 | 333 | 3100 | 1260 / 222 | ok |
| unittitle | ut-card-title-1 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:46 & @- @ 0 0 @ 5/5 START Level 1 - Beginner Meet it: each text with its meani" |
| unittitle | ut-cold-learn-2 | tap  | 6x | 0 | 0 | 0 | 2540 / 116 | ok |
| unittitle | ut-card-title-2 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:48 & @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:48 & VA0 @- @0 0 @ 5/5 START +10 G" |
| unittitle | ut-cold-learn-3 | tap  | 6x | 0 | 0 | 0 | 820 / 121 | ok |
| unittitle | ut-card-title-3 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:49 @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:49 VA0 @- @0 0 @ 5/5 START +10 GOAL " |
| unittitle | ut-cold-learn-4 | tap  | 6x | 0 | 0 | 0 | 891 / 100 | ok |
| unittitle | ut-card-title-4 | check | | | | | | ⚠ FAIL: path card after a cold Learn open: "9:49 @- @ 0 0 @ 5/5 START +10 m © (4) © @ 9:49 @- @0 0 @ 5/5 START +10 GOAL 6 (4" |
| unittitle | ut-ar-learn | tap  | 6x | 867 | 2200 | 3233 | 2778 / 138 | ⚠ slow first reaction 867 ms; slow switch 2200 ms |
| unittitle | ut-learn-back | tap  | 6x | 600 | 3233 | 3233 | 1561 / 248 | ⚠ blank 14 frames, first at +2767 ms; slow first reaction 600 ms; slow switch 3233 ms |
| unittitle | ut-courses | route #/learn/courses | 6x | 0 | 0 | 0 | 2186 / 1134 | ok |
| unittitle | ut-course-list | check | | | | | | ok: course list: 9:52 < Choose a course Topics The Forty Hadith of An-Nawawi Se Memorise Hifz and tasmi’ on the mushaf Understand the Quran The meanings of the ayat, word by wor |
| unittitle | ut-topics | tap  | 6x | 0 | 1433 | 2133 | 2497 / 2101 | ⚠ blank 28 frames, first at +0 ms; dark flash at +0 ms; slow switch 1433 ms |
| unittitle | ut-topics-opens | check | | | | | | ok: Topics row -> #/learn/c/arbain/topics |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
unittitle/ut-cold-learn-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
