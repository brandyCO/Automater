# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **goals goals-top-read**: nothing changed on screen
- **goals goals-read-back-to-goals**: FAIL, read + back -> LEFT THE APP
- **goals goals-top-go**: blank 51 frames, first at +0 ms; slow switch 2333 ms
- **goals goals-go**: blank 32 frames, first at +0 ms; dark flash at +0 ms
- **insets in-tab-goals**: slow switch 1267 ms
- **insets in-tab-me**: slow first reaction 367 ms
- **insets in-tab-read**: slow first reaction 1067 ms
- **insets in-news**: blank 21 frames, first at +1633 ms; slow switch 1633 ms
- **insets in-news-back**: blank 15 frames, first at +433 ms
- **insets in-notifications**: blank 47 frames, first at +133 ms
- **insets in-notifications-back**: blank 12 frames, first at +567 ms; slow switch 2133 ms
- **insets in-room**: blank 23 frames, first at +333 ms
- **insets in-room-back**: blank 29 frames, first at +0 ms
- **insets in-hadiths**: blank 19 frames, first at +133 ms; slow switch 767 ms
- **insets in-lesson**: blank 220 frames, first at +667 ms
- **insets in-streak**: blank 88 frames, first at +0 ms
- insets in-streak-close: could not find ['Continue'] on screen
- **insets in-medal**: slow switch 1567 ms
- insets in-medal-close: could not find ['Continue'] on screen
- **insets in-chest-taps**: slow first reaction 2967 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| goals | goals-open | tap  | 6x | 0 | 0 | 0 | 7048 /  | ok |
| goals | goals-top-read | route #/goals | 6x | None | None | 0 | 4459 /  | ⚠ nothing changed on screen |
| goals | goals-read-pop0-later | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| goals | goals-read | tap  | 6x | 0 | 0 | 1667 |  / 1330 | ok |
| goals | goals-read-goes | check | | | | | | ok: read: #/goals -> #/s/1/1 [NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update NativeUi.update ] |
| goals | goals-read-back | key KEYCODE_BACK | 6x | 0 | 0 | 500 |  /  | ok |
| goals | goals-read-back-to-goals | check | | | | | | ⚠ FAIL: read + back -> LEFT THE APP |
| goals | goals-top-go | route #/goals | 6x | 0 | 2333 | 2567 | 2511 / 1599 | ⚠ blank 51 frames, first at +0 ms; slow switch 2333 ms |
| goals | goals-go | tap  | 6x | 0 | 0 | 2067 | 3025 / 2494 | ⚠ blank 32 frames, first at +0 ms; dark flash at +0 ms |
| goals | goals-go-goes | check | | | | | | ok: go: #/goals -> #/learn/1 [NativeUi.update LocalNotifications.cancel NativeUi.update LocalNotifications.checkPermissions LocalNotifications.schedule NativeUi.update Shell.freeze NativeUi.] |
| goals | goals-go-back | key KEYCODE_BACK | 6x | 0 | None | 200 |  /  | ok |
| goals | goals-go-back2 | key KEYCODE_BACK | 6x | 0 | 500 | 1567 | 637 / 280 | ok |
| goals | goals-go-back-to-goals | check | | | | | | ok: go + back -> #/goals |
| insets | in-tab-goals | tap  | 6x | 0 | 1267 | 2633 | 4417 / 3084 | ⚠ slow switch 1267 ms |
| insets | in-tab-learn | tap  | 6x | 0 | None | 0 | 3566 / 1360 | ok |
| insets | in-tab-ranks | tap  | 6x | 0 | None | 433 | 2963 / 1953 | ok |
| insets | in-tab-me | tap  | 6x | 367 | None | 633 | 1429 / 1078 | ⚠ slow first reaction 367 ms |
| insets | in-tab-read | tap  | 6x | 1067 | None | 1167 |  /  | ⚠ slow first reaction 1067 ms |
| insets | in-read-bars | tap  | 6x | 0 | 467 | 267 |  /  | ok |
| insets | in-rival | hook sheet:duel | 6x | 0 | 100 | 1733 | 1828 / 300 | ok |
| insets | in-rival-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 1466 /  | ok |
| insets | in-shop | hook sheet:shop | 6x | 0 | 0 | 2200 | 2094 / 1176 | ok |
| insets | in-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 2840 /  | ok |
| insets | in-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 67 |  / 177 | ok |
| insets | in-calendar-back | key KEYCODE_BACK | 6x | 0 | 0 | 0 |  /  | ok |
| insets | in-news | route #/news | 6x | 0 | 1633 | 3200 | 1889 / 809 | ⚠ blank 21 frames, first at +1633 ms; slow switch 1633 ms |
| insets | in-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 1633 |  / 637 | ⚠ blank 15 frames, first at +433 ms |
| insets | in-notifications | route #/notifications | 6x | 0 | None | 2333 | 1755 / 1589 | ⚠ blank 47 frames, first at +133 ms |
| insets | in-notifications-back | key KEYCODE_BACK | 6x | 0 | 2133 | 2233 |  / 1077 | ⚠ blank 12 frames, first at +567 ms; slow switch 2133 ms |
| insets | in-room | route #/me/room | 6x | 0 | None | 333 | 853 / 141 | ⚠ blank 23 frames, first at +333 ms |
| insets | in-room-back | key KEYCODE_BACK | 6x | 0 | None | 2067 |  / 482 | ⚠ blank 29 frames, first at +0 ms |
| insets | in-hadiths | route #/hadith | 6x | 0 | 767 | 1267 | 592 / 171 | ⚠ blank 19 frames, first at +133 ms; slow switch 767 ms |
| insets | in-hadiths-back | key KEYCODE_BACK | 6x | 0 | 200 | 1800 |  / 359 | ok |
| insets | in-toast | hook qa:toast | 6x | 0 | None | 233 |  /  | ok |
| insets | in-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 667 |  / 346 | ⚠ blank 220 frames, first at +667 ms |
| insets | in-lesson-quit | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 637 / 238 | ok |
| insets | in-lesson-end-route | route #/goals | 6x | 0 | 0 | 0 | 1095 / 713 | ok |
| insets | in-streak | hook moment:streak | 6x | 0 | 0 | 4400 | 6996 / 3658 | ⚠ blank 88 frames, first at +0 ms |
| insets | in-streak-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-medal | hook moment:medal | 6x | 0 | 1567 | 5967 | 8504 / 2388 | ⚠ slow switch 1567 ms |
| insets | in-medal-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-chest-show | hook moment:chest | 6x | 0 | 0 | 5733 | 7499 / 2814 | ok |
| insets | in-chest-taps | tap  | 6x | 2967 | None | 5833 | 26128 /  | ⚠ slow first reaction 2967 ms |
| insets | in-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 2778 /  | ok |

## errors.txt

```
goals/goals-read-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
goals/goals-read-back: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (4 in dumpsys vibrator_manager)

```
createTime: 12-08 04:56:18.986, startTime: 12-08 04:56:18.999, endTime: 12-08 04:56:19.144, durationMs: 158, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 04:59:05.342, startTime: 12-08 04:59:05.344, endTime: 12-08 04:59:05.579, durationMs: 236, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 05:05:45.248, startTime: 12-08 05:05:45.249, endTime: 12-08 05:05:45.476, durationMs: 228, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
createTime: 12-08 05:07:39.048, startTime: 12-08 05:07:39.048, endTime: 12-08 05:07:39.149, durationMs: 101, status: finished, effect: Mono{mEffect=Composed{segments=[Prebaked{effect=CLICK, strength=MEDIUM, fallback=true}], repeat=-1}}, originalEffect: null, scale: 0.00, attrs: VibrationAttributes: Usage=TOUCH Audio Usage= USAGE_UNKNOWN Flags=0, uid: 10174, displayId: 0, opPkg: com.brandyco.ayahstudio, reason: null
```
