// Light simulator: path traces the arena and writes the lightmap (irradiance)
// and a grid of light probes. gcc -O3 -march=native -ffast-math -fopenmp bake.c -o bake -lm
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#include <stdint.h>
#include <omp.h>
#define MB 512
static float A[3][MB], Bm[3][MB]; static float alb[MB][3], emi[MB][3]; static int nb, nf, S; static int NX, NY, NZ; static float PX0, PZ0, PDX, PDZ, PY[4];
static int lights[MB], nl; static float lpow[MB], lcdf[MB], lsum;
static const float SUN[3] = {0.50f, 0.74f, 0.45f}; static float sd[3];
static const float SUNC[3] = {15.0f, 10.6f, 6.2f};          // warm late sun
static void sky(const float *d, float *o) { float t = fmaxf(0, d[1]); float c = fmaxf(0, d[0]*sd[0]+d[1]*sd[1]+d[2]*sd[2]); float g = powf(c, 8) * 1.6f; o[0] = 0.95f + 0.25f*(1-t) + g; o[1] = 1.35f + g*0.7f; o[2] = 2.05f + g*0.35f; }
typedef struct { uint64_t s; } rng; static inline float rnd(rng *r) { r->s ^= r->s << 13; r->s ^= r->s >> 7; r->s ^= r->s << 17; return (r->s >> 40) * (1.0f / 16777216.0f); }
static inline int hit(const float *o, const float *d, float tmax, float *th, int *ax) {
  float ix = 1.0f/(fabsf(d[0])<1e-7f?1e-7f:d[0]), iy = 1.0f/(fabsf(d[1])<1e-7f?1e-7f:d[1]), iz = 1.0f/(fabsf(d[2])<1e-7f?1e-7f:d[2]);
  float tn[MB]; 
  #pragma omp simd
  for (int i = 0; i < nb; i++) {
    float a = (A[0][i]-o[0])*ix, b = (Bm[0][i]-o[0])*ix, c = (A[1][i]-o[1])*iy, e = (Bm[1][i]-o[1])*iy, f = (A[2][i]-o[2])*iz, g = (Bm[2][i]-o[2])*iz;
    float n = fmaxf(fmaxf(fminf(a,b), fminf(c,e)), fminf(f,g)), x = fminf(fminf(fmaxf(a,b), fmaxf(c,e)), fmaxf(f,g));
    tn[i] = (n <= x && n > 1e-4f) ? n : 1e9f;
  }
  int k = -1; float best = tmax; for (int i = 0; i < nb; i++) if (tn[i] < best) { best = tn[i]; k = i; }
  if (k < 0) return -1; *th = best;
  if (ax) { float m = -1e9; float I[3] = {ix,iy,iz}; for (int q = 0; q < 3; q++) { float t = fminf((A[q][k]-o[q])*I[q], (Bm[q][k]-o[q])*I[q]); if (t > m) { m = t; *ax = q; } } }
  return k;
}
static inline int blocked(const float *o, const float *d, float tmax) { float t; return hit(o, d, tmax - 1e-3f, &t, 0) >= 0; }
static void cosdir(const float *n, rng *r, float *d) { float u = rnd(r)*6.2831853f, v = rnd(r), s = sqrtf(v), c = sqrtf(1-v); float t[3] = {fabsf(n[0])>0.5f?0:1, fabsf(n[0])>0.5f?1:0, 0};
  float a[3] = {n[1]*t[2]-n[2]*t[1], n[2]*t[0]-n[0]*t[2], n[0]*t[1]-n[1]*t[0]}; float l = 1/sqrtf(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]); a[0]*=l;a[1]*=l;a[2]*=l;
  float b[3] = {n[1]*a[2]-n[2]*a[1], n[2]*a[0]-n[0]*a[2], n[0]*a[1]-n[1]*a[0]}; for (int i=0;i<3;i++) d[i] = a[i]*cosf(u)*s + b[i]*sinf(u)*s + n[i]*c; }
