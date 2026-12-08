# Priority-Based Online Ticket Booking System

CSE 2306 · Operating Systems Lab · Semester 07 · development version 2.0

A new implementation based on the recovered original academic project, retaining the three coach categories, two seat layouts, and original fare table. It demonstrates non-preemptive priority scheduling rather than a production transport service. No original private files, payment records or credentials are included. The original 13-source backup remains untouched.

## Ubuntu

Install `build-essential`, then enter this directory and run:

```sh
make
./ticket_booking
```

`make test` runs native core assertions and a demonstration. `./ticket_booking --demo` shows the sample workload. Use `help` inside the application. Example:

```text
book 1 1 1 3 2
book 1 1 1 1 1
queue
process all
history
stats
cancel 2
exit
```

Priority 1 is highest, 3 lowest. Waiting requests improve one level per five simulated time units. Equal effective priority uses arrival time, then request ID. Each job runs to completion; idle time jumps to the next arrival. The scheduler scans queued records to recalculate dynamic priorities rather than using a stale heap key. A seat is a single booking unit (layout describes fare, not two independently allocated seats). One coach of each class, 30 units each. Only successful reservations count as simulated paid; cancellation releases the seat and marks simulated refund. No actual money is collected. Times and metrics are simulated, not CPU benchmarks.

## Browser

The same C++ core is compiled as a freestanding WebAssembly module with Clang/wasm-ld (`make wasm`). This is an alternative to Emscripten and needs no C++ runtime in the shared core. Run `make wasm` to generate `web/core.wasm` (binary not committed). The standalone `web/offline-demo.html` already embeds the compiled module. Serve the folder over HTTP:

```sh
python3 -m http.server 8000 --directory web
```

Visit http://localhost:8000 and type `./ticket_booking`. Browser shell commands are allowlisted, not passed to an OS shell. Node test: `node tests/wasm_test.mjs`. For Vercel, use the project root and its `vercel.json`, serving `web` as a static output directory. A standalone HTML development build was deployed to https://priority-ticket-booking.vercel.app/; Vercel returned READY. Hosted end-to-end testing is still pending.

## Scope and limitations

This is a working first development increment, not a finished release. State is in-memory only; persistent storage, native concurrent booking, mutex/semaphore demonstrations, full admin authentication, comprehensive tests, hosted end-to-end testing and final production release are not yet completed. The web terminal is a lightweight HTML terminal emulator (not xterm.js) with keyboard history; it is not a real Ubuntu shell. Priority is selected from synthetic categories, not a real eligibility decision. The offline standalone HTML passed a Chromium mobile-viewport command-flow test. The initial tests cover scheduling, arrival, aging, invalid inputs, fare, duplicate seat rejection and cancellation, but not every edge case. No live booking or real payment data should be entered.
