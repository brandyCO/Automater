# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (26)

- **momreload mr-chest-show**: slow switch 700 ms
- **momreload mr-chest-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-chest-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-chest-tab-ranks.jpg)
- **momreload mr-chest-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg)
- **momreload mr-chest-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-streak-show**: blank 62 frames, first at +7500 ms
- **momreload mr-streak-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-streak-tab-goals**: nothing changed on screen
- **momreload mr-streak-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-ranks.jpg)
- **momreload mr-streak-tab-ranks**: nothing changed on screen
- **momreload mr-streak-tab-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg)
- **momreload mr-streak-tab-learn**: nothing changed on screen
- **momreload mr-streak-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-star-at-learn-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-at-learn.jpg)
- **momreload mr-star-at-learn**: nothing changed on screen
- **momreload mr-star-gone-after-reload**: FAIL, after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]
- **momreload mr-star-tab-goals**: nothing changed on screen
- **momreload mr-star-tab-ranks-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-tab-ranks.jpg)
- **momreload mr-star-tab-ranks**: nothing changed on screen
- **momreload mr-star-tab-learn**: nothing changed on screen
- **momreload mr-star-tabs-answer**: FAIL, goals:#/goals ranks:#/goals learn:#/goals
- **momreload mr-goals**: nothing changed on screen
- momreload mr-chest-normal-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momreload mr-chest-normal-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momreload mr-chest-normal-continue-btn: could not find ['Continue'] on screen
- **momreload mr-normal-moment-closes**: FAIL, after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/goals ranks:#/ranks learn:#/ranks

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 100 | 2433 | 2602 / 162 | ok |
| momreload | mr-chest-at-goals | tap  | 6x | 0 | 0 | 400 | 1854 / 1 | ok |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 700 | 2367 |  / 2314 | ⚠ slow switch 700 ms |
| momreload | mr-chest-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-chest-tab-goals | tap  | 6x | 0 | None | 0 | 1311 /  | ok |
| momreload | mr-chest-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-chest-tab-ranks.jpg) |
| momreload | mr-chest-tab-ranks | tap  | 6x | 0 | None | 3567 |  /  | ok |
| momreload | mr-chest-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-chest-tab-learn.jpg) |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | None | 5267 | 19589 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | None | 4733 | 12082 /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | None | 5033 | 17360 /  | ⚠ blank 62 frames, first at +7500 ms |
| momreload | mr-streak-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 988 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-ranks.jpg) |
| momreload | mr-streak-tab-ranks | tap  | 6x | None | None | 0 | 2047 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tab-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-tab-learn.jpg) |
| momreload | mr-streak-tab-learn | tap  | 6x | None | None | 0 | 11980 /  | ⚠ nothing changed on screen |
| momreload | mr-streak-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-star-at-learn-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-at-learn.jpg) |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 | 13984 /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 0 | 5733 | 13209 /  | ok |
| momreload | mr-star-gone-after-reload | check | | | | | | ⚠ FAIL: after a reload mid-moment: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"] |
| momreload | mr-star-tab-goals | tap  | 6x | None | None | 0 | 3107 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-ranks-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-star-tab-ranks.jpg) |
| momreload | mr-star-tab-ranks | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-tab-learn | tap  | 6x | None | None | 0 | 11981 /  | ⚠ nothing changed on screen |
| momreload | mr-star-tabs-answer | check | | | | | | ⚠ FAIL: goals:#/goals ranks:#/goals learn:#/goals |
| momreload | mr-goals | tap  | 6x | None | None | 0 | 17414 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 0 | 5333 | 16736 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5333 | 6486 /  | ok |
| momreload | mr-chest-normal-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momreload | mr-chest-normal-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momreload | mr-normal-tab-goals | tap  | 6x | 0 | 0 | 0 | 4051 /  | ok |
| momreload | mr-normal-tab-ranks | tap  | 6x | 0 | 0 | 0 | 2631 /  | ok |
| momreload | mr-normal-tab-learn | tap  | 6x | 0 | 0 | 0 | 8241 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ⚠ FAIL: after a normal chest: over the bar ["MomentView@z60.0:0-2200","StageView@z61.0:0-2200"]; goals:#/goals ranks:#/ranks learn:#/ranks |
| momreload | mr-learn-after | tap  | 6x | 0 | 0 | 0 | 1911 /  | ok |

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
