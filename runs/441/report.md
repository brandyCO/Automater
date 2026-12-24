# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (3)

- **devsale ds-goals**: slow switch 1833 ms
- **devsale ds-support**: blank 17 frames, first at +233 ms; slow switch 800 ms
- **devsale ds-support-not-open**: FAIL, ("Not open yet" not read)

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |
| devsale | ds-goals | tap  | 6x | 0 | 1833 | 2500 | 598 / 108 | ⚠ slow switch 1833 ms |
| devsale | ds-pass-card-shows | check | | | | | | ok: card found |
| devsale | ds-pass-free-line | check | | | | | | ok: The free gifts are yours. Day 7's outfit comes with Devoted. This week's rival Duelendsiniday » 8 (6) @  |
| devsale | ds-pass-day7-devoted | check | | | | | | ok: a Devoted tag read on the card (Day 7) |
| devsale | ds-take-day3 | tap  | 6x | 0 | 0 | 667 | 2026 /  | ok |
| devsale | ds-support | route #/me/support | 6x | 0 | 800 | 1067 | 1597 / 646 | ⚠ blank 17 frames, first at +233 ms; slow switch 800 ms |
| devsale | ds-support-not-open | check | | | | | | ⚠ FAIL: ("Not open yet" not read) |
| devsale | ds-thanks | run  | 6x | 0 | None | 4400 | 14679 /  | ok |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devsale/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devsale/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devsale/ds-support: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 160px: Du'a through the day
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
