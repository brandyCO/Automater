# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (7)

- **momreload mr-learn-before**: slow switch 2433 ms
- **momreload mr-chest-tab-goals**: nothing changed on screen
- **momreload mr-streak-show**: blank 68 frames, first at +0 ms
- **momreload mr-streak-tab-goals**: nothing changed on screen
- **momreload mr-star-at-learn**: nothing changed on screen
- **momreload mr-normal-tab-goals**: nothing changed on screen
- **momreload mr-learn-after**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 2433 | 3033 | 963 / 80 | ⚠ slow switch 2433 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 0 | None | 0 | 1430 / 8 | ok |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 100 | 3533 |  / 2357 | ok |
| momreload | mr-chest-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-chest-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-chest-tab-goals | tap  | 6x | None | None | 0 | 13322 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1463 /  | ok |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | 433 | 1500 | 2371 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | 0 | 0 | 2378 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | 0 | 4700 |  /  | ⚠ blank 68 frames, first at +0 ms |
| momreload | mr-streak-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-streak-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 14105 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2313 /  | ok |
| momreload | mr-streak-tab-learn | tap  | 6x | 0 | 0 | 0 | 2167 /  | ok |
| momreload | mr-streak-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 0 | 1967 |  /  | ok |
| momreload | mr-star-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-star-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-star-tab-goals | tap  | 6x | None | None | 0 | 1539 /  | ok |
| momreload | mr-star-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1560 /  | ok |
| momreload | mr-star-tab-learn | tap  | 6x | None | None | 0 | 1830 /  | ok |
| momreload | mr-star-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-goals | tap  | 6x | 0 | 0 | 0 | 1763 /  | ok |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 433 | 5567 | 8478 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5333 | 21812 /  | ok |
| momreload | mr-chest-normal-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 |  /  | ok |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| momreload | mr-normal-tab-goals | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-normal-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1440 /  | ok |
| momreload | mr-normal-tab-learn | tap  | 6x | None | None | 0 | 1689 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ok: after a normal chest: over the bar []; goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-learn-after | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
moment page start: view=true scenes=1
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
