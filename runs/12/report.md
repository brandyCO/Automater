# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (16)

- **cold cold-start-1**: blank 452 frames, first at +567 ms
- **cold cold-start-2**: blank 333 frames, first at +433 ms
- **cold cold-tab-goals**: blank 3 frames, first at -100 ms
- **cold cold-tab-learn**: CRASH / app closed; no recording
- **cold cold-tab-ranks**: CRASH / app closed; no recording
- **cold cold-tab-me**: CRASH / app closed; no recording
- **cold cold-tab-read**: CRASH / app closed; no recording
- **cold warm-tab-goals**: CRASH / app closed; no recording
- **cold warm-tab-learn**: CRASH / app closed; no recording
- **cold warm-tab-ranks**: CRASH / app closed; no recording
- **cold warm-tab-me**: CRASH / app closed; no recording
- **cold warm-tab-read**: CRASH / app closed; no recording
- **goals goals-open**: CRASH / app closed; no recording
- goals goals-week: could not find ['week', 'Week'] on screen
- goals goals-challenges: could not find ['Challenges', 'Challenge'] on screen
- **goals goals-challenge-quest-found**: FAIL, no quest rows read on this screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 500 | 567 |  /  | ⚠ blank 452 frames, first at +567 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 233 | 433 |  /  | ⚠ blank 333 frames, first at +433 ms |
| cold | cold-tab-goals | tap  | 1x | 0 | 0 | 4167 |  / 219 | ⚠ blank 3 frames, first at -100 ms |
| cold | cold-tab-learn | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-ranks | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-me | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | cold-tab-read | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | warm-tab-goals | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | warm-tab-learn | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | warm-tab-ranks | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | warm-tab-me | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| cold | warm-tab-read | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| goals | goals-open | tap  | 1x |  |  |  |  /  | ⚠ CRASH / app closed; no recording |
| goals | goals-week | not found on screen: week, Week | | | | | | ⚠ |
| goals | goals-challenges | not found on screen: Challenges, Challenge | | | | | | ⚠ |
| goals | goals-challenge-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |

## crashes.txt

```
cold/cold-tab-learn


cold/cold-tab-ranks


cold/cold-tab-me


cold/cold-tab-read


cold/warm-tab-goals


cold/warm-tab-learn


cold/warm-tab-ranks


cold/warm-tab-me


cold/warm-tab-read


goals/goals-open


goals/goals-open-2



```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 122px: Yusuf Abdullah-Rahman
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```
