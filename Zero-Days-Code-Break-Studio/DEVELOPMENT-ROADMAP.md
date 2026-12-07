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
