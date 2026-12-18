# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (25)

- **momreload mr-learn-before**: blank 14 frames, first at +1533 ms
- **momreload mr-chest-at-goals**: slow first reaction 567 ms; slow switch 567 ms
- **momreload mr-chest-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-chest-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-chest-tab-ranks.jpg)
- **momreload mr-chest-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg)
- **momreload mr-chest-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-streak-show**: blank 61 frames, first at +6767 ms
- **momreload mr-streak-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-streak-tab-goals**: nothing changed on screen
- **momreload mr-streak-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-streak-tab-ranks.jpg)
- **momreload mr-streak-tab-ranks**: nothing changed on screen
- **momreload mr-streak-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg)
- **momreload mr-streak-tab-learn**: nothing changed on screen
- **momreload mr-streak-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-star-at-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-star-at-learn.jpg)
- **momreload mr-star-at-learn**: nothing changed on screen
- **momreload mr-star-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-star-tab-goals**: nothing changed on screen
- **momreload mr-star-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-star-tab-ranks.jpg)
- **momreload mr-star-tab-ranks**: nothing changed on screen
- **momreload mr-star-tab-learn**: nothing changed on screen
- **momreload mr-star-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-goals**: nothing changed on screen
- **momreload mr-normal-tab-goals**: nothing changed on screen
- **momreload mr-normal-moment-closes**: FAIL, after a normal chest: over the bar []; goals:#/goals ranks:#/ranks learn:#/ranks

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 500 | 2000 | 963 / 61 | ⚠ blank 14 frames, first at +1533 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 567 | 567 | 900 | 2453 / 1 | ⚠ slow first reaction 567 ms; slow switch 567 ms |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 367 | 1967 |  / 2335 | ok |
| momreload | mr-chest-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-chest-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-chest-tab-goals | tap  | 6x | 0 | None | 5067 | 12713 /  | ok |
| momreload | mr-chest-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-chest-tab-ranks.jpg) |
| momreload | mr-chest-tab-ranks | tap  | 6x | 0 | None | 2033 | 17643 /  | ok |
| momreload | mr-chest-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg) |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | None | 67 | 11811 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | None | 0 | 12877 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | None | 3133 | 18404 /  | ⚠ blank 61 frames, first at +6767 ms |
| momreload | mr-streak-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-streak-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 1094 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-streak-tab-ranks.jpg) |
| momreload | mr-streak-tab-ranks | tap  | 6x | None | None | 0 | 1523 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg) |
| momreload | mr-streak-tab-learn | tap  | 6x | None | None | 0 | 9519 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-star-at-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-star-at-learn.jpg) |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 | 13705 /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 0 | 5400 | 13767 /  | ok |
| momreload | mr-star-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-star-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-star-tab-goals | tap  | 6x | None | None | 0 | 4391 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-m (bar-probe.txt, shots/probe-mr-star-tab-ranks.jpg) |
| momreload | mr-star-tab-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-learn | tap  | 6x | None | None | 0 | 11941 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-goals | tap  | 6x | None | None | 0 | 17779 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 0 | 2700 | 17516 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5767 | 28171 /  | ok |
| momreload | mr-chest-normal-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 6098 /  | ok |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| momreload | mr-normal-tab-goals | tap  | 6x | None | None | 0 | 17096 /  | ⚠ nothing changed on screen |
| momreload | mr-normal-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1676 /  | ok |
| momreload | mr-normal-tab-learn | tap  | 6x | 0 | 0 | 0 | 2767 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ⚠ FAIL: after a normal chest: over the bar []; goals:#/goals ranks:#/ranks learn:#/ranks |
| momreload | mr-learn-after | tap  | 6x | None | None | 0 | 2920 /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
