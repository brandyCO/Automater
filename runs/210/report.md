# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (15)

- **arabic ar-ranks**: blank 81 frames, first at +0 ms
- **arabic ar-news**: blank 15 frames, first at +7067 ms; slow switch 7067 ms
- **arabic ar-notifications**: blank 49 frames, first at +1133 ms; slow switch 1133 ms
- **arabic ar-read**: slow switch 1733 ms
- **arabic ar-room**: blank 6 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 31 frames, first at -100 ms; slow switch 933 ms
- **arabic ar-streak**: blank 7 frames, first at +1133 ms
- **arabic ar-stats**: blank 15 frames, first at +0 ms
- **arabic ar-level**: slow switch 1833 ms
- **arabic ar-badges**: slow switch 1133 ms
- **arabic ar-note**: slow switch 7200 ms
- **fontscale fs13-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg)
- **fontscale fs13-goals**: blank 117 frames, first at +4600 ms; slow first reaction 2300 ms; slow switch 4333 ms
- **fontscale fs13-goals-no-cut-text**: FAIL, cut with dots: ... | ...
- **fontscale fs13-read**: slow first reaction 1067 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 0 | 893 / 199 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 1979 / 280 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 2700 | 11150 /  | ⚠ blank 81 frames, first at +0 ms |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 | 5244 / 542 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 7067 | 0 | 8112 / 1988 | ⚠ blank 15 frames, first at +7067 ms; slow switch 7067 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1133 | 3300 | 3671 / 3166 | ⚠ blank 49 frames, first at +1133 ms; slow switch 1133 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 1733 | 4267 |  / 2339 | ⚠ slow switch 1733 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 574 / 235 | ⚠ blank 6 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 933 | 1533 | 911 / 256 | ⚠ blank 31 frames, first at -100 ms; slow switch 933 ms |
| arabic | ar-streak | route #/me/streak | 6x | 0 | 0 | 2167 | 1555 / 936 | ⚠ blank 7 frames, first at +1133 ms |
| arabic | ar-stats | route #/me/stats | 6x | 0 | 0 | 900 | 1363 / 792 | ⚠ blank 15 frames, first at +0 ms |
| arabic | ar-level | route #/me/level | 6x | 0 | 1833 | 2200 | 1885 / 1207 | ⚠ slow switch 1833 ms |
| arabic | ar-badges | route #/me/badges | 6x | 0 | 1133 | 1700 | 1162 / 400 | ⚠ slow switch 1133 ms |
| arabic | ar-path | route #/learn | 6x | 0 | 0 | 0 | 922 / 182 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 0 | 100 | 2275 / 1273 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 7200 | 0 |  /  | ⚠ slow switch 7200 ms |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg) |
| fontscale | fs13-goals | tap  | 6x | 2300 | 4333 | 4600 | 5444 / 4412 | ⚠ blank 117 frames, first at +4600 ms; slow first reaction 2300 ms; slow switch 4333 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: ... | ... |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-learn | tap  | 6x | None | None | 0 | 7871 / 1378 | ok |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-me | tap  | 6x | 0 | 0 | 1300 | 10050 / 853 | ok |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 1067 | None | 1200 |  / 651 | ⚠ slow first reaction 1067 ms |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 200 | 1367 |  / 210 | ok |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
fontscale/ar-note: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
fontscale/ar-note: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 102px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 122px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 312px: The Forty Hadith of An-Nawawi · Part 2
cut 312px: The Forty Hadith of An-Nawawi · Part 3
cut 312px: The Forty Hadith of An-Nawawi · Part 4
cut 63px: Ayah of the day
cut 64px: Fatima Az-Zahra
cut 73px: Khadija Bint Khuwaylid
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
