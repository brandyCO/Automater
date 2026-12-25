# Ayamo: every app bug Marwan reported that we fixed, and the gate check that stops it coming back

Taken from the app's whole history (Oct to 8 Dec 2026, 281 fixes; Studio and reels left out for now). Each bug is listed once, by what you saw.

How each one is guarded:
- ✅ **checked by itself**: the gate fails the build if this comes back (check name in brackets).
- 🆕 **new check, added 8 Dec**: runs from the next gate run (after your go).
- 👁 **I look at the shot**: the gate takes a picture or recording every run and I review it. No automatic pass or fail yet.
- ⛔ **this rig can't test it**: the reason is given. These still need a real-phone test.

Every step of every run also fails automatically on any of these:
- a crash or the app closing;
- a blank or black frame;
- a tap that takes over 150 ms to react;
- a screen that takes over 500 ms to open.

All of it runs on Android 13 at 6x slower CPU, and some phases at 12x and in lite mode.

## Opening the app
| # | Bug you had | Fixed | Guard |
|---|---|---|---|
| 1 | White or empty screen before the opening | 15 Nov | ✅ blank/dark frame flag on both cold starts |
| 2 | App crashed at launch (native kit) | 2 Dec | ✅ crash flag on every step |
| 3 | Crash on Listen | 6 Dec | ✅ crash flag while a recitation plays (qa:play) |
| 4 | Crash on sign-in | 6 Dec | ⛔ real Google sign-in can't run on the rig |
| 5 | Signed-in people asked to sign in again | 10 Oct | 👁 the test account must still be signed in after every cold start. ⛔ a real Google sign-in can't be tested |
| 6 | New install: something showed before the first screen | 2 Dec | 🆕 fresh-onboarding-first (wipes the app, opens it new) |
| 7 | Notification permission asked on launch | 5 Dec | 🆕 fresh-no-permission-ask |
| 8 | Gift or season pop-up before onboarding / during the tour | 2 Dec | 🆕 fresh-no-popup-first |
| 9 | Two characters at once on the first screen | 5 Dec | 👁 fresh-launch recording |
| 10 | First screen: the character's feet cover the name on short phones | 1 Dec | ⛔ the rig has one screen size (Pixel 6) |
| 11 | iPhone empty screen, iPhone crashes | 16 Nov, 30 Nov | ⛔ no iPhone on the rig |

## Pop-ups when the app opens
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 12 | Week's gifts and the Ramadan teaser on top of each other | 7 Dec | ✅ popups-one-at-a-time, popups-gifts-first, popups-ramadan-after-close |
| 13 | Gift pop-up before sync finished (returning user) | 2 Dec | ✅ welcome-ready-after-pull, welcome-continue-dead-while-waiting |
| 14 | Welcome back stuck waiting | 7 Dec | ✅ welcome-shows, welcome-continue-unlocked, welcome-continue-closes |
| 15 | A calendar stuck on a broken sync blocks all pop-ups | 7 Dec | ⛔ needs a sync server that hangs |

## Android back button
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 16 | One back on home left the app (TikTok rule) | 8 Dec | 🆕 back-home-first-stays, back-home-says-again, back-home-second-leaves |
| 17 | Back walked back through every tab | 7 Dec | ✅ back-no-walk-through-tabs |
| 18 | Back from a tab, a sheet or a pushed screen went to the wrong place | 7 Dec | ✅ back-from-*-home, back-sheet, back-pushed, back-tasbih |
| 19 | Back while a reward plays left the screen under it | 7 Dec | 🆕 rg-back-during-moment |
| 20 | Goals "Read a page" → reader → Back left the app | 8 Dec | ✅ goals-read-back-to-goals, goals-go-back-to-goals |
| 21 | Back in a lesson quit with no question | 7 Dec | ✅ lesson-back-asks |
| 22 | Day/night switch threw you out of the screen | 7 Dec | ✅ appearance-*-same-place |

