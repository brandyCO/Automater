# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **fontscale fs13-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg)
- **fontscale fs13-goals**: blank 65 frames, first at +2167 ms
- **fontscale fs13-goals-no-cut-text**: FAIL, cut with dots: y... | Aya... | S... | B... | y... | Aya...
- **fontscale fs13-goals-no-cut-text-2**: FAIL, scrolled: Aya... | Aya...
- **fontscale fs13-learn-no-cut-text**: FAIL, cut with dots: Hadit...
- **fontscale fs13-learn-no-cut-text-2**: FAIL, scrolled: Hadit...
- **fontscale fs13-me**: slow first reaction 233 ms
- **fontscale fs13-read**: slow first reaction 967 ms
- **fontscale fs13-lesson-open**: blank 30 frames, first at +200 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"calm nbar","dialogs":[],"nav":"tabbar nb-hide","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0} (bar-probe.txt, shots/probe-fs13-goals.jpg) |
| fontscale | fs13-goals | tap  | 6x | 0 | 0 | 4433 | 2925 / 2733 | ⚠ blank 65 frames, first at +2167 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: y... | Aya... | S... | B... | y... | Aya... |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ⚠ FAIL: scrolled: Aya... | Aya... |
| fontscale | fs13-learn | tap  | 6x | None | None | 0 | 1631 / 1 | ok |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ⚠ FAIL: cut with dots: Hadit... |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ⚠ FAIL: scrolled: Hadit... |
| fontscale | fs13-me | tap  | 6x | 233 | None | 367 | 1685 / 1 | ⚠ slow first reaction 233 ms |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 967 | None | 1067 |  / 462 | ⚠ slow first reaction 967 ms |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 200 | 1300 |  / 403 | ⚠ blank 30 frames, first at +200 ms |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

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

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 102px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 122px: Yusuf Abdullah-Rahman
cut 129px: Leagues climbed · Bronze
cut 129px: Leagues climbed · Silver
cut 144px: Al-Faatiha · Ayah 1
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
