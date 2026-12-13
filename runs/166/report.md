# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (21)

- **welcome welcome-goals**: nothing changed on screen
- **welcome welcome-back**: blank 13 frames, first at +0 ms
- **offline offline-cold-start**: blank 213 frames, first at +0 ms
- **offline offline-tab-goals**: blank 24 frames, first at +7900 ms; slow first reaction 567 ms; slow switch 7833 ms
- **offline offline-tab-learn**: blank 16 frames, first at -100 ms; slow first reaction 433 ms
- **offline offline-tab-read**: slow first reaction 1600 ms
- **x12 x12-cold-start**: blank 201 frames, first at +0 ms
- **x12 x12-tab-goals**: blank 83 frames, first at +8867 ms; slow first reaction 8867 ms; slow switch 11633 ms
- **x12 x12-tab-me**: slow first reaction 833 ms
- **x12 x12-tab-read**: slow first reaction 2867 ms
- **lite lite-cold-start**: blank 118 frames, first at +0 ms
- **lite lite-tab-goals**: blank 86 frames, first at +2333 ms
- **lite lite-tab-read**: slow first reaction 1633 ms
- **lite lite-path**: slow switch 2400 ms
- **arabic ar-goals**: blank 30 frames, first at +0 ms
- **arabic ar-ranks**: blank 58 frames, first at +0 ms
- **arabic ar-news**: blank 8 frames, first at +3067 ms; dark flash at +3067 ms; slow switch 3067 ms
- **arabic ar-notifications**: blank 42 frames, first at +1400 ms; slow switch 1267 ms
- **arabic ar-read**: blank 16 frames, first at +300 ms; slow switch 1800 ms
- **arabic ar-room**: blank 6 frames, first at +0 ms
- **arabic ar-wardrobe**: blank 31 frames, first at +333 ms; slow switch 1567 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| welcome | welcome-goals | route #/goals | 6x | None | None | 0 | 1526 /  | ⚠ nothing changed on screen |
| welcome | welcome-clear-x-0 | tap  | 6x | 0 | 0 | 0 | 18131 / 7786 | ok |
| welcome | welcome-clear-later-1 | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| welcome | welcome-back | hook qa:welcome-back | 6x | 0 | 0 | 433 | 69382 / 1 | ⚠ blank 13 frames, first at +0 ms |
| welcome | welcome-shows | check | | | | | | ok: the welcome is up 8991 ms after the sign-in round began |
| welcome | welcome-ready-after-pull | check | | | | | | ok: first pull done at 15668 ms; the push (8 s) started at 23455 ms (pull 2 x 3 s) |
| welcome | welcome-continue-dead-while-waiting | check | | | | | | ok: Continue was not lit while the pull ran |
| welcome | welcome-waiting-says-so | check | | | | | | ok: while the pull ran: "Bringing your progress" shown |
| welcome | welcome-continue-unlocked | check | | | | | | ok: after the pull: Continue lit |
| welcome | welcome-continue | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| welcome | welcome-continue-closes | check | | | | | | ok: Continue after the pull closes the welcome |
| offline | offline-cold-start | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 213 frames, first at +0 ms |
| offline | offline-tab-goals | tap  | 6x | 567 | 7833 | 4967 | 1879 / 906 | ⚠ blank 24 frames, first at +7900 ms; slow first reaction 567 ms; slow switch 7833 ms |
| offline | offline-tab-learn | tap  | 6x | 433 | 433 | 433 | 2222 / 1 | ⚠ blank 16 frames, first at -100 ms; slow first reaction 433 ms |
| offline | offline-tab-ranks | tap  | 6x | None | None | 0 | 2007 / 109 | ok |
| offline | offline-tab-me | tap  | 6x | 100 | None | 100 | 1634 / 1 | ok |
| offline | offline-tab-read | tap  | 6x | 1600 | None | 1767 |  / 1078 | ⚠ slow first reaction 1600 ms |
| offline | offline-news | route #/news | 6x | 0 | None | 1133 | 871 / 556 | ok |
| offline | offline-shop | hook sheet:shop | 6x | 0 | 433 | 800 | 2432 / 1043 | ok |
| offline | offline-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 400 |  /  | ok |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 0 |  /  | ⚠ blank 201 frames, first at +0 ms |
| x12 | x12-tab-goals | tap  | 12x | 8867 | 11633 | 0 | 6403 / 4319 | ⚠ blank 83 frames, first at +8867 ms; slow first reaction 8867 ms; slow switch 11633 ms |
| x12 | x12-tab-learn | tap  | 12x | None | None | 0 | 1613 / 1 | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 | 2309 / 1 | ok |
| x12 | x12-tab-me | tap  | 12x | 833 | None | 1067 | 1248 / 1 | ⚠ slow first reaction 833 ms |
| x12 | x12-tab-read | tap  | 12x | 2867 | None | 3067 |  / 771 | ⚠ slow first reaction 2867 ms |
| x12 | x12-shop | hook sheet:shop | 12x | 0 | 0 | 400 | 3846 / 2888 | ok |
| x12 | x12-shop-back | tap  | 12x | 0 | 0 | 0 |  /  | ok |
| lite | lite-cold-start | launch  | 6x | 0 | 0 | 5933 |  /  | ⚠ blank 118 frames, first at +0 ms |
| lite | lite-tab-goals | tap  | 6x | 0 | 100 | 5600 | 3797 / 3561 | ⚠ blank 86 frames, first at +2333 ms |
| lite | lite-tab-learn | tap  | 6x | None | None | 0 | 1825 / 1 | ok |
| lite | lite-tab-ranks | tap  | 6x | None | None | 0 | 3583 / 1 | ok |
| lite | lite-tab-me | tap  | 6x | 0 | 0 | 1233 | 2019 / 1 | ok |
| lite | lite-tab-read | tap  | 6x | 1633 | None | 1700 |  / 542 | ⚠ slow first reaction 1633 ms |
| lite | lite-path | tap  | 6x | 0 | 2400 | 2400 | 1301 / 146 | ⚠ slow switch 2400 ms |
| lite | lite-path-scroll | swipe  | 6x | 0 | None | 5300 |  /  | ok |
| lite | lite-chest | hook moment:chest | 6x | 0 | 0 | 1500 |  / 2155 | ok |
| lite | lite-chest-tap | tap  | 6x | 0 | None | 2567 |  /  | ok |
| arabic | ar-goals | route #/goals | 6x | 0 | None | 0 |  /  | ⚠ blank 30 frames, first at +0 ms |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 0 | 44350 / 1 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 1933 | 23993 / 1 | ⚠ blank 58 frames, first at +0 ms |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 | 1159 /  | ok |
| arabic | ar-news | route #/news | 6x | 0 | 3067 | 4000 | 2504 / 1030 | ⚠ blank 8 frames, first at +3067 ms; dark flash at +3067 ms; slow switch 3067 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 1267 | 3533 | 3395 / 3114 | ⚠ blank 42 frames, first at +1400 ms; slow switch 1267 ms |
| arabic | ar-read | route #/s/2 | 6x | 0 | 1800 | 833 |  / 4084 | ⚠ blank 16 frames, first at +300 ms; slow switch 1800 ms |
| arabic | ar-room | route #/me/room | 6x | 0 | None | 0 | 1120 / 752 | ⚠ blank 6 frames, first at +0 ms |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 1567 | 1567 | 1255 / 503 | ⚠ blank 31 frames, first at +333 ms; slow switch 1567 ms |
| arabic | ar-shop | hook sheet:shop | 6x | 0 | 100 | 700 | 2235 / 1146 | ok |
| arabic | ar-note | hook qa:toast | 6x | 0 | 100 | 1500 |  /  | ok |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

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
cut 110px: 25 خبرة لتتجاوز Yusuf Abdullah-Rahman · نحو 3 صفحات
cut 110px: Yusuf Abdullah-Rahman
cut 136px: Fatima Az-Zahra
cut 184px: The Forty Hadith of An-Nawawi · Part 1
cut 196px: Three quick choices, and you will see when you can hold it by heart.
cut 196px: ثلاثة اختيارات سريعة، وسترى متى تحفظه عن ظهر قلب.
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (6 in dumpsys vibrator_manager)

```
createTime: 12-13 20:17:49.511, startTime: 12-13 20:17:49.518, endTime: 12-13 20:17:49.670, durationMs: 160, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:19:33.837, startTime: 12-13 20:19:33.839, endTime: 12-13 20:19:33.942, durationMs: 106, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:23:04.785, startTime: 12-13 20:23:04.824, endTime: 12-13 20:23:04.928, durationMs: 143, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:28:35.001, startTime: 12-13 20:28:35.002, endTime: 12-13 20:28:35.103, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:31:23.702, startTime: 12-13 20:31:23.704, endTime: 12-13 20:31:23.814, durationMs: 111, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=TEXTURE_TICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-13 20:31:24.084, startTime: 12-13 20:31:24.085, endTime: 12-13 20:31:24.194, durationMs: 109, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
