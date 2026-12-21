# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (14)

- **momreload mr-learn-before**: slow switch 2333 ms
- **momreload mr-chest-tab-goals**: nothing changed on screen
- **momreload mr-streak-at-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg)
- **momreload mr-streak-show**: blank 67 frames, first at +0 ms
- **momreload mr-streak-tab-ranks**: slow first reaction 467 ms
- **momreload mr-star-at-learn**: nothing changed on screen
- momreload mr-chest-normal-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT', 'Alhamdulillah'] on screen
- **momreload mr-chest-normal-ends-in-6s**: FAIL, no Continue/Alhamdulillah 6 s after the taps
- momreload mr-chest-normal-continue-btn: could not find ['Continue'] on screen
- **momreload mr-probe-tab-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-probe-tab.jpg)
- **momreload mr-normal-tab-goals**: nothing changed on screen
- **momreload mr-learn-after**: nothing changed on screen
- **reciterar rn-ar-play**: slow switch 5233 ms
- **reciterar rn-ar-go-away**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| momreload | mr-learn-before | tap  | 6x | 0 | 2333 | 2800 | 875 / 154 | ⚠ slow switch 2333 ms |
| momreload | mr-chest-at-goals | tap  | 6x | 0 | 0 | 100 | 1737 / 1 | ok |
| momreload | mr-chest-show | hook moment:chest | 6x | 0 | 367 | 2767 |  / 2496 | ok |
| momreload | mr-chest-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-chest-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-chest-tab-goals | tap  | 6x | None | None | 0 | 1739 /  | ⚠ nothing changed on screen |
| momreload | mr-chest-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1926 /  | ok |
| momreload | mr-chest-tab-learn | tap  | 6x | 0 | 267 | 4400 | 2084 /  | ok |
| momreload | mr-chest-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-streak-at-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/learn","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-streak-at-goals.jpg) |
| momreload | mr-streak-at-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| momreload | mr-streak-show | hook moment:streak | 6x | 0 | 0 | 3733 |  /  | ⚠ blank 67 frames, first at +0 ms |
| momreload | mr-streak-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-streak-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-streak-tab-goals | tap  | 6x | None | None | 0 | 1739 /  | ok |
| momreload | mr-streak-tab-ranks | tap  | 6x | 467 | 467 | 467 | 2404 /  | ⚠ slow first reaction 467 ms |
| momreload | mr-streak-tab-learn | tap  | 6x | 0 | 0 | 0 | 2343 /  | ok |
| momreload | mr-streak-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-star-at-learn | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| momreload | mr-star-show | hook moment:star | 6x | 0 | 0 | 1900 |  /  | ok |
| momreload | mr-star-page-reloaded | check | | | | | | ok: reload armed 1; page mark after undefined (gone = the page reloaded); app alive |
| momreload | mr-star-gone-after-reload | check | | | | | | ok: after a reload mid-moment: over the bar [] |
| momreload | mr-star-tab-goals | tap  | 6x | 0 | 0 | 0 | 1284 /  | ok |
| momreload | mr-star-tab-ranks | tap  | 6x | None | None | 0 | 1867 /  | ok |
| momreload | mr-star-tab-learn | tap  | 6x | 0 | 0 | 0 | 2264 /  | ok |
| momreload | mr-star-tabs-answer | check | | | | | | ok: goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-goals | tap  | 6x | 0 | 0 | 0 | 1436 /  | ok |
| momreload | mr-chest-normal-show | hook moment:chest | 6x | 0 | 100 | 5600 | 3622 /  | ok |
| momreload | mr-chest-normal-taps | tap  | 6x | 0 | None | 5833 | 21757 /  | ok |
| momreload | mr-chest-normal-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT, Alhamdulillah | | | | | | ⚠ |
| momreload | mr-chest-normal-ends-in-6s | check | | | | | | ⚠ FAIL: no Continue/Alhamdulillah 6 s after the taps |
| momreload | mr-chest-normal-continue-btn | not found on screen: Continue | | | | | | ⚠ |
| momreload | mr-probe-tab-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/goals","html":"nbar","dialogs":[],"nav":"tabbar","at702":["path","path","rect","path","span.tab-av"],"w":360,"h":734,"cel":0,"body":"","bars":[{"cls":"tabbar","screen":"screen screen-me scr (bar-probe.txt, shots/probe-mr-probe-tab.jpg) |
| momreload | mr-probe-tab | tap  | 6x | 0 | 0 | 0 | 10955 /  | ok |
| momreload | mr-normal-tab-goals | tap  | 6x | None | None | 0 | 8216 /  | ⚠ nothing changed on screen |
| momreload | mr-normal-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1891 /  | ok |
| momreload | mr-normal-tab-learn | tap  | 6x | 0 | 0 | 0 | 1136 /  | ok |
| momreload | mr-normal-moment-closes | check | | | | | | ok: after a normal chest: over the bar []; goals:#/goals ranks:#/ranks learn:#/learn |
| momreload | mr-learn-after | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| reciterar | rn-ar-play | hook qa:play | 6x | 0 | 5233 | 5233 |  / 6251 | ⚠ slow switch 5233 ms |
| reciterar | rn-ar-slow-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| reciterar | rn-ar-go-away | route #/s/1/1 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| reciterar | rn-ar-more | tap  | 6x | 0 | 0 | 2467 |  / 843 | ok |
| reciterar | rn-ar-more-has-back-to-page | check | | | | | | ok: ⋯ sheet: لا 7:38 Q + 5/5 4 49 استماع احفظ = سا A 2 \ zi هم‎ البَقَرّةِ - 2:26 التكرار الآية 2 الجزع 1] العودة إلى لصفحة تُتلى 6 7:38 O شورة الفاتحة ٠‏ 1 Q + 5/5 6 49 استماع احفظ لعز الهم In — حم راتت = = © مبلاكت AS?‏ الديرت A أف |
| reciterar | rn-ar-more-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| reciterar | rn-ar-surah-back | tap  | 6x | 0 | None | 0 |  /  | ok |
| reciterar | rn-ar-surah-taps-back | check | | | | | | ok: tap on the surah name at 540,2008: #/s/1/1 -> #/s/2/30, listening-away true -> false |
| reciterar | rn-ar-picker | tap  | 6x | 0 | 0 | 5400 |  / 1688 | ok |
| reciterar | rn-ar-sheet-opens | check | | | | | | ok: 2 reciter names read after tapping the player's reciter line |
| reciterar | rn-ar-close | key KEYCODE_BACK | 6x | 0 | 333 | 333 |  /  | ok |
| reciterar | rn-ar-bar-surah | check | | | | | | ok: Arabic bar OCR (judge by the shots ocr-rn-ar-bar*):  |
| reciterar | rn-ar-names-arabic | check | | | | | | ok: no English reciter names or recording words in the Arabic sheet (29 Arabic words read) |
| reciterar | rn-search-english | check | | | | | | ok: English spellings -> Alafasy: مشاري راشد العفاسي; Sudais: عبد الرحمن السديس; Husary: محمود خليل الحصري |
| reciterar | rn-search-arabic | check | | | | | | ok: العفاسي -> مشاري راشد العفاسي |
| reciterar | rn-en-play | hook qa:play | 6x | 0 | 0 | 4033 |  / 5112 | ok |
| reciterar | rn-en-slow-continue | tap  | 6x | 0 | 0 | 367 |  /  | ok |
| reciterar | rn-en-go-away | route #/s/1/1 | 6x | 0 | 133 | 2167 |  / 672 | ok |
| reciterar | rn-en-more | tap  | 6x | 0 | 0 | 2300 |  / 803 | ok |
| reciterar | rn-en-more-has-back-to-page | check | | | | | | ok: ⋯ sheet: 7:57 O + Q 1. Al-Faatiha 6 5/5 ٠ 2 49 60 Recite Memorise Listen 49 TNS Aus - 2:8 Repeat © ) ) (Juz M Play a juz Back to the page being recited‏ للا (©) Make a reel of this ayah © Night listening F Report a problem 7:57 O |
| reciterar | rn-en-more-close | key KEYCODE_BACK | 6x | 0 | 367 | 600 |  /  | ok |
| reciterar | rn-en-surah-back | tap  | 6x | 0 | None | 0 |  /  | ok |
| reciterar | rn-en-surah-taps-back | check | | | | | | ok: tap on the surah name at 585,2007: #/s/1/1 -> #/s/2/6, listening-away true -> false |
| reciterar | rn-en-picker | tap  | 6x | 0 | 0 | 3333 |  / 957 | ok |
| reciterar | rn-en-sheet-opens | check | | | | | | ok: 4 reciter names read after tapping the player's reciter line |
| reciterar | rn-en-bar-surah | check | | | | | | ok: English bar OCR (judge by the shots ocr-rn-en-bar*): x 2:12 - AbdulB > < xX Al-Baqara > < 2:12 - AbdulB |
| reciterar | rn-en-names-english | check | | | | | | ok: English sheet: Mishary, Rashid, Alafasy, Murattal, Husary, Mujawwad, Muallim, AbdulBaset |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: 25 نقطة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 78px: 2:1 · AbdulBaset ▾
cut 78px: 2:10 · AbdulBaset ▾
cut 78px: 2:11 · AbdulBaset ▾
cut 78px: 2:12 · AbdulBaset ▾
cut 78px: 2:13 · AbdulBaset ▾
cut 78px: 2:14 · AbdulBaset ▾
cut 78px: 2:15 · AbdulBaset ▾
cut 78px: 2:16 · AbdulBaset ▾
cut 78px: 2:17 · AbdulBaset ▾
cut 78px: 2:18 · AbdulBaset ▾
cut 78px: 2:19 · AbdulBaset ▾
cut 78px: 2:2 · AbdulBaset ▾
cut 78px: 2:20 · AbdulBaset ▾
cut 78px: 2:3 · AbdulBaset ▾
cut 78px: 2:4 · AbdulBaset ▾
cut 78px: 2:5 · AbdulBaset ▾
cut 78px: 2:55 · عبد الباسط عبد الصمد ▾
cut 78px: 2:56 · عبد الباسط عبد الصمد ▾
cut 78px: 2:57 · عبد الباسط عبد الصمد ▾
cut 78px: 2:58 · عبد الباسط عبد الصمد ▾
cut 78px: 2:59 · عبد الباسط عبد الصمد ▾
cut 78px: 2:6 · AbdulBaset ▾
cut 78px: 2:60 · عبد الباسط عبد الصمد ▾
cut 78px: 2:61 · عبد الباسط عبد الصمد ▾
cut 78px: 2:62 · عبد الباسط عبد الصمد ▾
cut 78px: 2:63 · عبد الباسط عبد الصمد ▾
cut 78px: 2:64 · عبد الباسط عبد الصمد ▾
cut 78px: 2:65 · عبد الباسط عبد الصمد ▾
cut 78px: 2:66 · عبد الباسط عبد الصمد ▾
cut 78px: 2:67 · عبد الباسط عبد الصمد ▾
cut 78px: 2:68 · عبد الباسط عبد الصمد ▾
cut 78px: 2:69 · عبد الباسط عبد الصمد ▾
cut 78px: 2:7 · AbdulBaset ▾
cut 78px: 2:70 · عبد الباسط عبد الصمد ▾
cut 78px: 2:71 · عبد الباسط عبد الصمد ▾
cut 78px: 2:72 · عبد الباسط عبد الصمد ▾
cut 78px: 2:73 · عبد الباسط عبد الصمد ▾
cut 78px: 2:74 · عبد الباسط عبد الصمد ▾
cut 78px: 2:75 · عبد الباسط عبد الصمد ▾
cut 78px: 2:76 · عبد الباسط عبد الصمد ▾
cut 78px: 2:77 · عبد الباسط عبد الصمد ▾
cut 78px: 2:78 · عبد الباسط عبد الصمد ▾
cut 78px: 2:79 · عبد الباسط عبد الصمد ▾
cut 78px: 2:8 · AbdulBaset ▾
cut 78px: 2:80 · عبد الباسط عبد الصمد ▾
cut 78px: 2:9 · AbdulBaset ▾
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
moment page start: view=true scenes=1
stage page start: stage=false figures=0
stage page start: stage=true figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
