#include "core.h"
#include <cassert>
#include <iostream>
int main(){reset();assert(fare(1,1)==1400&&fare(3,2)==3400);assert(enqueue(4,1,1,1,1,0)==-1);assert(enqueue(1,1,31,1,1,0)==-1);assert(enqueue(1,1,1,0,1,0)==-1);assert(enqueue(1,1,1,3,2,0)==1);assert(enqueue(1,2,2,1,2,0)==2);assert(enqueue(1,1,1,1,1,0)==3);assert(process_next()==2);assert(process_next()==3);assert(process_next()==1);assert(get_field(0,9)==2);assert(cancel_booking(3)==1);assert(seat_available(1,1)==1);assert(cancel_booking(3)==0);assert(enqueue(1,1,1,1,1,0)==-1);assert(process_next()==0);
reset();enqueue(1,1,1,3,1,0);enqueue(1,1,2,1,10,0);enqueue(1,1,3,1,1,5);assert(process_next()==2);assert(process_next()==1);assert(process_next()==3);
reset();enqueue(2,1,1,1,2,4);assert(process_next()==1);assert(get_field(0,7)==4&&get_clock()==6);std::cout<<"PASS: priority, FCFS, aging, arrival, validation, duplicate seat, cancellation, fare.\n";}
