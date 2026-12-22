# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (8)

- **monthname mn-en-news**: slow switch 700 ms
- **monthname mn-en-stats**: blank 53 frames, first at +900 ms
- **monthname mn-tr-news**: slow switch 1033 ms
- **monthname mn-tr-stats**: blank 17 frames, first at +1233 ms; slow switch 1800 ms
- **monthname mn-ar-news**: slow switch 2433 ms
- **monthname mn-ar-stats**: blank 29 frames, first at +1300 ms; slow switch 1067 ms
- **monthname mn-ru-news**: slow switch 1033 ms
- **monthname mn-ru-stats**: blank 11 frames, first at +1000 ms; slow switch 1500 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| monthname | mn-en-news | route #/news | 6x | 0 | 700 | 700 | 1006 / 641 | ⚠ slow switch 700 ms |
| monthname | mn-en-stats | route #/me/stats | 6x | 0 | None | 3033 | 2544 / 2198 | ⚠ blank 53 frames, first at +900 ms |
| monthname | mn-en-news | check | | | | | | ok: News: dija Bint ... Friend Won the MashaAllah Rajab badge- 4h Ibrahim F |
| monthname | mn-en-stats | check | | | | | | ok: Stats: through a Hijri month to win its badge. Rajab 0/30 Badges Gold Le |
| monthname | mn-tr-news | route #/news | 6x | 0 | 1033 | 1867 | 1142 / 632 | ⚠ slow switch 1033 ms |
| monthname | mn-tr-stats | route #/me/stats | 6x | 0 | 1800 | 1900 | 1605 / 975 | ⚠ blank 17 frames, first at +1233 ms; slow switch 1800 ms |
| monthname | mn-tr-news | check | | | | | | ok: News: @. Unitesini bitirdi Khadija Bint Kh... Recep rozetini Masgallah  |
| monthname | mn-tr-stats | check | | | | | | ok: Stats: flerine ulasarak o ayin rozetini kazan. Recep 0/30 Rozetler Cikil |
| monthname | mn-ar-news | route #/news | 6x | 0 | 2433 | 2433 | 1649 / 822 | ⚠ slow switch 2433 ms |
| monthname | mn-ar-stats | route #/me/stats | 6x | 0 | 1067 | 2367 | 2112 / 1204 | ⚠ blank 29 frames, first at +1300 ms; slow switch 1067 ms |
| monthname | mn-ar-news | check | | | | | | ok: News: Khadija Bint Kh ما شاء الله © قاز plug‏ رجب |
| monthname | mn-ar-stats | check | | | | | | ok: Stats: حقّق أهدافك طوال شهر هجري لتفوز بوسامه. رجب 30/0 ماناس |
| monthname | mn-ru-news | route #/news | 6x | 0 | 1033 | 2567 | 1652 / 635 | ⚠ slow switch 1033 ms |
| monthname | mn-ru-stats | route #/me/stats | 6x | 0 | 1500 | 1733 | 1368 / 513 | ⚠ blank 11 frames, first at +1000 ms; slow switch 1500 ms |
| monthname | mn-ru-news | check | | | | | | ok: News:  Получил(а) значок МашаАллах @ © месяца Раджаб - 4 y Ibrahim pyr З |
| monthname | mn-ru-stats | check | | | | | | ok: Stats: есяц хиджры, чтобы получить его значок. Раджаб 0/30 © (© 12:29 $ 9 |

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
cut 110px: 25 XP, чтобы обогнать Yusuf Abdullah-Rahman · около 3 стр.
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 110px: Yusuf Abdullah-Rahman adlı kişiyi geçmeye 25 XP · yaklaşık 3 sayfa
cut 136px: Fatima Az-Zahra
cut 84px: Прочитано страниц
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
