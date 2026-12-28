// Velocity transfer in a water column of the same reference depth as wave().
// The Fourier amplitudes of the material time derivative are retained on the
// previous FFT step. Only objects actually displacing water request a velocity.
#define HREF 1.45
#define RMAX 320
#define NR (RMAX*32)
#define ND (20*256)
static float disk[NR+2],decay[ND+2];
typedef struct{float k,inv,vr,vi; int a,b;} Travel;
static Travel travels[3][M/2];
static void initWet(void){
 // The area average of exp(i k x) on a horizontal disk is 2 J1(kR)/(kR).
 // Integrate with x = R cos(t) and use a cosine recurrence to tabulate it.
 const int n=256;
 for(int j=1;j<n;j++){
  const double th=j*PI/n;
  const double weight=2.*sq(sin(th))/n,c=cos(cos(th)/32.);
  double a=c,b=1;
  for(int i=0;i<=NR+1;i++){
   disk[i]+=(float)(weight*b);
   const double next=2.*c*a-b;b=a;a=next;
  }
 }
 disk[0]=1;
 for(int i=0;i<=ND+1;i++)decay[i]=exp(-i/256.);
}
static inline float eNeg(float s){
 if(s>=20.f)return 0.f;
 s*=256.f;int k=(int)s;
 return decay[k]+(s-k)*(decay[k+1]-decay[k]);
}
static inline float average(float s){
 if(s>=RMAX)return 0.f;
 s*=32.f;int k=(int)s;
 return disk[k]+(s-k)*(disk[k+1]-disk[k]);
}
static inline void setupWet(int l,int j,double k,int a,int b){
 Travel *v=&travels[l][j];v->k=k;v->inv=1./(1.-exp(-2.*k*HREF));
 v->a=a&(N-1);v->b=b&(N-1);
}
static inline void saveWet(int l,int j,float u,float v){
 Travel *c=&travels[l][j];
 c->vr=u;c->vi=v;
}
static void weights(double x,float *re,float *im){
 const int n=(int)__builtin_floor(x);
 const float frac=x-n;
 for(int j=0;j<N;j++){
  const int a=(n*j)&(N-1),b=(a+j)&(N-1);
  const int u=a*(S/N),v=b*(S/N);
  const int u1=(u+S/4)&(S-1),v1=(v+S/4)&(S-1);
  re[j]=sinus[u1]+frac*(sinus[v1]-sinus[u1]);
  im[j]=sinus[u]+frac*(sinus[v]-sinus[u]);
 }
}
static double particle[3];
EXPORT(orbit) unsigned orbit(int l,double x,double z,double depth,double radius,double bed){
 // Exact Fourier counterpart of the renderer's bilinear surface lookup.
 float rx[N],ix[N],rz[N],iz[N];
 weights(x,rx,ix);weights(z,rz,iz);
 double u=0,v=0,w=0;
 const float h=bed>.02?mn(4.0,bed):HREF;
 float d=mn(h,mx(depth,0.)),r=mx(radius,0.);
 for(int i=0;i<sizes[l];i++){
  const Travel *p=&travels[l][i];const Mode *m=&modes[l][i];
  const float kd=p->k*d;
  if(kd>=20.f)continue;
  const float press=average(p->k*r);
  if(press==0.f)continue;
  const int a=p->a,b=p->b;
  const float c=rx[a]*rz[b]-ix[a]*iz[b];
  const float s=rx[a]*iz[b]+ix[a]*rz[b];
  // Written in exponentials so that millimetre waves never overflow cosh.
  const float first=eNeg(kd),second=eNeg(p->k*(2.f*h-d));
  const float inv=h==(float)HREF?p->inv:1.f/(1.f-eNeg(2.f*h*p->k));
  const float f=2.f*inv*press;
  const float hv=-(c*p->vi+s*p->vr)*f*(first+second);
  u+=hv*m->thetaX;w+=hv*m->thetaZ;
  v+=(c*p->vr-s*p->vi)*f*(first-second);
 }
 particle[0]=u;particle[1]=v;particle[2]=w;
 return (unsigned)particle;
}
#ifdef CHECK_ORBIT
EXPORT(isolate) void isolate(int l,int a,int b,double t){
 for(int i=0;i<sizes[l];i++){
  Travel *e=&travels[l][i];
  if(e->a==(a&(N-1))&&e->b==(b&(N-1))){
   float w=modes[l][i].omega;e->vr=-.5*w*sin(w*t);e->vi=-.5*w*cos(w*t);
  }else saveWet(l,i,0,0);
 }
}
#endif
