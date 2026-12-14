# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (5)

- **devbadge db-me-top**: nothing changed on screen
- **devbadge db-goals**: blank 3 frames, first at -100 ms
- **devbadge db-settings**: blank 10 frames, first at +0 ms
- **devbadge db-page**: blank 7 frames, first at +1133 ms; slow switch 1367 ms
- **devbadge db-state-kept**: FAIL, member state after the screens: {"on":false,"plan":null,"until":0,"trial":false,"renews":false,"member":false,"via":null,"at":1797248783089}

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| devbadge | db-me-before | tap  | 6x | 0 | 467 | 4533 | 1283 / 243 | ok |
| devbadge | db-member | hook  | 6x | 0 | None | 0 | 3382 /  | ok |
| devbadge | db-me-top | route #/me | 6x | 300 | None | 0 |  /  | ⚠ nothing changed on screen |
| devbadge | db-goals | tap  | 6x | 0 | 0 | 233 | 1461 / 1 | ⚠ blank 3 frames, first at -100 ms |
| devbadge | db-settings | route #/me/settings | 6x | 0 | 0 | 600 | 1226 / 722 | ⚠ blank 10 frames, first at +0 ms |
| devbadge | db-page | route #/me/devoted | 6x | 0 | 1367 | 2133 | 1817 / 1198 | ⚠ blank 7 frames, first at +1133 ms; slow switch 1367 ms |
| devbadge | db-state-kept | check | | | | | | ⚠ FAIL: member state after the screens: {"on":false,"plan":null,"until":0,"trial":false,"renews":false,"member":false,"via":null,"at":1797248783089} |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
devbadge/db-page: [error] Object

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 46px: Jumada al-Akhirah
cut 46px: Rabi’ al-Awwal
cut 85px: Khadija Bint Khuwaylid
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
