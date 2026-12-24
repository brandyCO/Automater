# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (24)

- **dlist dlist-en-fajr-locked**: nothing changed on screen
- **dlist dlist-en-fajr-locked**: FAIL, "Fajr" on screen (shot dlist-en-fajr-locked)
- **dlist dlist-en-fajr-ready**: nothing changed on screen
- **dlist dlist-en-fajr-ready**: FAIL, "Open" on screen (shot dlist-en-fajr-ready)
- **dlist dlist-en-widget-offer**: nothing changed on screen
- **dlist dlist-en-widget-offer**: FAIL, "sight" on screen (shot dlist-en-widget-offer)
- **dlist dlist-en-badge-sheet**: nothing changed on screen
- **dlist dlist-en-badge-sheet**: FAIL, "Share" on screen (shot dlist-en-badge-sheet)
- **dlist dlist-en-badge-card**: nothing changed on screen
- **dlist dlist-en-badge-card**: FAIL, "BADGE" on screen (shot dlist-en-badge-card)
- **dlist dlist-en-first-friend**: recording unreadable
- **dlist dlist-en-first-friend**: FAIL, "friends" on screen (shot dlist-en-first-friend)
- **dlist dlist-ar-fajr-locked**: nothing changed on screen
- **dlist dlist-ar-fajr-locked**: FAIL, "الفجر" on screen (shot dlist-ar-fajr-locked)
- **dlist dlist-ar-fajr-ready**: nothing changed on screen
- **dlist dlist-ar-fajr-ready**: FAIL, "افتحه" on screen (shot dlist-ar-fajr-ready)
- **dlist dlist-ar-widget-offer**: nothing changed on screen
- **dlist dlist-ar-widget-offer**: FAIL, "أمام" on screen (shot dlist-ar-widget-offer)
- **dlist dlist-ar-badge-sheet**: nothing changed on screen
- **dlist dlist-ar-badge-sheet**: FAIL, "شارك" on screen (shot dlist-ar-badge-sheet)
- **dlist dlist-ar-badge-card**: nothing changed on screen
- **dlist dlist-ar-badge-card**: FAIL, "وسام" on screen (shot dlist-ar-badge-card)
- **dlist dlist-ar-first-friend**: nothing changed on screen
- **dlist dlist-ar-first-friend**: FAIL, "صديقان" on screen (shot dlist-ar-first-friend)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| dlist | dlist-en-fajr-locked | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-en-fajr-locked | check | | | | | | ⚠ FAIL: "Fajr" on screen (shot dlist-en-fajr-locked) |
| dlist | dlist-en-fajr-ready | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-en-fajr-ready | check | | | | | | ⚠ FAIL: "Open" on screen (shot dlist-en-fajr-ready) |
| dlist | dlist-en-widget-offer | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-en-widget-offer | check | | | | | | ⚠ FAIL: "sight" on screen (shot dlist-en-widget-offer) |
| dlist | dlist-en-badge-sheet | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-en-badge-sheet | check | | | | | | ⚠ FAIL: "Share" on screen (shot dlist-en-badge-sheet) |
| dlist | dlist-en-badge-card | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-en-badge-card | check | | | | | | ⚠ FAIL: "BADGE" on screen (shot dlist-en-badge-card) |
| dlist | dlist-en-first-friend | hook  | 6x |  |  |  |  /  | ⚠ recording unreadable |
| dlist | dlist-en-first-friend | check | | | | | | ⚠ FAIL: "friends" on screen (shot dlist-en-first-friend) |
| dlist | dlist-ar-fajr-locked | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-fajr-locked | check | | | | | | ⚠ FAIL: "الفجر" on screen (shot dlist-ar-fajr-locked) |
| dlist | dlist-ar-fajr-ready | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-fajr-ready | check | | | | | | ⚠ FAIL: "افتحه" on screen (shot dlist-ar-fajr-ready) |
| dlist | dlist-ar-widget-offer | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-widget-offer | check | | | | | | ⚠ FAIL: "أمام" on screen (shot dlist-ar-widget-offer) |
| dlist | dlist-ar-badge-sheet | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-badge-sheet | check | | | | | | ⚠ FAIL: "شارك" on screen (shot dlist-ar-badge-sheet) |
| dlist | dlist-ar-badge-card | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-badge-card | check | | | | | | ⚠ FAIL: "وسام" on screen (shot dlist-ar-badge-card) |
| dlist | dlist-ar-first-friend | hook  | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| dlist | dlist-ar-first-friend | check | | | | | | ⚠ FAIL: "صديقان" on screen (shot dlist-ar-first-friend) |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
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
cut 184px: إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
