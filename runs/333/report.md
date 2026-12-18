# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (10)

- **fontsig fs-goals**: blank 7 frames, first at +2600 ms; dark flash at +2600 ms; slow switch 2833 ms
- **fontsig fs-1-goals**: nothing changed on screen
- **fontsig fs-1-ranks**: blank 3 frames, first at -100 ms
- **fontsig fs-1-learn**: slow first reaction 733 ms; slow switch 733 ms
- **fontsig fs-2-goals**: blank 3 frames, first at -100 ms
- **fontsig fs-5-goals**: slow first reaction 233 ms
- **fontsig fs-7-goals**: blank 3 frames, first at -100 ms
- **fontsig fs-7-learn**: slow first reaction 233 ms
- **fontsig fs-9-goals**: blank 13 frames, first at +0 ms
- **fontsig fs-end**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontsig | fs-goals | tap  | 6x | 0 | 2833 | 3233 | 1223 / 157 | ⚠ blank 7 frames, first at +2600 ms; dark flash at +2600 ms; slow switch 2833 ms |
| fontsig | fs-lang-1-ar | hook qa:lang-ar | 6x | 0 | 0 | 1700 | 15026 /  | ok |
| fontsig | fs-1-goals | tap  | 6x | None | None | 0 | 1336 /  | ⚠ nothing changed on screen |
| fontsig | fs-1-ranks | tap  | 6x | 0 | 0 | 0 | 2412 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-1-learn | tap  | 6x | 733 | 733 | 733 | 1638 /  | ⚠ slow first reaction 733 ms; slow switch 733 ms |
| fontsig | fs-lang-2-en | hook qa:lang-en | 6x | 0 | None | 0 | 13523 /  | ok |
| fontsig | fs-2-goals | tap  | 6x | 0 | 0 | 0 | 2412 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-2-ranks | tap  | 6x | 0 | 0 | 0 | 1869 /  | ok |
| fontsig | fs-2-learn | tap  | 6x | 0 | 0 | 0 | 2368 /  | ok |
| fontsig | fs-lang-3-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 13793 /  | ok |
| fontsig | fs-3-goals | tap  | 6x | 0 | 0 | 1033 | 1264 /  | ok |
| fontsig | fs-3-ranks | tap  | 6x | 0 | 0 | 0 | 2107 /  | ok |
| fontsig | fs-3-learn | tap  | 6x | None | None | 0 | 1434 /  | ok |
| fontsig | fs-lang-4-en | hook qa:lang-en | 6x | 0 | None | 0 | 13151 /  | ok |
| fontsig | fs-4-goals | tap  | 6x | 0 | 0 | 0 | 1884 /  | ok |
| fontsig | fs-4-ranks | tap  | 6x | None | None | 0 | 2260 /  | ok |
| fontsig | fs-4-learn | tap  | 6x | 100 | 100 | 100 | 2534 /  | ok |
| fontsig | fs-lang-5-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 13501 /  | ok |
| fontsig | fs-5-goals | tap  | 6x | 233 | 233 | 1200 | 2215 /  | ⚠ slow first reaction 233 ms |
| fontsig | fs-5-ranks | tap  | 6x | 0 | 0 | 0 | 2753 /  | ok |
| fontsig | fs-5-learn | tap  | 6x | 0 | 0 | 0 | 2375 /  | ok |
| fontsig | fs-lang-6-en | hook qa:lang-en | 6x | 0 | None | 0 | 11865 /  | ok |
| fontsig | fs-6-goals | tap  | 6x | 0 | 0 | 0 | 1490 /  | ok |
| fontsig | fs-6-ranks | tap  | 6x | 0 | 0 | 0 | 2621 /  | ok |
| fontsig | fs-6-learn | tap  | 6x | 0 | 0 | 0 | 2463 /  | ok |
| fontsig | fs-lang-7-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 15854 /  | ok |
| fontsig | fs-7-goals | tap  | 6x | 0 | 0 | 0 | 1421 /  | ⚠ blank 3 frames, first at -100 ms |
| fontsig | fs-7-ranks | tap  | 6x | 0 | 0 | 0 | 1701 /  | ok |
| fontsig | fs-7-learn | tap  | 6x | 233 | 233 | 233 | 2133 /  | ⚠ slow first reaction 233 ms |
| fontsig | fs-lang-8-en | hook qa:lang-en | 6x | 0 | None | 0 | 11831 /  | ok |
| fontsig | fs-8-goals | tap  | 6x | 0 | 0 | 0 | 1916 /  | ok |
| fontsig | fs-8-ranks | tap  | 6x | 0 | 0 | 0 | 1868 /  | ok |
| fontsig | fs-8-learn | tap  | 6x | 0 | 0 | 0 | 2777 /  | ok |
| fontsig | fs-lang-9-ar | hook qa:lang-ar | 6x | 0 | None | 0 | 14874 /  | ok |
| fontsig | fs-9-goals | tap  | 6x | 0 | 0 | 433 | 2408 /  | ⚠ blank 13 frames, first at +0 ms |
| fontsig | fs-9-ranks | tap  | 6x | 0 | 0 | 0 | 1982 /  | ok |
| fontsig | fs-9-learn | tap  | 6x | 0 | 0 | 0 | 1925 /  | ok |
| fontsig | fs-lang-10-en | hook qa:lang-en | 6x | 0 | None | 0 | 11232 /  | ok |
| fontsig | fs-10-goals | tap  | 6x | 0 | 0 | 0 | 2193 /  | ok |
| fontsig | fs-10-ranks | tap  | 6x | None | None | 0 | 1973 /  | ok |
| fontsig | fs-10-learn | tap  | 6x | 0 | 0 | 0 | 2508 /  | ok |
| fontsig | fs-goals-2 | tap  | 6x | 0 | 0 | 0 | 1704 /  | ok |
| fontsig | fs-app-survives | check | | | | | | ok: same pid 5535 through 22 page boots (10 language switches + bare reloads) |
| fontsig | fs-no-sigbus | check | | | | | | ok: no Fatal signal / SIGBUS in logcat |
| fontsig | fs-fonts-untouched | check | | | | | | ok: cache/ui-*.ttf: same size, inode and mtime after every reload |
| fontsig | fs-end | shot  | 6x | None | None | 0 | 13148 /  | ⚠ nothing changed on screen |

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
