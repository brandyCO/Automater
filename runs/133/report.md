# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (20)

- **insets in-tab-read**: slow first reaction 2267 ms
- **insets in-rival**: slow switch 1267 ms
- **insets in-rival-back**: slow switch 6000 ms
- **insets in-shop**: slow switch 2633 ms
- **insets in-news**: blank 14 frames, first at +1033 ms
- **insets in-news-back**: blank 13 frames, first at +467 ms
- **insets in-notifications**: blank 77 frames, first at +767 ms
- **insets in-notifications-back**: blank 12 frames, first at +433 ms; slow switch 3000 ms
- **insets in-room**: blank 38 frames, first at +300 ms
- **insets in-room-back**: blank 24 frames, first at +0 ms
- **insets in-hadiths**: slow switch 933 ms
- **insets in-lesson**: blank 235 frames, first at +733 ms
- **insets in-streak**: blank 71 frames, first at +0 ms
- insets in-medal-close: could not find ['Continue'] on screen
- **insets in-chest-show**: slow switch 7033 ms
- **fresh fresh-launch**: blank 322 frames, first at +267 ms
- **fontscale fs13-goals**: blank 18 frames, first at +0 ms
- **fontscale fs13-learn**: slow first reaction 2767 ms
- **fontscale fs13-me**: slow switch 2933 ms
- **fontscale fs13-lesson-open**: blank 135 frames, first at +700 ms; slow switch 700 ms

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| insets | in-tab-goals | tap  | 6x | 0 | 0 | 0 |  /  | ok |
| insets | in-tab-learn | tap  | 6x | 0 | 133 | 1500 | 3900 / 2702 | ok |
| insets | in-tab-ranks | tap  | 6x | 0 | 0 | 567 | 2352 / 1418 | ok |
| insets | in-tab-me | tap  | 6x | 0 | 0 | 1033 | 2607 / 1849 | ok |
| insets | in-tab-read | tap  | 6x | 2267 | None | 2400 |  /  | ⚠ slow first reaction 2267 ms |
| insets | in-read-bars | tap  | 6x | 0 | 333 | 133 |  /  | ok |
| insets | in-rival | hook sheet:duel | 6x | 0 | 1267 | 2967 | 1930 / 632 | ⚠ slow switch 1267 ms |
| insets | in-rival-back | key KEYCODE_BACK | 6x | 0 | 6000 | 0 | 2684 /  | ⚠ slow switch 6000 ms |
| insets | in-shop | hook sheet:shop | 6x | 0 | 2633 | 5567 | 3419 / 2225 | ⚠ slow switch 2633 ms |
| insets | in-shop-back | key KEYCODE_BACK | 6x | 0 | 0 | 767 |  /  | ok |
| insets | in-calendar | hook sheet:week-gifts | 6x | 0 | 0 | 0 |  / 619 | ok |
| insets | in-calendar-back | key KEYCODE_BACK | 6x | 0 | 0 | 1667 |  /  | ok |
| insets | in-news | route #/news | 6x | 0 | 233 | 3167 | 1746 / 779 | ⚠ blank 14 frames, first at +1033 ms |
| insets | in-news-back | key KEYCODE_BACK | 6x | 0 | 0 | 4433 |  / 1922 | ⚠ blank 13 frames, first at +467 ms |
| insets | in-notifications | route #/notifications | 6x | 0 | None | 4067 | 3307 / 3116 | ⚠ blank 77 frames, first at +767 ms |
| insets | in-notifications-back | key KEYCODE_BACK | 6x | 0 | 3000 | 3167 |  / 1171 | ⚠ blank 12 frames, first at +433 ms; slow switch 3000 ms |
| insets | in-room | route #/me/room | 6x | 0 | None | 300 | 2309 / 1704 | ⚠ blank 38 frames, first at +300 ms |
| insets | in-room-back | key KEYCODE_BACK | 6x | 0 | None | 3167 |  / 944 | ⚠ blank 24 frames, first at +0 ms |
| insets | in-hadiths | route #/hadith | 6x | 0 | 933 | 1167 | 471 / 231 | ⚠ slow switch 933 ms |
| insets | in-hadiths-back | key KEYCODE_BACK | 6x | 0 | 333 | 2833 |  / 585 | ok |
| insets | in-toast | hook qa:toast | 6x | 0 | None | 700 |  /  | ok |
| insets | in-lesson | route #/learn/c/arbain/a1/1 | 6x | 0 | None | 733 |  / 896 | ⚠ blank 235 frames, first at +733 ms |
| insets | in-lesson-quit | key KEYCODE_BACK | 6x | 0 | 0 | 0 | 622 / 284 | ok |
| insets | in-lesson-end-route | route #/goals | 6x | 0 | 0 | 433 | 982 / 336 | ok |
| insets | in-streak | hook moment:streak | 6x | 0 | 0 | 4233 | 17819 / 4675 | ⚠ blank 71 frames, first at +0 ms |
| insets | in-streak-close | tap  | 6x | 0 | None | 533 | 15616 /  | ok |
| insets | in-medal | hook moment:medal | 6x | 0 | 467 | 3567 | 20382 / 3179 | ok |
| insets | in-medal-close | not found on screen: Continue | | | | | | ⚠ |
| insets | in-chest-show | hook moment:chest | 6x | 0 | 7033 | 567 | 24155 / 2682 | ⚠ slow switch 7033 ms |
| insets | in-chest-taps | tap  | 6x | 0 | None | 5767 | 5611 /  | ok |
| insets | in-chest-continue | tap Alhamdulillah | 6x | 0 | 0 | 0 | 14486 /  | ok |
| insets | in-chest-ends-in-6s | check | | | | | | ok: the closing button was up 6 s after the taps |
| fresh | fresh-launch | launch  | 6x | 0 | 0 | 267 |  /  | ⚠ blank 322 frames, first at +267 ms |
| fresh | fresh-no-permission-ask | check | | | | | | ok: focus at 3 s: mCurrentFocus=Window{6c5f2f3 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity}; at 12 s: mCurrentFocus=Window{6c5f2f3 u0 com.brandyco.ayahstudio/com.brandyco.ayahstudio.MainActivity} |
| fresh | fresh-no-popup-first | check | | | | | | ok: no week gifts or season teaser on a new install |
| fresh | fresh-onboarding-first | check | | | | | | ok: the first screen (Get started / I already have an account) comes first |
| console | console-no-page-errors | check | | | | | | ok: no uncaught page errors or bad selectors in the log |
| fontscale | fs13-goals | tap  | 6x | 0 | 0 | 600 | 2897 / 2189 | ⚠ blank 18 frames, first at +0 ms |
| fontscale | fs13-goals-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-goals-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-learn | tap  | 6x | 2767 | None | 5467 | 10171 /  | ⚠ slow first reaction 2767 ms |
| fontscale | fs13-learn-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-learn-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-me | tap  | 6x | 0 | 2933 | 2933 | 5646 /  | ⚠ slow switch 2933 ms |
| fontscale | fs13-me-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-me-no-cut-text-2 | check | | | | | | ok: scrolled: no word ends in dots |
| fontscale | fs13-read | tap  | 6x | 0 | None | 0 | 6035 /  | ok |
| fontscale | fs13-read-no-cut-text | check | | | | | | ok: no word ends in dots |
| fontscale | fs13-lesson-open | route #/learn/c/arbain/a1/1 | 6x | 0 | 700 | 5333 | 2195 / 1067 | ⚠ blank 135 frames, first at +700 ms; slow switch 700 ms |
| fontscale | fs13-lesson-no-cut-text | check | | | | | | ok: no word ends in dots |

## errors.txt

```
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
setup/: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
fresh/fresh-launch: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
fresh/fresh-launch: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```

## Vibrations asked for by the app (0 in dumpsys vibrator_manager)

```

```
