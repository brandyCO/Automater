# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (27)

- **cold cold-start-1**: blank 179 frames, first at +0 ms
- **cold cold-start-2**: blank 160 frames, first at +0 ms
- **cold cold-tab-goals**: slow switch 2100 ms
- **cold cold-tab-read**: slow first reaction 1067 ms
- **cold warm-tab-goals**: slow switch 2067 ms
- **cold warm-tab-read**: slow first reaction 900 ms
- **back back-goals**: blank 9 frames, first at +1900 ms; slow switch 2200 ms
- **back back-sheet-open**: slow switch 1133 ms
- back back-tasbih-open: could not find ['Count', 'COUNT'] on screen
- **back back-pushed-from**: nothing changed on screen
- **back back-pushed-open**: blank 21 frames, first at +0 ms; dark flash at +0 ms
- **back back-from-me-open**: slow switch 1933 ms
- **back back-from-me**: blank 7 frames, first at +0 ms
- **back back-from-learn-open**: slow switch 2033 ms
- **back back-from-goals-open**: slow switch 2333 ms
- **back back-from-goals**: blank 9 frames, first at +0 ms
- **back back-switch-goals**: slow switch 2233 ms
- **back back-home-says-again**: FAIL, "Press back again to exit" after the first back
- **costumes cs-collection**: blank 48 frames, first at +8400 ms; slow switch 10000 ms
- **costumes cs-stage**: blank 15 frames, first at +1100 ms
- **costumes cs-stage-back**: blank 9 frames, first at +2500 ms; slow switch 2500 ms
- **suitmoments sm-day7-file**: FAIL, day7: null
- **suitmoments sm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel (bar-probe.txt, shots/probe-sm-goals.jpg)
- **suitmoments sm-day7**: blank 41 frames, first at +4167 ms; slow switch 4167 ms
- **suitmoments sm-lesson**: nothing changed on screen
- **suitmoments sm-complete-continue**: FAIL, no Continue on the end page
- **budget budget-start-first-screen**: FAIL, 4487 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 6x | 0 | 0 | 5967 |  /  | ⚠ blank 179 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 6x | 0 | 0 | 5733 |  /  | ⚠ blank 160 frames, first at +0 ms |
| cold | cold-tab-goals | tap  | 6x | 0 | 2100 | 2700 | 983 / 198 | ⚠ slow switch 2100 ms |
| cold | cold-tab-learn | tap  | 6x | 0 | 0 | 0 | 2240 / 61 | ok |
| cold | cold-tab-ranks | tap  | 6x | 0 | 0 | 0 | 1525 / 42 | ok |
| cold | cold-tab-me | tap  | 6x | 0 | 0 | 0 | 2841 / 1 | ok |
| cold | cold-tab-read | tap  | 6x | 1067 | None | 1200 |  / 248 | ⚠ slow first reaction 1067 ms |
| cold | warm-tab-goals | tap  | 6x | 0 | 2067 | 2333 | 844 / 50 | ⚠ slow switch 2067 ms |
| cold | warm-tab-learn | tap  | 6x | 0 | 0 | 0 | 2333 / 74 | ok |
| cold | warm-tab-ranks | tap  | 6x | None | None | 0 | 1725 / 1 | ok |
| cold | warm-tab-me | tap  | 6x | 0 | 0 | 567 | 1685 / 1 | ok |
| cold | warm-tab-read | tap  | 6x | 900 | None | 1067 |  / 1103 | ⚠ slow first reaction 900 ms |
| back | back-goals | tap  | 6x | 0 | 2200 | 2200 | 927 / 139 | ⚠ blank 9 frames, first at +1900 ms; slow switch 2200 ms |
| back | back-sheet-open | hook sheet:duel | 6x | 0 | 1133 | 1267 | 2308 / 753 | ⚠ slow switch 1133 ms |
| back | back-sheet-close | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2875 /  | ok |
| back | back-sheet | check | | | | | | ok: Goals -> duel sheet -> back -> #/goals |
| back | back-tasbih-open | not found on screen: Count, COUNT | | | | | | ⚠ |
| back | back-pushed-from | tap  | 6x | None | None | 0 | 6893 /  | ⚠ nothing changed on screen |
| back | back-pushed-open | route #/me/streak | 6x | 0 | 0 | 1867 | 2061 / 1196 | ⚠ blank 21 frames, first at +0 ms; dark flash at +0 ms |
| back | back-pushed-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2147 / 224 | ok |
| back | back-pushed | check | | | | | | ok: Me -> streak screen -> back -> #/goals |
| back | back-from-ranks-open | tap  | 6x | 0 | 0 | 0 | 2181 / 65 | ok |
| back | back-from-ranks | key KEYCODE_BACK | 6x | 0 | 0 | 933 |  / 464 | ok |
| back | back-from-ranks-home | check | | | | | | ok: ranks + back -> #/s/1/1 (expected the home tab) |
| back | back-from-me-open | tap  | 6x | 0 | 1933 | 2767 | 1076 / 72 | ⚠ slow switch 1933 ms |
| back | back-from-me | key KEYCODE_BACK | 6x | 0 | 0 | 1400 |  / 645 | ⚠ blank 7 frames, first at +0 ms |
| back | back-from-me-home | check | | | | | | ok: me + back -> #/s/1/1 (expected the home tab) |
| back | back-from-learn-open | tap  | 6x | 0 | 2033 | 2167 | 840 / 167 | ⚠ slow switch 2033 ms |
| back | back-from-learn | key KEYCODE_BACK | 6x | 0 | 0 | 867 |  / 442 | ok |
| back | back-from-learn-home | check | | | | | | ok: learn + back -> #/s/1/1 (expected the home tab) |
| back | back-from-goals-open | tap  | 6x | 0 | 2333 | 2333 | 977 / 107 | ⚠ slow switch 2333 ms |
| back | back-from-goals | key KEYCODE_BACK | 6x | 0 | 0 | 1300 |  / 98 | ⚠ blank 9 frames, first at +0 ms |
| back | back-from-goals-home | check | | | | | | ok: goals + back -> #/s/1/1 (expected the home tab) |
| back | back-switch-goals | tap  | 6x | 0 | 2233 | 2300 | 815 / 53 | ⚠ slow switch 2233 ms |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 1835 / 116 | ok |
| back | back-switch-me | tap  | 6x | 0 | 0 | 633 | 1865 / 1 | ok |
| back | back-switch-learn | tap  | 6x | 0 | 0 | 0 | 1382 / 1 | ok |
| back | back-switch-ranks | tap  | 6x | None | None | 0 | 2014 / 91 | ok |
| back | back-after-switches | key KEYCODE_BACK | 6x | 0 | 0 | 867 |  / 193 | ok |
| back | back-no-walk-through-tabs | check | | | | | | ok: 5 tab switches + back -> #/s/1/1 |
| back | back-home-first-stays | check | | | | | | ok: home + 1 back -> focus mCurrentFocus=Window{25bef00 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} (one back must never leave) |
| back | back-home-says-again | check | | | | | | ⚠ FAIL: "Press back again to exit" after the first back |
| back | back-home-second-leaves | check | | | | | | ok: home + back + back -> focus mCurrentFocus=Window{b0585a7 u0 com.google.android.apps.nexuslauncher/com.google.android.apps.nexuslauncher.NexusLauncherActivity} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-collection | route #/me/costumes | 6x | 0 | 10000 | 5600 | 4534 / 2902 | ⚠ blank 48 frames, first at +8400 ms; slow switch 10000 ms |
| costumes | cs-stage | route #/me/costume | 6x | 0 | 0 | 5300 | 3443 / 383 | ⚠ blank 15 frames, first at +1100 ms |
| costumes | cs-stage-back | key KEYCODE_BACK | 6x | 0 | 2500 | 2900 | 1475 / 402 | ⚠ blank 9 frames, first at +2500 ms; slow switch 2500 ms |
| costumes | cs-back-leaves-stage | check | | | | | | ok: after back: #/me/costumes |
| costumes | cs-no-crash | check | | | | | | ok: FATAL lines 0 -> 0 |
| suitmoments | sm-complete-file | check | | | | | | ok: complete: /data/user/0/com.brandyco.ayahstudio/cache/moments/complete4-ithsye.suit |
| suitmoments | sm-day7-file | check | | | | | | ⚠ FAIL: day7: null |
| suitmoments | sm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"calm nbar","dialogs":[],"nav":"tabbar","at702":["section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel (bar-probe.txt, shots/probe-sm-goals.jpg) |
| suitmoments | sm-goals | tap  | 6x | 0 | 0 | 167 |  / 9265 | ok |
| suitmoments | sm-day7 | hook moment:streak7 | 6x | 0 | 4167 | 5633 |  / 2848 | ⚠ blank 41 frames, first at +4167 ms; slow switch 4167 ms |
| suitmoments | sm-day7-film | check | | | | | | ok: the Day 7 film played |
| suitmoments | sm-day7-continue | check | | | | | | ok: Continue under the film |
| suitmoments | sm-day7-close | tap  | 6x | 0 | 0 | 233 |  /  | ok |
| suitmoments | sm-day7-skip-shows-buttons | check | | | | | | ok: a tap mid-film shows Continue at once |
| suitmoments | sm-day7-close2 | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| suitmoments | sm-lesson | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| suitmoments | sm-lesson-run | check | | | | | | ok: the lesson runs |
| suitmoments | sm-complete-continue | check | | | | | | ⚠ FAIL: no Continue on the end page |
| budget | budget-start-first-screen | check | | | | | | ⚠ FAIL: 4487 ms vs baseline 3748 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-learn | check | | | | | | ok: 61 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-ranks | check | | | | | | ok: 42 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-cold-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-goals | check | | | | | | ok: 50 ms vs baseline 154 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-learn | check | | | | | | ok: 74 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-ranks | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |
| budget | budget-screen-warm-tab-me | check | | | | | | ok: 1 ms vs baseline 80 (run 134 on 730dbe6a (the build Marwan has) for screens with the 12 Dec tab clock (from the tap command's return); start:first-screen and fps:lesson from runs 127/128 on 474d607d, fps:moments from run 126. Read is left out: its show call is the reader bars, not the page. fps:lesson = answer steps with >25 frames (run 128: 5.5).) |

## errors.txt

```
costumes/cs-collection: [error] Object
suitmoments/cs-stage-back: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 100px: Ayah of the day
cut 112px: Yusuf Abdullah-Rahman
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
