# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (6)

- **obnotes obnotes-ar-open**: blank 311 frames, first at +200 ms
- **obnotes obnotes-ar-shows**: FAIL, the Arabic reminders step is on screen (shot obnotes-ar)
- **obnotes obnotes-en-open**: blank 292 frames, first at +0 ms
- **obnotes obnotes-en-shows**: FAIL, REMIND ME and NOT NOW on screen
- **obnotes obnotes-en-yes**: slow switch 533 ms
- **obnotes obnotes-goes-on**: FAIL, after Allow the onboarding goes on to the next step

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| obnotes | obnotes-ar-open | launch  | 6x | 0 | 0 | 200 |  /  | ⚠ blank 311 frames, first at +200 ms |
| obnotes | obnotes-ar-shows | check | | | | | | ⚠ FAIL: the Arabic reminders step is on screen (shot obnotes-ar) |
| obnotes | obnotes-en-open | launch  | 6x | 0 | 0 | 0 |  /  | ⚠ blank 292 frames, first at +0 ms |
| obnotes | obnotes-en-shows | check | | | | | | ⚠ FAIL: REMIND ME and NOT NOW on screen |
| obnotes | obnotes-en-line | check | | | | | | ok: the line and the sample reminder are on screen |
| obnotes | obnotes-phone-prompt | check | | | | | | ok: after REMIND ME: mCurrentFocus=Window{af2cc0f u0 com.google.android.permissioncontroller/com.android.permissioncontroller.permission.ui.GrantPermissionsActivity} |
| obnotes | obnotes-en-yes | tap  | 6x | 0 | 533 | 1367 |  /  | ⚠ slow switch 533 ms |
| obnotes | obnotes-goes-on | check | | | | | | ⚠ FAIL: after Allow the onboarding goes on to the next step |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| console | console-no-screen-failed | check | | | | | | ok: no native screen failed |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
obnotes/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
obnotes/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 110px: 25 XP to pass Yusuf Abdullah-Rahman · about 3 pages
cut 110px: Yusuf Abdullah-Rahman
cut 85px: Khadija Bint Khuwaylid
moment page start: view=false scenes=0
stage page start: stage=false figures=0
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
