#pragma once
// C ABI shared by native CLI and browser WebAssembly build.
extern "C" {
void reset();
int enqueue(int coach,int layout,int seat,int priority,int burst,int arrival);
int process_next();
int cancel_booking(int id);
int seat_available(int coach,int seat);
int fare(int coach,int layout);
int get_count();
int get_clock();
// Fields: 0=id,1=coach,2=layout,3=seat,4=priority,5=burst,
// 6=arrival,7=start,8=end,9=status,10=fare.
// Status: 0 queued, 1 booked, 2 rejected (occupied), 3 cancelled.
int get_field(int index,int field);
int next_id();
}
