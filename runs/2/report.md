# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (89)

- **cold cold-tab-goals**: nothing changed on screen
- **cold cold-tab-learn**: nothing changed on screen
- **cold cold-tab-ranks**: nothing changed on screen
- **cold cold-tab-me**: nothing changed on screen
- **cold cold-tab-read**: nothing changed on screen
- **cold warm-tab-goals**: nothing changed on screen
- **cold warm-tab-learn**: nothing changed on screen
- **cold warm-tab-ranks**: nothing changed on screen
- **cold warm-tab-me**: nothing changed on screen
- **cold warm-tab-read**: nothing changed on screen
- **goals goals-open**: nothing changed on screen
- goals goals-week: could not find ['week', 'Week'] on screen
- goals goals-challenges: could not find ['Challenges', 'Challenge'] on screen
- **goals goals-challenge-quest-found**: FAIL, no quest rows read on this screen
- **goals goals-open-2**: nothing changed on screen
- goals goals-today: could not find ['Today'] on screen
- goals goals-hifz-plus: could not find ['+3', '+1', '+2', '+4', '+5'] on screen
- **goals goals-today-quest-found**: FAIL, no quest rows read on this screen
- **ranks ranks-open**: nothing changed on screen
- ranks ranks-tab-friends: could not find ['Friends'] on screen
- ranks ranks-tab-global: could not find ['Global', 'World', 'All'] on screen
- ranks ranks-tab-boards: could not find ['Boards', 'Groups', 'Circles'] on screen
- ranks ranks-tab-league: could not find ['League', 'Week', 'Weekly'] on screen
- ranks ranks-own-row: could not find ['Amina'] on screen
- **ranks ranks-own-back**: nothing changed on screen
- **me me-open**: nothing changed on screen
- me me-room: could not find ['Room', 'room'] on screen
- **me me-room-back**: nothing changed on screen
- me me-wardrobe: could not find ['Wardrobe', 'wardrobe', 'Outfits'] on screen
- **me me-wardrobe-back**: nothing changed on screen
- **shop me-open-2**: nothing changed on screen
- shop shop-open: could not find ['Shop', 'shop'] on screen
- **shop shop-open-hook**: nothing changed on screen
- **shop shop-scroll**: nothing changed on screen
- **shop shop-back-button**: nothing changed on screen
- **shop shop-open-again**: nothing changed on screen
- **shop shop-back-key**: nothing changed on screen
- **news news-open**: nothing changed on screen
- **news notifications-open**: nothing changed on screen
- **news notifications-back**: nothing changed on screen
- **path path-open**: nothing changed on screen
- **path path-scroll**: nothing changed on screen
- **lesson player-start**: nothing changed on screen
- **lesson path-open-playing**: nothing changed on screen
- lesson lesson-open: could not find ['START', 'Start', 'Continue', 'CONTINUE'] on screen
- **notes goals-for-notes**: nothing changed on screen
- **notes note-short**: nothing changed on screen
- notes note-continue: could not find ['Continue', 'CONTINUE'] on screen
- **notes note-long**: nothing changed on screen
- notes note-long-continue: could not find ['Continue', 'CONTINUE'] on screen
- **moments goals-before-moments**: nothing changed on screen
- **moments chest-1-show**: nothing changed on screen
- moments chest-1-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **moments duel-sheet**: nothing changed on screen
- **moments duel-quest-found**: FAIL, no quest rows read on this screen
- **moments duel-close**: nothing changed on screen
- **moments chest-2-show**: nothing changed on screen
- **moments chest-2-tap**: nothing changed on screen
- moments chest-2-continue: could not find ['Continue', 'CONTINUE', 'Claim', 'CLAIM', 'Collect', 'COLLECT'] on screen
- **moments streak-moment**: nothing changed on screen
- **moments streak-close**: nothing changed on screen
- **moments gift-calendar**: nothing changed on screen
- **moments gift-calendar-close**: nothing changed on screen
- **moments medal-moment**: nothing changed on screen
- **moments medal-close**: nothing changed on screen
- **mushaf mushaf-open**: nothing changed on screen
- **mushaf mushaf-play**: nothing changed on screen
- **mushaf mushaf-tap-hide**: nothing changed on screen
- **mushaf mushaf-tap-show**: nothing changed on screen
- **mushaf player-away-goals**: slow first reaction 333 ms
- **mushaf back-to-recitation**: nothing changed on screen
- **offline offline-cold-start**: blank 264 frames, first at +200 ms
- **offline offline-tab-goals**: slow first reaction 667 ms
- **offline offline-tab-learn**: nothing changed on screen
- **offline offline-tab-ranks**: nothing changed on screen
- **offline offline-tab-me**: nothing changed on screen
- **offline offline-tab-read**: nothing changed on screen
- **offline offline-shop**: nothing changed on screen
- **offline offline-shop-back**: nothing changed on screen
- **x12 x12-cold-start**: blank 415 frames, first at +133 ms
- **x12 x12-tab-goals**: slow switch 1967 ms
- **x12 x12-tab-ranks**: nothing changed on screen
- **x12 x12-tab-me**: nothing changed on screen
- **x12 x12-tab-read**: nothing changed on screen
- **x12 x12-shop**: nothing changed on screen
- **x12 x12-shop-back**: nothing changed on screen
- **arabic ar-news**: slow switch 1100 ms
- **arabic ar-shop**: nothing changed on screen
- **arabic ar-note**: nothing changed on screen

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 0 |  /  | ok |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 100 |  /  | ok |
| cold | cold-tab-goals | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | cold-tab-read | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-goals | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| cold | warm-tab-read | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-week | not found on screen: week, Week | | | | | | ⚠ |
| goals | goals-challenges | not found on screen: Challenges, Challenge | | | | | | ⚠ |
| goals | goals-challenge-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| goals | goals-open-2 | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| goals | goals-today | not found on screen: Today | | | | | | ⚠ |
| goals | goals-hifz-plus | not found on screen: +3, +1, +2, +4, +5 | | | | | | ⚠ |
| goals | goals-today-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| ranks | ranks-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| ranks | ranks-tab-friends | not found on screen: Friends | | | | | | ⚠ |
| ranks | ranks-tab-global | not found on screen: Global, World, All | | | | | | ⚠ |
| ranks | ranks-tab-boards | not found on screen: Boards, Groups, Circles | | | | | | ⚠ |
| ranks | ranks-tab-league | not found on screen: League, Week, Weekly | | | | | | ⚠ |
| ranks | ranks-own-row | not found on screen: Amina | | | | | | ⚠ |
| ranks | ranks-own-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-room | not found on screen: Room, room | | | | | | ⚠ |
| me | me-room-route | route #/me/room | 1x | 0 | 0 | 100 | 731 / 446 | ok |
| me | me-room-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 1x | 0 | 0 | 67 | 720 / 500 | ok |
| me | me-wardrobe-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | me-open-2 | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-scroll | swipe  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-back-button | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open-again | hook sheet:shop | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-back-key | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | news-open | route #/news | 1x | None | None | 0 | 877 / 760 | ⚠ nothing changed on screen |
| news | notifications-open | route #/notifications | 1x | None | None | 0 | 942 / 693 | ⚠ nothing changed on screen |
| news | notifications-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | notifications-cold | route #/notifications | 1x | 0 | 433 | 700 | 345 /  | ok |
| news | news-cold | route #/news | 1x | 0 | 0 | 2200 | 2202 / 1751 | ok |
| path | path-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| path | path-scroll | swipe  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | player-start | hook qa:play | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | path-open-playing | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| lesson | lesson-open | not found on screen: START, Start, Continue, CONTINUE | | | | | | ⚠ |
| notes | goals-for-notes | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| notes | note-short | hook qa:toast | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| notes | note-continue | not found on screen: Continue, CONTINUE | | | | | | ⚠ |
| notes | note-long | hook qa:toast-long | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| notes | note-long-continue | not found on screen: Continue, CONTINUE | | | | | | ⚠ |
| moments | goals-before-moments | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | chest-1-show | hook moment:chest | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | chest-1-tap | tap  | 1x | 0 | 0 | 0 |  /  | ok |
| moments | chest-1-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | duel-sheet | hook sheet:duel | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | duel-quest-found | check | | | | | | ⚠ FAIL: no quest rows read on this screen |
| moments | duel-close | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | chest-2-show | hook moment:chest | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | chest-2-tap | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | chest-2-continue | not found on screen: Continue, CONTINUE, Claim, CLAIM, Collect, COLLECT | | | | | | ⚠ |
| moments | streak-moment | hook moment:streak | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | streak-close | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | gift-calendar | hook sheet:week-gifts | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | gift-calendar-close | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | medal-moment | hook moment:medal | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| moments | medal-close | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-open | route #/s/2 | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-play | hook qa:play | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-tap-hide | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | mushaf-tap-show | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| mushaf | player-away-goals | tap  | 1x | 333 | None | 333 | 830 /  | ⚠ slow first reaction 333 ms |
| mushaf | back-to-recitation | tap Back | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-cold-start | launch  | 1x | 0 | 0 | 5167 |  /  | ⚠ blank 264 frames, first at +200 ms |
| offline | offline-tab-goals | tap  | 1x | 667 | None | 900 | 1211 /  | ⚠ slow first reaction 667 ms |
| offline | offline-tab-learn | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-tab-ranks | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-tab-me | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-tab-read | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-news | route #/news | 1x | 0 | 0 | 300 | 1042 / 694 | ok |
| offline | offline-shop | hook sheet:shop | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| offline | offline-shop-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| x12 | x12-cold-start | launch  | 12x | 0 | 0 | 233 |  /  | ⚠ blank 415 frames, first at +133 ms |
| x12 | x12-tab-goals | tap  | 12x | 0 | 1967 | 1967 | 1228 /  | ⚠ slow switch 1967 ms |
| x12 | x12-tab-learn | tap  | 12x | 0 | None | 0 |  /  | ok |
| x12 | x12-tab-ranks | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| x12 | x12-tab-me | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| x12 | x12-tab-read | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| x12 | x12-shop | hook sheet:shop | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| x12 | x12-shop-back | tap  | 12x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| arabic | ar-goals | route #/goals | 6x | 0 | 0 | 0 | 27480 / 23966 | ok |
| arabic | ar-learn | route #/learn | 6x | 0 | 0 | 3300 | 2171 / 402 | ok |
| arabic | ar-ranks | route #/ranks | 6x | 0 | 0 | 0 | 5690 / 307 | ok |
| arabic | ar-me | route #/me | 6x | 0 | 0 | 0 | 3841 / 2769 | ok |
| arabic | ar-news | route #/news | 6x | 0 | 1100 | 2433 | 1740 / 1229 | ⚠ slow switch 1100 ms |
| arabic | ar-notifications | route #/notifications | 6x | 0 | 0 | 733 | 1562 / 1124 | ok |
| arabic | ar-read | route #/s/2 | 6x | 0 | 0 | 0 |  /  | ok |
| arabic | ar-room | route #/me/room | 6x | 0 | 0 | 133 | 1157 / 919 | ok |
| arabic | ar-wardrobe | route #/me/wardrobe | 6x | 0 | 0 | 1433 | 2198 / 1574 | ok |
| arabic | ar-shop | hook sheet:shop | 6x | 4667 | None | 0 |  /  | ⚠ nothing changed on screen |
| arabic | ar-note | hook qa:toast | 6x | None | None | 0 |  /  | ⚠ nothing changed on screen |

## errors.txt

```
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28
cold/cold-start-1: [error] Error injecting safe area CSS: TypeError: Cannot read properties of null (reading 'style')
    at <anonymous>:2:28

```

## Text cut by the kit (logcat NativeUiCheck)

```
cut 100px: Ayah of the day
cut 196px: Three quick choices, and you will see when you can hold it by heart.
```