// direct light at p from lamps (and the sun when asked), as irradiance
static void direct(const float *p, const float *n, rng *r, int sun, float *E) {
  E[0]=E[1]=E[2]=0;
  // favour lamps that matter at this spot: power over squared distance
  float w8[MB], tw=0; for(int k=0;k<nl;k++){ int q=lights[k]; float dx=(A[0][q]+Bm[0][q])*.5f-p[0],dy=(A[1][q]+Bm[1][q])*.5f-p[1],dz=(A[2][q]+Bm[2][q])*.5f-p[2]; float g=dx*n[0]+dy*n[1]+dz*n[2]; w8[k]=lpow[k]/(dx*dx+dy*dy+dz*dz+0.4f)*(g>-1.5f?1:0.0f)+1e-6f; tw+=w8[k]; }
  float x=rnd(r)*tw; int k=0; while(k<nl-1&&x>w8[k]){x-=w8[k];k++;} int b=lights[k]; float pk=w8[k]/tw;
  // sample a point on one of the box's faces, by area
  float sx=Bm[0][b]-A[0][b], sy=Bm[1][b]-A[1][b], sz=Bm[2][b]-A[2][b]; float ar[3]={sy*sz,sx*sz,sx*sy}; float tot=2*(ar[0]+ar[1]+ar[2]); float q = rnd(r)*tot; int f=0; while (f<5 && q>ar[f/2]) { q-=ar[f/2]; f++; }
  int a=f/2, pos=f&1; float l[3]={A[0][b]+rnd(r)*sx, A[1][b]+rnd(r)*sy, A[2][b]+rnd(r)*sz}; l[a]=pos?Bm[a][b]+1e-3f:A[a][b]-1e-3f;
  float d[3]={l[0]-p[0],l[1]-p[1],l[2]-p[2]}; float d2=d[0]*d[0]+d[1]*d[1]+d[2]*d[2], dl=sqrtf(d2); for(int i=0;i<3;i++) d[i]/=dl;
  float cn=d[0]*n[0]+d[1]*n[1]+d[2]*n[2], cl=-d[a]*(pos?1:-1);
  if (cn>0 && cl>0 && !blocked(p,d,dl)) { float w=cn*cl/(d2+0.01f)*tot/pk; for(int i=0;i<3;i++) E[i]+=emi[b][i]*w; }
  if (sun) { float c=sd[0]*n[0]+sd[1]*n[1]+sd[2]*n[2]; if (c>0 && !blocked(p,sd,1e8f)) for(int i=0;i<3;i++) E[i]+=SUNC[i]*c; }
}
// light arriving along one random path from p; the first sun hit is left out (the game adds it live, with moving shadows)
static void gather(const float *p0, const float *n0, rng *r, float *E, int cosine) {
  float p[3]={p0[0],p0[1],p0[2]}, n[3]={n0[0],n0[1],n0[2]}, th[3]={1,1,1}, e[3];
  direct(p,n,r,0,e); for(int i=0;i<3;i++) E[i]+=e[i];
  for (int b=0;b<5;b++) {
    float d[3]; cosdir(n,r,d); float t; int ax; int k=hit(p,d,1e8f,&t,&ax);
    if (k<0) { float s[3]; sky(d,s); for(int i=0;i<3;i++) E[i]+=th[i]*s[i]*3.14159265f; return; }
    if (emi[k][0]+emi[k][1]+emi[k][2]>0) return;
    for(int i=0;i<3;i++) { p[i]+=d[i]*t; n[i]=0; } n[ax]=d[ax]>0?-1:1; for(int i=0;i<3;i++) { p[i]+=n[i]*2e-3f; th[i]*=alb[k][i]; }
    direct(p,n,r,1,e); for(int i=0;i<3;i++) E[i]+=fminf(th[i]*e[i],14.0f);
    if (b>1) { float m=fmaxf(th[0],fmaxf(th[1],th[2])); if (rnd(r)>m*1.4f) return; float g=1/fminf(1,m*1.4f); for(int i=0;i<3;i++) th[i]*=g; }
  }
}
int main(int c, char **v) {
  int spp = c>1?atoi(v[1]):256; float h[14]; FILE *f=fopen("level.bin","rb"); if(!f||fread(h,4,14,f)!=14) return 1;
  nb=h[0]; nf=h[1]; S=h[2]; NX=h[3]; NY=h[4]; NZ=h[5]; PX0=h[6]; PZ0=h[7]; PDX=h[8]; PDZ=h[9]; for(int i=0;i<4;i++) PY[i]=h[10+i];
  float l=1/sqrtf(SUN[0]*SUN[0]+SUN[1]*SUN[1]+SUN[2]*SUN[2]); for(int i=0;i<3;i++) sd[i]=SUN[i]*l;
  for(int i=0;i<nb;i++){ float q[12]; if(fread(q,4,12,f)!=12) return 1; for(int k=0;k<3;k++){A[k][i]=q[k];Bm[k][i]=q[3+k];alb[i][k]=q[6+k];emi[i][k]=q[9+k];} if(q[9]+q[10]+q[11]>0){ float sx=q[3]-q[0],sy=q[4]-q[1],sz=q[5]-q[2]; lpow[nl]=(q[9]+q[10]+q[11])*(sx*sy+sy*sz+sx*sz); lsum+=lpow[nl]; lcdf[nl]=lsum; lights[nl++]=i; } }
  float (*F)[8]=malloc(nf*32); if(fread(F,32,nf,f)!=nf) return 1; fclose(f);
  float *L=calloc(S*S*3,4); uint8_t *M=calloc(S*S,1);
  #pragma omp parallel for schedule(dynamic,1)
  for(int q=0;q<nf;q++){ int i=F[q][0],ax=F[q][1],pos=F[q][2],X=F[q][3],Y=F[q][4],W=F[q][5],H=F[q][6],turn=F[q][7]; int u=(ax+1)%3,w=(ax+2)%3; rng r={0x9E3779B97F4A7C15ull*(q+7)};
    float n[3]={0,0,0}; n[ax]=pos?1:-1; float *T=malloc(W*H*12); uint8_t *bad=calloc(W*H,1);
    for(int y=0;y<H;y++) for(int x=0;x<W;x++){ float E[3]={0,0,0}; int in=0; for(int s=0;s<spp;s++){ float a=(x+rnd(&r))/W,b=(y+rnd(&r))/H; if(turn){float t=a;a=b;b=t;} float p[3]; p[ax]=(pos?Bm[ax][i]:A[ax][i])+n[ax]*2e-3f; p[u]=A[u][i]+a*(Bm[u][i]-A[u][i]); p[w]=A[w][i]+b*(Bm[w][i]-A[w][i]);
          int inside=0; for(int k=0;k<nb;k++) if(k!=i&&p[0]>A[0][k]&&p[0]<Bm[0][k]&&p[1]>A[1][k]&&p[1]<Bm[1][k]&&p[2]>A[2][k]&&p[2]<Bm[2][k]&&emi[k][0]==0){inside=1;break;} if(inside){in++; if(s==24&&in==25)break; continue;} gather(p,n,&r,E,1); }
        int ok=spp-in; if(in==25&&spp>25) ok=0; bad[y*W+x]=ok<spp/12+1; for(int k=0;k<3;k++) T[(y*W+x)*3+k]=ok>0?E[k]/ok:0; }
    // fill texels hidden inside other boxes from their neighbours, then a light edge-aware blur
    for(int it=0;it<24;it++){ int ch=0; uint8_t *nb2=malloc(W*H); memcpy(nb2,bad,W*H); for(int y=0;y<H;y++)for(int x=0;x<W;x++) if(bad[y*W+x]){ float s[3]={0,0,0};int m=0; for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int a=x+dx,b=y+dy; if(a<0||b<0||a>=W||b>=H||bad[b*W+a])continue; for(int k=0;k<3;k++)s[k]+=T[(b*W+a)*3+k]; m++;} if(m){for(int k=0;k<3;k++)T[(y*W+x)*3+k]=s[k]/m; nb2[y*W+x]=0; ch=1;} } memcpy(bad,nb2,W*H); free(nb2); if(!ch)break; }
    for(int y=0;y<H;y++)for(int x=0;x<W;x++){ float *c0=T+(y*W+x)*3; float s[3]={0,0,0},ws=0; float l0=c0[0]+c0[1]+c0[2]; for(int dy=-2;dy<=2;dy++)for(int dx=-2;dx<=2;dx++){int a=x+dx,b=y+dy;if(a<0||b<0||a>=W||b>=H)continue; float *t=T+(b*W+a)*3; float d=(t[0]+t[1]+t[2]-l0)/(0.12f*l0+0.02f); float g=expf(-(dx*dx+dy*dy)*0.35f-d*d); for(int k=0;k<3;k++)s[k]+=t[k]*g; ws+=g;} float *o=L+((Y+y)*S+X+x)*3; for(int k=0;k<3;k++)o[k]=s[k]/ws; M[(Y+y)*S+X+x]=1; }
    free(T);free(bad); }
  // grow every island outwards so filtering never picks up black
  for(int it=0;it<3;it++){ uint8_t *N=malloc(S*S); memcpy(N,M,S*S); for(int y=0;y<S;y++)for(int x=0;x<S;x++) if(!M[y*S+x]){ float s[3]={0,0,0};int m=0; for(int dy=-1;dy<=1;dy++)for(int dx=-1;dx<=1;dx++){int a=x+dx,b=y+dy;if(a<0||b<0||a>=S||b>=S||!M[b*S+a])continue;for(int k=0;k<3;k++)s[k]+=L[(b*S+a)*3+k];m++;} if(m){for(int k=0;k<3;k++)L[(y*S+x)*3+k]=s[k]/m;N[y*S+x]=1;} } memcpy(M,N,S*S);free(N);}
  f=fopen("light.f32","wb"); fwrite(L,4,S*S*3,f); fclose(f);
  int np=NX*NY*NZ; float *P=calloc(np*18,4);
  #pragma omp parallel for schedule(dynamic,8)
  for(int q=0;q<np;q++){ rng r={0xD1B54A32D192ED03ull*(q+3)}; int ix=q%NX,iz=(q/NX)%NZ,iy=q/(NX*NZ); float p[3]={PX0+ix*PDX,PY[iy],PZ0+iz*PDZ}; p[0]=fminf(23.6f,fmaxf(-23.6f,p[0])); p[2]=fminf(17.6f,fmaxf(-17.6f,p[2]));
    for(int t=0;t<12;t++){ int in=-1; for(int k=0;k<nb;k++) if(p[0]>A[0][k]-.1f&&p[0]<Bm[0][k]+.1f&&p[1]>A[1][k]-.02f&&p[1]<Bm[1][k]+.02f&&p[2]>A[2][k]-.1f&&p[2]<Bm[2][k]+.1f){in=k;break;} if(in<0)break; float dx0=p[0]-A[0][in],dx1=Bm[0][in]-p[0],dz0=p[2]-A[2][in],dz1=Bm[2][in]-p[2]; float m=fminf(fminf(dx0,dx1),fminf(dz0,dz1)); if(m==dx0)p[0]=A[0][in]-.15f; else if(m==dx1)p[0]=Bm[0][in]+.15f; else if(m==dz0)p[2]=A[2][in]-.15f; else p[2]=Bm[2][in]+.15f; }
    for(int a=0;a<6;a++){ float n[3]={0,0,0}; n[a/2]=a&1?-1:1; float E[3]={0,0,0}; for(int s=0;s<spp*3;s++) gather(p,n,&r,E,1); for(int k=0;k<3;k++)P[(q*6+a)*3+k]=E[k]/(spp*3); } }
  f=fopen("probes.f32","wb"); fwrite(P,4,np*18,f); fclose(f); return 0; }
