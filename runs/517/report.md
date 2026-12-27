# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (19)

- **me me-open**: blank 98 frames, first at +2600 ms; slow switch 5867 ms
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-route**: blank 25 frames, first at +0 ms
- **me me-open-w**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-route**: blank 13 frames, first at +0 ms
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-back-button**: nothing changed on screen
- **shop shop-back-key**: recording unreadable
- **costumes cs-collection**: blank 23 frames, first at +0 ms; slow switch 867 ms
- **costumes cs-stage-back**: slow switch 600 ms
- **costumes cs-back-leaves-stage**: FAIL, after back: #/me/costume
- **suitmoments sm-day7-file**: FAIL, day7: null
- **suitmoments sm-goals-landed**: FAIL, tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off" (bar-probe.txt, shots/probe-sm-goals.jpg)
- **suitmoments sm-day7**: blank 34 frames, first at +5700 ms; slow switch 5700 ms
- **suitmoments sm-day7-film**: FAIL, Day 7 fell back to today's scene
- **suitmoments sm-lesson**: nothing changed on screen
- **suitmoments sm-complete-continue**: FAIL, no Continue on the end page

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| me | me-open | tap  | 6x | 0 | 5867 | 5867 | 5624 / 3724 | ⚠ blank 98 frames, first at +2600 ms; slow switch 5867 ms |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 6x | 0 | None | 0 | 1399 / 486 | ⚠ blank 25 frames, first at +0 ms |
| me | me-room-back | key KEYCODE_BACK | 6x | 0 | None | 0 | 658 / 169 | ok |
| me | me-open-w | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 6x | 0 | 433 | 767 | 1937 / 1350 | ⚠ blank 13 frames, first at +0 ms |
| me | me-wardrobe-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 882 / 207 | ok |
| shop | me-open-2 | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 6x | 0 | 0 | 3867 | 2283 / 1087 | ok |
| shop | shop-scroll | swipe  | 6x | 0 | 0 | 5067 |  /  | ok |
| shop | shop-back-button | tap  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open-again | hook sheet:shop | 6x | 0 | 0 | 100 | 382 / 191 | ok |
| shop | shop-back-key | key KEYCODE_BACK | 6x |  |  |  |  /  | ⚠ recording unreadable |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| costumes | cs-collection | route #/me/costumes | 6x | 0 | 867 | 1467 | 1143 / 688 | ⚠ blank 23 frames, first at +0 ms; slow switch 867 ms |
| costumes | cs-stage | route #/me/costume | 6x | 0 | 0 | 4367 | 1273 / 609 | ok |
| costumes | cs-stage-back | key KEYCODE_BACK | 6x | 0 | 600 | 5567 |  /  | ⚠ slow switch 600 ms |
| costumes | cs-back-leaves-stage | check | | | | | | ⚠ FAIL: after back: #/me/costume |
| costumes | cs-no-crash | check | | | | | | ok: FATAL lines 0 -> 0 |
| suitmoments | sm-complete-file | check | | | | | | ok: complete: /data/user/0/com.brandyco.ayahstudio/cache/moments/complete4-198012e.suit |
| suitmoments | sm-day7-file | check | | | | | | ⚠ FAIL: day7: null |
| suitmoments | sm-goals-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page {"hash":"#/s/1/1","html":"nbar","dialogs":[],"nav":"tabbar","at702":["section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off","section.done-card.show.cel-off" (bar-probe.txt, shots/probe-sm-goals.jpg) |
| suitmoments | sm-goals | tap  | 6x | 0 | 0 | 0 |  / 9371 | ok |
| suitmoments | sm-day7 | hook moment:streak7 | 6x | 0 | 5700 | 5700 |  / 3340 | ⚠ blank 34 frames, first at +5700 ms; slow switch 5700 ms |
| suitmoments | sm-day7-film | check | | | | | | ⚠ FAIL: Day 7 fell back to today's scene |
| suitmoments | sm-day7-continue | check | | | | | | ok: Continue under the film |
| suitmoments | sm-day7-close | tap  | 6x | 0 | 367 | 367 |  /  | ok |
| suitmoments | sm-day7-skip-shows-buttons | check | | | | | | ok: a tap mid-film shows Continue at once |
| suitmoments | sm-day7-close2 | tap  | 6x | 0 | 0 | 100 |  /  | ok |
| suitmoments | sm-lesson | route #/learn/c/arbain/h1/0 | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| suitmoments | sm-lesson-run | check | | | | | | ok: the lesson runs |
| suitmoments | sm-complete-continue | check | | | | | | ⚠ FAIL: no Continue on the end page |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/shop-back-key: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
costumes/shop-back-key: [error] Object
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
