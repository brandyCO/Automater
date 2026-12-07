# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (25)

- **reader reader-bars-together**: FAIL, first tap toggles both: true; per shot top/bottom: AA BB AA AA BB AB BB AA BB
- **mediatheme appearance-light-same-place**: FAIL, light: #/s/1/1 -> undefined
- **arabic ar-learn**: blank 13 frames, first at +0 ms
- **arabic ar-news**: blank 283 frames, first at +0 ms
- **arabic ar-notifications**: blank 40 frames, first at +667 ms; slow switch 2433 ms
- **arabic ar-read**: blank 599 frames, first at +233 ms; slow switch 20200 ms
- **arabic ar-room**: blank 36 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 63 frames, first at -100 ms; slow switch 2000 ms
- **arabic ar-shop**: slow switch 533 ms
- **moments goals-before-moments**: blank 3 frames, first at -100 ms
- **moments duel-sheet**: slow switch 2933 ms
- **moments duel-quest-pages-goes**: FAIL, "pages" (pages): #/s/2/1 -> #/s/2/1 [NativeUi.art Stage.barState Mushaf.off NativeUi.gone Stage.barState NativeUi.art]
- **moments streak-moment**: blank 81 frames, first at +0 ms
- moments streak-close: could not find ['Continue'] on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- moments harvest-continue: could not find ['Continue', 'CONTINUE', 'Collect', 'COLLECT', 'Claim', 'CLAIM'] on screen
- **moments medal-moment**: slow switch 2367 ms
- moments medal-close: could not find ['Continue'] on screen
- moments streak-close-2: could not find ['Continue'] on screen
- **moments goals-before-chests**: CRASH / app closed; slow switch 34133 ms
- **moments chest-1-show**: blank 3 frames, first at -100 ms
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **moments chest-2-taps**: slow first reaction 233 ms
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| reader | reader-no-moment-while-tapping | check | | | | | | ok: a reward moment played during the taps: ......... |
| reader | reader-bars-together | check | | | | | | ⚠ FAIL: first tap toggles both: true; per shot top/bottom: AA BB AA AA BB AB BB AA BB |
| reader | reader-bars-together-playing | check | | | | | | ok: listening: first tap toggles both: true; per shot top/bottom: AA BB AA BB AA |
| mediatheme | mt-play | hook qa:play | 6x | 0 | None | 2200 |  /  | ok |
| mediatheme | appearance-light-same-place | check | | | | | | ⚠ FAIL: light: #/s/1/1 -> undefined |
| mediatheme | appearance-system-same-place | check | | | | | | ok: system: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |
| mediatheme | appearance-light-same-place | check | | | | | | ok: light: undefined -> undefined |
| mediatheme | appearance-dark-same-place | check | | | | | | ok: dark: undefined -> undefined |
| arabic | ar-goals | route #/goals | 6x | 0 | None | 0 |  /  | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 900 | 21283 / 20088 | ⚠ blank 13 frames, first at +0 ms |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 23663 / 22300 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 | 1201 / 343 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 0 | 0 | 16856 / 16200 | ⚠ blank 283 frames, first at +0 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 2433 | 2433 | 2918 / 2670 | ⚠ blank 40 frames, first at +667 ms; slow switch 2433 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 20200 | 233 |  / 45924 | ⚠ blank 599 frames, first at +233 ms; slow switch 20200 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 778 / 357 | ⚠ blank 36 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 2000 | 2000 | 1435 / 589 | ⚠ blank 63 frames, first at -100 ms; slow switch 2000 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 533 | 4833 | 3820 / 973 | ⚠ slow switch 533 ms |
| arabic | ar-note | hook qa:toast | 6x | 0 | None | 0 | 2729 /  | ok |
| moments | goals-before-moments | tap  | 6x | 0 | 0 | 1333 |  / 28895 | ⚠ blank 3 frames, first at -100 ms |
| moments | duel-sheet | hook sheet:duel | 6x | 0 | 2933 | 3167 | 3210 / 2870 | ⚠ slow switch 2933 ms |
| moments | duel-quest-pages | tap  | 6x | 0 | 0 | 700 | 6275 /  | ok |
| moments | duel-quest-pages-goes | check | | | | | | ⚠ FAIL: "pages" (pages): #/s/2/1 -> #/s/2/1 [NativeUi.art Stage.barState Mushaf.off NativeUi.gone Stage.barState NativeUi.art] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 100 | 746 / 336 | ok |
| moments | duel-quest-listen | tap  | 6x | 0 | None | 0 | 781 /  | ok |
| moments | duel-quest-listen-goes | check | | | | | | ok: "Listen" (listen): #/s/2/1 -> #/s/2/1 [NativeUi.gone Mushaf.off NativeUi.gone Stage.barState NativeUi.show Mushaf.arm] |
| moments | duel-reopen | hook sheet:duel | 6x | 0 | 0 | 100 | 757 / 363 | ok |
| moments | duel-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1587 /  | ok |
| moments | streak-moment | hook moment:streak | 6x | 0 | 0 | 4033 |  / 2676 | ⚠ blank 81 frames, first at +0 ms |
| moments | streak-close | not found on screen: Continue | | | | | | ⚠ |
| moments | gift-calendar | hook sheet:week-gifts | 6x | None | None | 0 |  / 1159 | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | harvest-moment | hook qa:harvest | 6x | 0 | 0 | 4967 |  / 2495 | ok |
| moments | harvest-continue | not found on screen: Continue, CONTINUE, Collect, COLLECT, Claim, CLAIM | | | | | | ⚠ |
| moments | medal-moment | hook moment:medal | 6x | 0 | 2367 | 5200 |  / 3308 | ⚠ slow switch 2367 ms |
| moments | medal-close | not found on screen: Continue | | | | | | ⚠ |
| moments | streak-moment-2 | hook moment:streak | 6x | 0 | 0 | 4033 |  / 1061 | ok |
| moments | streak-close-2 | not found on screen: Continue | | | | | | ⚠ |
| moments | goals-before-chests | tap  | 6x | 0 | 34133 | 100 |  /  | ⚠ CRASH / app closed; slow switch 34133 ms |
| moments | chest-1-show | hook moment:chest | 6x | 0 | 0 | 500 |  /  | ⚠ blank 3 frames, first at -100 ms |
| moments | chest-1-taps | tap  | 6x | 0 | None | 5867 |  /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | chest-2-show | hook moment:chest | 6x | 0 | None | 5867 |  / 981 | ok |
| moments | chest-2-taps | tap  | 6x | 233 | None | 5800 |  /  | ⚠ slow first reaction 233 ms |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |

## crashes.txt

```
moments/goals-before-chests



```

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
reader/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
reader/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
arabic/mt-play: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/ar-note: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
moments/streak-moment-2: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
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
cut 32px: Al-Baqara · 2:4
cut 32px: Alafasy ▾
cut 78px: Al-Baqara · 2:1 · loading…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
