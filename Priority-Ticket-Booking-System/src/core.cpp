#include "core.h"
namespace {
constexpr int CAP=256, AGING=5, LIMIT=1000000;
struct Request { int id,coach,layout,seat,priority,burst,arrival,start,end,status,price; };
Request records[CAP];
int occupied[3][30];
int count=0, clock_now=0;
int effective(const Request& r,int t){int p=r.priority-(t-r.arrival)/AGING;return p<1?1:p;}
int choose(int t){int best=-1; for(int i=0;i<count;++i){const auto& r=records[i];if(r.status||r.arrival>t)continue; if(best<0){best=i;continue;}const auto& b=records[best];int p=effective(r,t),q=effective(b,t);if(p<q||(p==q&&(r.arrival<b.arrival||(r.arrival==b.arrival&&r.id<b.id))))best=i;}return best;}
}
extern "C" {
void reset(){count=0;clock_now=0;for(int c=0;c<3;++c)for(int s=0;s<30;++s)occupied[c][s]=0;}
int fare(int c,int l){const int prices[3][2]={{1400,1200},{1000,800},{1700,3400}};return c>=1&&c<=3&&l>=1&&l<=2?prices[c-1][l-1]:-1;}
int enqueue(int c,int l,int s,int p,int b,int a){if(fare(c,l)<0||s<1||s>30||p<1||p>3||b<1||b>1000||a<clock_now||a>LIMIT||count==CAP)return -1;int id=count+1;records[count++]={id,c,l,s,p,b,a,-1,-1,0,fare(c,l)};return id;}
int next_id(){int i=choose(clock_now);if(i>=0)return records[i].id;int soon=LIMIT+1;for(int j=0;j<count;++j)if(!records[j].status&&records[j].arrival<soon)soon=records[j].arrival;if(soon>LIMIT)return 0;i=choose(soon);return i<0?0:records[i].id;}
int process_next(){int id=next_id();if(!id)return 0;auto& r=records[id-1];if(r.arrival>clock_now)clock_now=r.arrival;r.start=clock_now;clock_now+=r.burst;r.end=clock_now;int& seat=occupied[r.coach-1][r.seat-1];if(seat){r.status=2;}else{seat=r.id;r.status=1;}return id;}
int cancel_booking(int id){if(id<1||id>count)return 0;auto& r=records[id-1];if(r.status!=1)return 0;occupied[r.coach-1][r.seat-1]=0;r.status=3;return 1;}
int seat_available(int c,int s){if(c<1||c>3||s<1||s>30)return -1;return occupied[c-1][s-1]==0;}
int get_count(){return count;}
int get_clock(){return clock_now;}
int get_field(int i,int f){if(i<0||i>=count)return -1;const auto&r=records[i];switch(f){case 0:return r.id;case 1:return r.coach;case 2:return r.layout;case 3:return r.seat;case 4:return r.priority;case 5:return r.burst;case 6:return r.arrival;case 7:return r.start;case 8:return r.end;case 9:return r.status;case 10:return r.price;default:return -1;}}
}
