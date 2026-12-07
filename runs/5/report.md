# QA gate run

Times from the screen recording (30 fps, ±33 ms) on an Android 14 emulator with a software GPU; the WebView's CPU slowed as shown. react = first change after the finger lands, switch = new screen/sheet mostly drawn, settle = screen stops changing; ui/show = the app's own time to hand a screen to the phone.

## Flags (44)

- **cold cold-start-1**: blank 255 frames, first at +0 ms
- **cold cold-start-2**: blank 229 frames, first at +233 ms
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
- **me me-room-route**: nothing changed on screen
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
- **news notifications-back**: nothing changed on screen
- **news notifications-cold**: blank 3 frames, first at -100 ms
- **path path-open**: nothing changed on screen
- **path path-course-guidebook-found**: FAIL, unit card kicker not read; book button not tapped
- **path path-course-picker-topics**: FAIL, no Topics row at the top of the picker

## Every step

| phase | step | action | CPU | react ms | switch ms | settle ms | ui / show ms | result |
|---|---|---|---|---|---|---|---|---|
| cold | cold-start-1 | launch  | 1x | 0 | 0 | 0 |  /  | ⚠ blank 255 frames, first at +0 ms |
| cold | cold-start-2 | launch  | 1x | 0 | 0 | 233 |  /  | ⚠ blank 229 frames, first at +233 ms |
| cold | cold-tab-goals | tap  | 1x | 0 | None | 0 | 840 /  | ok |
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
| me | me-room-route | route #/me/room | 1x | None | None | 0 | 344 / 180 | ⚠ nothing changed on screen |
| me | me-room-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| me | me-wardrobe | not found on screen: Wardrobe, wardrobe, Outfits | | | | | | ⚠ |
| me | me-wardrobe-route | route #/me/wardrobe | 1x | 0 | 0 | 67 | 552 / 418 | ok |
| me | me-wardrobe-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | me-open-2 | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open | not found on screen: Shop, shop | | | | | | ⚠ |
| shop | shop-open-hook | hook sheet:shop | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-scroll | swipe  | 1x | 1700 | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-back-button | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-open-again | hook sheet:shop | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| shop | shop-back-key | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | news-open | route #/news | 1x | 0 | 0 | 367 | 861 / 702 | ok |
| news | notifications-open | route #/notifications | 1x | 0 | 0 | 0 | 849 / 490 | ok |
| news | notifications-back | key KEYCODE_BACK | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| news | notifications-cold | route #/notifications | 1x | 0 | 300 | 600 | 1549 / 1104 | ⚠ blank 3 frames, first at -100 ms |
| news | news-cold | route #/news | 1x | 0 | 0 | 67 | 8618 / 8092 | ok |
| path | path-open | tap  | 1x | None | None | 0 |  /  | ⚠ nothing changed on screen |
| path | path-scroll | swipe  | 1x | 0 | 100 | 2233 |  /  | ok |
| path | path-course-guidebook-found | check | | | | | | ⚠ FAIL: unit card kicker not read; book button not tapped |
| path | path-course-picker | route #/learn/courses | 1x | 0 | 0 | 467 | 1327 / 1090 | ok |
| path | path-course-picker-topics | check | | | | | | ⚠ FAIL: no Topics row at the top of the picker |
| path | path-course-picker-back | route #/learn | 1x | 0 | 0 | 0 | 811 / 481 | ok |
