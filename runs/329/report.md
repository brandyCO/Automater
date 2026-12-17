# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **reciterar rn-ar-play**: slow switch 2467 ms
- **reciterar rn-ar-go-away**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| reciterar | rn-ar-play | hook qa:play | 6x | 0 | 2467 | 2633 |  / 230 | ⚠ slow switch 2467 ms |
| reciterar | rn-ar-go-away | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| reciterar | rn-ar-more | tap  | 6x | 0 | 0 | 967 |  / 847 | ok |
| reciterar | rn-ar-more-has-back-to-page | check | | | | | | ok: ⋯ sheet: 8:04 Q + + 5/5 4 9 استماع احفظ ya = سا A 2 \ zi هم‎ التكرار BI‏ السورة ‏ الجزع العودة إلى لصفحة تُتلى 6 ؟ 8:04 Q + 5/5 6 49 ١‏ 5 اع احفظ الما ١ 22 لَه رت \ A 0 © ١ © 2 يوم‎ | = = A 2 42 سحب و 5 5 5G a التكرار الآية السور |
| reciterar | rn-ar-more-close | key KEYCODE_BACK | 6x | 0 | 67 | 333 |  /  | ok |
| reciterar | rn-ar-surah-back | tap  | 6x | 0 | None | 0 |  /  | ok |
| reciterar | rn-ar-surah-taps-back | check | | | | | | ok: tap on the surah name at 540,2008: #/s/1/1 -> #/s/2/6, listening-away true -> false |
| reciterar | rn-ar-picker | tap  | 6x | 0 | 0 | 2133 |  / 252 | ok |
| reciterar | rn-ar-sheet-opens | check | | | | | | ok: 5 reciter names read after tapping the player's reciter line |
| reciterar | rn-ar-close | key KEYCODE_BACK | 6x | 0 | 0 | 1800 |  / 1483 | ok |
| reciterar | rn-ar-bar-surah | check | | | | | | ok: Arabic bar OCR (judge by the shots ocr-rn-ar-bar*): البَقرّة < > العفاسى xX jal < > العفاسى xX |
| reciterar | rn-ar-names-arabic | check | | | | | | ok: no English reciter names or recording words in the Arabic sheet (130 Arabic words read) |
| reciterar | rn-search-english | check | | | | | | ok: English spellings -> Alafasy: مشاري راشد العفاسي; Sudais: عبد الرحمن السديس; Husary: محمود خليل الحصري |
| reciterar | rn-search-arabic | check | | | | | | ok: العفاسي -> مشاري راشد العفاسي |
| reciterar | rn-en-play | hook qa:play | 6x | 0 | 0 | 3200 |  / 3381 | ok |
| reciterar | rn-en-go-away | route #/s/1/1 | 6x | 0 | 0 | 1033 |  / 615 | ok |
| reciterar | rn-en-more | tap  | 6x | 0 | 0 | 600 |  / 523 | ok |
| reciterar | rn-en-more-has-back-to-page | check | | | | | | ok: ⋯ sheet: 8 8:13 & + Q 1. Al-Faatiha 6 5/5 + ل 2 9 60 Recite Memorise Listen ya 49 TNS Aus - 2:10 Repeat © Ayah Surah Juz Play a juz‏ للا Back to the page being recited‏ للا (©) Make of this ayah © Night listening F Report a probl |
| reciterar | rn-en-more-close | key KEYCODE_BACK | 6x | 0 | 400 | 467 |  /  | ok |
| reciterar | rn-en-surah-back | tap  | 6x | 0 | None | 0 |  /  | ok |
| reciterar | rn-en-surah-taps-back | check | | | | | | ok: tap on the surah name at 585,2007: #/s/1/1 -> #/s/2/6, listening-away true -> false |
| reciterar | rn-en-picker | tap  | 6x | 0 | 0 | 1467 |  / 449 | ok |
| reciterar | rn-en-sheet-opens | check | | | | | | ok: 4 reciter names read after tapping the player's reciter line |
| reciterar | rn-en-close | key KEYCODE_BACK | 6x | 0 | 333 | 1367 |  / 970 | ok |
| reciterar | rn-en-bar-surah | check | | | | | | ok: English bar OCR (judge by the shots ocr-rn-en-bar*): xX 2:14 ١ Alafas > < xX Al-Baqara > < 2:14 - Alafas |
| reciterar | rn-en-names-english | check | | | | | | ok: English sheet: Mishary, Rashid, Alafasy, Murattal, Husary, Mujawwad, Muallim, AbdulBaset |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
reciterar/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
reciterar/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:10 · Alafasy ▾
cut 78px: 2:11 · Alafasy ▾
cut 78px: 2:12 · Alafasy ▾
cut 78px: 2:13 · Alafasy ▾
cut 78px: 2:14 · Alafasy ▾
cut 78px: 2:15 · Alafasy ▾
cut 78px: 2:16 · Alafasy ▾
cut 78px: 2:17 · Alafasy ▾
cut 78px: 2:18 · Alafasy ▾
cut 78px: 2:19 · Alafasy ▾
cut 78px: 2:20 · Alafasy ▾
cut 78px: 2:21 · Alafasy ▾
cut 78px: 2:22 · Alafasy ▾
cut 78px: 2:23 · Alafasy ▾
cut 78px: 2:24 · Alafasy ▾
cut 78px: 2:25 · Alafasy ▾
cut 78px: 2:26 · Alafasy ▾
cut 78px: 2:27 · Alafasy ▾
cut 78px: 2:28 · Alafasy ▾
cut 78px: 2:29 · Alafasy ▾
cut 78px: 2:30 · Alafasy ▾
cut 78px: 2:31 · Alafasy ▾
cut 78px: 2:32 · Alafasy ▾
cut 78px: 2:33 · Alafasy ▾
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
