# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (17)

- **momreload mr-learn-before**: blank 52 frames, first at +2167 ms; slow switch 2000 ms
- **momreload mr-chest-show**: slow switch 800 ms
- **momreload mr-chest-tab-goals**: nothing changed on screen
- **momreload mr-chest-tab-ranks**: slow first reaction 1933 ms
- **momreload mr-chest-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg)
- **momreload mr-chest-tabs-answer**: FAIL, goals:#/goals ranks:#/ranks learn:#/ranks
- **momreload mr-streak-at-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg)
- **momreload mr-streak-show**: blank 64 frames, first at +0 ms
- **momreload mr-streak-tab-goals**: blank 3 frames, first at -100 ms
- **momreload mr-star-at-learn**: nothing changed on screen
- **momreload mr-star-tab-goals**: blank 102 frames, first at -100 ms; slow first reaction 3300 ms; slow switch 3300 ms
- momreload mr-chest-normal-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momreload mr-chest-normal-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momreload mr-chest-normal-continue-btn: could not find ['Continue'] on screen
- **momreload mr-probe-tab-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-probe-tab.jpg)
- **momreload mr-normal-tab-goals**: nothing changed on screen
- **momreload mr-learn-after**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 2000 | 3900 | 2996 / 2200 | ⚠ blank 52 frames, first at +2167 ms; slow switch 2000 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 0 | 0 | 967 | 2252 / 1 | ok |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 800 | 1467 | 7455 / 2935 | ⚠ slow switch 800 ms |
| momreload | mr-chest-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-chest-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-chest-tab-goals | tap  | 6x | None | None | 0 | 4874 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-tab-ranks | tap  | 6x | 1933 | None | 0 | 2144 /  | ⚠ slow first reaction 1933 ms |
| momreload | mr-chest-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"","dialogs":[],"nav":"tabbar","at702":["html","html","html","html","html"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me screen-kept"," (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg) |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | 0 | 5500 | 8524 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/ranks learn:#/ranks |
| momreload | mr-streak-at-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/ranks","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg) |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | 0 | 0 | 1787 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | 0 | 0 | 3596 /  | ⚠ blank 64 frames, first at +0 ms |
| momreload | mr-streak-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-streak-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-streak-tab-goals | tap  | 6x | 0 | 0 | 0 | 2774 /  | ⚠ blank 3 frames, first at -100 ms |
| momreload | mr-streak-tab-ranks | tap  | 6x | None | None | 0 | 1837 /  | ok |
| momreload | mr-streak-tab-learn | tap  | 6x | 0 | 0 | 0 | 2626 /  | ok |
| momreload | mr-streak-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 400 | 2067 |  /  | ok |
| momreload | mr-star-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-star-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-star-tab-goals | tap  | 6x | 3300 | 3300 | 3733 | 6886 /  | ⚠ blank 102 frames, first at -100 ms; slow first reaction 3300 ms; slow switch 3300 ms |
| momreload | mr-star-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2523 /  | ok |
| momreload | mr-star-tab-learn | tap  | 6x | None | None | 0 | 2082 /  | ok |
| momreload | mr-star-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-goals | tap  | 6x | None | None | 0 | 2303 /  | ok |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 100 | 1133 | 3595 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 133 | None | 5367 | 28094 /  | ok |
| momreload | mr-chest-normal-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momreload | mr-chest-normal-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momreload | mr-probe-tab-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-probe-tab.jpg) |
| momreload | mr-probe-tab | tap  | 6x | 0 | 0 | 0 | 15301 /  | ok |
| momreload | mr-normal-tab-goals | tap  | 6x | None | None | 0 | 6529 /  | ⚠ nothing changed on screen |
| momreload | mr-normal-tab-ranks | tap  | 6x | None | None | 0 | 3056 /  | ok |
| momreload | mr-normal-tab-learn | tap  | 6x | 0 | 0 | 0 | 2872 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ok: after a normal chest: over the bar []; goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-learn-after | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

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
