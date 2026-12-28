// Three periodic, overlapping spectral bands. Units are metres and seconds.
// Compile with wasm32 clang. No heap, runtime library or per-frame JS callbacks.
#include <wasm_simd128.h>
#define EXPORT(n) __attribute__((export_name(#n)))
#define N 128
#define M (N*N)
#define PI 3.14159265358979323846
#define TAU (2.*PI)
#define G 9.80665
#define S 16384
typedef float F4 __attribute__((vector_size(16)));
typedef unsigned int u32;
typedef unsigned short u16;
extern double exp(double);
extern double pow(double,double);
extern double log(double);
extern double sin(double);
extern double cos(double);
static inline double mx(double a,double b){return a>b?a:b;}
static inline double mn(double a,double b){return a<b?a:b;}
static inline double sq(double a){return a*a;}
static double smooth(double a,double b,double x){ double v=mn(1.,mx(0.,(x-a)/(b-a)));return v*v*(3.-2.*v); }
static u32 seed=26858217;
static double rand01(void){seed^=seed<<13;seed^=seed>>17;seed^=seed<<5;return (seed+.5)/4294967296.;}
static double envelope(int n){return n==0?16.87:n==1?2.893:.583;}
static const int nBin=3;
static F4 butterfly[N/2],scratch[M];
static F4 surface[3][M];
static u16 halfs[3][4*M];
static float sinus[S+1];
static int rev[N];
typedef struct {
 int a,b;
 float x,z,freq,norm,omega,thetaX,thetaZ;
 float up,down,goalUp,goalDown;
 float u,v,p,q;
} Mode;
static Mode modes[3][M/2];
static int sizes[3];
static float decayRate[3]={.32f,.879f,2.77f};
static double kessel[3][2];
#include "orbit.h"
static inline void twiddle(F4 *a,F4 *b,F4 tw){
 const F4 u=*a,v=*b;
 F4 p=v*tw[0]+__builtin_shufflevector(v,v,1,0,3,2)*((F4){-tw[1],tw[1],-tw[1],tw[1]});
 *a=u+p; *b=u-p;
}
static void ifft(void){
 // Bit-reversal is folded directly into the mode map on both axes.
 for(int w=1;w<N;w*=2){
  int d=N/(2*w);
  for(int b=0;b<M;b+=2*w)
   for(int j=0;j<w;j++)twiddle(&scratch[b+j],&scratch[b+j+w],butterfly[j*d]);
 }
 for(int w=1;w<N;w*=2){
  int d=N/(2*w);
  for(int b=0;b<N;b+=2*w)
   for(int j=0;j<w;j++){
    F4 t=butterfly[j*d],*a=scratch+(b+j)*N;
    for(int x=0;x<N;x++)twiddle(&a[x],&a[x+w*N],t);
   }
 }
}
static inline double wave(double k) {
 // Surface tension of fresh water near 20 C. Reference depth of the campus lakes.
 double a=exp(-2.*k*1.45),th=(1.-a)/(1.+a);
 return __builtin_sqrt((G+.00007291*k*k)*k*th);
}
static inline double taper(int l,double k){
 // Partition variance smoothly at the joins of the three annuli.
 double b=smooth(10.2,17.12,k),c=smooth(57.,103.,k);
 return l==0?1.-b:l==1?b*(1.-c):c*(1.-smooth(345.,539.,k));
}
EXPORT(init) void init(void){
 initWet();
 for(int i=0;i<=S;i++)sinus[i]=sin(TAU*i/S);
 for(int i=0;i<N;i++){
   int r=0;for(int j=1;j<N;j*=2)r=(r<<1)|((i&j)!=0);
   rev[i]=r;
   if(i<N/2)butterfly[i]=(F4){cos(TAU*i/N),sin(TAU*i/N),0,0};
 }
 for(int l=0;l<nBin;l++){
   double dk=TAU/envelope(l);
   int n=0;
   for(int b=0;b<N/2;b++)for(int a=1-N/2;a<N/2;a++){
     if(!b&&a<=0)continue;
     double x=dk*a,z=dk*b,k=__builtin_sqrt(x*x+z*z);
     double band=taper(l,k);
     if(band<1e-8)continue;
     setupWet(l,n,k,a,b);
     Mode *m=&modes[l][n++];
     m->a=rev[a&(N-1)]+N*rev[b];
     m->b=rev[(-a)&(N-1)]+N*rev[(-b)&(N-1)];
     m->x=x;m->z=z;m->thetaX=x/k;m->thetaZ=z/k;
     double w=wave(k);
     m->omega=w;m->freq=w*S/TAU;
     double dw=(wave(k+.0001)-wave(k-.0001))/.0002;
     double d=w*__builtin_sqrt(1.45/G);
     double tma=d<1?.5*d*d:d<2?1.-.5*sq(2.-d):1.;
     m->norm=G*G/(w*w*w*w*w)*tma*dw*dk*dk/k*band;
     double mag=__builtin_sqrt(-2.*log(rand01())),angle=TAU*rand01();
     m->u=mag*cos(angle);m->v=mag*sin(angle);
     mag=__builtin_sqrt(-2.*log(rand01()));angle=TAU*rand01();
     m->p=mag*cos(angle);m->q=mag*sin(angle);
   }
   sizes[l]=n;
 }
}
// JONSWAP with TMA depth factor, logarithmic fetch, and a normalized
// mixture of three cosine-power lobes. The narrow lobe follows young waves,
// the broad lobe restores oblique and returning short ripples.
EXPORT(drive) void drive(double speed,double ux,double uz,double fetch,int reset){
 double wind=mx(.15,speed);
 double xp=G*fetch/(wind*wind);
 double alpha=mn(.068,.076*pow(xp,-.22));
 double peak=mx(.855*G/wind,22.*pow(G*G/(wind*fetch),1./3.));
 double growing=smooth(.15,1.6,speed);
 for(int l=0;l<nBin;l++){
   double sum=0.,mean=0.;
   for(int j=0;j<sizes[l];j++){
    Mode *m=&modes[l][j];
    double w=m->omega,r=w/peak,js=sq((r-1.)/(r<1?.07:.09));
    double density=alpha*exp(-1.25/(r*r*r*r)+1.19392247*exp(-.5*js))*m->norm;
    // Short-wave equilibrium saturation in a sheltered basin.
    double tail=smooth(1.15,2.85,r);
    density*=1.-tail*(.73-.085*mn(1.,wind/12.));
    density*=1.-.80*smooth(35.,110.,w);
    double h=mx(.0,mn(1.,.5+.5*(m->thetaX*ux+m->thetaZ*uz)));
    double x2=h*h,y2=(1.-h)*(1.-h),x4=x2*x2,y4=y2*y2;
    double x8=x4*x4,y8=y4*y4;
    // Integral cos^(2s)(theta/2) dtheta = 2*pi * C(2s,s)/4^s.
    double du=.81044121*x8,dd=.81044121*y8;
    double flat=.011+.081*tail,spread=.065+.70*tail;
    du=du*(1.-spread)+spread*.42441318*x2;
    dd=dd*(1.-spread)+spread*.42441318*y2;
    du=du*(1.-flat)+flat/TAU;dd=dd*(1.-flat)+flat/TAU;
    m->goalUp=growing*__builtin_sqrt(density*du);
    m->goalDown=growing*__builtin_sqrt(density*dd);
    if(reset){m->up=m->goalUp;m->down=m->goalDown;}
    sum+=density*(du+dd)*growing*growing;
    mean+=density*(du+dd)*growing*growing*(m->x*m->x+m->z*m->z);
   }
   kessel[l][0]=sum;kessel[l][1]=mean;
 }
}
static inline float trig(int i,float a){
 int b=i&(S-1);return sinus[b]+(sinus[b+1]-sinus[b])*a;
}
static inline u16 h16(float x){
 // IEEE 754 half, including the sub-mm values of capillary wave heights.
 union {float x;u32 i;} u={x};
 unsigned sign=(u.i>>16)&0x8000,mag=u.i&0x7fffffff;
 if(mag<0x38800000u){return sign+(u32)(__builtin_fabsf(x)*16777216.f+.5f);}
 return sign+((mag-0x38000000u+4095+((mag>>13)&1))>>13);
}
EXPORT(stepBand) void stepBand(int l,double t,double dt){
 const float rate=decayRate[l],relax=1.-exp(-dt*rate);
 const float gain=l==0?12.f:l==1?23.f:54.f;
 __builtin_memset(scratch,0,sizeof(scratch));
 for(int i=0;i<sizes[l];i++){
   Mode *m=&modes[l][i];
   m->up+=(m->goalUp-m->up)*relax;m->down+=(m->goalDown-m->down)*relax;
   double z=m->freq*t;
   z-=S*__builtin_floor(z/S);
   int j=(int)z;float f=z-j;
   float c=trig(j+S/4,f),s=trig(j,f);
   float p=m->u*c+m->v*s,q=m->v*c-m->u*s,r=m->p*c+m->q*s,b=m->q*c-m->p*s;
   float pr=m->up*p,pi=m->up*q,mr=m->down*r,mi=m->down*b;
   float H=.5f*(pr+mr),I=.5f*(pi-mi);
   float vr=(m->omega*(pi+mi)+rate*((m->goalUp-m->up)*p+(m->goalDown-m->down)*r))*(.5f/gain);
   float vi=(m->omega*(mr-pr)+rate*((m->goalUp-m->up)*q-(m->goalDown-m->down)*b))*(.5f/gain);
   saveWet(l,i,vr*gain,vi*gain);
   // Pack (eta + i eta_t / gain) and (eta_x + i eta_z) in two complex FFTs.
   float dx=-m->x*I,dz=-m->z*I,ix=m->x*H,iz=m->z*H;
   scratch[m->a]=(F4){H-vi,I+vr,dx-iz,ix+dz};
   scratch[m->b]=(F4){H+vi,vr-I,dx+iz,dz-ix};
 }
 ifft();
 for(int i=0;i<M;i++){
   F4 q=scratch[i];
   F4 p=__builtin_shufflevector(q,q,0,2,3,1)*(F4){1,1,1,gain};
   surface[l][i]=p;
   u16* out=&halfs[l][4*i];
   for(int a=0;a<4;a++)out[a]=h16(p[a]);
 }
}
EXPORT(raw) unsigned raw(int l){return (unsigned)&surface[l][0];}
EXPORT(tex) unsigned tex(int l){return (unsigned)&halfs[l][0];}
EXPORT(length) double length(int l){return envelope(l);}
EXPORT(size) int size(int l){return sizes[l];}
EXPORT(moment) double moment(int l,int n){return kessel[l][n];}
