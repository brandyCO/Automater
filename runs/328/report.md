# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **reciterar rn-ar-play**: slow switch 14367 ms
- **reciterar rn-ar-onpage**: slow switch 600 ms
- **reciterar rn-en-play**: slow switch 6033 ms
- **reciterar rn-en-close**: slow switch 1733 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| reciterar | rn-ar-play | hook qa:play | 6x | 0 | 14367 | 0 |  / 4603 | ⚠ slow switch 14367 ms |
| reciterar | rn-ar-slow-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| reciterar | rn-ar-picker | tap  | 6x | 0 | 0 | 1633 |  / 801 | ok |
| reciterar | rn-ar-sheet-opens | check | | | | | | ok: 5 reciter names read after tapping the player's reciter line |
| reciterar | rn-ar-close | key KEYCODE_BACK | 6x | 0 | 400 | 500 |  /  | ok |
| reciterar | rn-ar-onpage | route #/s/2/1 | 6x | 0 | 600 | 2533 |  / 976 | ⚠ slow switch 600 ms |
| reciterar | rn-ar-bar-surah | check | | | | | | ok: Arabic bar OCR (judge by the shots ocr-rn-ar-bar*): العفا m التق © العفا |
| reciterar | rn-ar-names-arabic | check | | | | | | ok: no English reciter names or recording words in the Arabic sheet (160 Arabic words read) |
| reciterar | rn-search-english | check | | | | | | ok: English spellings -> Alafasy: مشاري راشد العفاسي; Sudais: عبد الرحمن السديس; Husary: محمود خليل الحصري |
| reciterar | rn-search-arabic | check | | | | | | ok: العفاسي -> مشاري راشد العفاسي |
| reciterar | rn-en-play | hook qa:play | 6x | 0 | 6033 | 0 |  / 8866 | ⚠ slow switch 6033 ms |
| reciterar | rn-en-slow-continue | tap  | 6x | 0 | 0 | 2267 |  /  | ok |
| reciterar | rn-en-picker | tap  | 6x | 0 | 0 | 1733 |  / 1018 | ok |
| reciterar | rn-en-sheet-opens | check | | | | | | ok: 4 reciter names read after tapping the player's reciter line |
| reciterar | rn-en-close | key KEYCODE_BACK | 6x | 0 | 1733 | 2133 |  / 1418 | ⚠ slow switch 1733 ms |
| reciterar | rn-en-onpage | route #/s/2/1 | 6x | 0 | 433 | 2233 |  / 1187 | ok |
| reciterar | rn-en-bar-surah | check | | | | | | ok: English bar OCR (judge by the shots ocr-rn-en-bar*): xX > < Alafasy xX Al-Baqara > < Alafasy |
| reciterar | rn-en-names-english | check | | | | | | ok: English sheet: Mishary, Rashid, Alafasy, Murattal, Husary, Mujawwad, Muallim, AbdulBaset |

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 32px: Al-Baqara · 2:17
cut 32px: Al-Baqara · 2:25
cut 32px: Al-Baqara · 2:27
cut 32px: Al-Baqara · 2:28
cut 32px: Al-Baqara · 2:6
cut 32px: Alafasy ▾
cut 32px: البَقَرَةِ
cut 32px: البَقَرَةِ · 2:1
cut 32px: البَقَرَةِ · 2:10
cut 32px: البَقَرَةِ · 2:11
cut 32px: البَقَرَةِ · 2:12
cut 32px: البَقَرَةِ · 2:13
cut 32px: البَقَرَةِ · 2:14
cut 32px: البَقَرَةِ · 2:15
cut 32px: البَقَرَةِ · 2:16
cut 32px: البَقَرَةِ · 2:17
cut 32px: البَقَرَةِ · 2:18
cut 32px: البَقَرَةِ · 2:19
cut 32px: البَقَرَةِ · 2:2
cut 32px: البَقَرَةِ · 2:20
cut 32px: البَقَرَةِ · 2:21
cut 32px: البَقَرَةِ · 2:22
cut 32px: البَقَرَةِ · 2:23
cut 32px: البَقَرَةِ · 2:3
cut 32px: البَقَرَةِ · 2:4
cut 32px: البَقَرَةِ · 2:5
cut 32px: البَقَرَةِ · 2:6
cut 32px: البَقَرَةِ · 2:7
cut 32px: البَقَرَةِ · 2:8
cut 32px: البَقَرَةِ · 2:9
cut 32px: العفاسي ▾
cut 78px: Al-Baqara · 2:1
cut 78px: Al-Baqara · 2:1 · Loading…
cut 78px: Al-Baqara · 2:10
cut 78px: Al-Baqara · 2:11
cut 78px: Al-Baqara · 2:12
cut 78px: Al-Baqara · 2:13
cut 78px: Al-Baqara · 2:14
cut 78px: Al-Baqara · 2:15
cut 78px: Al-Baqara · 2:16
cut 78px: Al-Baqara · 2:18
cut 78px: Al-Baqara · 2:19
cut 78px: Al-Baqara · 2:2
cut 78px: Al-Baqara · 2:20
cut 78px: Al-Baqara · 2:21
cut 78px: Al-Baqara · 2:22
cut 78px: Al-Baqara · 2:23
cut 78px: Al-Baqara · 2:24
cut 78px: Al-Baqara · 2:26
cut 78px: Al-Baqara · 2:3
cut 78px: Al-Baqara · 2:4
cut 78px: Al-Baqara · 2:5
cut 78px: Al-Baqara · 2:7
cut 78px: Al-Baqara · 2:8
cut 78px: Al-Baqara · 2:9
cut 78px: البَقَرَةِ · 2:1 · جارٍ التحميل…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
