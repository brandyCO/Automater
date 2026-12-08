# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-pop2-later**: nothing changed on screen
- **goals goals-read-pop2-later**: nothing changed on screen
- **goals goals-read-pop2-later**: nothing changed on screen
- **goals goals-read-pop2-later**: nothing changed on screen
- **goals goals-read-pop2-later**: nothing changed on screen
- **goals goals-top-go**: nothing changed on screen
- **goals goals-go**: blank 37 frames, first at +0 ms
- **goals goals-go-back-to-goals**: FAIL, go + back -> #/learn/1
- **insets in-tab-goals**: slow switch 1933 ms
- **insets in-read-bars**: slow switch 633 ms
- **insets in-shop**: slow switch 533 ms
- **insets in-news**: blank 43 frames, first at +2500 ms; slow switch 2167 ms
- **insets in-notifications**: blank 43 frames, first at +333 ms
- **insets in-notifications-back**: blank 13 frames, first at +467 ms; slow switch 2067 ms
- **insets in-room**: blank 30 frames, first at +300 ms
- **insets in-room-back**: blank 26 frames, first at +0 ms
- **insets in-hadiths**: blank 34 frames, first at +133 ms; slow switch 1567 ms
- **insets in-hadiths-back**: slow switch 633 ms
- **insets in-lesson**: blank 185 frames, first at +367 ms
- **insets in-streak**: blank 83 frames, first at +0 ms
- insets in-streak-close: could not find ['Continue'] on screen
- **insets in-medal**: slow switch 5800 ms
- insets in-medal-close: could not find ['Continue'] on screen
- **insets in-chest-taps**: slow first reaction 3100 ms
- insets in-chest-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 13517 / 12051 | ok |
| goals | goals-clear-x-0 | tap  | 6x | 0 | 0 | 0 | 1673 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 13364 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop2-later | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-read-pop2-later | tap  | 6x | None | None | 0 | 9498 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop2-later | tap  | 6x | None | None | 0 | 12109 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop2-later | tap  | 6x | None | None | 0 | 9743 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop2-later | tap  | 6x | None | None | 0 | 1540 /  | ⚠ nothing changed on screen |
| goals | goals-top-go | route #/goals | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-go-pop0-later | tap  | 6x | 0 | 0 | 967 | 3554 /  | ok |
| goals | goals-go | tap  | 6x | 0 | 0 | 1567 | 3365 / 3108 | ⚠ blank 37 frames, first at +0 ms |
| goals | goals-go-goes | check | | | | | | ok: go: #/goals -> #/learn/1 [Moment.play Stage.sparksDo Stage.barOff Stage.sparksDo Stage.sparksDo Stage.sparksDo Stage.sparksDo Moment.img Moment.img Moment.img NativeUi.update Moment.img ] |
| goals | goals-go-back | key KEYCODE_BACK | 6x | 0 | None | 200 |  /  | ok |
| goals | goals-go-back-to-goals | check | | | | | | ⚠ FAIL: go + back -> #/learn/1 |
| insets | in-tab-goals | tap  | 6x | 0 | 1933 | 2967 | 4114 / 2644 | ⚠ slow switch 1933 ms |
| insets | in-tab-learn | tap  | 6x | 0 | 0 | 0 | 2512 / 1785 | ok |
| insets | in-tab-ranks | tap  | 6x | 0 | 0 | 233 | 1977 / 1513 | ok |
| insets | in-tab-me | tap  | 6x | 0 | None | 367 | 2237 / 1588 | ok |
| insets | in-tab-read | tap  | 6x | 0 | 0 | 1300 |  / 9269 | ok |
| insets | in-read-bars | tap  | 6x | 0 | 633 | 333 |  /  | ⚠ slow switch 633 ms |
| insets | in-rival | hook sheet:duel | 6x | 0 | 0 | 1900 | 1503 / 225 | ok |
| insets | in-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2009 /  | ok |
| insets | in-shop | hook sheet:shop | 6x | 0 | 533 | 3400 | 3472 / 1183 | ⚠ slow switch 533 ms |
| insets | in-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 333 | 3359 /  | ok |
| insets | in-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 0 |  / 225 | ok |
| insets | in-calendar-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| insets | in-news | route #/news | 6x | 0 | 2167 | 4767 | 2263 / 1594 | ⚠ blank 43 frames, first at +2500 ms; slow switch 2167 ms |
| insets | in-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 1933 |  / 939 | ok |
| insets | in-notifications | route #/notifications | 6x | 0 | None | 2433 | 1938 / 1754 | ⚠ blank 43 frames, first at +333 ms |
| insets | in-notifications-back | key KEYCODE_BACK | 6x | 0 | 2067 | 2167 |  / 560 | ⚠ blank 13 frames, first at +467 ms; slow switch 2067 ms |
| insets | in-room | route #/me/room | 6x | 0 | None | 300 | 569 / 189 | ⚠ blank 30 frames, first at +300 ms |
| insets | in-room-back | key KEYCODE_BACK | 6x | 0 | None | 2133 |  / 481 | ⚠ blank 26 frames, first at +0 ms |
| insets | in-hadiths | route #/hadith | 6x | 0 | 1567 | 1900 | 1532 / 520 | ⚠ blank 34 frames, first at +133 ms; slow switch 1567 ms |
| insets | in-hadiths-back | key KEYCODE_BACK | 6x | 0 | 633 | 2233 |  / 522 | ⚠ slow switch 633 ms |
| insets | in-toast | hook qa:toast | 6x | 0 | None | 600 |  /  | ok |
| insets | in-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 367 |  / 231 | ⚠ blank 185 frames, first at +367 ms |
| insets | in-lesson-quit | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1039 / 198 | ok |
| insets | in-lesson-end-route | route #/goals | 6x | 0 | 0 | 1100 | 1171 / 561 | ok |
| insets | in-streak | hook moment:streak | 6x | 0 | 0 | 3200 | 2771 /  | ⚠ blank 83 frames, first at +0 ms |
| insets | in-streak-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-medal | hook moment:medal | 6x | 0 | 5800 | 5967 | 8115 / 2722 | ⚠ slow switch 5800 ms |
| insets | in-medal-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-chest-show | hook moment:chest | 6x | 0 | 133 | 5433 | 9185 / 1976 | ok |
| insets | in-chest-taps | tap  | 6x | 3100 | None | 3100 | 6706 /  | ⚠ slow first reaction 3100 ms |
| insets | in-chest-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
insets/goals-go-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
insets/goals-go-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 85px: Khadija Bint Khuwaylid
cut 87px: Emerald medallion wall
cut 87px: Golden caravan camel
cut 87px: Robe of the last ten nights
cut 87px: Sprout (grows with your streak)
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-08 03:32:24.397, startTime: 12-08 03:32:24.406, endTime: 12-08 03:32:24.541, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:34:01.447, startTime: 12-08 03:34:01.450, endTime: 12-08 03:34:01.553, durationMs: 107, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:34:02.056, startTime: 12-08 03:34:02.057, endTime: 12-08 03:34:02.201, durationMs: 144, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:41:55.611, startTime: 12-08 03:41:55.612, endTime: 12-08 03:41:55.714, durationMs: 103, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:41:58.339, startTime: 12-08 03:41:58.342, endTime: 12-08 03:41:58.355, durationMs: 16, status: finished, effect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, originalEffect: Mono{mEffect=Composed{segments=[Step{amplitude=0.0, frequencyHz=0.0, duration=0}, Step{amplitude=-1.0, frequencyHz=0.0, duration=8}], repeat=-1}}, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 03:44:41.071, startTime: 12-08 03:44:41.080, endTime: 12-08 03:44:41.185, durationMs: 114, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
