CXX ?= g++
CXXFLAGS ?= -std=c++17 -Wall -Wextra -Wpedantic -O2 -pthread
WASM_CXX ?= clang++
EXPORTS = reset enqueue process_next cancel_booking seat_available fare get_count get_clock get_field next_id
WASM_FLAGS = $(foreach fn,$(EXPORTS),-Wl,--export=$(fn))
.PHONY: all run test clean wasm
all: ticket_booking
ticket_booking: src/main.cpp src/core.cpp include/core.h
	$(CXX) $(CXXFLAGS) -Iinclude src/main.cpp src/core.cpp -o $@
run: ticket_booking
	./ticket_booking
test: ticket_booking
	$(CXX) $(CXXFLAGS) -Iinclude tests/core_test.cpp src/core.cpp -o tests/core_test
	./tests/core_test
	./ticket_booking --demo
wasm: web/core.wasm
web/core.wasm: src/core.cpp include/core.h
	$(WASM_CXX) --target=wasm32 -std=c++17 -O2 -ffreestanding -fno-exceptions -fno-rtti -nostdlib -Iinclude src/core.cpp -Wl,--no-entry $(WASM_FLAGS) -o $@
clean:
	rm -f ticket_booking tests/core_test web/core.wasm
