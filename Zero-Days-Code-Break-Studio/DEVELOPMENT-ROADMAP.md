# Break Studio V2 development — staged, no production release

Phase 1: items 1–32 (clock, visual design, timer engine). Phase 2: 33–52 (broadcast modes and branding). Phase 3: 53–72 (OBS and themes). Phase 4: 73–90 (audio, analytics, performance and PWA). Phase 5: 91–100 (engineering, tests, security and deployment).

## Phase 1 implementation inventory
1. 12-hour clock default
2. Asia/Dhaka timezone
3. Live seconds
4. Current date
5. Expected return AM/PM
6. Midnight date rollover
7. Break start time
8. 12/24-hour switch
9. Layered background
10. Animated neural nodes and connections
11. Floating light nodes/particles
12. Dynamic gradient
13. Glass effect
14. Layered depth
15. Circular progress ring
16. Digital typography
17. Subtle number transition
18. Dynamic glow and accent
19. Countdown visual hierarchy
20. State transitions
21. Expanded presets
22. Hours/minutes/seconds input
23. ±1/5/10/15 minute controls
24. Specific Dhaka return time
25. Saved presets
26. Confirm running reset/replacement
27. Undo last destructive action
28. Validated persisted timer state
29. Elapsed active countdown time
30. Optional overtime
31. Five-minute/one-minute warning
32. Optional Screen Wake Lock

## Verification
Pure timer-core assertions passed (19) in the development execution environment:
- Dhaka midnight 12 AM
- Dhaka 1 AM
- Dhaka noon
- Dhaka 13:00 becomes 01 PM
- 24-hour option midnight
- date rollover
- specific return across midnight
- specific return beyond 12h rejected
- duration validates min and max
- countdown uses deadline
- pause resume preserves remaining
- completion uses exact deadline
- running adjustment preserves elapsed
- over-subtraction rejected
- refresh restores active deadline
- refresh settles expired timer
- bad stored state falls back safely
- long and short timer display
- saved presets validation

Browser rendering, interactions, actual wake lock behavior and OBS capture remain unverified; include in final QA. No release or production deployment authorized at this checkpoint. Keep main and production unchanged until final approval.

Specific return time uses the next occurrence in fixed Bangladesh UTC+06:00 and is limited to 12 hours. Undo is one step, current browser session only. Overtime is opt-in; elapsed time excludes paused time. Theme and remote features belong to later phases.

## Phase 2 implementation inventory
33. Short break mode
34. Study break mode
35. Meal break mode
36. Away from desk mode
37. Starting soon mode with truthful completion message
38. Technical break mode
39. Returning soon mode
40. Stream ending mode (static closing display; timer state retained)
41. Custom headline, subtitle and announcement
42. English, Bangla and mixed broadcast copy; primary dashboard labels translated
43. Official public channel avatar with fallback
44. Optional public creator identity
45. Portfolio-aligned navy/cyan visual system and public portfolio link
46. Locally rendered YouTube QR
47. Locally rendered portfolio QR
48. Optional public social links bar
49. Configurable, optional seven-second subscribe animation at 30–600 second intervals
50. Selectable verified public video title and thumbnail
51. Opt-in dated public channel snapshot (vidIQ)
52. Custom announcement with optional animated ticker and reduced-motion fallback

Phase 2 verification: 28 pure logic and source-structure assertions passed:
- all ten broadcast mode keys
- bilingual copy break
- bilingual copy rest
- bilingual copy study
- bilingual copy meal
- bilingual copy away
- bilingual copy starting
- bilingual copy technical
- bilingual copy returning
- bilingual copy ending
- bilingual copy custom
- legacy mode and custom headline preserved
- custom subtitle and text bounds
- invalid mode, language and video rejected
- optional identity and metrics default hidden
- starting completion does not assert live
- ending copy preserved when completed
- subscribe cadence and pause
- QR matrices 33x33 with four module border
- announcements are plain text
- snapshot records source and valid counts
- saved configuration roundtrip
- no duplicate DOM ids
- all referenced DOM ids exist
- branding checkbox ids exist
- script dependency order
- no unsafe HTML insertion
- Phase 1 timer control anchors preserved

Metadata source: vidIQ public channel and video lookup, 2026-12-08. Links from existing portfolio repository. QR matrices generated with Python qrcode (error correction M, 33 modules, four-module quiet zone). Branding preferences are browser-local and independent of the unchanged timer-core.js. Remote avatar and thumbnail URLs may fail or change; fallbacks are provided. Statistics are a snapshot, not live. All personal branding and promotions except the channel avatar are off by default. Bangla/mixed mode translates broadcast and main control labels; secondary branding settings remain bilingual/English. Full visual, browser, QR camera and OBS tests remain pending final QA. No deployment, release or main branch change at this checkpoint.

### Phase 2 post-commit verification
- All three JavaScript source files parse successfully.
- OpenCV decoded both locally generated QR matrices to the intended YouTube channel and portfolio URLs (2 checks).
- The actual committed scripts passed 12 simulated-DOM integration assertions: initialization, ten modes, study mode, Bangla copy, custom headline/subtitle, featured video, QR card, dated statistics, plain-text announcement, ending mode, timer start/pause and independent branding persistence.
- Phase 1 timer core blob remains unchanged; main remains at the original production source commit.
- These checks do not substitute for real browser rendering, camera scanning or OBS integration tests.
