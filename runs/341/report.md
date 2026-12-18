# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **momreload mr-learn-before**: slow switch 2200 ms
- **momreload mr-chest-at-goals**: slow first reaction 233 ms
- **momreload mr-chest-tab-goals**: nothing changed on screen
- **momreload mr-chest-tab-ranks**: slow first reaction 667 ms; slow switch 667 ms
- **momreload mr-streak-show**: blank 70 frames, first at +0 ms
- **momreload mr-streak-tab-goals**: nothing changed on screen
- **momreload mr-streak-tab-learn**: slow first reaction 367 ms
- **momreload mr-star-at-learn**: nothing changed on screen
- momreload mr-chest-normal-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momreload mr-chest-normal-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momreload mr-chest-normal-continue-btn: could not find ['Continue'] on screen
- **momreload mr-normal-tab-ranks**: slow first reaction 500 ms
- **momreload mr-normal-moment-closes**: FAIL, after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/goals ranks:#/ranks learn:#/learn
- **momreload mr-learn-after**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 2200 | 2800 | 1429 / 127 | ⚠ slow switch 2200 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 233 | 233 | 667 | 1554 / 1 | ⚠ slow first reaction 233 ms |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 467 | 2500 |  / 2710 | ok |
| momreload | mr-chest-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-chest-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-chest-tab-goals | tap  | 6x | None | None | 0 | 12241 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-tab-ranks | tap  | 6x | 667 | 667 | 667 | 2015 /  | ⚠ slow first reaction 667 ms; slow switch 667 ms |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | 0 | 0 | 1623 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | 0 | 0 | 7860 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | 0 | 5567 | 12923 /  | ⚠ blank 70 frames, first at +0 ms |
| momreload | mr-streak-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-streak-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 14186 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2372 /  | ok |
| momreload | mr-streak-tab-learn | tap  | 6x | 367 | 367 | 367 | 2641 /  | ⚠ slow first reaction 367 ms |
| momreload | mr-streak-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 67 | 3833 |  /  | ok |
| momreload | mr-star-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-star-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-star-tab-goals | tap  | 6x | None | None | 0 | 2055 /  | ok |
| momreload | mr-star-tab-ranks | tap  | 6x | 100 | None | 0 | 2213 /  | ok |
| momreload | mr-star-tab-learn | tap  | 6x | 0 | 0 | 0 | 1947 /  | ok |
| momreload | mr-star-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-goals | tap  | 6x | None | None | 0 | 1748 /  | ok |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 467 | 5633 | 6533 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5400 | 13005 /  | ok |
| momreload | mr-chest-normal-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momreload | mr-chest-normal-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momreload | mr-normal-tab-goals | tap  | 6x | 0 | 0 | 0 | 15304 /  | ok |
| momreload | mr-normal-tab-ranks | tap  | 6x | 500 | 500 | 500 | 2075 /  | ⚠ slow first reaction 500 ms |
| momreload | mr-normal-tab-learn | tap  | 6x | 0 | 0 | 0 | 1986 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ⚠ FAIL: after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/goals ranks:#/ranks learn:#/learn |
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
