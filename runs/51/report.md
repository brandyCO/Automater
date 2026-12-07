# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **arabic ar-news**: blank 6 frames, first at +400 ms; dark flash at +400 ms
- **arabic ar-notifications**: blank 34 frames, first at +133 ms
- **arabic ar-read**: slow switch 2400 ms
- **arabic ar-room**: blank 37 frames, first at +533 ms
- **arabic ar-wardrobe**: blank 24 frames, first at +300 ms; slow switch 1100 ms
- **moments goals-before-moments**: blank 87 frames, first at +1567 ms; slow first reaction 800 ms; slow switch 4467 ms
- **moments duel-sheet**: slow switch 32967 ms
- **moments duel-quest-listen-goes**: FAIL, "Listen" (listen): #/s/2/1 -> #/s/2/1 [Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw]
- **moments streak-moment**: blank 43 frames, first at +0 ms
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 1400 ms
- moments medal-close: could not find ['Continue'] on screen
- **moments streak-moment-2**: blank 67 frames, first at +4000 ms
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: slow switch 2067 ms
- **moments chest-1-taps**: slow first reaction 267 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **moments chest-2-taps**: slow first reaction 300 ms
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ok: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB BB BB AA BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 1100 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: #/s/1/1 -> #/s/1/1 |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: #/s/1/1 -> #/s/1/1 |
| arabic | ar-goals | route #/goals | 6x | 0 | 500 | 500 | 636 / 414 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 400 | 2471 / 395 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 2175 / 1785 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 2667 | 1766 / 794 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 400 | 1433 | 1231 / 991 | ⚠ blank 6 frames, first at +400 ms; dark flash at +400 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 133 | 1933 | 2315 / 2213 | ⚠ blank 34 frames, first at +133 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 2400 | 2467 |  / 721 | ⚠ slow switch 2400 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 233 | 1368 / 1016 | ⚠ blank 37 frames, first at +533 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1100 | 1367 | 1109 / 505 | ⚠ blank 24 frames, first at +300 ms; slow switch 1100 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 67 | 3533 | 2078 / 874 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 500 | 867 | 300 /  | ok |
| moments | goals-before-moments | tap  | 6x | 800 | 4467 | 4467 | 7401 / 6963 | ⚠ blank 87 frames, first at +1567 ms; slow first reaction 800 ms; slow switch 4467 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 32967 | 0 | 67041 / 67252 | ⚠ slow switch 32967 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 4500 | 2650 /  | ok |
| moments | duel-quest-pages-goes | check | | | | | | ok: "pages" (pages): #/goals -> #/s/2/1 [Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 400 | 467 | 600 / 217 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | 0 | 1833 | 1336 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ⚠ FAIL: "Listen" (listen): #/s/2/1 -> #/s/2/1 [Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.arm Mushaf.draw Mushaf.draw] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 400 | 467 | 597 / 196 | ok |
| moments | duel-quest-lessons | tap  | 6x | 0 | 0 | 0 | 1126 /  | ok |
| moments | duel-quest-lessons-goes | check | | | | | | ok: "lessons" (lessons): #/s/2/1 -> #/s/2/1 [Stage.barState Mushaf.arm NativeUi.show Mushaf.paper NativeUi.update NativeUi.move] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 400 | 467 | 581 / 196 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1694 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | None | 3933 |  / 2115 | ⚠ blank 43 frames, first at +0 ms |
| moments | streak-close | tap  | 6x | 0 | None | 133 |  /  | ok |
| moments | gift-calendar | hook sheet:week-gifts | 6x | 0 | 300 | 300 |  / 425 | ok |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | None | 3333 |  / 1900 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 1400 | 5833 |  / 2467 | ⚠ slow switch 1400 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 5467 |  / 2998 | ⚠ blank 67 frames, first at +4000 ms |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 2067 | 2067 | 3587 / 3037 | ⚠ slow switch 2067 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 333 | 2700 |  / 2299 | ok |
| moments | chest-1-taps | tap  | 6x | 267 | None | 5633 | 5367 /  | ⚠ slow first reaction 267 ms |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 4633 | 15058 / 909 | ok |
| moments | chest-2-taps | tap  | 6x | 300 | None | 5800 | 16802 /  | ⚠ slow first reaction 300 ms |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |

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
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
mediatheme/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/ar-note: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/ar-note: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/streak-moment-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/streak-moment-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 118px: Yusuf Abdullah-Rahman
cut 122px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