## Screens blank, slow or rebuilding
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 23 | Blank Me, Ranks, onboarding, guide (0 px screens) | 2 Dec | ✅ blank flag + cold/warm tab steps |
| 24 | A picture that never loads blanks the screen | 2 Dec | ✅ blank flag, offline phase |
| 25 | Blank first tab, Arabic Goals, Me with no character, offline News, duel sheet | 7 Dec | ✅ cold-tab-*, arabic phase, offline phase, duel-sheet. 👁 Me shot |
| 26 | Goals took ~10 s, screens waited on pictures | 5 Dec | ✅ 500 ms screen flag at 6x, 12x and lite |
| 27 | Tabs not ready while reading | 6 Dec | ✅ warm-tab-* timings after the reader |
| 28 | Learn tab froze when opened | 11 Nov | ✅ path phase timings |
| 29 | Shop art lost or waiting | 5 Dec | ✅ shop timings. 👁 shop shots |
| 30 | A tab opened after a long idle loaded again | 5 Dec | ⛔ the rig can't idle for hours (runs about 40 min) |

## Reader and mushaf
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 31 | Reader bars: a tap with no answer on a slow cold start, bars out of step | 7 Dec | ✅ reader-bars-together, reader-bars-together-playing, 150 ms tap flag |
| 32 | A reward popping up while you read | 7 Dec | ✅ reader-no-moment-while-tapping |
| 33 | Blank mushaf page after coming back to the app | 5 Dec | 🆕 rg-mushaf-not-blank-after-resume |
| 34 | Page opened from history jumped back to the reciter's page | 9 Nov | 🆕 rg-history-page-stays |
| 35 | Pages showing "loading" | 29 Oct | ✅ mushaf phase + offline phase |
| 36 | Surah name didn't fit the reader bar | 2 Dec | 👁 reader shots |
| 37 | Keyboard or floating window squashing the page | 5 Dec | ⛔ not driven yet (needs another app's window over the reader) |

## Player and recitation
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 38 | Tab bar or player bar over the rival page and full pages | 8 Dec | ✅ fp-*-no-bars, rv-page-no-bars, rival-*-clean |
| 39 | Learn's Continue dock under the player bar | 7 Dec | 👁 rg-learn-dock-over-player (new shot) |
| 40 | Recitation stops when you change screen | 2 Nov | ✅ rv-goals-has-bars (player still up). ⛔ the sound itself (emulator has no audio) |
| 41 | Ayat starting mid-way or cut | 3-9 Nov | ⛔ audio timing (no sound on the rig) |
| 42 | Kids listen & repeat stuck on the last ayah | 28 Oct | ⛔ audio |

## Goals, rival, chests and rewards
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 43 | Rival page from a scrolled Goals: characters outside their circles | 8 Dec | ✅ rv-card. 👁 rival shots |
| 44 | Chest opened with no character beside it, no hint | 8 Dec | 👁 chest shots at +1.5 s and +8 s, from a scrolled Goals and Me |
| 45 | New quest rows (chest at the bar end, hours left, +30) | 8 Dec | 🆕 rg-quests-time-left. 👁 rg-quests-rows |
| 46 | Tapping Me's flame played the power-up | 11 Nov | 🆕 rg-me-flame-no-powerup |
| 47 | A reward left over another screen | 4 Dec | 👁 rg-moment-away-ranks (new shot) |
| 48 | Blank screen after the duel page's chest | 30 Nov | ✅ blank flag on the duel and chest steps |
| 49 | Rewards lagging on slow phones | 11 Nov, 30 Nov | ✅ moments at 6x, 12x and lite, frame strips |
| 50 | Streak flame glow cut into a dark box; streak card moving without its character | 5 Dec | 👁 Goals and Me shots |
| 51 | Two vibrations per press | 7 Dec | ⛔ the emulator can't feel vibration |

## Lessons and courses
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 52 | Blank coach on CHECK | 8 Dec | ✅ lesson strips (passed run 89) |
| 53 | Answers jumping when the sheet slides up; picked answer hidden | 7-8 Dec | ✅ lesson-answers-stay |
| 54 | Lesson Continue stuck | 17 Nov | ✅ the lesson phase walks 30 steps to the end |
| 55 | Long hadith or options not scrolling, button off screen | 10 Nov | ✅ hadith-scrolls-alone, options-scroll-alone |
| 56 | Report a lesson problem | 7 Dec | ✅ report-opens, report-sent |
| 57 | Tapping the path character pressed the lesson coin | 2 Dec | 👁 path shots. Not automatic yet |
| 58 | Tasbih Arabic and meaning overlapping, lag on fast taps | 5 Dec | ✅ back-tasbih opens it. 👁 tasbih shot |

## Daily hadith
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 59 | Tab bar on the page, Back to Read, buttons off-centre, Copy wrapping, slow open | 8 Dec | ✅ hadith-opens, back-to-goals, page-back-to-goals, warm-opens, copy-works. 👁 page shots |
| 60 | My hadiths black, sheet Share broken, Arabic picture empty | 8 Dec | ✅ save-works, mine-lists-it, share-made, chooser, image (3 pictures saved in cards/) |

## Ranks, profiles, shop, News
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 61 | Names cut in the rival pill or ending in dots | 7 Dec | 👁 Ranks shots |
| 62 | Avatar frames cut square | 5 Dec | 👁 Ranks and News shots |
| 63 | Own profile left covering the screen | 2 Dec | ✅ fp-* back steps |
| 64 | Profile room empty | 4 Dec | 👁 fp-room shot |

## Screen edges, languages, offline, sync
| # | Bug | Fixed | Guard |
|---|---|---|---|
| 65 | Content under the notch or the gesture bar | 4 Dec | ✅ insets phase on 20 screens. ⛔ a tall notch can't be emulated (punch hole only) |
| 66 | Arabic screens broken, ﷺ turning a line Arabic | 5-7 Dec | ✅ arabic + hadithar phases. 👁 Arabic shots |
| 67 | News empty offline | 7 Dec | ✅ offline phase |
| 68 | Sync replacing progress with emptier data | 12 Nov | ⛔ needs two phones on one account |
| 69 | "Can't load widget" | 29 Oct | ⛔ home-screen widgets aren't driven |
| 70 | Notifications not opening their own screen; hadith in the adhan notification | 26 Nov, 30 Nov | ⛔ real push notifications |
| 71 | Error on older phones' WebView (Chromium before 105): `dialog:modal` "is not a valid selector" from the shell bar (Sentry AYAH-STUDIO-F, 22 events) | 8 Dec (#417) | ✅ console-no-page-errors (any uncaught page error or bad selector in the whole run fails it). ⛔ the emulator's WebView is newer, so the old one can't throw here; the app's own CI check (check-selectors) refuses a bare :modal |
| 72 | App closed by itself on Android 13 when a lesson asked whether the phone can listen to recitation (`SpeechRecognizer.checkRecognitionSupport` NullPointerException, Sentry AYAH-STUDIO-18; found by the gate in run 165) | 13-14 Dec (#422, #424) | ✅ rc-1/rc-2-no-recogniser-crash (phase recog, also inside regress): fresh start, open a lesson, the app must still be up 12 s later with no crash line. Android 13 skips the probe now; a QA_API=34 run checks the real probe. The app's own CI check (check-native-guards) guards it too |
| 73 | News failed with "Cannot read properties of undefined (reading 'replace')" when the feed held a milestone kind the build didn't know (`unit` and `month`, since the league_goal_boost migration) (Sentry AYAH-STUDIO-1W; found by the gate 22 Dec) | 22 Dec (#442, main 735cdda5) | ✅ the rig's fake feed (qaFake.ts rank_feats_feed) always holds a friend's unit and month milestone; News must show them with their labels: mn-<lang>-news (phase monthname, 4 languages) and bo-news-unit-row / bo-news-month-row (phase boost), plus console-no-page-errors. Nothing may go to Sentry with sid=news. The app's own static guard is scripts/check-feed-kinds.mjs |
| 74 | After a course lesson the course path threw "TypeError: object is not iterable": the lesson no-repeat log and the spaced-review items shared localStorage `courseSeen` (Sentry AYAH-STUDIO-20, sid=course-path) | 24 Dec (#445, main cefb1a66) | ✅ fin-path-after-lesson (phase finish: after a whole Arba'in lesson, back on the course path it must show with no course-path failure; the log is read from courseLessonLog), ck-path-opens-old-courseSeen (phase coursekeys: courseSeen seeded with the old shape {"arbain":{"n":3,"s":{}}}, the path must still open), and console-no-screen-failed over every run (patch.sh makes the app say each native screen failure on the console; before, they went only to Sentry). The app's own static guard is scripts/check-course-keys.mjs |
| 75 | "TypeError: Cannot read properties of null (reading 'friends')" from the ranks chunk, an unhandled rejection on app open and on return: rank_my_friends can answer null (no rank row yet) and friendMoments() read .friends (Sentry AYAH-STUDIO-22 and AYAH-STUDIO-23, ~45 events sent by the rig's 24 Dec test-build runs) | 24 Dec (#450, main dbf3954a) | ✅ phase nullfriends: the rig's fake answers rank_my_friends with null (localStorage qaNullFriends = 1); open the app, Home and back, Ranks on the Friends view, News: nf-ranks-friends-shows, nf-news-shows, nf-no-friends-error (no page error or screen failure reading 'friends', null-friends.txt). console-no-page-errors now also counts "Uncaught (in promise)" TypeErrors, which it missed before (that is how the rig's own runs sent these without failing). The app's own static guard is scripts/check-feed-kinds.mjs |
| 76 | App closed by itself right after a screen move: "NullPointerException: Attempt to invoke virtual method 'void android.view.View.setAlpha(float)' on a null object reference at ShellPlugin.lambda$play$8". play() posted its animator's start for the next frame; when end() ran first (a second move, a redirect, the app pausing) the posted start ran on the dropped picture (Sentry AYAH-STUDIO-18 regressed 25 Dec; found by the Class QA emulator run 25 Dec 11:32Z, Arabic light 12x, a "no class, sent back to the code" redirect) | 25 Dec (#453, main 15b30a52) | ✅ phase fastmoves: Shell freeze + play + thaw in the same frame for each move kind (12), two tab taps tens of ms apart (12), moves back to back from the page (same tick and next frame, 10), open a screen and go back at once (page back and the Back key, 16), a move and Home together (8): fm-no-move-npe (no crash inside a move's frames, ShellPlugin.lambda$play: 066d6401 FAIL run 487 with the setAlpha NPE at line 225 and a setTranslationX NPE at line 179; 15b30a52 PASS run 488) and fm-app-stays-open (same app process, no FATAL at all, fast-moves.txt; on 15b30a52 it FAILs on a second crash: ClassCastException in CoordinatorLayout.onChildViewsChanged from ShellPlugin.end() when an `up` move ends in the frame it started, runs 487 and 488; fixed in next-update 0ecbee2d, the `up` band gets its own picture: both checks PASS, run 493). The app's own static guard is scripts/check-native-guards.mjs |

## Summary
- **Checked by itself:** 53 of the 76 (38 already, 10 added 8 Dec, 1 added 14 Dec, 1 added 22 Dec, 2 added 24 Dec, 1 added 25 Dec).
- **Reviewed by picture each run:** 11.
- **The rig can't test at all:** 12.
- **Can't be tested here:**
  - iPhone and Safari;
  - real Google sign-in;
  - sound and recitation timing (including Kids listen & repeat);
  - sync between two phones;
  - home-screen widgets;
  - push notifications;
  - vibration;
  - a sync server that hangs;
  - hours of idle;
  - small and tall-notch screen sizes;
  - another app's window over the reader.
- These need a real-phone check before release.

New runs wait for your go.
