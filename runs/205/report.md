# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (2)

- **shop me-open-2-landed**: FAIL, tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-me-open-2.jpg)
- **shop me-open-2**: blank 64 frames, first at +3567 ms; slow switch 5700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| shop | me-open-2-landed | check | | | | | | ⚠ FAIL: tab tap landed elsewhere; page undefined (bar-probe.txt, shots/probe-me-open-2.jpg) |
| shop | me-open-2 | tap  | 6x | 0 | 5700 | 5700 | 3667 / 2762 | ⚠ blank 64 frames, first at +3567 ms; slow switch 5700 ms |
