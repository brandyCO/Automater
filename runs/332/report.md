# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (9)

- **fontsig fs-goals**: slow switch 1867 ms
- **fontsig fs-1-goals**: nothing changed on screen
- **fontsig fs-2-ranks**: slow first reaction 200 ms
- **fontsig fs-5-goals**: blank 2 frames, first at -67 ms; dark flash at -67 ms
- **fontsig fs-5-ranks**: blank 3 frames, first at -100 ms
- **fontsig fs-6-goals**: blank 3 frames, first at -100 ms
- **fontsig fs-6-ranks**: slow first reaction 367 ms
- **fontsig fs-9-ranks**: slow first reaction 2433 ms
- **fontsig fs-end**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontsig | fs-goals | tap  | 6x | 0 | 1867 | 2333 | 547 / 113 | ⚠ slow switch 1867 ms |
| fontsig | fs-lang-1-ar | hook qa:lang-ar | 6x | 0 | 0 | 3400 | 12712 /  | ok |
| fontsig | fs-1-goals | tap  | 6x | None | None | 0 | 2112 /  | ⚠ nothing changed on screen |
| fontsig | fs-1-ranks | tap  | 6x | 0 | 0 | 0 | 1554 /  | ok |
| fontsig | fs-1-learn | tap  | 6x | None | None | 0 | 6267 /  | ok |
| fontsig | fs-lang-2-en | hook qa:lang-en | 6x | 0 | None | 0 | 10740 /  | ok |
| fontsig | fs-2-goals | tap  | 6x | 0 | 0 | 0 | 1360 /  | ok |
| fontsig | fs-2-ranks | tap  | 6x | 200 | None | 0 | 1689 /  | ⚠ slow first reaction 200 ms |
| fontsig | fs-2-learn | tap  | 6x | None | None | 0 | 1325 /  | ok |
| fontsig | fs-lang-3-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 9978 /  | ok |
| fontsig | fs-3-goals | tap  | 6x | 0 | 0 | 0 | 882 /  | ok |
| fontsig | fs-3-ranks | tap  | 6x | 0 | 0 | 0 | 1868 /  | ok |
| fontsig | fs-3-learn | tap  | 6x | 0 | 0 | 0 | 1283 /  | ok |
| fontsig | fs-lang-4-en | hook qa:lang-en | 6x | 0 | None | 0 | 8883 /  | ok |
| fontsig | fs-4-goals | tap  | 6x | 0 | 0 | 0 | 1065 /  | ok |
| fontsig | fs-4-ranks | tap  | 6x | 0 | 0 | 0 | 1635 /  | ok |
| fontsig | fs-4-learn | tap  | 6x | None | None | 0 | 1201 /  | ok |
| fontsig | fs-lang-5-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 9938 /  | ok |
| fontsig | fs-5-goals | tap  | 6x | 0 | 0 | 0 | 1727 /  | ⚠ blank 2 frames, first at -67 ms; dark flash at -67 ms |
| fontsig | fs-5-ranks | tap  | 6x | 0 | 0 | 0 | 2137 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-5-learn | tap  | 6x | None | None | 0 | 1580 /  | ok |
| fontsig | fs-lang-6-en | hook qa:lang-en | 6x | 0 | None | 0 | 10022 /  | ok |
| fontsig | fs-6-goals | tap  | 6x | 0 | 0 | 0 | 1774 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-6-ranks | tap  | 6x | 367 | 367 | 367 | 1815 /  | ⚠ slow first reaction 367 ms |
| fontsig | fs-6-learn | tap  | 6x | None | None | 0 | 1181 /  | ok |
| fontsig | fs-lang-7-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 8086 /  | ok |
| fontsig | fs-7-goals | tap  | 6x | None | None | 0 | 1581 /  | ok |
| fontsig | fs-7-ranks | tap  | 6x | 0 | 0 | 0 | 1600 /  | ok |
| fontsig | fs-7-learn | tap  | 6x | 0 | 0 | 0 | 1460 /  | ok |
| fontsig | fs-lang-8-en | hook qa:lang-en | 6x | 0 | None | 0 | 7699 /  | ok |
| fontsig | fs-8-goals | tap  | 6x | None | None | 0 | 1002 /  | ok |
| fontsig | fs-8-ranks | tap  | 6x | None | None | 0 | 1583 /  | ok |
| fontsig | fs-8-learn | tap  | 6x | 0 | 0 | 0 | 1352 /  | ok |
| fontsig | fs-lang-9-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 10371 /  | ok |
| fontsig | fs-9-goals | tap  | 6x | 0 | 0 | 0 | 1167 /  | ok |
| fontsig | fs-9-ranks | tap  | 6x | 2433 | None | 0 | 1276 /  | ⚠ slow first reaction 2433 ms |
| fontsig | fs-9-learn | tap  | 6x | 0 | 0 | 0 | 1343 /  | ok |
| fontsig | fs-lang-10-en | hook qa:lang-en | 6x | 0 | None | 0 | 9439 /  | ok |
| fontsig | fs-10-goals | tap  | 6x | 0 | 0 | 0 | 2267 /  | ok |
| fontsig | fs-10-ranks | tap  | 6x | None | None | 0 | 1617 /  | ok |
| fontsig | fs-10-learn | tap  | 6x | None | None | 0 | 1197 /  | ok |
| fontsig | fs-goals-2 | tap  | 6x | None | None | 0 | 1432 /  | ok |
| fontsig | fs-app-survives | check | | | | | | ok: same pid 8064 through 22 page boots (10 language switches + bare reloads) |
| fontsig | fs-no-sigbus | check | | | | | | ok: no Fatal signal / SIGBUS in logcat |
| fontsig | fs-fonts-untouched | check | | | | | | ok: cache/ui-*.ttf: same size, inode and mtime after every reload |
| fontsig | fs-end | shot  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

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
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
