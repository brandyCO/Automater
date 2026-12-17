# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (4)

- **reciterar rn-ar-play**: slow switch 2167 ms
- **reciterar rn-ar-bar-surah**: FAIL, Arabic player label: "" (bar OCR: © العفا gw للا xX العفا)
- **reciterar rn-en-play**: slow switch 2400 ms
- **reciterar rn-en-bar-surah**: FAIL, English player label: "" (bar OCR: Xx Al- 11م xX للا Al Alaf ©)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| reciterar | rn-ar-play | hook qa:play | 6x | 0 | 2167 | 2233 |  / 2824 | ⚠ slow switch 2167 ms |
| reciterar | rn-ar-picker | tap  | 6x | 0 | 0 | 1700 |  / 847 | ok |
| reciterar | rn-ar-sheet-opens | check | | | | | | ok: 3 reciter names read after tapping the player's reciter line |
| reciterar | rn-ar-close | key KEYCODE_BACK | 6x | 0 | 300 | 500 |  /  | ok |
| reciterar | rn-ar-bar-surah | check | | | | | | ⚠ FAIL: Arabic player label: "" (bar OCR: © العفا gw للا xX العفا) |
| reciterar | rn-ar-names-arabic | check | | | | | | ok: no English reciter names or recording words in the Arabic sheet (145 Arabic words read) |
| reciterar | rn-search-english | check | | | | | | ok: English spellings -> Alafasy: مشاري راشد العفاسي; Sudais: عبد الرحمن السديس; Husary: محمود خليل الحصري |
| reciterar | rn-search-arabic | check | | | | | | ok: العفاسي -> مشاري راشد العفاسي |
| reciterar | rn-en-play | hook qa:play | 6x | 0 | 2400 | 2400 |  / 3276 | ⚠ slow switch 2400 ms |
| reciterar | rn-en-picker | tap  | 6x | 0 | 0 | 1967 |  / 467 | ok |
| reciterar | rn-en-sheet-opens | check | | | | | | ok: 4 reciter names read after tapping the player's reciter line |
| reciterar | rn-en-close | key KEYCODE_BACK | 6x | 0 | 333 | 433 |  /  | ok |
| reciterar | rn-en-bar-surah | check | | | | | | ⚠ FAIL: English player label: "" (bar OCR: Xx Al- 11م xX للا Al Alaf ©) |
| reciterar | rn-en-names-english | check | | | | | | ok: English sheet: Mishary, Rashid, Alafasy, Murattal, Husary, Mujawwad, Muallim, AbdulBaset |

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
cut 32px: Al-Baqara
cut 32px: Al-Baqara · 2:1
cut 32px: Al-Baqara · 2:2
cut 32px: Al-Baqara · 2:3
cut 32px: Al-Baqara · 2:4
cut 32px: Al-Baqara · 2:5
cut 32px: Al-Baqara · 2:6
cut 32px: Al-Baqara · 2:7
cut 32px: Alafasy ▾
cut 32px: العفاسي ▾
cut 32px: سُورَةُ البَقَرَةِ
cut 32px: سُورَةُ البَقَرَةِ · 2:1
cut 32px: سُورَةُ البَقَرَةِ · 2:2
cut 32px: سُورَةُ البَقَرَةِ · 2:3
cut 32px: سُورَةُ البَقَرَةِ · 2:4
cut 32px: سُورَةُ البَقَرَةِ · 2:5
cut 32px: سُورَةُ البَقَرَةِ · 2:6
cut 78px: Al-Baqara · 2:1 · Loading…
cut 78px: سُورَةُ البَقَرَةِ · 2:1 · جارٍ التحميل…
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
