# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **cold cold-start-1**: blank 319 frames, first at +0 ms
- **cold cold-start-2**: blank 283 frames, first at +0 ms
- **cold cold-tab-learn**: nothing changed on screen
- **cold cold-tab-ranks**: nothing changed on screen
- **cold cold-tab-me**: nothing changed on screen
- **cold cold-tab-read**: nothing changed on screen
- **cold warm-tab-goals**: nothing changed on screen
- **cold warm-tab-learn**: nothing changed on screen
- **cold warm-tab-ranks**: nothing changed on screen
- **cold warm-tab-me**: nothing changed on screen
- **cold warm-tab-read**: nothing changed on screen
- **goals goals-open**: nothing changed on screen
- goals goals-week: could not find ['week', 'Week'] on screen
- goals goals-challenges: could not find ['Challenges', 'Challenge'] on screen
- **goals goals-challenge-quest-found**: FAIL, no quest rows read on this screen
- **goals goals-open-2**: nothing changed on screen
- goals goals-today: could not find ['Today'] on screen
- goals goals-hifz-plus: could not find ['+3', '+1', '+2', '+4', '+5'] on screen
- **goals goals-today-quest-found**: FAIL, no quest rows read on this screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 319 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 283 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 1x | 0 | None | 0 |  /  | ok |
| cold | cold-tab-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-read | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-goals | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-read | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-week | not found on screen: week, Week | | | | | | ⚠ |
| goals | goals-challenges | not found on screen: Challenges, Challenge | | | | | | ⚠ |
| goals | goals-challenge-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| goals | goals-open-2 | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today | not found on screen: Today | | | | | | ⚠ |
| goals | goals-hifz-plus | not found on screen: +3, +1, +2, +4, +5 | | | | | | ⚠ |
| goals | goals-today-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |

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
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
