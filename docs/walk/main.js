(()=>{var N1=Object.defineProperty;var U1=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var v0=(i,t)=>{for(var e in t)N1(i,e,{get:t[e],enumerable:!0})};var od={};v0(od,{AsyncCompress:()=>F3,AsyncDecompress:()=>k3,AsyncDeflate:()=>My,AsyncGunzip:()=>Sy,AsyncGzip:()=>F3,AsyncInflate:()=>Zm,AsyncUnzipInflate:()=>$3,AsyncUnzlib:()=>Ay,AsyncZipDeflate:()=>q3,AsyncZlib:()=>B3,Compress:()=>Nm,DecodeUTF8:()=>H3,Decompress:()=>Bm,Deflate:()=>ii,EncodeUTF8:()=>W3,FlateErrorCode:()=>N3,Gunzip:()=>td,Gzip:()=>Nm,Inflate:()=>In,Unzip:()=>j3,UnzipInflate:()=>K3,UnzipPassThrough:()=>Uy,Unzlib:()=>nd,Zip:()=>Y3,ZipDeflate:()=>X3,ZipPassThrough:()=>$c,Zlib:()=>Fm,compress:()=>O3,compressSync:()=>Um,decompress:()=>G3,decompressSync:()=>V3,deflate:()=>by,deflateSync:()=>th,gunzip:()=>wy,gunzipSync:()=>ed,gzip:()=>O3,gzipSync:()=>Um,inflate:()=>Jm,inflateSync:()=>_a,strFromU8:()=>km,strToU8:()=>Ps,unzip:()=>Q3,unzipSync:()=>tA,unzlib:()=>Ty,unzlibSync:()=>id,zip:()=>Z3,zipSync:()=>J3,zlib:()=>z3,zlibSync:()=>Om});function Ar(i,t){return typeof i=="function"&&(t=i,i={}),this.ondata=t,i}function by(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[va],function(n){return Ls(th(n.data[0],n.data[1]))},0,e)}function th(i,t){return wr(i,t||{},0,0)}function Jm(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[ga],function(n){return Ls(_a(n.data[0],Vm(n.data[1])))},1,e)}function _a(i,t){return Qc(i,{i:2},t&&t.out,t&&t.dictionary)}function O3(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[va,gy,function(){return[Um]}],function(n){return Ls(Um(n.data[0],n.data[1]))},2,e)}function Um(i,t){t||(t={});var e=pa(),n=i.length;e.p(i);var s=wr(i,t,Xm(t),8),r=s.length;return Hm(s,t),Ae(s,r-8,e.d()),Ae(s,r-4,n),s}function wy(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[ga,vy,function(){return[ed]}],function(n){return Ls(ed(n.data[0],n.data[1]))},3,e)}function ed(i,t){var e=Wm(i),n=i.length-e-8,s=_y(i);return(n<0||s>n*1032)&&Jt(6,"invalid gzip data"),Qc(i.subarray(e,-8),{i:2},t&&t.out||new ce(s),t&&t.dictionary)}function z3(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[va,xy,function(){return[Om]}],function(n){return Ls(Om(n.data[0],n.data[1]))},4,e)}function Om(i,t){t||(t={});var e=rd();e.p(i);var n=wr(i,t,t.dictionary?6:2,4);return qm(n,t),Ae(n,n.length-4,e.d()),n}function Ty(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),xa(i,t,[ga,yy,function(){return[id]}],function(n){return Ls(id(n.data[0],Vm(n.data[1])))},5,e)}function id(i,t){return Qc(i.subarray(Ym(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function G3(i,t,e){return e||(e=t,t={}),typeof e!="function"&&Jt(7),i[0]==31&&i[1]==139&&i[2]==8?wy(i,t,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Jm(i,t,e):Ty(i,t,e)}function V3(i,t){return i[0]==31&&i[1]==139&&i[2]==8?ed(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?_a(i,t):id(i,t)}function Ps(i,t){if(t){for(var e=new ce(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(ny)return ny.encode(i);for(var s=i.length,r=new ce(i.length+(i.length>>1)),o=0,a=function(h){r[o++]=h},n=0;n<s;++n){if(o+5>r.length){var l=new ce(o+8+(s-n<<1));l.set(r),r=l}var c=i.charCodeAt(n);c<128||t?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|i.charCodeAt(++n)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return si(r,0,o)}function km(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(zm)return zm.decode(i);var s=Ry(i),r=s.s,e=s.r;return e.length&&Jt(8),r}}function Z3(i,t,e){e||(e=t,t={}),typeof e!="function"&&Jt(7);var n=Object.create(null);Km(i,"",n,t);var s=Object.keys(n),r=s.length,o=0,a=0,l=r,c=new Array(r),h=[],f=function(){for(var g=0;g<h.length;++g)h[g]()},u=function(g,y){Sr(function(){e(g,y)})};Sr(function(){u=e});var d=function(){for(var g=new ce(a+$m(l,o)),y=o,M=a-o,b=0;b<l;++b){var w=c[b];try{g.set(w.c,ha(g,w.o,w,w.f,w.u,w.c.length,-1)),o=ha(g,o,w,w.f,w.u,w.c.length,w.o,w.m)}catch(S){return u(S,null)}}jm(g,o,0,c.length,M,y),u(null,g)};r||d();for(var p=function(g){var y=s[g],M=n[y],b=M[0],w=M[1],S=pa(),x=b.length;S.p(b);var _=Ps(y),R=_.length,A=w.comment,P=A&&Ps(A),I=P?P.length:0,E,C=w.level==0?0:8,D=function(B,F){if(B)g=l,f(),u(B,null);else{var H=F.length;c[g]=ma(w,{size:x,crc:S.d(),c:F,f:_,m:P,u:R!=y.length||P&&A.length!=I,o,compression:C});var T=30+R+E+ca(x,H,-1)+H;a+=T+46+R+E+ca(x,H,o)+I,o+=T,--r||d()}};try{E=Kc(w.extra),R>65535&&Jt(11),I>65535&&Jt(15),C?x<16e4?Sr(function(){try{D(null,th(b,w))}catch(B){D(B,null)}}):h.push(by(b,w,D)):D(null,b)}catch(B){D(B,null)}v=g},v,m=0;m<l;++m)p(m),m=v;return f}function J3(i,t){t||(t={});var e=Object.create(null),n=[];Km(i,"",e,t);var s=0,r=0;for(var o in e){var a=e[o],l=a[0],c=a[1],h=c.level==0?0:8,f=Ps(o),u=f.length,d=c.comment,p=d&&Ps(d),v=p?p.length:0,m=Kc(c.extra);u>65535&&Jt(11),v>65535&&Jt(15);var g=h?th(l,c):l,y=g.length,M=pa();M.p(l),n.push(ma(c,{size:l.length,crc:M.d(),c:g,f,m:p,u:u!=o.length||p&&d.length!=v,o:s,compression:h}));var b=30+u+m+ca(l.length,y,-1)+y;r+=b+46+u+m+ca(l.length,y,s)+v,s+=b}for(var w=new ce(r+$m(n.length,s)),S=s,x=r-s,_=0;_<n.length;++_){var f=n[_];w.set(f.c,ha(w,f.o,f,f.f,f.u,f.c.length,-1)),s=ha(w,s,f,f.f,f.u,f.c.length,f.o,f.m)}return jm(w,s,0,n.length,x,S),w}function Q3(i,t,e){e||(e=t,t={}),typeof e!="function"&&Jt(7);var n=[],s=function(){for(var y=0;y<n.length;++y)n[y]()},r=Object.create(null),o=function(y,M){Sr(function(){e(y,M)})};Sr(function(){o=e});for(var a=i.length,l=a-22;Xe(i,l)!=101010256;--l)if(l<0||a-l>65558)return o(Jt(13,0,1),null),s;var c=Rn(i,l+8),h=Xe(i,l+16);if(Xe(i,l-20)==117853008){var f=br(i,l-12);Xe(i,f)==101075792&&(c=Xe(i,f+32),h=br(i,f+48))}if(c)for(var u=c,d=t&&t.filter,p=t&&t.filenameDecoder,v=function(y){var M,b=function(D,B){D?(y=u,s(),o(D,null)):(B&&(r[M]=B),--c||o(null,r))};try{var w=Dy(i,h,p),S=w[0],x=w[1],_=w[2],R=w[3],A=w[4],P=w[5],I=w[6],E=w[7],C=Iy(i,E);M=A,h=P,(h>a||C+_>a||S==8&&R>_*1032)&&Jt(13),!d||d({name:M,compression:S,mtime:x,attrs:I,size:_,originalSize:R})?S?S==8?R<524288||_>.8*R?Sr(function(){try{b(null,_a(i.subarray(C,C+_),{out:new ce(R)}))}catch(D){b(D,null)}}):n.push(Jm(si(i,C,C+_),{size:R,consume:!0},b)):Jt(14,"unknown compression type "+S):b(null,si(i,C,C+_)):b(null,null)}catch(D){b(D,null)}m=y},m,g=0;g<u;++g)v(g),g=m;else o(null,r);return s}function tA(i,t){for(var e=Object.create(null),n=i.length,s=n-22;Xe(i,s)!=101010256;--s)(s<0||n-s>65558)&&Jt(13);var r=Rn(i,s+8),o=Xe(i,s+16);if(Xe(i,s-20)==117853008){var a=br(i,s-12);Xe(i,a)==101075792&&(r=Xe(i,a+32),o=br(i,a+48))}if(!r)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,h=0;h<r;++h){var f=Dy(i,o,c),u=f[0],d=f[1],p=f[2],v=f[3],m=f[4],g=f[5],y=f[6],M=f[7],b=Iy(i,M);o=g,(o>n||b+p>n||u==8&&v>p*1032)&&Jt(13),(!l||l({name:m,compression:u,mtime:d,attrs:y,size:p,originalSize:v}))&&(u?u==8?e[m]=_a(i.subarray(b,b+p),{out:new ce(v)}):Jt(14,"unknown compression type "+u):e[m]=si(i,b,b+p))}return e}var ey,D3,ce,Cn,jc,ua,fa,Zc,iy,sy,Gm,jf,ry,oy,Pm,Jc,ns,Te,ni,ss,Te,Te,Te,Te,la,Te,ay,ly,cy,hy,Jf,ei,Kf,da,si,N3,uy,Jt,Qc,Ui,oa,$f,Qf,Lm,aa,sd,Dm,fy,is,dy,py,pa,rd,wr,ma,U3,Zf,my,ga,va,gy,vy,xy,yy,Ls,Vm,xa,ya,Rn,Xe,br,Ae,Fi,Hm,Wm,_y,Xm,qm,Ym,ii,My,In,Zm,Nm,F3,td,Sy,Fm,B3,nd,Ay,Bm,k3,Km,ny,zm,Ey,Ry,H3,W3,Cy,Iy,Py,Ly,Dy,Ny,Kc,ca,ha,$m,jm,$c,X3,q3,Y3,Uy,K3,$3,j3,Sr,ad=U1(()=>{ey={},D3=(function(i,t,e,n){var s=new Worker(ey[t]||(ey[t]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(r){var o=r.data,a=o.$e$;if(a){var l=new Error(a[0]);l.code=a[1],l.stack=a[2],n(l,null)}else n(null,o)},s.postMessage(e),s}),ce=Uint8Array,Cn=Uint16Array,jc=Int32Array,ua=new ce([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),fa=new ce([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Zc=new ce([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),iy=function(i,t){for(var e=new Cn(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new jc(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},sy=iy(ua,2),Gm=sy.b,jf=sy.r;Gm[28]=258,jf[258]=28;ry=iy(fa,0),oy=ry.b,Pm=ry.r,Jc=new Cn(32768);for(Te=0;Te<32768;++Te)ns=(Te&43690)>>1|(Te&21845)<<1,ns=(ns&52428)>>2|(ns&13107)<<2,ns=(ns&61680)>>4|(ns&3855)<<4,Jc[Te]=((ns&65280)>>8|(ns&255)<<8)>>1;ni=(function(i,t,e){for(var n=i.length,s=0,r=new Cn(t);s<n;++s)i[s]&&++r[i[s]-1];var o=new Cn(t);for(s=1;s<t;++s)o[s]=o[s-1]+r[s-1]<<1;var a;if(e){a=new Cn(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],h=t-i[s],f=o[i[s]-1]++<<h,u=f|(1<<h)-1;f<=u;++f)a[Jc[f]>>l]=c}else for(a=new Cn(n),s=0;s<n;++s)i[s]&&(a[s]=Jc[o[i[s]-1]++]>>15-i[s]);return a}),ss=new ce(288);for(Te=0;Te<144;++Te)ss[Te]=8;for(Te=144;Te<256;++Te)ss[Te]=9;for(Te=256;Te<280;++Te)ss[Te]=7;for(Te=280;Te<288;++Te)ss[Te]=8;la=new ce(32);for(Te=0;Te<32;++Te)la[Te]=5;ay=ni(ss,9,0),ly=ni(ss,9,1),cy=ni(la,5,0),hy=ni(la,5,1),Jf=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},ei=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},Kf=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},da=function(i){return(i+7)/8|0},si=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new ce(i.subarray(t,e))},N3={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15},uy=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Jt=function(i,t,e){var n=new Error(t||uy[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,Jt),!e)throw n;return n},Qc=function(i,t,e,n){var s=i.length,r=n?n.length:0,o=s*8,a=!e,l=t.i,c=a||l!=2,h=t.f||0,f=t.p||0,u=t.b||0,d=t.l,p=t.d,v=t.m,m=t.n;if(!s||h&&!d)return a?new ce(0):e.subarray(0,t.b||0);a&&(e=new ce(s*3));var g=function(Q){var ut=e.length;if(Q>ut){var xt=new ce(Math.max(ut*2,Q));xt.set(e),e=xt}};do{if(!d){h=ei(i,f,1);var y=ei(i,f+1,3);if(f+=3,y)if(y==1)d=ly,p=hy,v=9,m=5;else if(y==2){var S=ei(i,f,31)+257,x=ei(i,f+10,15)+4,_=S+ei(i,f+5,31)+1;f+=14;for(var R=new ce(_),A=new ce(19),P=0;P<x;++P)A[Zc[P]]=ei(i,f+P*3,7);f+=x*3;for(var I=Jf(A),E=(1<<I)-1,C=ni(A,I,1),P=0;P<_;){var D=C[ei(i,f,E)];f+=D&15;var M=D>>4;if(M<16)R[P++]=M;else{var B=0,F=0;for(M==16?(F=3+ei(i,f,3),f+=2,B=R[P-1]):M==17?(F=3+ei(i,f,7),f+=3):M==18&&(F=11+ei(i,f,127),f+=7);F--;)R[P++]=B}}var H=R.subarray(0,S),T=R.subarray(S);v=Jf(H),m=Jf(T),d=ni(H,v,1),p=ni(T,m,1)}else Jt(1);else{var M=da(f)+4,b=i[M-4]|i[M-3]<<8,w=M+b;if(w>s){l&&Jt(0);break}c&&g(u+b),e.set(i.subarray(M,Math.min(w,M+e.length-u)),u),t.b=u+=b,t.p=f=w*8,t.f=h;continue}if(f>o){l&&Jt(0);break}}c&&g(u+131072);for(var N=(1<<v)-1,W=(1<<m)-1,J=f;;J=f){var B=d[Kf(i,f)&N],q=B>>4;if(f+=B&15,f>o){l&&Jt(0);break}if(B||Jt(2),q<256)e[u++]=q;else if(q==256){J=f,d=null;break}else{var G=q-254;if(q>264){var P=q-257,L=ua[P];G=ei(i,f,(1<<L)-1)+Gm[P],f+=L}var O=p[Kf(i,f)&W],j=O>>4;O||Jt(3),f+=O&15;var T=oy[j];if(j>3){var L=fa[j];T+=Kf(i,f)&(1<<L)-1,f+=L}if(f>o){l&&Jt(0);break}c&&g(u+131072);var V=u+G;if(u<T){var K=r-T,rt=Math.min(T,V);for(K+u<0&&Jt(3);u<rt;++u)e[u]=n[K+u]}for(;u<V;++u)e[u]=e[u-T]}}t.l=d,t.p=J,t.b=u,t.f=h,d&&(h=1,t.m=v,t.d=p,t.n=m)}while(!h&&(c||u<e.length));return u!=e.length&&a?si(e,0,u):e.subarray(0,u)},Ui=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},oa=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},$f=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(s<=1){var o=s&&e[0].s,a=new ce(o+1);return a[o]=1,{t:a,l:1}}e.sort(function(S,x){return S.f-x.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],h=0,f=1,u=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};f!=s-1;)l=e[e[h].f<e[u].f?h++:u++],c=e[h!=f&&e[h].f<e[u].f?h++:u++],e[f++]={s:-1,f:l.f+c.f,l,r:c};for(var d=r[0].s,n=1;n<s;++n)r[n].s>d&&(d=r[n].s);var p=new Cn(d+1),v=Qf(e[f-1],p,0);if(v>t){var n=0,m=0,g=v-t,y=1<<g;for(r.sort(function(x,_){return p[_.s]-p[x.s]||x.f-_.f});n<s;++n){var M=r[n].s;if(p[M]>t)m+=y-(1<<v-p[M]),p[M]=t;else break}for(m>>=g;m>0;){var b=r[n].s;p[b]<t?m-=1<<t-p[b]++-1:++n}for(;n>=0&&m;--n){var w=r[n].s;p[w]==t&&(--p[w],++m)}v=t}return{t:new ce(p),l:v}},Qf=function(i,t,e){return i.s==-1?Math.max(Qf(i.l,t,e+1),Qf(i.r,t,e+1)):t[i.s]=e},Lm=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new Cn(++t),n=0,s=i[0],r=1,o=function(l){e[n++]=l},a=1;a<=t;++a)if(i[a]==s&&a!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)o(32754);r>2&&(o(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(o(s),--r;r>6;r-=6)o(8304);r>2&&(o(r-3<<5|8208),r=0)}for(;r--;)o(s);r=1,s=i[a]}return{c:e.subarray(0,n),n:t}},aa=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},sd=function(i,t,e){var n=e.length,s=da(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},Dm=function(i,t,e,n,s,r,o,a,l,c,h){Ui(t,h++,e),++s[256];for(var f=$f(s,15),u=f.t,d=f.l,p=$f(r,15),v=p.t,m=p.l,g=Lm(u),y=g.c,M=g.n,b=Lm(v),w=b.c,S=b.n,x=new Cn(19),_=0;_<y.length;++_)++x[y[_]&31];for(var _=0;_<w.length;++_)++x[w[_]&31];for(var R=$f(x,7),A=R.t,P=R.l,I=19;I>4&&!A[Zc[I-1]];--I);var E=c+5<<3,C=aa(s,ss)+aa(r,la)+o,D=aa(s,u)+aa(r,v)+o+14+3*I+aa(x,A)+2*x[16]+3*x[17]+7*x[18];if(l>=0&&E<=C&&E<=D)return sd(t,h,i.subarray(l,l+c));var B,F,H,T;if(Ui(t,h,1+(D<C)),h+=2,D<C){B=ni(u,d,0),F=u,H=ni(v,m,0),T=v;var N=ni(A,P,0);Ui(t,h,M-257),Ui(t,h+5,S-1),Ui(t,h+10,I-4),h+=14;for(var _=0;_<I;++_)Ui(t,h+3*_,A[Zc[_]]);h+=3*I;for(var W=[y,w],J=0;J<2;++J)for(var q=W[J],_=0;_<q.length;++_){var G=q[_]&31;Ui(t,h,N[G]),h+=A[G],G>15&&(Ui(t,h,q[_]>>5&127),h+=q[_]>>12)}}else B=ay,F=ss,H=cy,T=la;for(var _=0;_<a;++_){var L=n[_];if(L>255){var G=L>>18&31;oa(t,h,B[G+257]),h+=F[G+257],G>7&&(Ui(t,h,L>>23&31),h+=ua[G]);var O=L&31;oa(t,h,H[O]),h+=T[O],O>3&&(oa(t,h,L>>5&8191),h+=fa[O])}else oa(t,h,B[L]),h+=F[L]}return oa(t,h,B[256]),h+F[256]},fy=new jc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),is=new ce(0),dy=function(i,t,e,n,s,r){var o=r.z==null?i.length:r.z,a=new ce(n+o+5*(1+Math.ceil(o/7e3))+s),l=a.subarray(n,a.length-s),c=r.l,h=(r.r||0)&7,f=r.w||0;if(t){h&&(l[0]=r.r>>3);for(var u=fy[t-1],d=u>>13,p=u&8191,v=(1<<e)-1,m=r.p||new Cn(32768),g=r.h||new Cn(v+1),y=Math.ceil(e/3),M=2*y,b=function(lt){return(i[lt]^i[lt+1]<<y^i[lt+2]<<M)&v},w=new jc(25e3),S=new Cn(288),x=new Cn(32),_=0,R=0,A=r.i||0,P=0,I=f;A+2<o;++A){var E=b(A),C=A&32767,D=g[E];if(m[C]=D,g[E]=C,f<=A){var B=o-A;if((_>7e3||P>24576)&&(B>423||!c)){h=Dm(i,l,0,w,S,x,R,P,I,A-I,h),P=_=R=0,I=A;for(var F=0;F<286;++F)S[F]=0;for(var F=0;F<30;++F)x[F]=0}var H=2,T=0,N=p,W=C-D&32767;if(B>2&&E==b(A-W))for(var J=Math.min(d,B)-1,q=Math.min(32767,A),G=Math.min(258,B);W<=q&&--N&&C!=D;){if(i[A+H]==i[A+H-W]){for(var L=0;L<G&&i[A+L]==i[A+L-W];++L);if(L>H){if(H=L,T=W,L>J)break;for(var O=Math.min(W,L-2),j=0,F=0;F<O;++F){var V=A-W+F&32767,K=m[V],rt=V-K&32767;rt>j&&(j=rt,D=V)}}}C=D,D=m[C],W+=C-D&32767}if(T){w[P++]=268435456|jf[H]<<18|Pm[T];var Q=jf[H]&31,ut=Pm[T]&31;R+=ua[Q]+fa[ut],++S[257+Q],++x[ut],f=A+H,++_}else w[P++]=i[A],++S[i[A]]}}for(A=Math.max(A,f);A<o;++A)w[P++]=i[A],++S[i[A]];h=Dm(i,l,c,w,S,x,R,P,I,A-I,h),c||(r.r=h&7|l[h/8|0]<<3,h-=7,r.h=g,r.p=m,r.i=A)}else{for(var xt=Math.max(o,f+c),A=f;A<xt;A+=65535){var nt=A+65535;nt>=o&&(l[h/8|0]=c,nt=o),h=sd(l,h+1,i.subarray(A,nt))}r.i=o}return si(a,0,n+da(h)+s)},py=(function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i})(),pa=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=py[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}},rd=function(){var i=1,t=0;return{p:function(e){for(var n=i,s=t,r=e.length|0,o=0;o!=r;){for(var a=Math.min(o+2655,r);o<a;++o)s+=n+=e[o];n=(n&65535)+15*(n>>16),s=(s&65535)+15*(s>>16)}i=n,t=s},d:function(){return i%=65521,t%=65521,(i&255)<<24|(i&65280)<<8|(t&255)<<8|t>>8}}},wr=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),o=new ce(r.length+i.length);o.set(r),o.set(i,r.length),i=o,s.w=r.length}return dy(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},ma=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e},U3=function(i,t,e){for(var n=i(),s=i.toString(),r=s.slice(s.indexOf("[")+1,s.lastIndexOf("]")).replace(/\s+/g,"").split(","),o=0;o<n.length;++o){var a=n[o],l=r[o];if(typeof a=="function"){t+=";"+l+"=";var c=a.toString();if(a.prototype)if(c.indexOf("[native code]")!=-1){var h=c.indexOf(" ",8)+1;t+=c.slice(h,c.indexOf("(",h))}else{t+=c;for(var f in a.prototype)t+=";"+l+".prototype."+f+"="+a.prototype[f].toString()}else t+=c}else e[l]=a}return t},Zf=[],my=function(i,t,e,n,s){if(!Zf[n]){for(var r="",o={},a=0;a<i.length;++a)r=U3(i[a],r,o);Zf[n]={c:r,e:o}}var l=ma({},Zf[n].e);return D3(Zf[n].c+";$x$="+e.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+t+"}",n,l,s)},ga=function(){return[ce,Cn,jc,ua,fa,Zc,Gm,oy,ly,hy,Jc,uy,ni,Jf,ei,Kf,da,si,Jt,Qc,_a,Ls,Vm]},va=function(){return[ce,Cn,jc,ua,fa,Zc,jf,Pm,ay,ss,cy,la,Jc,fy,is,ni,Ui,oa,$f,Qf,Lm,aa,sd,Dm,da,si,dy,wr,th,Ls]},gy=function(){return[Hm,Xm,Ae,pa,py]},vy=function(){return[Wm,_y]},xy=function(){return[qm,Ae,rd]},yy=function(){return[Ym]},Ls=function(i){return postMessage(i,[i.buffer])},Vm=function(i){return i&&{out:i.size&&new ce(i.size),dictionary:i.dictionary}},xa=function(i,t,e,n,s,r){var o=my(e,"onmessage=$x$",n,s,function(a,l){o.terminate(),r(a,l)});return o.postMessage([i,t],t.consume?[i.buffer]:[]),function(){o.terminate()}},ya=function(i,t,e,n,s,r,o){var a=0,l=my(i,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",n,s,function(c,h){t.ondata||Jt(5),c?(l.terminate(),t.ondata(c,null,null)):Array.isArray(h)?h.length==1?(t.queuedSize-=h[0],t.ondrain&&t.ondrain(h[0]),a==3&&!t.queuedSize&&l.terminate()):(h[1]&&(a|=2),t.ondata(c,h[0],h[1])):o(h)});l.postMessage(e),t.queuedSize=0,t.push=function(c,h){t.ondata||Jt(5),a&&t.ondata(Jt(4,0,1),null,null),t.queuedSize+=c.length,h&&(a|=1),l.postMessage([c,h],Object.prototype.toString.call(c.buffer)=="[object ArrayBuffer]"?[c.buffer]:[])},t.terminate=function(){l.terminate()},r&&(t.flush=function(c){l.postMessage([0,c])})},Rn=function(i,t){return i[t]|i[t+1]<<8},Xe=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},br=function(i,t){return Xe(i,t)+Xe(i,t+4)*4294967296},Ae=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8},Fi=function(i,t,e){for(;e;++t)e-=i[t]=e%256,e/=256},Hm=function(i,t){var e=t.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=t.level<2?4:t.level==9?2:0,i[9]=3,t.mtime!=0&&Ae(i,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),e){i[3]=8;for(var n=0;n<=e.length;++n)i[n+10]=e.charCodeAt(n)}},Wm=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&Jt(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},_y=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},Xm=function(i){return 10+(i.filename?i.filename.length+1:0)},qm=function(i,t){var e=t.level,n=e==0?0:e<6?1:e==9?3:2;if(i[0]=120,i[1]=n<<6|(t.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,t.dictionary){var s=rd();s.p(t.dictionary),Ae(i,2,s.d())}},Ym=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&Jt(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&Jt(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};ii=(function(){function i(t,e){if(typeof t=="function"&&(e=t,t={}),this.ondata=e,this.o=t||{},this.s={l:0,z:0},this.b=new ce(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n),this.s.z=this.s.w=n.length}}return i.prototype.p=function(t,e){this.ondata(wr(t,this.o,0,0,this.s),e)},i.prototype.push=function(t,e){this.ondata||Jt(5),this.s.l&&Jt(4);var n=t.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var s=new ce(n&-32768);s.set(this.b.subarray(0,this.s.z)),this.b=s}var r=this.b.length-this.s.z;this.b.set(t.subarray(0,r),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(r),32768),this.s.z=t.length-r+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=e&1,(this.s.z>this.s.w+8191||e)&&(this.p(this.b,e||!1),this.s.w=this.s.i,this.s.i-=2),e&&(this.s=this.o={l:1},this.b=is)},i.prototype.flush=function(t){if(this.ondata||Jt(5),this.s.l&&Jt(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var e=new ce(6);e[0]=this.s.r>>3;var n=sd(e,(this.s.r&7)+1,is);this.s.r=0,this.ondata(e.subarray(0,n>>3),!1)}},i})(),My=(function(){function i(t,e){ya([va,function(){return[ii]}],this,Ar.call(this,t,e),function(n){return new ii(n)},6,1)}return i})();In=(function(){function i(t,e){typeof t=="function"&&(e=t,t={}),this.ondata=e;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new ce(32768),this.p=new ce(0),n&&this.o.set(n)}return i.prototype.e=function(t){if(this.ondata||Jt(5),this.d&&Jt(4),!this.p.length)this.p=t;else if(t.length){var e=new ce(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}},i.prototype.c=function(t){this.s.i=+(this.d=t||!1);var e=this.s.b,n=Qc(this.p,this.s,this.o);if(this.ondata(si(n,e,this.s.b),this.d),this.o=new ce(n.buffer,n.byteOffset),this.s.b>262144){var s=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new ce(524288)),this.o.set(s),this.s.b=32768}this.p=si(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(t,e){this.e(t),this.c(e)},i})(),Zm=(function(){function i(t,e){ya([ga,function(){return[In]}],this,Ar.call(this,t,e),function(n){return new In(n)},7,0)}return i})();Nm=(function(){function i(t,e){this.c=pa(),this.l=0,this.v=1,ii.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),this.l+=t.length,ii.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var n=wr(t,this.o,this.v&&Xm(this.o),e&&8,this.s);this.v&&(Hm(n,this.o),this.v=0),e&&(Ae(n,n.length-8,this.c.d()),Ae(n,n.length-4,this.l)),this.ondata(n,e)},i.prototype.flush=function(t){ii.prototype.flush.call(this,t)},i})(),F3=(function(){function i(t,e){ya([va,gy,function(){return[ii,Nm]}],this,Ar.call(this,t,e),function(n){return new Nm(n)},8,1)}return i})();td=(function(){function i(t,e){this.v=1,this.r=0,In.call(this,t,e)}return i.prototype.push=function(t,e){for(;;){if(In.prototype.e.call(this,t),this.r+=t.length,this.v){var n=this.p.subarray(this.v-1),s=n.length>3?Wm(n):4;if(s>n.length){if(!e)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(s),this.v=0}if(In.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=da(this.s.p)+9,this.s={i:0},this.o=new ce(0),t=new ce(0)}e&&In.prototype.c.call(this,e)},i})(),Sy=(function(){function i(t,e){var n=this;ya([ga,vy,function(){return[In,td]}],this,Ar.call(this,t,e),function(s){var r=new td(s);return r.onmember=function(o){return postMessage(o)},r},9,0,function(s){return n.onmember&&n.onmember(s)})}return i})();Fm=(function(){function i(t,e){this.c=rd(),this.v=1,ii.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),ii.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var n=wr(t,this.o,this.v&&(this.o.dictionary?6:2),e&&4,this.s);this.v&&(qm(n,this.o),this.v=0),e&&Ae(n,n.length-4,this.c.d()),this.ondata(n,e)},i.prototype.flush=function(t){ii.prototype.flush.call(this,t)},i})(),B3=(function(){function i(t,e){ya([va,xy,function(){return[ii,Fm]}],this,Ar.call(this,t,e),function(n){return new Fm(n)},10,1)}return i})();nd=(function(){function i(t,e){In.call(this,t,e),this.v=t&&t.dictionary?2:1}return i.prototype.push=function(t,e){if(In.prototype.e.call(this,t),this.v){if(this.p.length<6&&!e)return;this.p=this.p.subarray(Ym(this.p,this.v-1)),this.v=0}e&&(this.p.length<4&&Jt(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),In.prototype.c.call(this,e)},i})(),Ay=(function(){function i(t,e){ya([ga,yy,function(){return[In,nd]}],this,Ar.call(this,t,e),function(n){return new nd(n)},11,0)}return i})();Bm=(function(){function i(t,e){this.o=Ar.call(this,t,e)||{},this.G=td,this.I=In,this.Z=nd}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,n){t.ondata(e,n)}},i.prototype.push=function(t,e){if(this.ondata||Jt(5),this.s)this.s.push(t,e);else{if(this.p&&this.p.length){var n=new ce(this.p.length+t.length);n.set(this.p),n.set(t,this.p.length),this.p=n}else this.p=t;(this.p.length>2||e)&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,e),this.p=null)}},i})(),k3=(function(){function i(t,e){Bm.call(this,t,e),this.queuedSize=0,this.G=Sy,this.I=Zm,this.Z=Ay}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,n,s){t.ondata(e,n,s)},this.s.ondrain=function(e){t.queuedSize-=e,t.ondrain&&t.ondrain(e)}},i.prototype.push=function(t,e){this.queuedSize+=t.length,Bm.prototype.push.call(this,t,e)},i})();Km=function(i,t,e,n){for(var s in i){var r=i[s],o=t+s,a=n;Array.isArray(r)&&(a=ma(n,r[1]),r=r[0]),ArrayBuffer.isView(r)?e[o]=[r,a]:(e[o+="/"]=[new ce(0),a],Km(r,o,e,n))}},ny=typeof TextEncoder<"u"&&new TextEncoder,zm=typeof TextDecoder<"u"&&new TextDecoder,Ey=0;try{zm.decode(is,{stream:!0}),Ey=1}catch{}Ry=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:si(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}},H3=(function(){function i(t){this.ondata=t,Ey?this.t=new TextDecoder:this.p=is}return i.prototype.push=function(t,e){if(this.ondata||Jt(5),e=!!e,this.t){this.ondata(this.t.decode(t,{stream:!0}),e),e&&(this.t.decode().length&&Jt(8),this.t=null);return}this.p||Jt(4);var n=new ce(this.p.length+t.length);n.set(this.p),n.set(t,this.p.length);var s=Ry(n),r=s.s,o=s.r;e?(o.length&&Jt(8),this.p=null):this.p=o,this.ondata(r,e)},i})(),W3=(function(){function i(t){this.ondata=t,this.p=""}return i.prototype.push=function(t,e){if(this.ondata||Jt(5),this.d&&Jt(4),t=this.p+t,t&&!e){var n=t.length-((t.charCodeAt(t.length-1)&64512)==55296);this.p=t.slice(n),t=t.slice(0,n)}this.ondata(Ps(t),this.d=e||!1)},i})();Cy=function(i){return i==1?3:i<6?2:i==9?1:0},Iy=function(i,t){return t+30+Rn(i,t+26)+Rn(i,t+28)},Py=function(i,t,e){return t?km(i):e?e(i):km(i,!0)},Ly=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},Dy=function(i,t,e){var n=Rn(i,t+28),s=Rn(i,t+30),r=Py(i.subarray(t+46,t+46+n),Rn(i,t+8)&2048,e),o=t+46+n,a=Ny(i,o,s,Xe(i,t+20),Xe(i,t+24),Xe(i,t+42)),l=a[0],c=a[1],h=a[2];return[Rn(i,t+10),Ly(Xe(i,t+12)),l,c,r,o+s+Rn(i,t+32),Xe(i,t+38),h]},Ny=function(i,t,e,n,s,r){var o=n==4294967295,a=s==4294967295,l=r==4294967295,c=t+e,h=o+a+l;if(h){for(;t+4<c;t+=4+Rn(i,t+2))if(Rn(i,t)==1)return[o?br(i,t+4+8*a):n,a?br(i,t+4):s,l?br(i,t+4+8*(a+o)):r,1]}return[n,s,r,0]},Kc=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;t+=n+4}return t>65535&&Jt(9),t},ca=function(i,t,e){return Math.max(i,t,e)>4294967295?e<0?20:28:0},ha=function(i,t,e,n,s,r,o,a){var l=n.length,c=a&&a.length,h=e.extra,f=e.size;h&&h[1]&&Jt(9),Ae(i,t,o>=0?33639248:67324752),t+=4,o>=0&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(r<0&&8),i[t++]=s&&8,i[t++]=e.compression,i[t++]=e.compression>>8;var u=new Date(e.mtime==null?Date.now():e.mtime),d=u.getFullYear()-1980;if((d<0||d>119)&&Jt(10),Ae(i,t,d<<25|u.getMonth()+1<<21|u.getDate()<<16|u.getHours()<<11|u.getMinutes()<<5|u.getSeconds()>>1),t+=4,r>=0){var p=ca(f,r,o);if(p){var v=new ce(p-4);h=ma(h||{},{1:v}),Fi(v,0,f),Fi(v,8,r),o>=0&&(Fi(v,16,o),o=4294967295),f=r=4294967295}Ae(i,t,e.crc),Ae(i,t+4,r),Ae(i,t+8,f)}Ae(i,t+12,l),Ae(i,t+14,Kc(h)),t+=16,o>=0&&(Ae(i,t,c),Ae(i,t+6,e.attrs),Ae(i,t+10,o),t+=14),i.set(n,t),t+=l;for(var m in h){var g=h[m],y=g.length;Ae(i,t,+m),Ae(i,t+2,y),i.set(g,t+4),t+=4+y}return c&&(i.set(a,t),t+=c),t},$m=function(i,t){return i>65535||t>4294967295?98:22},jm=function(i,t,e,n,s,r){(n>65535||r>4294967295)&&(Ae(i,t,101075792),i[t+4]=44,i[t+12]=i[t+14]=45,Fi(i,t+24,n),Fi(i,t+32,n),Fi(i,t+40,s),Fi(i,t+48,r),Ae(i,t+56,117853008),Fi(i,t+64,t+e),i[t+72]=1,n=65535,s=r=4294967295,t+=76),Ae(i,t,101010256),Ae(i,t+8,n),Ae(i,t+10,n),Ae(i,t+12,s),Ae(i,t+16,r)},$c=(function(){function i(t){this.filename=t,this.c=pa(),this.size=0,this.compression=0}return i.prototype.process=function(t,e){this.ondata(null,t,e)},i.prototype.push=function(t,e){this.ondata||Jt(5),this.c.p(t),this.size+=t.length,e&&(this.crc=this.c.d()),this.process(t,e||!1)},i})(),X3=(function(){function i(t,e){var n=this;e||(e={}),$c.call(this,t),this.d=new ii(e,function(s,r){n.ondata(null,s,r)}),this.compression=8,this.flag=Cy(e.level)}return i.prototype.process=function(t,e){try{this.d.push(t,e)}catch(n){this.ondata(n,null,null)}},i.prototype.push=function(t,e){$c.prototype.push.call(this,t,e)},i})(),q3=(function(){function i(t,e){var n=this;e||(e={}),$c.call(this,t),this.d=new My(e,function(s,r,o){n.ondata(s,r,o)}),this.compression=8,this.flag=Cy(e.level),this.terminate=this.d.terminate}return i.prototype.process=function(t,e){this.d.push(t,e)},i.prototype.push=function(t,e){$c.prototype.push.call(this,t,e)},i})(),Y3=(function(){function i(t){this.ondata=t,this.u=[],this.d=1}return i.prototype.add=function(t){var e=this;this.ondata||Jt(5);try{this.d&2&&Jt(4+(this.d&1)*8);var n=Ps(t.filename),s=n.length,r=t.comment,o=r&&Ps(r),a=o?o.length:0,l=s!=t.filename.length||o&&r.length!=a,c=s+Kc(t.extra)+30;s>65535&&Jt(11),a>65535&&Jt(15);var h=new ce(c);ha(h,0,t,n,l,-1,-1);var f=[h],u=function(){for(var g=0,y=f;g<y.length;g++){var M=y[g];e.ondata(null,M,!1)}f=[]},d=this.d;this.d=0;var p=this.u.length,v=ma(t,{f:n,u:l,o,t:function(){t.terminate&&t.terminate()},r:function(){if(u(),d){var g=e.u[p+1];g?Sr(g.r):e.d=1}d=1}}),m=0;t.ondata=function(g,y,M){if(g)e.ondata(g,y,M),e.terminate();else if(m+=y.length,f.push(y),M){var b=Math.max(m,t.size)>4294967295,w=new ce(b?24:16);Ae(w,0,134695760),Ae(w,4,t.crc),Fi(w,8,m),Fi(w,b?16:12,t.size),f.push(w),v.c=m,v.b=c+m+w.length,v.crc=t.crc,v.size=t.size,d&&v.r(),d=1}else d&&u()},this.u.push(v)}catch(g){this.ondata(g,null,null)}},i.prototype.end=function(){var t=this;if(this.d&2){this.ondata(Jt(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){t.d&1&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var t=0,e=0,n=0,s=0,r=0,o=this.u;r<o.length;r++){var a=o[r];n+=46+a.f.length+Kc(a.extra)+ca(a.size,a.c,s)+(a.o?a.o.length:0),s+=a.b}for(var l=new ce(n+$m(this.u.length,s)),c=0,h=this.u;c<h.length;c++){var a=h[c];t=ha(l,t,a,a.f,a.u,a.c,e,a.o),e+=a.b}jm(l,t,s,this.u.length,n,e),this.ondata(null,l,!0),this.d=2},i.prototype.terminate=function(){for(var t=0,e=this.u;t<e.length;t++){var n=e[t];n.t()}this.d=2},i})();Uy=(function(){function i(){}return i.prototype.push=function(t,e){this.ondata(null,t,e)},i.compression=0,i})(),K3=(function(){function i(){var t=this;this.i=new In(function(e,n){t.ondata(null,e,n)})}return i.prototype.push=function(t,e){try{this.i.push(t,e)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),$3=(function(){function i(t,e){var n=this;e<32e4?this.i=new In(function(s,r){n.ondata(null,s,r)}):(this.i=new Zm(function(s,r,o){n.ondata(s,r,o)}),this.terminate=this.i.terminate)}return i.prototype.push=function(t,e){this.i.terminate&&(t=si(t,0));try{this.i.push(t,e)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),j3=(function(){function i(t){this.onfile=t,this.k=[[]],this.o={0:Uy},this.c=0,this.p=is}return i.prototype.push=function(t,e){var n=this;for(this.onfile||Jt(5),this.p||Jt(4);;)if(this.c>0){var s=Math.min(this.c,t.length),r=t.subarray(0,s);if(this.c-=s,this.d?this.d.push(r,!this.c):this.k[0].push(r),t=t.subarray(s),!t.length)break}else{var o=0,a=0,l=void 0,c=void 0;this.p.length?t.length?(c=new ce(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var h=c.length,f=this.c,u=f&&this.d,d=function(){var g=Xe(c,a);if(g==67324752){o=1,l=a,p.d=null,p.c=0;var y=Rn(c,a+6),M=Rn(c,a+8),b=y&2048,w=y&8,S=Rn(c,a+26),x=Rn(c,a+28);if(h>a+30+S+x){var _=[];p.k[1]=p.k[0],p.k[0]=_,o=2;var R=Ly(Xe(c,a+10)),A=Xe(c,a+18),P=Xe(c,a+22),I=Py(c.subarray(a+30,a+=30+S),b,p.filenameDecoder),E=Ny(c,a,x,A,P,0),C=E[0],D=E[1],B=E[3];w&&(C=-1-B),a+=x,p.c=C;var F,H={name:I,compression:M,mtime:R,start:function(){if(H.ondata||Jt(5),!C)H.ondata(null,is,!0);else{var T=n.o[M];T||H.ondata(Jt(14,"unknown compression type "+M,1),null,null),F=C<0?new T(I):new T(I,C,D),F.ondata=function(q,G,L){H.ondata(q,G,L)};for(var N=0,W=_;N<W.length;N++){var J=W[N];F.push(J,!1)}n.k[0]==_&&n.c?n.d=F:F.push(is,!0)}},terminate:function(){F&&F.terminate&&F.terminate()}};C>=0&&(H.size=C,H.originalSize=D),p.onfile(H)}return"break"}else if(f){if(g==134695760)return l=a+=12+(f==-2&&8),o=3,p.c=0,"break";if(g==33639248)return l=a,o=3,p.c=0,"break"}},p=this;a<h-4;++a){var v=d();if(v==="break")break}if(this.p=is,f<0){var m=o?c.subarray(0,l-12-(f==-2&&8)-(Xe(c,l-16)==134695760&&4)):c.subarray(0,a);u?u.push(m,!!o):this.k[+(o==2)].push(m)}if(t=c.subarray(a),o<2){this.p=t;break}}e&&(this.c&&Jt(13),this.p=null)},i.prototype.register=function(t){this.o[t.compression]=t},i})(),Sr=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});var Ni={};v0(Ni,{ACESFilmicToneMapping:()=>bf,AddEquation:()=>Rs,AddOperation:()=>Bp,AdditiveAnimationBlendMode:()=>Df,AdditiveBlending:()=>pf,AgXToneMapping:()=>wf,AlphaFormat:()=>Pf,AlwaysCompare:()=>Ff,AlwaysDepth:()=>Xa,AlwaysStencilFunc:()=>Xp,AmbientLight:()=>Wl,AnimationAction:()=>ec,AnimationClip:()=>As,AnimationLoader:()=>Au,AnimationMixer:()=>Ou,AnimationObjectGroup:()=>Fu,AnimationUtils:()=>wu,ArcCurve:()=>dl,ArrayCamera:()=>$l,ArrowHelper:()=>of,AttachedBindMode:()=>su,Audio:()=>Ql,AudioAnalyser:()=>Uu,AudioContext:()=>Vo,AudioListener:()=>Du,AudioLoader:()=>Pu,AxesHelper:()=>af,BackSide:()=>nn,BasicDepthPacking:()=>Hp,BasicShadowMap:()=>kg,BatchedMesh:()=>rl,BezierInterpolant:()=>kl,Bone:()=>vo,BooleanKeyframeTrack:()=>Ei,Box2:()=>nc,Box3:()=>Ve,Box3Helper:()=>sf,BoxGeometry:()=>Ms,BoxHelper:()=>nf,BufferAttribute:()=>Me,BufferGeometry:()=>oe,BufferGeometryLoader:()=>Kl,ByteType:()=>Ef,Cache:()=>fi,Camera:()=>dr,CameraHelper:()=>ef,CanvasTexture:()=>Mu,CapsuleGeometry:()=>cl,CatmullRomCurve3:()=>pl,CineonToneMapping:()=>Mf,CircleGeometry:()=>hl,ClampToEdgeWrapping:()=>Sn,Clock:()=>Hu,Color:()=>Wt,ColorKeyframeTrack:()=>Fo,ColorManagement:()=>pe,Compatibility:()=>Ev,CompressedArrayTexture:()=>yu,CompressedCubeTexture:()=>_u,CompressedTexture:()=>rr,CompressedTextureLoader:()=>Tu,ConeGeometry:()=>So,ConstantAlphaFactor:()=>Up,ConstantColorFactor:()=>Dp,Controls:()=>cf,CubeCamera:()=>mr,CubeDepthTexture:()=>_o,CubeReflectionMapping:()=>jn,CubeRefractionMapping:()=>Ci,CubeTexture:()=>_s,CubeTextureLoader:()=>Eu,CubicBezierCurve:()=>wo,CubicBezierCurve3:()=>ml,CubicInterpolant:()=>Bl,CullFaceBack:()=>df,CullFaceFront:()=>vp,CullFaceFrontBack:()=>zg,CullFaceNone:()=>gp,Curve:()=>On,CurvePath:()=>vl,CustomBlending:()=>yp,CustomToneMapping:()=>Sf,CylinderGeometry:()=>bo,Cylindrical:()=>Xu,Data3DTexture:()=>tr,DataArrayTexture:()=>Qs,DataTexture:()=>an,DataTextureLoader:()=>Ru,DataUtils:()=>hf,DecrementStencilOp:()=>rv,DecrementWrapStencilOp:()=>av,DefaultLoadingManager:()=>sm,DepthFormat:()=>di,DepthStencilFormat:()=>xi,DepthTexture:()=>Kn,DetachedBindMode:()=>zp,DirectionalLight:()=>pr,DirectionalLightHelper:()=>tf,DiscreteInterpolant:()=>zl,DodecahedronGeometry:()=>ul,DoubleSide:()=>un,DstAlphaFactor:()=>Rp,DstColorFactor:()=>Ip,DynamicCopyUsage:()=>Mv,DynamicDrawUsage:()=>Qo,DynamicReadUsage:()=>xv,EdgesGeometry:()=>fl,EllipseCurve:()=>or,EqualCompare:()=>Zp,EqualDepth:()=>Ya,EqualStencilFunc:()=>uv,EquirectangularReflectionMapping:()=>xr,EquirectangularRefractionMapping:()=>yr,Euler:()=>Zn,EventDispatcher:()=>Un,ExternalTexture:()=>Mo,ExtrudeGeometry:()=>Ml,FileLoader:()=>$n,Float16BufferAttribute:()=>pu,Float32BufferAttribute:()=>Yt,FloatType:()=>ln,Fog:()=>ir,FogExp2:()=>Qa,FramebufferTexture:()=>xu,FrontSide:()=>Qi,Frustum:()=>Fn,FrustumArray:()=>xo,GLBufferAttribute:()=>Gu,GLSL1:()=>Sv,GLSL3:()=>Of,GreaterCompare:()=>Jp,GreaterDepth:()=>Ja,GreaterEqualCompare:()=>Uf,GreaterEqualDepth:()=>Za,GreaterEqualStencilFunc:()=>mv,GreaterStencilFunc:()=>dv,GridHelper:()=>ju,Group:()=>Xi,HTMLTexture:()=>bu,HalfFloatType:()=>Qn,HemisphereLight:()=>ur,HemisphereLightHelper:()=>$u,IcosahedronGeometry:()=>bl,ImageBitmapLoader:()=>Iu,ImageLoader:()=>Ts,ImageUtils:()=>ja,IncrementStencilOp:()=>sv,IncrementWrapStencilOp:()=>ov,InstancedBufferAttribute:()=>Zi,InstancedBufferGeometry:()=>Zl,InstancedInterleavedBuffer:()=>Jl,InstancedMesh:()=>sl,Int16BufferAttribute:()=>fu,Int32BufferAttribute:()=>du,Int8BufferAttribute:()=>cu,IntType:()=>rc,InterleavedBuffer:()=>Yi,InterleavedBufferAttribute:()=>Jn,Interpolant:()=>$i,InterpolateBezier:()=>ru,InterpolateDiscrete:()=>oo,InterpolateLinear:()=>$a,InterpolateSmooth:()=>za,InterpolationSamplingMode:()=>Tv,InterpolationSamplingType:()=>Av,InvertStencilOp:()=>lv,KeepStencilOp:()=>ka,KeyframeTrack:()=>wn,LOD:()=>el,LatheGeometry:()=>Sl,Layers:()=>er,LessCompare:()=>Yp,LessDepth:()=>qa,LessEqualCompare:()=>Nf,LessEqualDepth:()=>$s,LessEqualStencilFunc:()=>fv,LessStencilFunc:()=>hv,Light:()=>gi,LightProbe:()=>ql,LightShadow:()=>fr,Line:()=>mi,Line3:()=>Yu,LineBasicMaterial:()=>en,LineCurve:()=>Ao,LineCurve3:()=>gl,LineDashedMaterial:()=>Ol,LineLoop:()=>ol,LineSegments:()=>Hn,LinearFilter:()=>Fe,LinearInterpolant:()=>Uo,LinearMipMapLinearFilter:()=>Xg,LinearMipMapNearestFilter:()=>Wg,LinearMipmapLinearFilter:()=>Ii,LinearMipmapNearestFilter:()=>Tf,LinearSRGBColorSpace:()=>lo,LinearToneMapping:()=>yf,LinearTransfer:()=>co,Loader:()=>hn,LoaderUtils:()=>Go,LoadingManager:()=>Bo,LoopOnce:()=>kp,LoopPingPong:()=>Vp,LoopRepeat:()=>Gp,MOUSE:()=>Og,Material:()=>Je,MaterialBlending:()=>Gg,MaterialLoader:()=>Yl,MathUtils:()=>Fv,Matrix2:()=>qu,Matrix3:()=>le,Matrix4:()=>ie,MaxEquation:()=>Sp,Mesh:()=>Ie,MeshBasicMaterial:()=>Ti,MeshDepthMaterial:()=>Do,MeshDistanceMaterial:()=>No,MeshLambertMaterial:()=>lr,MeshMatcapMaterial:()=>Fl,MeshNormalMaterial:()=>Ul,MeshPhongMaterial:()=>Dl,MeshPhysicalMaterial:()=>Ll,MeshStandardMaterial:()=>Lo,MeshToonMaterial:()=>Nl,MinEquation:()=>bp,MirroredRepeatWrapping:()=>ro,MixOperation:()=>Op,MultiplyBlending:()=>gf,MultiplyOperation:()=>Wo,NearestFilter:()=>Re,NearestMipMapLinearFilter:()=>Hg,NearestMipMapNearestFilter:()=>Vg,NearestMipmapLinearFilter:()=>sc,NearestMipmapNearestFilter:()=>Xo,NeutralToneMapping:()=>Af,NeverCompare:()=>qp,NeverDepth:()=>Wa,NeverStencilFunc:()=>cv,NoBlending:()=>Es,NoColorSpace:()=>Li,NoNormalPacking:()=>Qg,NoToneMapping:()=>vi,NormalAnimationBlendMode:()=>Gc,NormalBlending:()=>vr,NormalGAPacking:()=>ev,NormalRGPacking:()=>tv,NotEqualCompare:()=>Kp,NotEqualDepth:()=>Ka,NotEqualStencilFunc:()=>pv,NumberKeyframeTrack:()=>cr,Object3D:()=>Ce,ObjectLoader:()=>Cu,ObjectSpaceNormalMap:()=>Wp,OctahedronGeometry:()=>Io,OneFactor:()=>Ap,OneMinusConstantAlphaFactor:()=>Fp,OneMinusConstantColorFactor:()=>Np,OneMinusDstAlphaFactor:()=>Cp,OneMinusDstColorFactor:()=>Pp,OneMinusSrcAlphaFactor:()=>xf,OneMinusSrcColorFactor:()=>Ep,OrthographicCamera:()=>ji,PCFShadowMap:()=>Ho,PCFSoftShadowMap:()=>xp,PMREMGenerator:()=>qc,Path:()=>bs,PerspectiveCamera:()=>Oe,Plane:()=>Dn,PlaneGeometry:()=>Ki,PlaneHelper:()=>rf,PointLight:()=>Hl,PointLightHelper:()=>Ku,Points:()=>al,PointsMaterial:()=>yo,PolarGridHelper:()=>Qu,PolyhedronGeometry:()=>Ji,PositionalAudio:()=>Nu,PropertyBinding:()=>Ee,PropertyMixer:()=>tc,QuadraticBezierCurve:()=>To,QuadraticBezierCurve3:()=>Eo,Quaternion:()=>Ge,QuaternionKeyframeTrack:()=>hr,QuaternionLinearInterpolant:()=>Gl,R11_EAC_Format:()=>xc,RED_GREEN_RGTC2_Format:()=>jo,RED_RGTC1_Format:()=>Bc,REVISION:()=>mp,RG11_EAC_Format:()=>$o,RGBADepthPacking:()=>Kg,RGBAFormat:()=>cn,RGBAIntegerFormat:()=>hc,RGBA_ASTC_10x10_Format:()=>Lc,RGBA_ASTC_10x5_Format:()=>Cc,RGBA_ASTC_10x6_Format:()=>Ic,RGBA_ASTC_10x8_Format:()=>Pc,RGBA_ASTC_12x10_Format:()=>Dc,RGBA_ASTC_12x12_Format:()=>Nc,RGBA_ASTC_4x4_Format:()=>Mc,RGBA_ASTC_5x4_Format:()=>bc,RGBA_ASTC_5x5_Format:()=>Sc,RGBA_ASTC_6x5_Format:()=>wc,RGBA_ASTC_6x6_Format:()=>Ac,RGBA_ASTC_8x5_Format:()=>Tc,RGBA_ASTC_8x6_Format:()=>Ec,RGBA_ASTC_8x8_Format:()=>Rc,RGBA_BPTC_Format:()=>Uc,RGBA_ETC2_EAC_Format:()=>vc,RGBA_PVRTC_2BPPV1_Format:()=>pc,RGBA_PVRTC_4BPPV1_Format:()=>dc,RGBA_S3TC_DXT1_Format:()=>Zo,RGBA_S3TC_DXT3_Format:()=>Jo,RGBA_S3TC_DXT5_Format:()=>Ko,RGBDepthPacking:()=>$g,RGBFormat:()=>Lf,RGBIntegerFormat:()=>qg,RGB_BPTC_SIGNED_Format:()=>Fc,RGB_BPTC_UNSIGNED_Format:()=>Oc,RGB_ETC1_Format:()=>mc,RGB_ETC2_Format:()=>gc,RGB_PVRTC_2BPPV1_Format:()=>fc,RGB_PVRTC_4BPPV1_Format:()=>uc,RGB_S3TC_DXT1_Format:()=>Yo,RGDepthPacking:()=>jg,RGFormat:()=>ts,RGIntegerFormat:()=>cc,RawShaderMaterial:()=>Po,Ray:()=>pi,Raycaster:()=>Vu,RectAreaLight:()=>Xl,RedFormat:()=>lc,RedIntegerFormat:()=>qo,ReinhardToneMapping:()=>_f,RenderObjectRefreshType:()=>Rv,RenderTarget:()=>fo,RenderTarget3D:()=>Bu,RepeatWrapping:()=>gs,ReplaceStencilOp:()=>iv,ReverseSubtractEquation:()=>Mp,RingGeometry:()=>wl,SIGNED_R11_EAC_Format:()=>yc,SIGNED_RED_GREEN_RGTC2_Format:()=>kc,SIGNED_RED_RGTC1_Format:()=>zc,SIGNED_RG11_EAC_Format:()=>_c,SRGBColorSpace:()=>rn,SRGBTransfer:()=>we,Scene:()=>sr,ShaderChunk:()=>fe,ShaderLib:()=>yi,ShaderMaterial:()=>$e,ShadowMaterial:()=>Pl,Shape:()=>Ss,ShapeGeometry:()=>Al,ShapePath:()=>lf,ShapeUtils:()=>Yn,ShortType:()=>Rf,Skeleton:()=>il,SkeletonHelper:()=>Ju,SkinnedMesh:()=>nl,Source:()=>ou,Sphere:()=>He,SphereGeometry:()=>ws,Spherical:()=>Wu,SphericalHarmonics3:()=>ko,SplineCurve:()=>Ro,SpotLight:()=>Vl,SpotLightHelper:()=>Zu,Sprite:()=>tl,SpriteMaterial:()=>go,SrcAlphaFactor:()=>vf,SrcAlphaSaturateFactor:()=>Lp,SrcColorFactor:()=>Tp,StaticCopyUsage:()=>_v,StaticDrawUsage:()=>Vc,StaticReadUsage:()=>vv,StereoCamera:()=>Lu,StreamCopyUsage:()=>bv,StreamDrawUsage:()=>gv,StreamReadUsage:()=>yv,StringKeyframeTrack:()=>Ri,SubtractEquation:()=>_p,SubtractiveBlending:()=>mf,TOUCH:()=>Bg,TangentSpaceNormalMap:()=>Pi,TetrahedronGeometry:()=>Tl,Texture:()=>We,TextureLoader:()=>zo,TextureSource:()=>Vn,TextureUtils:()=>uf,Timer:()=>jl,TimestampQuery:()=>wv,TorusGeometry:()=>El,TorusKnotGeometry:()=>Rl,Triangle:()=>ys,TriangleFanDrawMode:()=>Jg,TriangleStripDrawMode:()=>Zg,TrianglesDrawMode:()=>Yg,TubeGeometry:()=>Cl,UVMapping:()=>ic,Uint16BufferAttribute:()=>po,Uint32BufferAttribute:()=>mo,Uint8BufferAttribute:()=>hu,Uint8ClampedBufferAttribute:()=>uu,Uniform:()=>zu,UniformsGroup:()=>ku,UniformsLib:()=>Ht,UniformsUtils:()=>im,UnsignedByteType:()=>fn,UnsignedInt101111Type:()=>If,UnsignedInt248Type:()=>Cs,UnsignedInt5999Type:()=>Cf,UnsignedIntType:()=>An,UnsignedShort4444Type:()=>oc,UnsignedShort5551Type:()=>ac,UnsignedShortType:()=>_r,VSMShadowMap:()=>gr,Vector2:()=>Tt,Vector3:()=>Z,Vector4:()=>ve,VectorKeyframeTrack:()=>Oo,VideoFrameTexture:()=>vu,VideoTexture:()=>ll,WebGL3DRenderTarget:()=>lu,WebGLArrayRenderTarget:()=>au,WebGLCoordinateSystem:()=>Nn,WebGLCubeRenderTarget:()=>ea,WebGLRenderTarget:()=>Ze,WebGLRenderer:()=>Yc,WebGLUtils:()=>wx,WebGPUCoordinateSystem:()=>vs,WebXRController:()=>nr,WireframeGeometry:()=>Il,WrapAroundEnding:()=>ao,ZeroCurvatureEnding:()=>ps,ZeroFactor:()=>wp,ZeroSlopeEnding:()=>ms,ZeroStencilOp:()=>nv,createCanvasElement:()=>$p,error:()=>ee,getConsoleFunction:()=>Lv,log:()=>uo,setConsoleFunction:()=>Pv,warn:()=>Vt,warnOnce:()=>on});/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var mp="188",Og={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},gp=0,df=1,vp=2,zg=3,kg=0,Ho=1,xp=2,gr=3,Qi=0,nn=1,un=2,Es=0,vr=1,pf=2,mf=3,gf=4,yp=5,Gg=6,Rs=100,_p=101,Mp=102,bp=103,Sp=104,wp=200,Ap=201,Tp=202,Ep=203,vf=204,xf=205,Rp=206,Cp=207,Ip=208,Pp=209,Lp=210,Dp=211,Np=212,Up=213,Fp=214,Wa=0,Xa=1,qa=2,$s=3,Ya=4,Za=5,Ja=6,Ka=7,Wo=0,Op=1,Bp=2,vi=0,yf=1,_f=2,Mf=3,bf=4,Sf=5,wf=6,Af=7,su="attached",zp="detached",ic=300,jn=301,Ci=302,xr=303,yr=304,gs=1e3,Sn=1001,ro=1002,Re=1003,Xo=1004,Vg=1004,sc=1005,Hg=1005,Fe=1006,Tf=1007,Wg=1007,Ii=1008,Xg=1008,fn=1009,Ef=1010,Rf=1011,_r=1012,rc=1013,An=1014,ln=1015,Qn=1016,oc=1017,ac=1018,Cs=1020,Cf=35902,If=35899,Pf=1021,Lf=1022,cn=1023,di=1026,xi=1027,lc=1028,qo=1029,ts=1030,cc=1031,qg=1032,hc=1033,Yo=33776,Zo=33777,Jo=33778,Ko=33779,uc=35840,fc=35841,dc=35842,pc=35843,mc=36196,gc=37492,vc=37496,xc=37488,yc=37489,$o=37490,_c=37491,Mc=37808,bc=37809,Sc=37810,wc=37811,Ac=37812,Tc=37813,Ec=37814,Rc=37815,Cc=37816,Ic=37817,Pc=37818,Lc=37819,Dc=37820,Nc=37821,Uc=36492,Fc=36494,Oc=36495,Bc=36283,zc=36284,jo=36285,kc=36286,kp=2200,Gp=2201,Vp=2202,oo=2300,$a=2301,za=2302,ru=2303,ps=2400,ms=2401,ao=2402,Gc=2500,Df=2501,Yg=0,Zg=1,Jg=2,Hp=3200,Kg=3201,$g=3202,jg=3203,Pi=0,Wp=1,Li="",rn="srgb",lo="srgb-linear",co="linear",we="srgb",Qg="",tv="rg",ev="ga",nv=0,ka=7680,iv=7681,sv=7682,rv=7683,ov=34055,av=34056,lv=5386,cv=512,hv=513,uv=514,fv=515,dv=516,pv=517,mv=518,Xp=519,qp=512,Yp=513,Zp=514,Nf=515,Jp=516,Kp=517,Uf=518,Ff=519,Vc=35044,Qo=35048,gv=35040,vv=35045,xv=35049,yv=35041,_v=35046,Mv=35050,bv=35042,Sv="100",Of="300 es",Nn=2e3,vs=2001,wv={COMPUTE:"compute",RENDER:"render"},Av={PERSPECTIVE:"perspective",LINEAR:"linear",FLAT:"flat"},Tv={NORMAL:"normal",CENTROID:"centroid",SAMPLE:"sample",FIRST:"first",EITHER:"either"},Ev={TEXTURE_COMPARE:"depthTextureCompare"},Rv={NONE:0,SHARED:1,FULL:2};function F1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function x0(i,t){let e=i.length;for(i.push(t);e>0;){let n=e-1>>1;if(i[n]<=t)break;i[e]=i[n],e=n}i[e]=t}function y0(i){let t=i[0],e=i.pop(),n=i.length;if(n===0)return t;let s=0,r;for(;(r=2*s+1)<n&&(r+1<n&&i[r+1]<i[r]&&r++,!(i[r]>=e));)i[s]=i[r],s=r;return i[s]=e,t}var Cv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cv.Float16Array=Float16Array);function no(i,t){return new Cv[i](t)}function Iv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $p(){let i=ho("canvas");return i.style.display="block",i}var _0={},xs=null;function Pv(i){xs=i}function Lv(){return xs}function uo(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function Dv(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Vt(...i){i=Dv(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ee(...i){i=Dv(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function on(...i){let t=i.join(" ");t in _0||(_0[t]=!0,Vt(...i))}function Nv(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Uv={[Wa]:Wa,[qa]:Ja,[Ya]:Ya,[$s]:Za,[Xa]:Xa,[Ja]:qa,[Ka]:Ka,[Za]:$s},Un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],M0=1234567,Ks=Math.PI/180,js=180/Math.PI;function ti(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function re(i,t,e){return Math.max(t,Math.min(e,i))}function jp(i,t){return(i%t+t)%t}function O1(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function B1(i,t,e){return i!==t?(e-i)/(t-i):0}function Ga(i,t,e){return(1-e)*i+e*t}function z1(i,t,e,n){return Ga(i,t,1-Math.exp(-e*n))}function k1(i,t=1){return t-Math.abs(jp(i,t*2)-t)}function G1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function V1(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function H1(i,t){return i+Math.floor(Math.random()*(t-i+1))}function W1(i,t){return i+Math.random()*(t-i)}function X1(i){return i*(.5-Math.random())}function q1(i){i!==void 0&&(M0=i);let t=M0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Y1(i){return i*Ks}function Z1(i){return i*js}function J1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function K1(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Hc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function $1(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),u=o((t-n)/2),d=r((n-t)/2),p=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*p,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*p,a*c);break;case"ZYZ":i.set(l*p,l*d,a*h,a*c);break;default:Vt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function tm(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Bf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Fv={DEG2RAD:Ks,RAD2DEG:js,generateUUID:ti,clamp:re,euclideanModulo:jp,mapLinear:O1,inverseLerp:B1,lerp:Ga,damp:z1,pingpong:k1,smoothstep:G1,smootherstep:V1,randInt:H1,randFloat:W1,randFloatSpread:X1,seededRandom:q1,degToRad:Y1,radToDeg:Z1,isPowerOfTwo:J1,ceilPowerOfTwo:K1,floorPowerOfTwo:Hc,setQuaternionFromProperEuler:$1,normalize:tm,denormalize:Qp},am=class am{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};am.prototype.isVector2=!0;var Tt=am,Ge=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==p){let m=l*u+c*d+h*p+f*v;m<0&&(u=-u,d=-d,p=-p,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+p*a,f=f*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-a*d,t[e+2]=c*p+h*d+a*u-l*f,t[e+3]=h*p-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:Vt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lm=class lm{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(b0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(b0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yd.copy(this).projectOnVector(t),this.sub(yd)}reflect(t){return this.sub(yd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lm.prototype.isVector3=!0;var Z=lm,yd=new Z,b0=new Ge,cm=class cm{constructor(t,e,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],v=s[0],m=s[3],g=s[6],y=s[1],M=s[4],b=s[7],w=s[2],S=s[5],x=s[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*M+l*S,r[6]=o*g+a*b+l*x,r[1]=c*v+h*y+f*w,r[4]=c*m+h*M+f*S,r[7]=c*g+h*b+f*x,r[2]=u*v+d*y+p*w,r[5]=u*m+d*M+p*S,r[8]=u*g+d*b+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=f*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return on("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_d.makeScale(t,e)),this}rotate(t){return on("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_d.makeRotation(-t)),this}translate(t,e){return on("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_d.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cm.prototype.isMatrix3=!0;var le=cm,_d=new le,S0=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),w0=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Li?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:t,whitePoint:n,transfer:co,toXYZ:S0,fromXYZ:w0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:S0,fromXYZ:w0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var pe=j1();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fr===void 0&&(Fr=ho("canvas")),Fr.width=t.width,Fr.height=t.height;let s=Fr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(qi(e[n]/255)*255):e[n]=qi(e[n]);return{data:e,width:t.width,height:t.height}}else return Vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q1=0,Vn=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Md(s[o].image)):r.push(Md(s[o]))}else r=Md(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Md(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Vt("Texture: Unable to serialize Texture."),{})}var ou=class extends Vn{constructor(t=null){on('Source: "Source" has been renamed to "TextureSource". Please update your code to use "THREE.TextureSource" instead.'),super(t),this.isSource=!0}},t_=0,bd=new Z,We=class i extends Un{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Sn,s=Sn,r=Fe,o=Ii,a=cn,l=fn,c=i.DEFAULT_ANISOTROPY,h=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ti(),this.name="",this.source=new Vn(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bd).x}get height(){return this.source.getSize(bd).y}get depth(){return this.source.getSize(bd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Vt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ic)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gs:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gs:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=ic;We.DEFAULT_ANISOTROPY=1;var hm=class hm{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(d+1)/2,w=(g+1)/2,S=(h+u)/4,x=(f+v)/4,_=(p+m)/4;return M>b&&M>w?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):b>w?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=S/s,r=_/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=x/r,s=_/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-p)*(m-p)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(f-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hm.prototype.isVector4=!0;var ve=hm,fo=class extends Un{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new We({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vn(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ze=class extends fo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},au=class extends Ze{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new Qs(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},tr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},lu=class extends Ze{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new tr(null,t,e,n),this._setTextureOptions(s),this.texture.isRenderTargetTexture=!0}},ff=class ff{constructor(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m)}set(t,e,n,s,r,o,a,l,c,h,f,u,d,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ff().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Or.setFromMatrixColumn(t,0).length(),r=1/Or.setFromMatrixColumn(t,1).length(),o=1/Or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,p=a*h,v=a*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=p*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e_,t,n_)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),cs.crossVectors(n,kn),cs.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),cs.crossVectors(n,kn)),cs.normalize(),hh.crossVectors(kn,cs),s[0]=cs.x,s[4]=hh.x,s[8]=kn.x,s[1]=cs.y,s[5]=hh.y,s[9]=kn.y,s[2]=cs.z,s[6]=hh.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],v=n[6],m=n[10],g=n[14],y=n[3],M=n[7],b=n[11],w=n[15],S=s[0],x=s[4],_=s[8],R=s[12],A=s[1],P=s[5],I=s[9],E=s[13],C=s[2],D=s[6],B=s[10],F=s[14],H=s[3],T=s[7],N=s[11],W=s[15];return r[0]=o*S+a*A+l*C+c*H,r[4]=o*x+a*P+l*D+c*T,r[8]=o*_+a*I+l*B+c*N,r[12]=o*R+a*E+l*F+c*W,r[1]=h*S+f*A+u*C+d*H,r[5]=h*x+f*P+u*D+d*T,r[9]=h*_+f*I+u*B+d*N,r[13]=h*R+f*E+u*F+d*W,r[2]=p*S+v*A+m*C+g*H,r[6]=p*x+v*P+m*D+g*T,r[10]=p*_+v*I+m*B+g*N,r[14]=p*R+v*E+m*F+g*W,r[3]=y*S+M*A+b*C+w*H,r[7]=y*x+M*P+b*D+w*T,r[11]=y*_+M*I+b*B+w*N,r[15]=y*R+M*E+b*F+w*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],v=t[7],m=t[11],g=t[15],y=l*d-c*u,M=a*d-c*f,b=a*u-l*f,w=o*d-c*h,S=o*u-l*h,x=o*f-a*h;return e*(v*y-m*M+g*b)-n*(p*y-m*w+g*S)+s*(p*M-v*w+g*x)-r*(p*b-v*S+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],v=t[13],m=t[14],g=t[15],y=e*a-n*o,M=e*l-s*o,b=e*c-r*o,w=n*l-s*a,S=n*c-r*a,x=s*c-r*l,_=h*v-f*p,R=h*m-u*p,A=h*g-d*p,P=f*m-u*v,I=f*g-d*v,E=u*g-d*m,C=y*E-M*I+b*P+w*A-S*R+x*_;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/C;return t[0]=(a*E-l*I+c*P)*D,t[1]=(s*I-n*E-r*P)*D,t[2]=(v*x-m*S+g*w)*D,t[3]=(u*S-f*x-d*w)*D,t[4]=(l*A-o*E-c*R)*D,t[5]=(e*E-s*A+r*R)*D,t[6]=(m*b-p*x-g*M)*D,t[7]=(h*x-u*b+d*M)*D,t[8]=(o*I-a*A+c*_)*D,t[9]=(n*A-e*I-r*_)*D,t[10]=(p*S-v*b+g*y)*D,t[11]=(f*b-h*S-d*y)*D,t[12]=(a*R-o*P-l*_)*D,t[13]=(e*P-n*R+s*_)*D,t[14]=(v*M-p*w-m*y)*D,t[15]=(h*w-f*M+u*y)*D,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,p=r*f,v=o*h,m=o*f,g=a*f,y=l*c,M=l*h,b=l*f,w=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*w,s[1]=(d+b)*w,s[2]=(p-M)*w,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(u+g))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(p+M)*x,s[9]=(m-y)*x,s[10]=(1-(u+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),l=Or.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ai.copy(this);let c=1/o,h=1/a,f=1/l;return ai.elements[0]*=c,ai.elements[1]*=c,ai.elements[2]*=c,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=f,ai.elements[9]*=f,ai.elements[10]*=f,e.setFromRotationMatrix(ai),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===Nn)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===vs)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),u=-(e+t)/(e-t),d=-(n+s)/(n-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===Nn)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===vs)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ff.prototype.isMatrix4=!0;var ie=ff,Or=new Z,ai=new ie,e_=new Z(0,0,0),n_=new Z(1,1,1),cs=new Z,hh=new Z,kn=new Z,A0=new ie,T0=new Ge,Zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-re(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return A0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(A0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return T0.setFromEuler(this),this.setFromQuaternion(T0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},i_=0,E0=new Z,Br=new Ge,Bi=new ie,uh=new Z,Ta=new Z,s_=new Z,r_=new Ge,R0=new Z(1,0,0),C0=new Z(0,1,0),I0=new Z(0,0,1),P0={type:"added"},o_={type:"removed"},zr={type:"childadded",child:null},Sd={type:"childremoved",child:null},wd=!0,Ad=!0,Ce=class i extends Un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i_++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new Zn,n=new Ge,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new le}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=wd,this.matrixWorldAutoUpdate=Ad,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(R0,t)}rotateY(t){return this.rotateOnAxis(C0,t)}rotateZ(t){return this.rotateOnAxis(I0,t)}translateOnAxis(t,e){return E0.copy(t).applyQuaternion(this.quaternion),this.position.add(E0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(R0,t)}translateY(t){return this.translateOnAxis(C0,t)}translateZ(t){return this.translateOnAxis(I0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uh.copy(t):uh.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ta,uh,this.up):Bi.lookAt(uh,Ta,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(Bi),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(P0),zr.child=t,this.dispatchEvent(zr),zr.child=null):ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o_),Sd.child=t,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(P0),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,t,s_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,r_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){on('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ad=t}};Ce.DEFAULT_UP=new Z(0,1,0);var Xi=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},a_={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ov={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},zs={h:0,s:0,l:0};function Td(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=n,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=pe.workingColorSpace){if(t=jp(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Td(o,r,t+1/3),this.g=Td(o,r,t),this.b=Td(o,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=rn){function n(r){r!==void 0&&parseFloat(r)<1&&Vt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Vt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Vt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=rn){let n=Ov[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Vt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qi(t.r),this.g=qi(t.g),this.b=qi(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=rn){return pe.workingToColorSpace(vn.copy(this),t),Math.round(re(vn.r*255,0,255))*65536+Math.round(re(vn.g*255,0,255))*256+Math.round(re(vn.b*255,0,255))}getHexString(t=rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(vn.copy(this),e);let n=vn.r,s=vn.g,r=vn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(vn.copy(this),e),t.r=vn.r,t.g=vn.g,t.b=vn.b,t}getStyle(t=rn){pe.workingToColorSpace(vn.copy(this),t);let e=vn.r,n=vn.g,s=vn.b;return t!==rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(zs),li.s===0&&(li.h=zs.h),zs.s===0&&(zs.h=li.h);let n=Ga(li.h,zs.h,e),s=Ga(li.s,zs.s,e),r=Ga(li.l,zs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new Wt;Wt.NAMES=Ov;var Qa=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},ir=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},sr=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ci=new Z,zi=new Z,Ed=new Z,ki=new Z,kr=new Z,Gr=new Z,L0=new Z,Rd=new Z,Cd=new Z,Id=new Z,Pd=new ve,Ld=new ve,Dd=new ve,ys=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ci.subVectors(s,e),zi.subVectors(n,e),Ed.subVectors(t,e);let o=ci.dot(ci),a=ci.dot(zi),l=ci.dot(Ed),c=zi.dot(zi),h=zi.dot(Ed),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,p=(o*h-a*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Pd.setScalar(0),Ld.setScalar(0),Dd.setScalar(0),Pd.fromBufferAttribute(t,e),Ld.fromBufferAttribute(t,n),Dd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Pd,r.x),o.addScaledVector(Ld,r.y),o.addScaledVector(Dd,r.z),o}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),zi.subVectors(t,e),ci.cross(zi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ci.cross(zi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;kr.subVectors(s,n),Gr.subVectors(r,n),Rd.subVectors(t,n);let l=kr.dot(Rd),c=Gr.dot(Rd);if(l<=0&&c<=0)return e.copy(n);Cd.subVectors(t,s);let h=kr.dot(Cd),f=Gr.dot(Cd);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(kr,o);Id.subVectors(t,r);let d=kr.dot(Id),p=Gr.dot(Id);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(n).addScaledVector(Gr,a);let m=h*p-d*f;if(m<=0&&f-h>=0&&d-p>=0)return L0.subVectors(r,s),a=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(L0,a);let g=1/(m+v+u);return o=v*g,a=u*g,e.copy(n).addScaledVector(kr,o).addScaledVector(Gr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ve=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fh.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fh.copy(n.boundingBox)),fh.applyMatrix4(t.matrixWorld),this.union(fh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ea),dh.subVectors(this.max,Ea),Vr.subVectors(t.a,Ea),Hr.subVectors(t.b,Ea),Wr.subVectors(t.c,Ea),!Nd(l_,Vr,Hr,Wr,dh)))return!1;hs.subVectors(Hr,Vr),us.subVectors(Wr,Hr),ks.subVectors(Vr,Wr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-ks.z,ks.y,hs.z,0,-hs.x,us.z,0,-us.x,ks.z,0,-ks.x,-hs.y,hs.x,0,-us.y,us.x,0,-ks.y,ks.x,0];return Nd(e,Vr,Hr,Wr,dh)?(ph.crossVectors(hs,us),e=[ph.x,ph.y,ph.z],Nd(e,Vr,Hr,Wr,dh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Gi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],hi=new Z,fh=new Ve,Vr=new Z,Hr=new Z,Wr=new Z,hs=new Z,us=new Z,ks=new Z,Ea=new Z,dh=new Z,ph=new Z,Gs=new Z,l_=[1,0,0,0,1,0,0,0,1];function Nd(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Gs.fromArray(i,r);let a=s.x*Math.abs(Gs.x)+s.y*Math.abs(Gs.y)+s.z*Math.abs(Gs.z),l=t.dot(Gs),c=e.dot(Gs),h=n.dot(Gs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ye=new Z,mh=new Tt,c_=0,Me=class extends Un{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:c_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=t!==void 0?Bf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mh.fromBufferAttribute(this,e),mh.applyMatrix3(t),this.setXY(e,mh.x,mh.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.array)}},cu=class extends Me{constructor(t,e,n){super(new Int8Array(t),e,n)}},hu=class extends Me{constructor(t,e,n){super(new Uint8Array(t),e,n)}},uu=class extends Me{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}},fu=class extends Me{constructor(t,e,n){super(new Int16Array(t),e,n)}},po=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}},du=class extends Me{constructor(t,e,n){super(new Int32Array(t),e,n)}},mo=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}},pu=class extends Me{constructor(t,e,n){typeof Float16Array<"u"?super(new Float16Array(t),e,n):(on("Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array."),super(new Float32Array(t),e,n)),this.isFloat16BufferAttribute=!0}},Yt=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},h_=new Ve,Ra=new Z,Ud=new Z,He=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):h_.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ra.subVectors(t,this.center);let e=Ra.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ra,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ud.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ra.copy(t.center).add(Ud)),this.expandByPoint(Ra.copy(t.center).sub(Ud))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},u_=0,qn=new ie,Fd=new Ce,Xr=new Z,Gn=new Ve,Ca=new Ve,bi=new Z,gh=new Z,vh=new Z,oe=class i extends Un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(F1(t)?mo:po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return Fd.lookAt(t),Fd.updateMatrix(),this.applyMatrix4(Fd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(gh.addVectors(this.boundingBox.min,Gn.min),vh.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(gh),this.boundingBox.expandByPoint(vh)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ca.setFromBufferAttribute(a),this.morphTargetsRelative?(gh.addVectors(Gn.min,Ca.min),vh.addVectors(Gn.max,Ca.max),Gn.expandByPoint(gh),Gn.expandByPoint(vh)):(Gn.expandByPoint(Ca.min),Gn.expandByPoint(Ca.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)bi.fromBufferAttribute(a,c),l&&(Xr.fromBufferAttribute(t,c),bi.add(Xr)),s=Math.max(s,n.distanceToSquared(bi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Me(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new Z,l[R]=new Z;let h=new Z,f=new Z,u=new Z,d=new Tt,p=new Tt,v=new Tt,m=new Z,g=new Z;function y(R,A,P){c[R]=c[A]=c[P]=1,h.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),u.fromBufferAttribute(n,P),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,A),v.fromBufferAttribute(r,P),f.sub(h),u.sub(h),p.sub(d),v.sub(d);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(I),g.copy(u).multiplyScalar(p.x).addScaledVector(f,-v.x).multiplyScalar(I),a[R].add(m),a[A].add(m),a[P].add(m),l[R].add(g),l[A].add(g),l[P].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,A=M.length;R<A;++R){let P=M[R],I=P.start,E=P.count;for(let C=I,D=Math.min(t.count,I+E);C<D;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new Z,w=new Z,S=new Z,x=new Z;function _(R){S.fromBufferAttribute(s,R),x.copy(S);let A=a[R];b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(x.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(x,b).normalize()),w.crossVectors(x,A);let I=w.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,A=n.count;R<A;++R)c[R]&&_(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new Z,r=new Z,o=new Z,a=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bi.fromBufferAttribute(t,e),bi.normalize(),t.setXYZ(e,bi.x,bi.y,bi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)u[p++]=c[d++]}return new Me(u,h,f)}if(this.index===null)return Vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yi=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=D0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=D0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function D0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ti()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var bn=new Z,Jn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Me(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):tm(t,this.data.array)}},Od=new Z,f_=new Z,d_=new le,Dn=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Od.subVectors(n,e).cross(f_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Od),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||d_.getNormalMatrix(t),s=this.coplanarPoint(Od).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},p_=0,Je=class extends Un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=vr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vf,this.blendDst=xf,this.blendEquation=Rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Vt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Vt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Dn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},go=class extends Je{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,Ia=new Z,Yr=new Z,Zr=new Z,Jr=new Tt,Pa=new Tt,Bv=new ie,xh=new Z,La=new Z,yh=new Z,N0=new Tt,Bd=new Tt,U0=new Tt,tl=class extends Ce{constructor(t=new go){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new oe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Yi(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Jn(n,3,0,!1)),qr.setAttribute("uv",new Jn(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Bv.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;_h(xh.set(-.5,-.5,0),Zr,o,Yr,s,r),_h(La.set(.5,-.5,0),Zr,o,Yr,s,r),_h(yh.set(.5,.5,0),Zr,o,Yr,s,r),N0.set(0,0),Bd.set(1,0),U0.set(1,1);let a=t.ray.intersectTriangle(xh,La,yh,!1,Ia);if(a===null&&(_h(La.set(-.5,.5,0),Zr,o,Yr,s,r),Bd.set(0,1),a=t.ray.intersectTriangle(xh,yh,La,!1,Ia),a===null))return;let l=t.ray.origin.distanceTo(Ia);l<t.near||l>t.far||e.push({distance:l,point:Ia.clone(),uv:ys.getInterpolation(Ia,xh,La,yh,N0,Bd,U0,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function _h(i,t,e,n,s,r){Jr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Pa.x=r*Jr.x-s*Jr.y,Pa.y=s*Jr.x+r*Jr.y):Pa.copy(Jr),i.copy(t),i.x+=Pa.x,i.y+=Pa.y,i.applyMatrix4(Bv)}var Mh=new Z,F0=new Z,el=class extends Ce{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this._transitionProgress=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0,this.transition=!1}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this.transition=t.transition,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getTransitionProgress(){return this._transitionProgress}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&this.transition===!1&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Mh.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Mh);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Mh.setFromMatrixPosition(t.matrixWorld),F0.setFromMatrixPosition(this.matrixWorld);let n=Mh.distanceTo(F0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let o=e[s].distance;if(e[s].object.visible&&this.transition===!1&&(o-=o*e[s].hysteresis),n>=o)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}if(this._currentLevel=s-1,this._transitionProgress=0,this.transition===!0&&s<r&&e[s].hysteresis>0){let o=e[s].distance,a=o*(1-Math.min(e[s].hysteresis,1));n>a&&(e[s].object.visible=!0,this._transitionProgress=(n-a)/(o-a),s++)}for(;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);e.object.autoUpdate=this.autoUpdate,e.object.transition=this.transition,e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let o=n[s];e.object.levels.push({object:o.object.uuid,distance:o.distance,hysteresis:o.hysteresis})}return e}},Vi=new Z,zd=new Z,bh=new Z,Sh=new Z,pi=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zd.copy(t).add(e).multiplyScalar(.5),bh.copy(e).sub(t).normalize(),Sh.copy(this.origin).sub(zd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bh),a=Sh.dot(this.direction),l=-Sh.dot(bh),c=Sh.lengthSq(),h=Math.abs(1-o*o),f,u,d,p;if(h>0)if(f=o*l-a,u=o*a-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(zd).addScaledVector(bh,u),d}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(h),x,_,R,A,P,I,E,C,D,B,F,H;if(b>=w&&b>=S?(R=l,I=f,D=p,H=g,l>=0?(x=c,_=h,A=u,P=d,E=v,C=m,B=y,F=M):(x=h,_=c,A=d,P=u,E=m,C=v,B=M,F=y)):w>=S?(R=c,I=u,D=v,H=y,c>=0?(x=h,_=l,A=d,P=f,E=m,C=p,B=M,F=g):(x=l,_=h,A=f,P=d,E=p,C=m,B=g,F=M)):(R=h,I=d,D=m,H=M,h>=0?(x=l,_=c,A=f,P=u,E=p,C=v,B=g,F=y):(x=c,_=l,A=u,P=f,E=v,C=p,B=y,F=g)),R===0)return null;let T=x/R,N=_/R,W=1/R,J=A-T*I,q=P-N*I,G=E-T*D,L=C-N*D,O=B-T*H,j=F-N*H,V=O*L-j*G,K=J*j-q*O,rt=G*q-L*J;if(s){if(V<0||K<0||rt<0)return null}else if((V<0||K<0||rt<0)&&(V>0||K>0||rt>0))return null;let Q=V+K+rt;if(Q===0)return null;let ut=W*(V*I+K*D+rt*H);return(Q>0?ut<0:ut>0)?null:this.at(ut/Q,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends Je{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},O0=new ie,Vs=new pi,wh=new He,B0=new Z,Ah=new Z,Th=new Z,Eh=new Z,z0=new Z,k0=new Z,G0=new Z,Rh=new Tt,Ch=new Tt,Ih=new Tt,kd=new ve,Ph=new ve,V0=new Z,Lh=new Z,Ie=class extends Ce{constructor(t=new oe,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ph.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(kd.fromBufferAttribute(o[c],e),a?Ph.addScaledVector(kd,f):Ph.addScaledVector(kd.sub(n),f))}n.add(Ph)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wh.copy(n.boundingSphere),wh.applyMatrix4(r),Vs.copy(t.ray).recast(t.near),!(wh.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(wh,B0)===null||Vs.origin.distanceToSquared(B0)>(t.far-t.near)**2))&&(O0.copy(r).invert(),Vs.copy(t.ray).applyMatrix4(O0),!(n.boundingBox!==null&&Vs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=M;b<w;b+=3){let S=a.getX(b),x=a.getX(b+1),_=a.getX(b+2);s=Dh(this,g,t,n,c,h,f,S,x,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),b=a.getX(m+2);s=Dh(this,o,t,n,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=u.length;p<v;p++){let m=u[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let b=y,w=M;b<w;b+=3){let S=b,x=b+1,_=b+2;s=Dh(this,g,t,n,c,h,f,S,x,_),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,g=v;m<g;m+=3){let y=m,M=m+1,b=m+2;s=Dh(this,o,t,n,c,h,f,y,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function m_(i,t,e,n,s,r,o,a){let l;if(t.side===nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;Lh.copy(a),Lh.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Lh);return c<e.near||c>e.far?null:{distance:c,point:Lh.clone(),object:i}}function Dh(i,t,e,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Ah),i.getVertexAttribute("position",l,Th),i.getVertexAttribute("position",c,Eh);let h=m_(i,t,e,n,Ah,Th,Eh,V0);if(h){let f=new Z;ys.getBarycoord(V0,Ah,Th,Eh,f),s&&(i.getVertexAttribute("uv",a,Rh),i.getVertexAttribute("uv",l,Ch),i.getVertexAttribute("uv",c,Ih),h.uv=new Tt().addScaledVector(Rh,f.x).addScaledVector(Ch,f.y).addScaledVector(Ih,f.z)),r&&(i.getVertexAttribute("uv1",a,Rh),i.getVertexAttribute("uv1",l,Ch),i.getVertexAttribute("uv1",c,Ih),h.uv1=new Tt().addScaledVector(Rh,f.x).addScaledVector(Ch,f.y).addScaledVector(Ih,f.z)),o&&(i.getVertexAttribute("normal",a,z0),i.getVertexAttribute("normal",l,k0),i.getVertexAttribute("normal",c,G0),h.normal=new Z().addScaledVector(z0,f.x).addScaledVector(k0,f.y).addScaledVector(G0,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new Z,materialIndex:0};ys.getNormal(Ah,Th,Eh,u.normal),h.face=u,h.barycoord=f}return h}var Da=new ve,H0=new ve,W0=new ve,X0=new ve,Na=new ve,Nh=new Z,Gd=new He,q0=new ie,Vd=new pi,nl=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=su,this.bindMatrix=new ie,this.bindMatrixInverse=new ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ve),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nh),this.boundingBox.expandByPoint(Nh)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new He),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Nh),this.boundingSphere.expandByPoint(Nh)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gd.copy(this.boundingSphere),Gd.applyMatrix4(s),t.ray.intersectsSphere(Gd)!==!1&&(q0.copy(s).invert(),Vd.copy(t.ray).applyMatrix4(q0),!(this.boundingBox!==null&&Vd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Vd)))}getVertexAttribute(t,e,n){return super.getVertexAttribute(t,e,n),t==="position"?this.applyBoneTransform(e,n):(t==="normal"||t==="tangent")&&(Na.set(n.x,n.y,n.z,0),this.applyBoneTransform(e,Na),n.x=Na.x,n.y=Na.y,n.z=Na.z),n}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ve,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===su?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Vt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;H0.fromBufferAttribute(s.attributes.skinIndex,t),W0.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Da.copy(e),e.set(0,0,0,0)):(Da.set(e.x,e.y,e.z,1),e.set(0,0,0)),Da.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=W0.getComponent(r);if(o!==0){let a=H0.getComponent(r);X0.copy(Da).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),e.addScaledVector(X0,o)}}return e.isVector4&&(e.w=Da.w),e.applyMatrix4(this.bindMatrixInverse)}},vo=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},an=class extends We{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Re,h=Re,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Y0=new ie,g_=new ie,il=class i{constructor(t=[],e=[]){this.uuid=ti(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Vt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ie)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ie;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:g_;Y0.multiplyMatrices(a,e[r]),Y0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new an(e,t,t,cn,ln);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Vt("Skeleton: No bone found with UUID:",r),o=new vo),this.bones.push(o),this.boneInverses.push(new ie().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Zi=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new ie,Z0=new ie,Uh=[],J0=new Ve,v_=new ie,Ua=new Ie,Fa=new He,sl=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ve),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),J0.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(J0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new He),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Fa.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Fa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ua.geometry=this.geometry,Ua.material=this.material,Ua.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(n),t.ray.intersectsSphere(Fa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Z0.multiplyMatrices(n,Kr),Ua.matrixWorld=Z0,Ua.raycast(t,Uh);for(let o=0,a=Uh.length;o<a;o++){let l=Uh[o];l.instanceId=r,l.object=this,e.push(l)}Uh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new an(new Float32Array(s*this.count),s,this.count,lc,ln));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Hs=new He,x_=new Tt(.5,.5),Fh=new Z,Fn=class{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,r=new Dn,o=new Dn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],p=r[8],v=r[9],m=r[10],g=r[11],y=r[12],M=r[13],b=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,g-p,w-y).normalize(),s[1].setComponents(c+o,d+h,g+p,w+y).normalize(),s[2].setComponents(c+a,d+f,g+v,w+M).normalize(),s[3].setComponents(c-a,d-f,g-v,w-M).normalize(),n)s[4].setComponents(l,u,m,b).normalize(),s[5].setComponents(c-l,d-u,g-m,w-b).normalize();else if(s[4].setComponents(c-l,d-u,g-m,w-b).normalize(),e===Nn)s[5].setComponents(c+l,d+u,g+m,w+b).normalize();else if(e===vs)s[5].setComponents(l,u,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hs)}intersectsSprite(t){Hs.center.set(0,0,0);let e=x_.distanceTo(t.center);return Hs.radius=.7071067811865476+e,Hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fh.x=s.normal.x>0?t.max.x:t.min.x,Fh.y=s.normal.y>0?t.max.y:t.min.y,Fh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},K0=new ie,xo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];K0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fn),n[s].setFromProjectionMatrix(K0,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};function y_(i,t){return i-t}function __(i,t){return i.z-t.z}function M_(i,t){return t.z-i.z}var ip=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},Ln=new ie,b_=new Wt(1,1,1),S_=new Fn,w_=new xo,Oh=new Ve,Si=new He,Hd=new Z,$0=new Z,j0=new Z,A_=new Z,Wd=new ip,xn=new Ie,Bh=[];function T_(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let s=i.count;for(let r=0;r<s;r++)for(let o=0;o<n;o++)t.setComponent(r+e,o,i.getComponent(r,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function wi(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var rl=class extends Ie{constructor(t,e,n=e*2,s){super(new oe,s),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._colorsTexture=null,this._indirectTexture=this._createIndirectTexture(),this._indirectTextures=[],this._previousMatricesTexture=null,this._initMatricesTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_getIndirectTexture(t){if(t===0)return this._indirectTexture;let e=this._indirectTextures,n=e[t-1];return n===void 0&&(n=this._createIndirectTexture(),e[t-1]=n),n}_createIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t);return new an(e,t,t,qo,An)}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new an(e,t,t,cn,ln);this._matricesTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new an(e,t,t,cn,ln);n.colorSpace=pe.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,s=this._maxIndexCount;if(this._geometryInitialized===!1){for(let r in t.attributes){let o=t.getAttribute(r),{array:a,itemSize:l,normalized:c}=o,h=new a.constructor(n*l),f=new Me(h,l,c);e.setAttribute(r,f)}if(t.getIndex()!==null){let r=n>65535?new Uint32Array(s):new Uint16Array(s);e.setIndex(new Me(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let s=t.getAttribute(n),r=e.getAttribute(n);if(s.itemSize!==r.itemSize||s.normalized!==r.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ve);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingBoxAt(r,Oh).applyMatrix4(Ln),t.union(Oh)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new He);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,s=e.length;n<s;n++){if(e[n].active===!1)continue;let r=e[n].geometryIndex;this.getMatrixAt(n,Ln),this.getBoundingSphereAt(r,Si).applyMatrix4(Ln),t.union(Si)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},s=null;this._availableInstanceIds.length>0?(s=y0(this._availableInstanceIds),this._instanceInfo[s]=n):(s=this._instanceInfo.length,this._instanceInfo.push(n));let r=this._matricesTexture;Ln.identity().toArray(r.image.data,s*16),r.needsUpdate=!0;let o=this._colorsTexture;return o&&(b_.toArray(o.image.data,s*4),o.needsUpdate=!0),this._visibilityChanged=!0,s}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let s={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},r=this._geometryInfo;s.vertexStart=this._nextVertexStart,s.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(s.indexStart=this._nextIndexStart,s.reservedIndexCount=n===-1?o.count:n),s.indexStart!==-1&&s.indexStart+s.reservedIndexCount>this._maxIndexCount||s.vertexStart+s.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(l=y0(this._availableGeometryIds),r[l]=s):(l=this._geometryCount,this._geometryCount++,r.push(s)),this.setGeometryAt(l,t),this._nextIndexStart=s.indexStart+s.reservedIndexCount,this._nextVertexStart=s.vertexStart+s.reservedVertexCount,l}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,s=n.getIndex()!==null,r=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(s&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let f=e.getAttribute(h),u=n.getAttribute(h);T_(f,u,l);let d=f.itemSize;for(let p=f.count,v=c;p<v;p++){let m=l+p;for(let g=0;g<d;g++)u.setComponent(m,g,0)}u.needsUpdate=!0,u.addUpdateRange(l*d,c*d)}if(s){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let u=0;u<o.count;u++)r.setX(h+u,l+o.getX(u));for(let u=o.count,d=f;u<d;u++)r.setX(h+u,l);r.needsUpdate=!0,r.addUpdateRange(h,a.reservedIndexCount)}return a.start=s?a.indexStart:a.vertexStart,a.count=s?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let s=0,r=n.length;s<r;s++)n[s].active&&n[s].geometryIndex===t&&this.deleteInstance(s);return e[t].active=!1,x0(this._availableGeometryIds,t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,x0(this._availableInstanceIds,t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,s=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),r=this.geometry;for(let o=0,a=n.length;o<a;o++){let l=s[o],c=n[l];if(c.active!==!1){if(r.index!==null){if(c.indexStart!==e){let{indexStart:h,vertexStart:f,reservedIndexCount:u}=c,d=r.index,p=d.array,v=t-f;for(let m=h;m<h+u;m++)p[m]=p[m]+v;d.array.copyWithin(e,h,h+u),d.addUpdateRange(e,u),d.needsUpdate=!0,c.indexStart=e}e+=c.reservedIndexCount}if(c.vertexStart!==t){let{vertexStart:h,reservedVertexCount:f}=c,u=r.attributes;for(let d in u){let p=u[d],{array:v,itemSize:m}=p;v.copyWithin(t*m,h*m,(h+f)*m),p.addUpdateRange(t*m,f*m),p.needsUpdate=!0}c.vertexStart=t}t+=c.reservedVertexCount,c.start=r.index?c.indexStart:c.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingBox===null){let r=new Ve,o=n.index,a=n.attributes.position;for(let l=s.start,c=s.start+s.count;l<c;l++){let h=l;o&&(h=o.getX(h)),r.expandByPoint(Hd.fromBufferAttribute(a,h))}s.boundingBox=r}return e.copy(s.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,s=this._geometryInfo[t];if(s.boundingSphere===null){let r=new He;this.getBoundingBoxAt(t,Oh),Oh.getCenter(r.center);let o=n.index,a=n.attributes.position,l=0;for(let c=s.start,h=s.start+s.count;c<h;c++){let f=c;o&&(f=o.getX(f)),Hd.fromBufferAttribute(a,f),l=Math.max(l,r.center.distanceToSquared(Hd))}r.radius=Math.sqrt(l),s.boundingSphere=r}return e.copy(s.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,s=this._matricesTexture.image.data;return e.toArray(s,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(y_);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let s=new Int32Array(t),r=new Int32Array(t);wi(this._multiDrawCounts,s),wi(this._multiDrawStarts,r),this._multiDrawCounts=s,this._multiDrawStarts=r;let o=new Int32Array(t),a=new Int32Array(t),l=new Int32Array(t);wi(this._mergedDrawCounts,o),wi(this._mergedDrawStarts,a),wi(this._mergedDrawInstanceCounts,l),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=l,this._maxInstanceCount=t;let c=this._indirectTexture,h=this._matricesTexture,f=this._colorsTexture;c.dispose(),this._indirectTexture=this._createIndirectTexture(),wi(c.image.data,this._indirectTexture.image.data),this._disposeIndirectTextures(),h.dispose(),this._initMatricesTexture(),wi(h.image.data,this._matricesTexture.image.data),f&&(f.dispose(),this._initColorsTexture(),wi(f.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(l=>l.indexStart+l.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let r=this.geometry;r.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new oe,this._initializeGeometry(r));let o=this.geometry;r.index&&wi(r.index.array,o.index.array);for(let a in r.attributes)wi(r.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,s=this._geometryInfo,r=this.matrixWorld,o=this.geometry;if(this.boundingSphere===null&&this.computeBoundingSphere(),Si.copy(this.boundingSphere),Si.applyMatrix4(r),t.ray.intersectsSphere(Si)!==!1){xn.material=this.material,xn.geometry.index=o.index,xn.geometry.attributes=o.attributes,xn.geometry.boundingBox===null&&(xn.geometry.boundingBox=new Ve),xn.geometry.boundingSphere===null&&(xn.geometry.boundingSphere=new He);for(let a=0,l=n.length;a<l;a++){if(!n[a].visible||!n[a].active)continue;let c=n[a].geometryIndex,h=s[c];xn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,xn.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,xn.geometry.boundingBox),this.getBoundingSphereAt(c,xn.geometry.boundingSphere),xn.raycast(t,Bh);for(let f=0,u=Bh.length;f<u;f++){let d=Bh[f];d.object=this,d.batchId=a,e.push(d)}Bh.length=0}xn.material=null,xn.geometry.index=null,xn.geometry.attributes={},xn.geometry.setDrawRange(0,1/0)}}copy(t,e){return super.copy(t,e),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this.customSort=t.customSort,this._geometryInfo=t._geometryInfo.map(n=>({...n,boundingBox:n.boundingBox!==null?n.boundingBox.clone():null,boundingSphere:n.boundingSphere!==null?n.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(n=>({...n})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._visibilityChanged=!0,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._multiDrawCount=t._multiDrawCount,this._mergedDrawCount=t._mergedDrawCount,this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null),this._disposeIndirectTextures()}_disposeIndirectTextures(){for(let t of this._indirectTextures)t!==void 0&&t.dispose();this._indirectTextures=[]}_updateDrawParameters(t,e,n,s="multiDraw",r=this._indirectTexture){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=e.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=1;n.wireframe&&(l=2,a=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,h=this._multiDrawStarts,f=this._multiDrawCounts,u=this._mergedDrawStarts,d=this._mergedDrawCounts,p=this._mergedDrawInstanceCounts,v=this._geometryInfo,m=this.perObjectFrustumCulled,g=r.image.data,y=t.isArrayCamera?w_:S_;m&&(t.isArrayCamera?y.setFromArrayCamera(t):(Ln.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),y.setFromProjectionMatrix(Ln,t.coordinateSystem,t.reversedDepth)));let M=0,b=0;if(this.sortObjects){Ln.copy(this.matrixWorld).invert(),$0.setFromMatrixPosition(t.matrixWorld).applyMatrix4(Ln),j0.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(Ln);for(let x=0,_=c.length;x<_;x++)if(c[x].visible&&c[x].active){let R=c[x].geometryIndex;this.getMatrixAt(x,Ln),this.getBoundingSphereAt(R,Si).applyMatrix4(Ln);let A=!1;if(m&&(A=!y.intersectsSphere(Si)),!A){let P=v[R],I=A_.subVectors(Si.center,$0).dot(j0);Wd.push(P.start,P.count,I,x)}}let w=Wd.list,S=this.customSort;S===null?w.sort(n.transparent?M_:__):S.call(this,w,t);for(let x=0,_=w.length;x<_;x++){let R=w[x],A=R.start*a*l,P=R.count*l;s==="merged"?b>0&&u[b-1]===A&&d[b-1]===P?p[b-1]++:(u[b]=A,d[b]=P,p[b]=1,b++):(h[M]=A,f[M]=P),g[M]=R.index,M++}Wd.reset()}else for(let w=0,S=c.length;w<S;w++)if(c[w].visible&&c[w].active){let x=c[w].geometryIndex,_=!1;if(m&&(this.getMatrixAt(w,Ln),this.getBoundingSphereAt(x,Si).applyMatrix4(Ln),_=!y.intersectsSphere(Si)),!_){let R=v[x],A=R.start*a*l,P=R.count*l;s==="merged"?b>0&&u[b-1]===A&&d[b-1]===P?p[b-1]++:(u[b]=A,d[b]=P,p[b]=1,b++):(h[M]=A,f[M]=P),g[M]=w,M++}}r.needsUpdate=!0,this._multiDrawCount=M,this._mergedDrawCount=b,this._multiDrawBytesPerElement=a,this._visibilityChanged=!1}onBeforeRender(t,e,n,s,r){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,s,r)}onBeforeShadow(t,e,n,s,r,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(s,r,o)}},en=class extends Je{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mu=new Z,gu=new Z,Q0=new ie,Oa=new pi,zh=new He,Xd=new Z,tg=new Z,mi=class extends Ce{constructor(t=new oe,e=new en){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)mu.fromBufferAttribute(e,s-1),gu.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=mu.distanceTo(gu);t.setAttribute("lineDistance",new Yt(n,1))}else Vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zh.copy(n.boundingSphere),zh.applyMatrix4(s),zh.radius+=r,t.ray.intersectsSphere(zh)===!1)return;Q0.copy(s).invert(),Oa.copy(t.ray).applyMatrix4(Q0);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=h.getX(v),y=h.getX(v+1),M=kh(this,t,Oa,l,g,y,v);M&&e.push(M)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),g=kh(this,t,Oa,l,v,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let g=kh(this,t,Oa,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=kh(this,t,Oa,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kh(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(mu.fromBufferAttribute(a,s),gu.fromBufferAttribute(a,r),e.distanceSqToSegment(mu,gu,Xd,tg)>n)return;Xd.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xd);if(!(c<t.near||c>t.far))return{distance:c,point:tg.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var eg=new Z,ng=new Z,Hn=class extends mi{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)eg.fromBufferAttribute(e,s),ng.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eg.distanceTo(ng);t.setAttribute("lineDistance",new Yt(n,1))}else Vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ol=class extends mi{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},yo=class extends Je{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ig=new ie,sp=new pi,Gh=new He,Vh=new Z,al=class extends Ce{constructor(t=new oe,e=new yo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gh.copy(n.boundingSphere),Gh.applyMatrix4(s),Gh.radius+=r,t.ray.intersectsSphere(Gh)===!1)return;ig.copy(s).invert(),sp.copy(t.ray).applyMatrix4(ig);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=u,v=d;p<v;p++){let m=c.getX(p);Vh.fromBufferAttribute(f,m),sg(Vh,m,l,s,t,e,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let p=u,v=d;p<v;p++)Vh.fromBufferAttribute(f,p),sg(Vh,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function sg(i,t,e,n,s,r,o){let a=sp.distanceSqToPoint(i);if(a<e){let l=new Z;sp.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ll=class extends We{constructor(t,e,n,s,r=Fe,o=Fe,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isVideoTexture=!0,this.generateMipmaps=!1,this._requestVideoFrameCallbackId=0;let h=this;function f(){h.needsUpdate=!0,h._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f)}"requestVideoFrameCallback"in t&&(this._requestVideoFrameCallbackId=t.requestVideoFrameCallback(f))}clone(){return new this.constructor(this.image).copy(this)}update(){let t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}dispose(){this._requestVideoFrameCallbackId!==0&&(this.source.data.cancelVideoFrameCallback(this._requestVideoFrameCallbackId),this._requestVideoFrameCallbackId=0),super.dispose()}},vu=class extends ll{constructor(t,e,n,s,r,o,a,l){super({},t,e,n,s,r,o,a,l),this.isVideoFrameTexture=!0}update(){}clone(){return new this.constructor().copy(this)}setFrame(t){this.image=t,this.needsUpdate=!0}},xu=class extends We{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=Re,this.minFilter=Re,this.generateMipmaps=!1,this.needsUpdate=!0}copy(t){return super.copy(t),this.source=new Vn(Object.assign({},t.image)),this}},rr=class extends We{constructor(t=[],e,n,s,r,o,a,l,c,h,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}},yu=class extends rr{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Sn,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},_u=class extends rr{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,jn),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}},_s=class extends We{constructor(t=[],e=jn,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mu=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bu=class extends We{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isHTMLTexture=!0,this.generateMipmaps=!1,this.needsUpdate=!0;let h=t?t.parentNode:null;h!==null&&"requestPaint"in h&&(h.onpaint=()=>{this.needsUpdate=!0},h.requestPaint())}dispose(){let t=this.image?this.image.parentNode:null;t!==null&&"onpaint"in t&&(t.onpaint=null),super.dispose()}},Kn=class extends We{constructor(t,e,n=An,s,r,o,a=Re,l=Re,c,h=di,f=1){if(h!==di&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vn(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_o=class extends Kn{constructor(t,e=An,n=jn,s,r,o=Re,a=Re,l,c=di){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends We{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ms=class i extends oe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2));function p(v,m,g,y,M,b,w,S,x,_,R){let A=b/x,P=w/_,I=b/2,E=w/2,C=S/2,D=x+1,B=_+1,F=0,H=0,T=new Z;for(let N=0;N<B;N++){let W=N*P-E;for(let J=0;J<D;J++){let q=J*A-I;T[v]=q*y,T[m]=W*M,T[g]=C,c.push(T.x,T.y,T.z),T[v]=0,T[m]=0,T[g]=S>0?1:-1,h.push(T.x,T.y,T.z),f.push(J/x),f.push(1-N/_),F+=1}}for(let N=0;N<_;N++)for(let W=0;W<x;W++){let J=u+W+D*N,q=u+W+D*(N+1),G=u+(W+1)+D*(N+1),L=u+(W+1)+D*N;l.push(J,q,L),l.push(q,G,L),H+=6}a.addGroup(d,H,R),d+=H,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cl=class i extends oe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,p=n*2+r,v=s+1,m=new Z,g=new Z;for(let y=0;y<=p;y++){let M=0,b=0,w=0,S=0;if(y<=n){let R=y/n,A=R*Math.PI/2;b=-h-t*Math.cos(A),w=t*Math.sin(A),S=-t*Math.cos(A),M=R*f}else if(y<=n+r){let R=(y-n)/r;b=-h+R*e,w=t,S=0,M=f+R*u}else{let R=(y-n-r)/n,A=R*Math.PI/2;b=h+t*Math.sin(A),w=t*Math.cos(A),S=t*Math.sin(A),M=f+u+R*f}let x=Math.max(0,Math.min(1,M/d)),_=0;y===0?_=-.5/s:y===p&&(_=.5/s);for(let R=0;R<=s;R++){let A=R/s,P=A*Math.PI*2,I=Math.sin(P),E=Math.cos(P);g.x=-w*E,g.y=b,g.z=w*I,a.push(g.x,g.y,g.z),m.set(-w*E,S,w*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+_,x)}if(y>0){let R=(y-1)*v;for(let A=0;A<s;A++){let P=R+A,I=R+A+1,E=y*v+A,C=y*v+A+1;o.push(P,I,E),o.push(I,C,E)}}}this.setIndex(o),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},hl=class i extends oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new Z,h=new Tt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bo=class i extends oe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,v=[],m=n/2,g=0;y(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function y(){let b=new Z,w=new Z,S=0,x=(e-t)/n;for(let _=0;_<=r;_++){let R=[],A=_/r,P=A*(e-t)+t;for(let I=0;I<=s;I++){let E=I/s,C=E*l+a,D=Math.sin(C),B=Math.cos(C);w.x=P*D,w.y=-A*n+m,w.z=P*B,f.push(w.x,w.y,w.z),b.set(D,x,B).normalize(),u.push(b.x,b.y,b.z),d.push(E,1-A),R.push(p++)}v.push(R)}for(let _=0;_<s;_++)for(let R=0;R<r;R++){let A=v[R][_],P=v[R+1][_],I=v[R+1][_+1],E=v[R][_+1];(t>0||R!==0)&&(h.push(A,P,E),S+=3),(e>0||R!==r-1)&&(h.push(P,I,E),S+=3)}c.addGroup(g,S,0),g+=S}function M(b){let w=p,S=new Tt,x=new Z,_=0,R=b===!0?t:e,A=b===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,m*A,0),u.push(0,A,0),d.push(.5,.5),p++;let P=p;for(let I=0;I<=s;I++){let C=I/s*l+a,D=Math.cos(C),B=Math.sin(C);x.x=R*B,x.y=m*A,x.z=R*D,f.push(x.x,x.y,x.z),u.push(0,A,0),S.x=D*.5+.5,S.y=B*.5*A+.5,d.push(S.x,S.y),p++}for(let I=0;I<s;I++){let E=w+I,C=P+I;b===!0?h.push(C,C+1,E):h.push(C+1,C,E),_+=3}c.addGroup(g,_,b===!0?1:2),g+=_}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},So=class i extends bo{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ji=class i extends oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(r.slice(),3)),this.setAttribute("uv",new Yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new Z,b=new Z,w=new Z;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],b),d(e[S+2],w),l(M,b,w,y)}function l(y,M,b,w){let S=w+1,x=[];for(let _=0;_<=S;_++){x[_]=[];let R=y.clone().lerp(b,_/S),A=M.clone().lerp(b,_/S),P=S-_;for(let I=0;I<=P;I++)I===0&&_===S?x[_][I]=R:x[_][I]=R.clone().lerp(A,I/P)}for(let _=0;_<S;_++)for(let R=0;R<2*(S-_)-1;R++){let A=Math.floor(R/2);R%2===0?(u(x[_][A+1]),u(x[_+1][A]),u(x[_][A])):(u(x[_][A+1]),u(x[_+1][A+1]),u(x[_+1][A]))}}function c(y){let M=new Z;for(let b=0;b<r.length;b+=3)M.x=r[b+0],M.y=r[b+1],M.z=r[b+2],M.normalize().multiplyScalar(y),r[b+0]=M.x,r[b+1]=M.y,r[b+2]=M.z}function h(){let y=new Z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let b=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(b,1-w)}p(),f()}function f(){for(let y=0;y<o.length;y+=6){let M=o[y+0],b=o[y+2],w=o[y+4],S=Math.max(M,b,w),x=Math.min(M,b,w);S>.9&&x<.1&&(M<.2&&(o[y+0]+=1),b<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function d(y,M){let b=y*3;M.x=t[b+0],M.y=t[b+1],M.z=t[b+2]}function p(){let y=new Z,M=new Z,b=new Z,w=new Z,S=new Tt,x=new Tt,_=new Tt;for(let R=0,A=0;R<r.length;R+=9,A+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),b.set(r[R+6],r[R+7],r[R+8]),S.set(o[A+0],o[A+1]),x.set(o[A+2],o[A+3]),_.set(o[A+4],o[A+5]),w.copy(y).add(M).add(b).divideScalar(3);let P=m(w);v(S,A+0,y,P),v(x,A+2,M,P),v(_,A+4,b,P)}}function v(y,M,b,w){w<0&&y.x===1&&(o[M]=y.x-1),b.x===0&&b.z===0&&(o[M]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ul=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Hh=new Z,Wh=new Z,qd=new Z,Xh=new ys,fl=class extends oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(Ks*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),u=new Map,d=[];for(let p=0;p<l;p+=3){o?(c[0]=o.getX(p),c[1]=o.getX(p+1),c[2]=o.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=Xh;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Xh.getNormal(qd),f[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,f[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,f[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let M=(y+1)%3,b=f[y],w=f[M],S=Xh[h[y]],x=Xh[h[M]],_=`${b}_${w}`,R=`${w}_${b}`,A=u.get(R);A?(qd.dot(A.normal)<=r&&(d.push(S.x,S.y,S.z),d.push(x.x,x.y,x.z)),u.set(R,null)):u.has(_)||u.set(_,{index0:c[y],index1:c[M],normal:qd.clone()})}}for(let p of u.values())if(p){let{index0:v,index1:m}=p;Hh.fromBufferAttribute(a,v),Wh.fromBufferAttribute(a,m),d.push(Hh.x,Hh.y,Hh.z),d.push(Wh.x,Wh.y,Wh.z)}this.setAttribute("position",new Yt(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Vt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Tt:new Z);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],o=[],a=new Z,l=new ie;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new Z)}r[0]=new Z,o[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends On{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends or{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function em(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var rg=new Z,og=new Z,Yd=new em,Zd=new em,Jd=new em,pl=class extends On{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(og.subVectors(s[0],s[1]).add(s[0]),c=og);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(rg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rg),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Yd.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,p,v,m),Zd.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,p,v,m),Jd.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(Yd.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),Zd.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),Jd.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(Yd.calc(l),Zd.calc(l),Jd.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ag(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function E_(i,t){let e=1-i;return e*e*t}function R_(i,t){return 2*(1-i)*i*t}function C_(i,t){return i*i*t}function Va(i,t,e,n){return E_(i,t)+R_(i,e)+C_(i,n)}function I_(i,t){let e=1-i;return e*e*e*t}function P_(i,t){let e=1-i;return 3*e*e*i*t}function L_(i,t){return 3*(1-i)*i*i*t}function D_(i,t){return i*i*i*t}function Ha(i,t,e,n,s){return I_(i,t)+P_(i,e)+L_(i,n)+D_(i,s)}var wo=class extends On{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ha(t,s.x,r.x,o.x,a.x),Ha(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ml=class extends On{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ha(t,s.x,r.x,o.x,a.x),Ha(t,s.y,r.y,o.y,a.y),Ha(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ao=class extends On{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gl=class extends On{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends On{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends On{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Va(t,s.x,r.x,o.x),Va(t,s.y,r.y,o.y),Va(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(ag(a,l.x,c.x,h.x,f.x),ag(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Su=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:pl,CubicBezierCurve:wo,CubicBezierCurve3:ml,EllipseCurve:or,LineCurve:Ao,LineCurve3:gl,QuadraticBezierCurve:To,QuadraticBezierCurve3:Eo,SplineCurve:Ro}),vl=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Su[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Su[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bs=class extends vl{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ao(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new To(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new wo(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ro(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new or(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ss=class extends bs{constructor(t){super(t),this.uuid=ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new bs().fromJSON(s))}return this}};function N_(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=zv(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=z_(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=i[u],p=i[u+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return xl(r,o,e,a,l,c,0),o}function zv(i,t,e,n,s){let r;if(s===K_(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=lg(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lg(o/n|0,i[o],i[o+1],r);return r&&Co(r,r.next)&&(_l(r),r=r.next),r}function ar(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Co(e,e.next)||Be(e.prev,e,e.next)===0)){if(_l(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xl(i,t,e,n,s,r,o){if(!i)return;!o&&r&&W_(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?F_(i,n,s,r):U_(i)){t.push(l.i,i.i,c.i),_l(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=O_(ar(i),t),xl(i,t,e,n,s,r,2)):o===2&&B_(i,t,e,n,s,r):xl(ar(i),t,e,n,s,r,1);break}}}function U_(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=u&&p.y>=f&&p.y<=d&&Ba(s,a,r,l,o,c,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function F_(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Be(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),p=Math.min(h,f,u),v=Math.max(a,l,c),m=Math.max(h,f,u),g=rp(d,p,t,e,n),y=rp(v,m,t,e,n),M=i.prevZ,b=i.nextZ;for(;M&&M.z>=g&&b&&b.z<=y;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ba(a,h,l,f,c,u,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ba(a,h,l,f,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Ba(a,h,l,f,c,u,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;b&&b.z<=y;){if(b.x>=d&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==o&&Ba(a,h,l,f,c,u,b.x,b.y)&&Be(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function O_(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Co(n,s)&&Gv(n,e,e.next,s)&&yl(n,s)&&yl(s,n)&&(t.push(n.i,e.i,s.i),_l(e),_l(e.next),e=i=s),e=e.next}while(e!==i);return ar(e)}function B_(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y_(o,a)){let l=Vv(o,a);o=ar(o,o.next),l=ar(l,l.next),xl(o,t,e,n,s,r,0),xl(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function z_(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=zv(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(q_(c))}s.sort(k_);for(let r=0;r<s.length;r++)e=G_(s[r],e);return e}function k_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function G_(i,t){let e=V_(i,t);if(!e)return t;let n=Vv(e,i);return ar(n,n.next),ar(e,e.next)}function V_(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Co(i,e))return e;do{if(Co(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&kv(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);yl(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&H_(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function H_(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function W_(i,t,e,n){let s=i;do s.z===0&&(s.z=rp(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,X_(s)}function X_(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function rp(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function q_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function kv(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Ba(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&kv(i,t,e,n,s,r,o,a)}function Y_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Z_(i,t)&&(yl(i,t)&&yl(t,i)&&J_(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||Co(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Co(i,t){return i.x===t.x&&i.y===t.y}function Gv(i,t,e,n){let s=Yh(Be(i,t,e)),r=Yh(Be(i,t,n)),o=Yh(Be(e,n,i)),a=Yh(Be(e,n,t));return!!(s!==r&&o!==a||s===0&&qh(i,e,t)||r===0&&qh(i,n,t)||o===0&&qh(e,i,n)||a===0&&qh(e,t,n))}function qh(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Yh(i){return i>0?1:i<0?-1:0}function Z_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Gv(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function yl(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function J_(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Vv(i,t){let e=op(i.i,i.x,i.y),n=op(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lg(i,t,e,n){let s=op(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _l(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function op(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K_(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ap=class{static triangulate(t,e,n=2){return N_(t,e,n)}},Yn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cg(t),hg(n,t);let o=t.length;e.forEach(cg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hg(n,e[l]);let a=ap.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cg(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hg(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ml=class i extends oe{constructor(t=new Ss([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Yt(s,3)),this.setAttribute("uv",new Yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:$_,M,b=!1,w,S,x,_;if(g){M=g.getSpacedPoints(h),b=!0,u=!1;let nt=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,nt),S=new Z,x=new Z,_=new Z}u||(m=0,d=0,p=0,v=0);let R=a.extractPoints(c),A=R.shape,P=R.holes;!Yn.isClockWise(A)&&(A=A.reverse());for(let nt=0,lt=P.length;nt<lt;nt++){let Y=P[nt];Yn.isClockWise(Y)&&(P[nt]=Y.reverse())}function E(nt){let Y=10000000000000001e-36,st=nt[0];for(let it=1;it<=nt.length;it++){let at=it%nt.length,ct=nt[at],Rt=ct.x-st.x,St=ct.y-st.y,Ct=Rt*Rt+St*St,X=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(st.x),Math.abs(st.y)),Ft=Y*X*X;if(Ct<=Ft){nt.splice(at,1),it--;continue}st=ct}}E(A),P.forEach(E);let C=P.length,D=A;for(let nt=0;nt<C;nt++){let lt=P[nt];A=A.concat(lt)}function B(nt,lt,Y){return lt||ee("ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(lt,Y)}let F=A.length;function H(nt,lt,Y){let st,it,at,ct=nt.x-lt.x,Rt=nt.y-lt.y,St=Y.x-nt.x,Ct=Y.y-nt.y,X=ct*ct+Rt*Rt,Ft=ct*Ct-Rt*St;if(Math.abs(Ft)>Number.EPSILON){let Ot=Math.sqrt(X),Qt=Math.sqrt(St*St+Ct*Ct),wt=lt.x-Rt/Ot,Ut=lt.y+ct/Ot,At=Y.x-Ct/Qt,Mt=Y.y+St/Qt,k=((At-wt)*Ct-(Mt-Ut)*St)/(ct*Ct-Rt*St);st=wt+ct*k-nt.x,it=Ut+Rt*k-nt.y;let U=st*st+it*it;if(U<=2)return new Tt(st,it);at=Math.sqrt(U/2)}else{let Ot=!1;ct>Number.EPSILON?St>Number.EPSILON&&(Ot=!0):ct<-Number.EPSILON?St<-Number.EPSILON&&(Ot=!0):Math.sign(Rt)===Math.sign(Ct)&&(Ot=!0),Ot?(st=-Rt,it=ct,at=Math.sqrt(X)):(st=ct,it=Rt,at=Math.sqrt(X/2))}return new Tt(st/at,it/at)}let T=[];for(let nt=0,lt=D.length,Y=lt-1,st=nt+1;nt<lt;nt++,Y++,st++)Y===lt&&(Y=0),st===lt&&(st=0),T[nt]=H(D[nt],D[Y],D[st]);let N=[],W,J=T.concat();for(let nt=0,lt=C;nt<lt;nt++){let Y=P[nt];W=[];for(let st=0,it=Y.length,at=it-1,ct=st+1;st<it;st++,at++,ct++)at===it&&(at=0),ct===it&&(ct=0),W[st]=H(Y[st],Y[at],Y[ct]);N.push(W),J=J.concat(W)}let q;if(m===0)q=Yn.triangulateShape(D,P);else{let nt=[],lt=[];for(let Y=0;Y<m;Y++){let st=Y/m,it=d*Math.cos(st*Math.PI/2),at=p*Math.sin(st*Math.PI/2)+v;for(let ct=0,Rt=D.length;ct<Rt;ct++){let St=B(D[ct],T[ct],at);K(St.x,St.y,-it),st===0&&nt.push(St)}for(let ct=0,Rt=C;ct<Rt;ct++){let St=P[ct];W=N[ct];let Ct=[];for(let X=0,Ft=St.length;X<Ft;X++){let Ot=B(St[X],W[X],at);K(Ot.x,Ot.y,-it),st===0&&Ct.push(Ot)}st===0&&lt.push(Ct)}}q=Yn.triangulateShape(nt,lt)}let G=q.length,L=p+v;for(let nt=0;nt<F;nt++){let lt=u?B(A[nt],J[nt],L):A[nt];b?(x.copy(w.normals[0]).multiplyScalar(lt.x),S.copy(w.binormals[0]).multiplyScalar(lt.y),_.copy(M[0]).add(x).add(S),K(_.x,_.y,_.z)):K(lt.x,lt.y,0)}for(let nt=1;nt<=h;nt++)for(let lt=0;lt<F;lt++){let Y=u?B(A[lt],J[lt],L):A[lt];b?(x.copy(w.normals[nt]).multiplyScalar(Y.x),S.copy(w.binormals[nt]).multiplyScalar(Y.y),_.copy(M[nt]).add(x).add(S),K(_.x,_.y,_.z)):K(Y.x,Y.y,f/h*nt)}for(let nt=m-1;nt>=0;nt--){let lt=nt/m,Y=d*Math.cos(lt*Math.PI/2),st=p*Math.sin(lt*Math.PI/2)+v;for(let it=0,at=D.length;it<at;it++){let ct=B(D[it],T[it],st);K(ct.x,ct.y,f+Y)}for(let it=0,at=P.length;it<at;it++){let ct=P[it];W=N[it];for(let Rt=0,St=ct.length;Rt<St;Rt++){let Ct=B(ct[Rt],W[Rt],st);b?K(Ct.x,Ct.y+M[h-1].y,M[h-1].x+Y):K(Ct.x,Ct.y,f+Y)}}}O(),j();function O(){let nt=s.length/3;if(u){let lt=0,Y=F*lt;for(let st=0;st<G;st++){let it=q[st];rt(it[2]+Y,it[1]+Y,it[0]+Y)}lt=h+m*2,Y=F*lt;for(let st=0;st<G;st++){let it=q[st];rt(it[0]+Y,it[1]+Y,it[2]+Y)}}else{for(let lt=0;lt<G;lt++){let Y=q[lt];rt(Y[2],Y[1],Y[0])}for(let lt=0;lt<G;lt++){let Y=q[lt];rt(Y[0]+F*h,Y[1]+F*h,Y[2]+F*h)}}n.addGroup(nt,s.length/3-nt,0)}function j(){let nt=s.length/3,lt=0;V(D,lt),lt+=D.length;for(let Y=0,st=P.length;Y<st;Y++){let it=P[Y];V(it,lt),lt+=it.length}n.addGroup(nt,s.length/3-nt,1)}function V(nt,lt){let Y=nt.length;for(;--Y>=0;){let st=Y,it=Y-1;it<0&&(it=nt.length-1);for(let at=0,ct=h+m*2;at<ct;at++){let Rt=F*at,St=F*(at+1),Ct=lt+st+Rt,X=lt+it+Rt,Ft=lt+it+St,Ot=lt+st+St;Q(Ct,X,Ft,Ot)}}}function K(nt,lt,Y){l.push(nt),l.push(lt),l.push(Y)}function rt(nt,lt,Y){ut(nt),ut(lt),ut(Y);let st=s.length/3,it=y.generateTopUV(n,s,st-3,st-2,st-1);xt(it[0]),xt(it[1]),xt(it[2])}function Q(nt,lt,Y,st){ut(nt),ut(lt),ut(st),ut(lt),ut(Y),ut(st);let it=s.length/3,at=y.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);xt(at[0]),xt(at[1]),xt(at[3]),xt(at[1]),xt(at[2]),xt(at[3])}function ut(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function xt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return j_(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Su[s.type]().fromJSON(s)),new i(n,t.options)}},$_={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,o),new Tt(a,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],u=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Tt(o,1-l),new Tt(c,1-f),new Tt(u,1-p),new Tt(v,1-g)]:[new Tt(a,1-l),new Tt(h,1-f),new Tt(d,1-p),new Tt(m,1-g)]}};function j_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var bl=class i extends Ji{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Sl=class i extends oe{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=re(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new Z,u=new Tt,d=new Z,p=new Z,v=new Z,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let y=0;y<=e;y++){let M=n+y*h*s,b=Math.sin(M),w=Math.cos(M);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*b,f.y=t[S].y,f.z=t[S].x*w,o.push(f.x,f.y,f.z),u.x=y/e,u.y=S/(t.length-1),a.push(u.x,u.y);let x=l[3*S+0]*b,_=l[3*S+1],R=l[3*S+0]*w;c.push(x,_,R)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let b=M+y*t.length,w=b,S=b+t.length,x=b+t.length+1,_=b+1;r.push(w,S,_),r.push(x,_,S)}this.setIndex(r),this.setAttribute("position",new Yt(o,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Io=class i extends Ji{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ki=class i extends oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*u-o;for(let M=0;M<c;M++){let b=M*f-r;p.push(b,-y,0),v.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let M=y+c*g,b=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;d.push(M,b,S),d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wl=class i extends oe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new Z,p=new Tt;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;d.x=f*Math.cos(g),d.y=f*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let y=g+m,M=y,b=y+n+1,w=y+n+2,S=y+1;a.push(M,b,S),a.push(b,w,S)}}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Al=class i extends oe{constructor(t=new Ss([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(r,3)),this.setAttribute("uv",new Yt(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,p=u.holes;Yn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Yn.isClockWise(y)===!0&&(p[m]=y.reverse())}let v=Yn.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],M=y[0]+f,b=y[1]+f,w=y[2]+f;n.push(M,b,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Q_(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Q_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ws=class i extends oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new Z,u=new Z,d=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,b=o+M*a,w=t*Math.cos(b),S=Math.sqrt(t*t-w*w),x=0;g===0&&o===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let _=0;_<=e;_++){let R=_/e,A=s+R*r;f.x=-S*Math.cos(A),f.y=w,f.z=S*Math.sin(A),p.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),m.push(R+x,1-M),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let M=h[g][y+1],b=h[g][y],w=h[g+1][y],S=h[g+1][y+1];(g!==0||o>0)&&d.push(M,b,S),(g!==n-1||l<Math.PI)&&d.push(b,w,S)}this.setIndex(d),this.setAttribute("position",new Yt(p,3)),this.setAttribute("normal",new Yt(v,3)),this.setAttribute("uv",new Yt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tl=class i extends Ji{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},El=class i extends oe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new Z,d=new Z,p=new Z;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(y),d.y=(t+e*Math.cos(m))*Math.sin(y),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),p.subVectors(d,u).normalize(),h.push(p.x,p.y,p.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,M=(s+1)*(v-1)+m,b=(s+1)*v+m;l.push(g,y,b),l.push(y,M,b)}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Rl=class i extends oe{constructor(t=1,e=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],f=new Z,u=new Z,d=new Z,p=new Z,v=new Z,m=new Z,g=new Z;for(let M=0;M<=n;++M){let b=M/n*r*Math.PI*2;y(b,r,o,t,d),y(b+.01,r,o,t,p),m.subVectors(p,d),g.addVectors(p,d),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let w=0;w<=s;++w){let S=w/s*Math.PI*2,x=-e*Math.cos(S),_=e*Math.sin(S);f.x=d.x+(x*g.x+_*v.x),f.y=d.y+(x*g.y+_*v.y),f.z=d.z+(x*g.z+_*v.z),l.push(f.x,f.y,f.z),u.subVectors(f,d).normalize(),c.push(u.x,u.y,u.z),h.push(M/n),h.push(w/s)}}for(let M=1;M<=n;M++)for(let b=1;b<=s;b++){let w=(s+1)*(M-1)+(b-1),S=(s+1)*M+(b-1),x=(s+1)*M+b,_=(s+1)*(M-1)+b;a.push(w,S,_),a.push(S,x,_)}this.setIndex(a),this.setAttribute("position",new Yt(l,3)),this.setAttribute("normal",new Yt(c,3)),this.setAttribute("uv",new Yt(h,2));function y(M,b,w,S,x){let _=Math.cos(M),R=Math.sin(M),A=w/b*M,P=Math.cos(A);x.x=S*(2+P)*.5*_,x.y=S*(2+P)*R*.5,x.z=S*Math.sin(A)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}},Cl=class i extends oe{constructor(t=new Eo(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new Z,l=new Z,c=new Tt,h=new Z,f=[],u=[],d=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new Yt(f,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(d,2));function v(){for(let M=0;M<e;M++)m(M);m(r===!1?e:0),y(),g()}function m(M){h=t.getPointAt(M/e,h);let b=o.normals[M],w=o.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,_=Math.sin(x),R=-Math.cos(x);l.x=R*b.x+_*w.x,l.y=R*b.y+_*w.y,l.z=R*b.z+_*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=e;M++)for(let b=1;b<=s;b++){let w=(s+1)*(M-1)+(b-1),S=(s+1)*M+(b-1),x=(s+1)*M+b,_=(s+1)*(M-1)+b;p.push(w,S,_),p.push(S,x,_)}}function y(){for(let M=0;M<=e;M++)for(let b=0;b<=s;b++)c.x=M/e,c.y=b/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Su[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Il=class extends oe{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new Z,r=new Z;if(t.index!==null){let o=t.attributes.position,a=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],u=f.start,d=f.count;for(let p=u,v=Math.min(a.count,u+d);p<v;p+=3)for(let m=0;m<3;m++){let g=a.getX(p+m),y=a.getX(p+(m+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,y),ug(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let o=t.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,f=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,f),ug(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new Yt(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};function ug(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}var fg=Object.freeze({__proto__:null,BoxGeometry:Ms,CapsuleGeometry:cl,CircleGeometry:hl,ConeGeometry:So,CylinderGeometry:bo,DodecahedronGeometry:ul,EdgesGeometry:fl,ExtrudeGeometry:Ml,IcosahedronGeometry:bl,LatheGeometry:Sl,OctahedronGeometry:Io,PlaneGeometry:Ki,PolyhedronGeometry:Ji,RingGeometry:wl,ShapeGeometry:Al,SphereGeometry:ws,TetrahedronGeometry:Tl,TorusGeometry:El,TorusKnotGeometry:Rl,TubeGeometry:Cl,WireframeGeometry:Il}),Pl=class extends Je{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Wt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function Mr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(dg(s))s.isRenderTargetTexture?(Vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(dg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function yn(i){let t={};for(let e=0;e<i.length;e++){let n=Mr(i[e]);for(let s in n)t[s]=n[s]}return t}function dg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tM(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nm(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var im={clone:Mr,merge:yn},eM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends Je{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eM,this.fragmentShader=nM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mr(t.uniforms),this.uniformsGroups=tM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Po=class extends $e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lo=class extends Je{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ll=class extends Lo{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return re(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){on('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Dl=class extends Je{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Wt(16777215),this.specular=new Wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nl=class extends Je{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Wt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ul=class extends Je{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}},lr=class extends Je{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Wo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Do=class extends Je{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},No=class extends Je{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Fl=class extends Je{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Wt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Pi,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends en{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}};function ui(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function io(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hv(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function lp(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let l=0;l!==t;++l)s[o++]=i[a+l]}return s}function Wv(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}function iM(i,t,e,n,s=30){let r=i.clone();r.name=t;let o=[];for(let l=0;l<r.tracks.length;++l){let c=r.tracks[l],h=c.getValueSize(),f=[],u=[];for(let d=0;d<c.times.length;++d){let p=c.times[d]*s;if(!(p<e||p>=n)){f.push(c.times[d]);for(let v=0;v<h;++v)u.push(c.values[d*h+v])}}f.length!==0&&(c.times=ui(f,c.times.constructor),c.values=ui(u,c.values.constructor),o.push(c))}r.tracks=o;let a=1/0;for(let l=0;l<r.tracks.length;++l)a>r.tracks[l].times[0]&&(a=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*a);return r.resetDuration(),r}function sM(i,t=0,e=i,n=30){n<=0&&(n=30);let s=e.tracks.length,r=t/n;for(let o=0;o<s;++o){let a=e.tracks[o],l=a.ValueTypeName;if(l==="bool"||l==="string")continue;let c=i.tracks.find(function(g){return g.name===a.name&&g.ValueTypeName===l});if(c===void 0)continue;let h=0,f=a.getValueSize();a.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=f/3);let u=0,d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(u=d/3);let p=a.times.length-1,v;if(r<=a.times[0]){let g=h,y=f-h;v=a.values.slice(g,y)}else if(r>=a.times[p]){let g=p*f+h,y=g+f-h;v=a.values.slice(g,y)}else{let g=a.createInterpolant();g.evaluate(r),v=g.resultBuffer.slice()}l==="quaternion"&&new Ge().fromArray(v).normalize().conjugate().toArray(v);let m=c.times.length;for(let g=0;g<m;++g)if(l==="quaternion")for(let y=0;y<d;y+=4){let M=g*d+y;Ge.multiplyQuaternionsFlat(c.values,M,v,0,c.values,M)}else{let y=g*d+u,M=d-u*2;for(let b=0;b<M;++b)c.values[y+b]-=v[b]}}return i.blendMode=Df,i}var wu=class{static convertArray(t,e){return ui(t,e)}static isTypedArray(t){return Iv(t)}static hasTangents(t){return io(t)}static getKeyframeOrder(t){return Hv(t)}static sortedArray(t,e,n){return lp(t,e,n)}static flattenJSON(t,e,n,s){Wv(t,e,n,s)}static subclip(t,e,n,s,r=30){return iM(t,e,n,s,r)}static makeClipAdditive(t,e=0,n=t,s=30){return sM(t,e,n,s)}},$i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Bl=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ps,endingEnd:ps}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ms:r=t,a=2*e-n;break;case ao:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ms:o=t,l=2*n-e;break;case ao:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),v=p*p,m=v*p,g=-u*m+2*u*v-u*p,y=(1+u)*m+(-1.5-2*u)*v+(-.5+u)*p+1,M=(-1-d)*m+(1.5+d)*v+.5*p,b=d*m-d*v;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+M*o[l+w]+b*o[f+w];return r}},Uo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},zl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},kl=class extends $i{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(n-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],g=d*u+p*2,y=f[g],M=f[g+1],b=t*u+p*2,w=h[b],S=h[b+1],x=oM(n,e,y,w,s);r[p]=Xv(x,v,M,S,m)}return r}};function Xv(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rM(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function oM(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=Xv(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=rM(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var wn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ui(e,this.TimeBufferType),this.values=ui(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ui(t.times,Array),values:ui(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),io(t.settings)&&(n.settings={inTangents:ui(t.settings.inTangents,Array),outTangents:ui(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new kl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case oo:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break;case ru:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Vt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return za;case this.InterpolantFactoryMethodBezier:return ru}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;io(this.settings)&&(pg(this.settings.inTangents,t),pg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;io(this.settings)&&(mg(this.settings.inTangents,t),mg(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ee("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ee("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ee("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Iv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ee("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let v=e[f+p];if(v!==e[u+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,io(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function pg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function mg(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=$a;var Ei=class extends wn{constructor(t,e,n){super(t,e,n)}};Ei.prototype.ValueTypeName="bool";Ei.prototype.ValueBufferType=Array;Ei.prototype.DefaultInterpolation=oo;Ei.prototype.InterpolantFactoryMethodLinear=void 0;Ei.prototype.InterpolantFactoryMethodSmooth=void 0;var Fo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Fo.prototype.ValueTypeName="color";var cr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};cr.prototype.ValueTypeName="number";var Gl=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ge.slerpFlat(r,0,o,c-a,o,c,l);return r}},hr=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Gl(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends wn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=oo;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends wn{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="vector";var As=class{constructor(t="",e=-1,n=[],s=Gc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=ti(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(lM(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=Hv(l);l=lp(l,1,h),c=lp(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new cr(".morphTargetInfluences["+e[a].name+"]",l,c).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=t.length;a<l;a++){let c=t[a],h=c.name.match(r);if(h&&h.length>1){let f=h[1],u=s[f];u||(s[f]=u=[]),u.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function aM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return cr;case"vector":case"vector2":case"vector3":case"vector4":return Oo;case"color":return Fo;case"quaternion":return hr;case"bool":case"boolean":return Ei;case"string":return Ri}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function lM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=aM(i.type);if(i.times===void 0){let n=[],s=[];Wv(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),io(i.settings)&&(e.settings={inTangents:ui(i.settings.inTangents,Float32Array),outTangents:ui(i.settings.outTangents,Float32Array)}),e}var fi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(gg(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!gg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function gg(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Bo=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},sm=new Bo,hn=class{constructor(t){this.manager=t!==void 0?t:sm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};hn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},cp=class extends Error{constructor(t,e){super(t),this.response=e}},$n=class extends hn{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=fi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Hi[t]!==void 0){Hi[t].push({onLoad:e,onProgress:n,onError:s});return}Hi[t]=[],Hi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Vt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Hi[t],f=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=u?parseInt(u):0,p=d!==0,v=0,m=new ReadableStream({start(g){y();function y(){f.read().then(({done:M,value:b})=>{if(M)g.close();else{v+=b.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:v,total:d});for(let S=0,x=h.length;S<x;S++){let _=h[S];_.onProgress&&_.onProgress(w)}g.enqueue(b),y()}},M=>{g.error(M)})}}});return new Response(m)}else throw new cp(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let f=/charset="?([^;"\s]*)"?/i.exec(a),u=f&&f[1]?f[1].toLowerCase():void 0,d=new TextDecoder(u);return c.arrayBuffer().then(p=>d.decode(p))}}}).then(c=>{fi.add(`file:${t}`,c);let h=Hi[t];delete Hi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onLoad&&d.onLoad(c)}}).catch(c=>{let h=Hi[t];if(h===void 0)throw this.manager.itemError(t),c;delete Hi[t];for(let f=0,u=h.length;f<u;f++){let d=h[f];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Au=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new $n(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){s?s(l):ee(l),r.manager.itemError(t)}},n,s)}parse(t){let e=[];for(let n=0;n<t.length;n++){let s=As.parse(t[n]);e.push(s)}return e}},Tu=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=[],a=new rr,l=new $n(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(f){l.load(t[f],function(u){let d=r.parse(u,!0);o[f]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(a.minFilter=Fe),a.image=o,a.format=d.format,a.needsUpdate=!0,e&&e(a))},n,s)}if(Array.isArray(t))for(let f=0,u=t.length;f<u;++f)h(f);else l.load(t,function(f){let u=r.parse(f,!0);if(u.isCubemap){let d=u.mipmaps.length/u.mipmapCount;for(let p=0;p<d;p++){o[p]={mipmaps:[]};for(let v=0;v<u.mipmapCount;v++)o[p].mipmaps.push(u.mipmaps[p*u.mipmapCount+v]),o[p].format=u.format,o[p].width=u.width,o[p].height=u.height}a.image=o}else a.image.width=u.width,a.image.height=u.height,a.mipmaps=u.mipmaps;u.mipmapCount===1&&(a.minFilter=Fe),a.format=u.format,a.needsUpdate=!0,e&&e(a)},n,s);return a}},$r=new WeakMap,Ts=class extends hn{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=$r.get(o);f===void 0&&(f=[],$r.set(o,f)),f.push({onLoad:e,onError:s})}return o}let a=ho("img");function l(){h(),e&&e(this);let f=$r.get(this)||[];for(let u=0;u<f.length;u++){let d=f[u];d.onLoad&&d.onLoad(this)}$r.delete(this),r.manager.itemEnd(t)}function c(f){h(),s&&s(f),fi.remove(`image:${t}`);let u=$r.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onError&&p.onError(f)}$r.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),fi.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}},Eu=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=new _s;r.colorSpace=rn;let o=new Ts(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path);let a=0;function l(c){o.load(t[c],function(h){r.images[c]=h,a++,a===6&&(r.needsUpdate=!0,e&&e(r))},void 0,s)}for(let c=0;c<t.length;++c)l(c);return r}},Ru=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new an,a=new $n(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(r.withCredentials),a.load(t,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):ee(h);return}r._applyTexData(o,c),e&&e(o,c)},n,s),o}createDataTexture(t){let e=new an;return this._applyTexData(e,this.parse(t)),e}_applyTexData(t,e){e.image!==void 0?t.image=e.image:e.data!==void 0&&(t.image.width=e.width,t.image.height=e.height,t.image.data=e.data),t.wrapS=e.wrapS!==void 0?e.wrapS:Sn,t.wrapT=e.wrapT!==void 0?e.wrapT:Sn,t.magFilter=e.magFilter!==void 0?e.magFilter:Fe,t.minFilter=e.minFilter!==void 0?e.minFilter:Fe,t.anisotropy=e.anisotropy!==void 0?e.anisotropy:1,e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.mipmaps!==void 0&&(t.mipmaps=e.mipmaps,t.minFilter=Ii),e.mipmapCount===1&&(t.minFilter=Fe),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),t.needsUpdate=!0}},zo=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=new We,o=new Ts(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},gi=class extends Ce{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ur=class extends gi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Kd=new ie,vg=new Z,xg=new Z,fr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fn,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;vg.setFromMatrixPosition(t.matrixWorld),e.position.copy(vg),xg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Kd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Kd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===vs||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Kd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Zh=new Z,Jh=new Ge,Ai=new Z,dr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Zh,Jh,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Jh,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Zh,Jh,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zh,Jh,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},fs=new Z,yg=new Tt,_g=new Tt,Oe=class extends dr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=js*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return js*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,yg,_g),e.subVectors(_g,yg)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ks*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hp=class extends fr{constructor(){super(new Oe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=js*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Vl=class extends gi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new hp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},up=class extends fr{constructor(){super(new Oe(90,1,.5,500)),this.isPointLightShadow=!0}},Hl=class extends gi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new up}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ji=class extends dr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},fp=class extends fr{constructor(){super(new ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends gi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new fp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Wl=class extends gi{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},Xl=class extends gi{constructor(t,e,n=10,s=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=s}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t,e){return super.copy(t,e),this.width=t.width,this.height=t.height,this}toJSON(t){let e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}},ko=class{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new Z)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){let n=t.x,s=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.282095),e.addScaledVector(o[1],.488603*s),e.addScaledVector(o[2],.488603*r),e.addScaledVector(o[3],.488603*n),e.addScaledVector(o[4],1.092548*(n*s)),e.addScaledVector(o[5],1.092548*(s*r)),e.addScaledVector(o[6],.315392*(3*r*r-1)),e.addScaledVector(o[7],1.092548*(n*r)),e.addScaledVector(o[8],.546274*(n*n-s*s)),e}getIrradianceAt(t,e){let n=t.x,s=t.y,r=t.z,o=this.coefficients;return e.copy(o[0]).multiplyScalar(.886227),e.addScaledVector(o[1],2*.511664*s),e.addScaledVector(o[2],2*.511664*r),e.addScaledVector(o[3],2*.511664*n),e.addScaledVector(o[4],2*.429043*n*s),e.addScaledVector(o[5],2*.429043*s*r),e.addScaledVector(o[6],.743125*r*r-.247708),e.addScaledVector(o[7],2*.429043*n*r),e.addScaledVector(o[8],.429043*(n*n-s*s)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].fromArray(t,e+s*3);return this}toArray(t=[],e=0){let n=this.coefficients;for(let s=0;s<9;s++)n[s].toArray(t,e+s*3);return t}static getBasisAt(t,e){let n=t.x,s=t.y,r=t.z;e[0]=.282095,e[1]=.488603*s,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*s,e[5]=1.092548*s*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-s*s)}},ql=class extends gi{constructor(t=new ko,e=1){super(void 0,e),on('LightProbe: "LightProbe" has been removed. Use "LightProbeGrid" or "Scene.environment" instead.'),this.isLightProbe=!0,this.type="LightProbe",this.sh=t}copy(t,e){return super.copy(t,e),this.sh.copy(t.sh),this}toJSON(t){let e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}},Mg={},Yl=class i extends hn{constructor(t){super(t),this.textures={}}load(t,e,n,s){let r=this,o=new $n(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){s?s(l):ee(l),r.manager.itemError(t)}},n,s)}parse(t){let e=this.createMaterialFromType(t.type);return e.fromJSON(t,this.textures),e}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return i.createMaterialFromType(t)}static createMaterialFromType(t){let n={ShadowMaterial:Pl,SpriteMaterial:go,RawShaderMaterial:Po,ShaderMaterial:$e,PointsMaterial:yo,MeshPhysicalMaterial:Ll,MeshStandardMaterial:Lo,MeshPhongMaterial:Dl,MeshToonMaterial:Nl,MeshNormalMaterial:Ul,MeshLambertMaterial:lr,MeshDepthMaterial:Do,MeshDistanceMaterial:No,MeshBasicMaterial:Ti,MeshMatcapMaterial:Fl,LineDashedMaterial:Ol,LineBasicMaterial:en,Material:Je,...Mg}[t],s;return n===void 0?(on(`MaterialLoader: Unknown material type "${t}". Use .registerMaterial() before starting the deserialization process.`),s=new Je):s=new n,s}static registerMaterial(t,e){Mg[t]=e}},Go=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}},Zl=class extends oe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Jl=class extends Yi{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Kl=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new $n(r.manager);o.setPriority(r.priority),o.setCache(r.cache),o.setPath(r.path),o.setRequestHeader(r.requestHeader),o.setWithCredentials(r.withCredentials),o.load(t,function(a){try{e(r.parse(JSON.parse(a)))}catch(l){s?s(l):ee(l),r.manager.itemError(t)}},n,s)}parse(t){let e={},n={};function s(d,p){if(e[p]!==void 0)return e[p];let m=d.interleavedBuffers[p],g=r(d,m.buffer),y=no(m.type,g),M;return m.isInstancedInterleavedBuffer?M=new Jl(y,m.stride,m.meshPerAttribute):M=new Yi(y,m.stride),M.uuid=m.uuid,m.usage!==void 0&&M.setUsage(m.usage),e[p]=M,M}function r(d,p){if(n[p]!==void 0)return n[p];let m=d.arrayBuffers[p],g=new Uint32Array(m).buffer;return n[p]=g,g}let o=t.isInstancedBufferGeometry?new Zl:new oe;t.isInstancedBufferGeometry&&typeof t.instanceCount=="number"&&(o.instanceCount=t.instanceCount);let a=t.data.index;if(a!==void 0){let d=no(a.type,a.array);o.setIndex(new Me(d,1))}let l=t.data.attributes;for(let d in l){let p=l[d],v;if(p.isInterleavedBufferAttribute){let m=s(t.data,p.data);v=new Jn(m,p.itemSize,p.offset,p.normalized)}else{let m=no(p.type,p.array);p.isInstancedBufferAttribute?v=new Zi(m,p.itemSize,p.normalized,p.meshPerAttribute):v=new Me(m,p.itemSize,p.normalized)}p.name!==void 0&&(v.name=p.name),p.usage!==void 0&&v.setUsage(p.usage),p.gpuType!==void 0&&(v.gpuType=p.gpuType),o.setAttribute(d,v)}let c=t.data.morphAttributes;if(c)for(let d in c){let p=c[d],v=[];for(let m=0,g=p.length;m<g;m++){let y=p[m],M;if(y.isInterleavedBufferAttribute){let b=s(t.data,y.data);M=new Jn(b,y.itemSize,y.offset,y.normalized)}else{let b=no(y.type,y.array);M=new Me(b,y.itemSize,y.normalized)}y.name!==void 0&&(M.name=y.name),y.usage!==void 0&&M.setUsage(y.usage),y.gpuType!==void 0&&(M.gpuType=y.gpuType),v.push(M)}o.morphAttributes[d]=v}t.data.morphTargetsRelative&&(o.morphTargetsRelative=!0);let f=t.data.groups||t.data.drawcalls||t.data.offsets;if(f!==void 0)for(let d=0,p=f.length;d!==p;++d){let v=f[d],m=v.count===null?1/0:v.count;o.addGroup(v.start,m,v.materialIndex)}let u=t.data.boundingSphere;return u!==void 0&&(o.boundingSphere=new He().fromJSON(u)),t.name&&(o.name=t.name),t.userData&&(o.userData=t.userData),o}},$d={},Cu=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=this.path===""?Go.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||o;let a=new $n(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(f){s!==void 0&&s(f),ee("ObjectLoader: Can't parse "+t+".",f.message);return}let h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){s!==void 0&&s(new Error("THREE.ObjectLoader: Can't load "+t)),ee("ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,s)}async loadAsync(t,e){let n=this,s=this.path===""?Go.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||s;let r=new $n(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);let o=await r.loadAsync(t,e),a;try{a=JSON.parse(o)}catch(c){throw new Error("THREE.ObjectLoader: Can't parse "+t+". "+c.message)}let l=a.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(a)}parse(t,e){let n=this.parseAnimations(t.animations),s=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,s),o=this.parseImages(t.images,function(){e!==void 0&&e(c)}),a=this.parseTextures(t.textures,o),l=this.parseMaterials(t.materials,a),c=this.parseObject(t.object,r,l,a,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let f=!1;for(let u in o)if(o[u].data instanceof HTMLImageElement){f=!0;break}f===!1&&e(c)}return c}async parseAsync(t){let e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),s=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),o=this.parseTextures(t.textures,r),a=this.parseMaterials(t.materials,o),l=this.parseObject(t.object,s,a,o,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}static registerGeometry(t,e){$d[t]=e}parseShapes(t){let e={};if(t!==void 0)for(let n=0,s=t.length;n<s;n++){let r=new Ss().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){let n={},s={};if(e.traverse(function(r){r.isBone&&(s[r.uuid]=r)}),t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=new il().fromJSON(t[r],s);n[a.uuid]=a}return n}parseGeometries(t,e){let n={};if(t!==void 0){let s=new Kl;for(let r=0,o=t.length;r<o;r++){let a,l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":a=s.parse(l);break;default:l.type in fg?a=fg[l.type].fromJSON(l,e):l.type in $d?a=$d[l.type].fromJSON(l,e):Vt(`ObjectLoader: Unknown geometry type "${l.type}". Use .registerGeometry() before starting the deserialization process.`)}a.uuid=l.uuid,l.name!==void 0&&(a.name=l.name),l.userData!==void 0&&(a.userData=l.userData),n[l.uuid]=a}}return n}parseMaterials(t,e){let n={},s={};if(t!==void 0){let r=new Yl;r.setTextures(e);for(let o=0,a=t.length;o<a;o++){let l=t[o];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),s[l.uuid]=n[l.uuid]}}return s}parseAnimations(t){let e={};if(t!==void 0)for(let n=0;n<t.length;n++){let s=t[n],r=As.parse(s);e[r.uuid]=r}return e}parseImages(t,e){let n=this,s={},r;function o(l){return l=n.manager.resolveURL(l),n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function a(l){if(typeof l=="string"){let c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return o(h)}else return l.data?{data:no(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){let l=new Bo(e);r=new Ts(l),r.setPriority(this.priority),r.setCache(this.cache),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){let f=t[c],u=f.url;if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p],g=a(m);g!==null&&(g instanceof HTMLImageElement?d.push(g):d.push(new an(g.data,g.width,g.height)))}s[f.uuid]=new Vn(d)}else{let d=a(f.url);s[f.uuid]=new Vn(d)}}}return s}async parseImagesAsync(t){let e=this,n={},s;async function r(o){if(typeof o=="string"){let a=o,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(a)?a:e.resourcePath+a;return await s.loadAsync(l)}else return o.data?{data:no(o.type,o.data),width:o.width,height:o.height}:null}if(t!==void 0&&t.length>0){s=new Ts(this.manager),s.setPriority(this.priority),s.setCache(this.cache),s.setCrossOrigin(this.crossOrigin);for(let o=0,a=t.length;o<a;o++){let l=t[o],c=l.url;if(Array.isArray(c)){let h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f],p=await r(d);p!==null&&(p instanceof HTMLImageElement?h.push(p):h.push(new an(p.data,p.width,p.height)))}n[l.uuid]=new Vn(h)}else{let h=await r(l.url);n[l.uuid]=new Vn(h)}}}return n}parseTextures(t,e){function n(r,o){return typeof r=="number"?r:(Vt("ObjectLoader.parseTexture: Constant should be in numeric form.",r),o[r])}let s={};if(t!==void 0)for(let r=0,o=t.length;r<o;r++){let a=t[r];a.image===void 0&&Vt('ObjectLoader: No "image" specified for',a.uuid),e[a.image]===void 0&&Vt("ObjectLoader: Undefined image",a.image);let l=e[a.image],c=l.data,h;Array.isArray(c)?(h=new _s,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new an:h=new We,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=a.uuid,a.name!==void 0&&(h.name=a.name),a.mapping!==void 0&&(h.mapping=n(a.mapping,cM)),a.channel!==void 0&&(h.channel=a.channel),a.offset!==void 0&&h.offset.fromArray(a.offset),a.repeat!==void 0&&h.repeat.fromArray(a.repeat),a.center!==void 0&&h.center.fromArray(a.center),a.rotation!==void 0&&(h.rotation=a.rotation),a.wrap!==void 0&&(h.wrapS=n(a.wrap[0],bg),h.wrapT=n(a.wrap[1],bg)),a.format!==void 0&&(h.format=a.format),a.internalFormat!==void 0&&(h.internalFormat=a.internalFormat),a.type!==void 0&&(h.type=a.type),a.colorSpace!==void 0&&(h.colorSpace=a.colorSpace),a.minFilter!==void 0&&(h.minFilter=n(a.minFilter,Sg)),a.magFilter!==void 0&&(h.magFilter=n(a.magFilter,Sg)),a.anisotropy!==void 0&&(h.anisotropy=a.anisotropy),a.flipY!==void 0&&(h.flipY=a.flipY),a.generateMipmaps!==void 0&&(h.generateMipmaps=a.generateMipmaps),a.mipmapsAutoUpdate!==void 0&&(h.mipmapsAutoUpdate=a.mipmapsAutoUpdate),a.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=a.premultiplyAlpha),a.unpackAlignment!==void 0&&(h.unpackAlignment=a.unpackAlignment),a.compareFunction!==void 0&&(h.compareFunction=a.compareFunction),a.normalized!==void 0&&(h.normalized=a.normalized),a.userData!==void 0&&(h.userData=a.userData),s[a.uuid]=h}return s}parseObject(t,e,n,s,r){let o;function a(u){return e[u]===void 0&&Vt("ObjectLoader: Undefined geometry",u),e[u]}function l(u){if(u!==void 0){if(Array.isArray(u)){let d=[];for(let p=0,v=u.length;p<v;p++){let m=u[p];n[m]===void 0&&Vt("ObjectLoader: Undefined material",m),d.push(n[m])}return d}return n[u]===void 0&&Vt("ObjectLoader: Undefined material",u),n[u]}}function c(u){return s[u]===void 0&&Vt("ObjectLoader: Undefined texture",u),s[u]}let h,f;switch(t.type){case"Scene":o=new sr,t.background!==void 0&&(Number.isInteger(t.background)?o.background=new Wt(t.background):o.background=c(t.background)),t.environment!==void 0&&(o.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?o.fog=new ir(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(o.fog=new Qa(t.fog.color,t.fog.density)),t.fog.name!==""&&(o.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(o.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(o.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&o.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(o.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&o.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":o=new Oe(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(o.focus=t.focus),t.zoom!==void 0&&(o.zoom=t.zoom),t.filmGauge!==void 0&&(o.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(o.filmOffset=t.filmOffset),t.view!==void 0&&(o.view=Object.assign({},t.view)),o.updateProjectionMatrix();break;case"OrthographicCamera":o=new ji(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(o.zoom=t.zoom),t.view!==void 0&&(o.view=Object.assign({},t.view)),o.updateProjectionMatrix();break;case"AmbientLight":o=new Wl(t.color,t.intensity);break;case"DirectionalLight":o=new pr(t.color,t.intensity),o.target=t.target||"";break;case"PointLight":o=new Hl(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":o=new Xl(t.color,t.intensity,t.width,t.height);break;case"SpotLight":o=new Vl(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),o.target=t.target||"",t.map!==void 0&&(o.map=c(t.map));break;case"HemisphereLight":o=new ur(t.color,t.groundColor,t.intensity);break;case"LightProbe":let u=new ko().fromArray(t.sh);o=new ql(u,t.intensity);break;case"SkinnedMesh":h=a(t.geometry),f=l(t.material),o=new nl(h,f),t.bindMode!==void 0&&(o.bindMode=t.bindMode),t.bindMatrix!==void 0&&o.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(o.skeleton=t.skeleton);break;case"Mesh":h=a(t.geometry),f=l(t.material),o=new Ie(h,f);break;case"InstancedMesh":h=a(t.geometry),f=l(t.material);let d=t.count,p=t.instanceMatrix,v=t.instanceColor;o=new sl(h,f,d),o.instanceMatrix=new Zi(new Float32Array(p.array),16),v!==void 0&&(o.instanceColor=new Zi(new Float32Array(v.array),v.itemSize)),t.morphTexture!==void 0&&(o.morphTexture=c(t.morphTexture.uuid));break;case"BatchedMesh":h=a(t.geometry),f=l(t.material),o=new rl(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,f),o.geometry=h,o.perObjectFrustumCulled=t.perObjectFrustumCulled,o.sortObjects=t.sortObjects,o._drawRanges=t.drawRanges,o._reservedRanges=t.reservedRanges,o._geometryInfo=t.geometryInfo.map(m=>{let g=null,y=null;return m.boundingBox!==void 0&&(g=new Ve().fromJSON(m.boundingBox)),m.boundingSphere!==void 0&&(y=new He().fromJSON(m.boundingSphere)),{...m,boundingBox:g,boundingSphere:y}}),o._instanceInfo=t.instanceInfo,o._availableInstanceIds=t.availableInstanceIds.slice().sort((m,g)=>m-g),o._availableGeometryIds=t.availableGeometryIds.slice().sort((m,g)=>m-g),o._nextIndexStart=t.nextIndexStart,o._nextVertexStart=t.nextVertexStart,o._geometryCount=t.geometryCount,o._maxInstanceCount=t.maxInstanceCount,o._maxVertexCount=t.maxVertexCount,o._maxIndexCount=t.maxIndexCount,o._geometryInitialized=t.geometryInitialized,o._matricesTexture=c(t.matricesTexture.uuid),o._indirectTexture=c(t.indirectTexture.uuid),t.colorsTexture!==void 0&&(o._colorsTexture=c(t.colorsTexture.uuid)),t.boundingSphere!==void 0&&(o.boundingSphere=new He().fromJSON(t.boundingSphere)),t.boundingBox!==void 0&&(o.boundingBox=new Ve().fromJSON(t.boundingBox));break;case"LOD":o=new el;break;case"Line":o=new mi(a(t.geometry),l(t.material));break;case"LineLoop":o=new ol(a(t.geometry),l(t.material));break;case"LineSegments":o=new Hn(a(t.geometry),l(t.material));break;case"PointCloud":case"Points":o=new al(a(t.geometry),l(t.material));break;case"Sprite":o=new tl(l(t.material)),t.center!==void 0&&o.center.fromArray(t.center);break;case"Group":o=new Xi;break;case"Bone":o=new vo;break;default:o=new Ce}if(o.uuid=t.uuid,t.name!==void 0&&(o.name=t.name),t.pivot!==void 0&&(o.pivot=new Z().fromArray(t.pivot)),t.matrix!==void 0?(o.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(o.matrixAutoUpdate=t.matrixAutoUpdate),o.matrixAutoUpdate&&(o.matrix.decompose(o.position,o.quaternion,o.scale),o.pivot!==null&&o.position.copy(o.pivot).applyMatrix4(o.matrix).sub(o.pivot))):(t.position!==void 0&&o.position.fromArray(t.position),t.rotation!==void 0&&o.rotation.fromArray(t.rotation),t.quaternion!==void 0&&o.quaternion.fromArray(t.quaternion),t.scale!==void 0&&o.scale.fromArray(t.scale)),t.matrixWorldAutoUpdate!==void 0&&(o.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate),t.up!==void 0&&o.up.fromArray(t.up),t.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),t.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=t.morphTargetInfluences.slice()),t.castShadow!==void 0&&(o.castShadow=t.castShadow),t.receiveShadow!==void 0&&(o.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(o.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(o.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(o.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(o.shadow.radius=t.shadow.radius),t.shadow.autoUpdate!==void 0&&(o.shadow.autoUpdate=t.shadow.autoUpdate),t.shadow.blurSamples!==void 0&&(o.shadow.blurSamples=t.shadow.blurSamples),t.shadow.focus!==void 0&&(o.shadow.focus=t.shadow.focus),t.shadow.aspect!==void 0&&(o.shadow.aspect=t.shadow.aspect),t.shadow.mapSize!==void 0&&o.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.mapType!==void 0&&(o.shadow.mapType=t.shadow.mapType),t.shadow.camera!==void 0&&(o.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(o.visible=t.visible),t.frustumCulled!==void 0&&(o.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(o.renderOrder=t.renderOrder),t.static!==void 0&&(o.static=t.static),t.count!==void 0&&(o.count=t.count),t.userData!==void 0&&(o.userData=t.userData),t.layers!==void 0&&(o.layers.mask=t.layers),t.children!==void 0){let u=t.children;for(let d=0;d<u.length;d++)o.add(this.parseObject(u[d],e,n,s,r))}if(t.animations!==void 0){let u=t.animations;for(let d=0;d<u.length;d++){let p=u[d];o.animations.push(r[p])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(o.autoUpdate=t.autoUpdate),t.transition!==void 0&&(o.transition=t.transition);let u=t.levels;for(let d=0;d<u.length;d++){let p=u[d],v=o.getObjectByProperty("uuid",p.object);v!==void 0&&o.addLevel(v,p.distance,p.hysteresis)}}return o}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){let s=e[n.skeleton];s===void 0?Vt("ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(s,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){let n=e.target,s=t.getObjectByProperty("uuid",n);s!==void 0?e.target=s:e.target=new Ce}})}},cM={UVMapping:ic,CubeReflectionMapping:jn,CubeRefractionMapping:Ci,EquirectangularReflectionMapping:xr,EquirectangularRefractionMapping:yr},bg={RepeatWrapping:gs,ClampToEdgeWrapping:Sn,MirroredRepeatWrapping:ro},Sg={NearestFilter:Re,NearestMipmapNearestFilter:Xo,NearestMipmapLinearFilter:sc,LinearFilter:Fe,LinearMipmapNearestFilter:Tf,LinearMipmapLinearFilter:Ii},jd=new WeakMap,Iu=class extends hn{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Vt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Vt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=fi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(c=>{jd.has(o)===!0?(s&&s(jd.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(c),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(t,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fi.add(`image-bitmap:${t}`,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){s&&s(c),jd.set(l,c),fi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});fi.add(`image-bitmap:${t}`,l),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Kh,Vo=class{static getContext(){return Kh===void 0&&(Kh=new(window.AudioContext||window.webkitAudioContext)),Kh}static setContext(t){Kh=t}},Pu=class extends hn{constructor(t){super(t)}load(t,e,n,s){let r=this,o=new $n(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){try{let c=l.slice(0),h=Vo.getContext(),f=t+"#decode";r.manager.itemStart(f),h.decodeAudioData(c,function(u){e(u),r.manager.itemEnd(f)}).catch(function(u){a(u),r.manager.itemEnd(f)})}catch(c){a(c)}},n,s);function a(l){s?s(l):ee(l),r.manager.itemError(t)}}},wg=new ie,Ag=new ie,Ws=new ie,Lu=class{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Oe,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Oe,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){let e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,Ws.copy(t.projectionMatrix);let s=e.eyeSep/2,r=s*e.near/e.focus,o=e.near*Math.tan(Ks*e.fov*.5)/e.zoom,a,l;Ag.elements[12]=-s,wg.elements[12]=s,a=-o*e.aspect+r,l=o*e.aspect+r,Ws.elements[0]=2*e.near/(l-a),Ws.elements[8]=(l+a)/(l-a),this.cameraL.projectionMatrix.copy(Ws),a=-o*e.aspect-r,l=o*e.aspect-r,Ws.elements[0]=2*e.near/(l-a),Ws.elements[8]=(l+a)/(l-a),this.cameraR.projectionMatrix.copy(Ws)}this.cameraL.matrix.copy(t.matrixWorld).multiply(Ag),this.cameraL.matrixWorldNeedsUpdate=!0,this.cameraR.matrix.copy(t.matrixWorld).multiply(wg),this.cameraR.matrixWorldNeedsUpdate=!0}},jr=-90,Qr=1,mr=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(jr,Qr,t,e);s.layers=this.layers,this.add(s);let r=new Oe(jr,Qr,t,e);r.layers=this.layers,this.add(r);let o=new Oe(jr,Qr,t,e);o.layers=this.layers,this.add(o);let a=new Oe(jr,Qr,t,e);a.layers=this.layers,this.add(a);let l=new Oe(jr,Qr,t,e);l.layers=this.layers,this.add(l);let c=new Oe(jr,Qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$l=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},jl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function hM(){this._document.hidden===!1&&this.reset()}var Xs=new Z,Qd=new Ge,uM=new Z,qs=new Z,Ys=new Z,Du=class extends Ce{constructor(){super(),this.type="AudioListener",this.context=Vo.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._timer=new jl}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t),this._timer.update();let e=this.context.listener;if(this.timeDelta=this._timer.getDelta(),this.matrixWorld.decompose(Xs,Qd,uM),qs.set(0,0,-1).applyQuaternion(Qd),Ys.set(0,1,0).applyQuaternion(Qd),e.positionX){let n=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(Xs.x,n),e.positionY.linearRampToValueAtTime(Xs.y,n),e.positionZ.linearRampToValueAtTime(Xs.z,n),e.forwardX.linearRampToValueAtTime(qs.x,n),e.forwardY.linearRampToValueAtTime(qs.y,n),e.forwardZ.linearRampToValueAtTime(qs.z,n),e.upX.linearRampToValueAtTime(Ys.x,n),e.upY.linearRampToValueAtTime(Ys.y,n),e.upZ.linearRampToValueAtTime(Ys.z,n)}else e.setPosition(Xs.x,Xs.y,Xs.z),e.setOrientation(qs.x,qs.y,qs.z,Ys.x,Ys.y,Ys.z)}},Ql=class extends Ce{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){Vt("Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;let e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1,this._progress=0}getLoop(){return this.hasPlaybackControl===!1?(Vt("Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){Vt("Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}copy(t,e){return super.copy(t,e),t.sourceType!=="buffer"?(Vt("Audio: Audio source type cannot be copied."),this):(this.autoplay=t.autoplay,this.buffer=t.buffer,this.detune=t.detune,this.loop=t.loop,this.loopStart=t.loopStart,this.loopEnd=t.loopEnd,this.offset=t.offset,this.duration=t.duration,this.playbackRate=t.playbackRate,this.hasPlaybackControl=t.hasPlaybackControl,this.sourceType=t.sourceType,this.filters=t.filters.slice(),this)}clone(t){return new this.constructor(this.listener).copy(this,t)}},Zs=new Z,Tg=new Ge,fM=new Z,Js=new Z,Nu=class extends Ql{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){return super.connect(),this.panner.connect(this.gain),this}disconnect(){return super.disconnect(),this.panner.disconnect(this.gain),this}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(Zs,Tg,fM),Js.set(0,0,1).applyQuaternion(Tg);let e=this.panner;if(e.positionX){let n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(Zs.x,n),e.positionY.linearRampToValueAtTime(Zs.y,n),e.positionZ.linearRampToValueAtTime(Zs.z,n),e.orientationX.linearRampToValueAtTime(Js.x,n),e.orientationY.linearRampToValueAtTime(Js.y,n),e.orientationZ.linearRampToValueAtTime(Js.z,n)}else e.setPosition(Zs.x,Zs.y,Zs.z),e.setOrientation(Js.x,Js.y,Js.z)}},Uu=class{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0,e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}},tc=class{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){let n=this.buffer,s=this.valueSize,r=t*s+s,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;let a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){let e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){let e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let l=e*this._origIndex;this._mixBufferRegion(n,s,l,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){a.setValue(n,s);break}}saveOriginalState(){let t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){let t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Ge.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){let o=this._workIndex*r;Ge.multiplyQuaternionsFlat(t,o,t,e,t,n),Ge.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){let o=1-s;for(let a=0;a!==r;++a){let l=e+a;t[l]=t[l]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){let a=e+o;t[a]=t[a]+t[n+o]*s}}},rm="\\[\\]\\.:\\/",dM=new RegExp("["+rm+"]","g"),om="[^"+rm+"]",pM="[^"+rm.replace("\\.","")+"]",mM=/((?:WC+[\/:])*)/.source.replace("WC",om),gM=/(WCOD+)?/.source.replace("WCOD",pM),vM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",om),xM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",om),yM=new RegExp("^"+mM+gM+vM+xM+"$"),_M=["material","materials","bones","map"],$h=["__proto__","constructor","prototype"],dp=class{constructor(t,e,n){let s=n||Ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dM,"")}static parseTrackName(t){let e=yM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_M.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Vt("PropertyBinding: No target node found for track: "+this.path+".");return}if($h.includes(n)||$h.includes(e.objectIndex)||$h.includes(s)||$h.includes(r)){ee("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ee("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ee.Composite=dp;Ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ee.prototype.GetterByBindingType=[Ee.prototype._getValue_direct,Ee.prototype._getValue_array,Ee.prototype._getValue_arrayElement,Ee.prototype._getValue_toArray];Ee.prototype.SetterByBindingTypeAndVersioning=[[Ee.prototype._setValue_direct,Ee.prototype._setValue_direct_setNeedsUpdate,Ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_array,Ee.prototype._setValue_array_setNeedsUpdate,Ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_arrayElement,Ee.prototype._setValue_arrayElement_setNeedsUpdate,Ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ee.prototype._setValue_fromArray,Ee.prototype._setValue_fromArray_setNeedsUpdate,Ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fu=class{constructor(){this.isAnimationObjectGroup=!0,this.uuid=ti(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let t={};this._indicesByUUID=t;for(let n=0,s=arguments.length;n!==s;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){let t=this._objects,e=this._indicesByUUID,n=this._paths,s=this._parsedPaths,r=this._bindings,o=r.length,a,l=t.length,c=this.nCachedObjects_;for(let h=0,f=arguments.length;h!==f;++h){let u=arguments[h],d=u.uuid,p=e[d];if(p===void 0){p=l++,e[d]=p,t.push(u);for(let v=0,m=o;v!==m;++v)r[v].push(new Ee(u,n[v],s[v]))}else if(p<c){a=t[p];let v=--c,m=t[v];e[m.uuid]=p,t[p]=m,e[d]=v,t[v]=u;for(let g=0,y=o;g!==y;++g){let M=r[g],b=M[v],w=M[p];M[p]=b,w===void 0&&(w=new Ee(u,n[g],s[g])),M[v]=w}}else t[p]!==a&&ee("AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_;for(let o=0,a=arguments.length;o!==a;++o){let l=arguments[o],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){let f=r++,u=t[f];e[u.uuid]=h,t[h]=u,e[c]=f,t[f]=l;for(let d=0,p=s;d!==p;++d){let v=n[d],m=v[f],g=v[h];v[h]=m,v[f]=g}}}this.nCachedObjects_=r}uncache(){let t=this._objects,e=this._indicesByUUID,n=this._bindings,s=n.length,r=this.nCachedObjects_,o=t.length;for(let a=0,l=arguments.length;a!==l;++a){let c=arguments[a],h=c.uuid,f=e[h];if(f!==void 0)if(delete e[h],f<r){let u=--r,d=t[u],p=--o,v=t[p];f!==u&&(e[d.uuid]=f),t[f]=d,u!==p&&(e[v.uuid]=u),t[u]=v,t.pop();for(let m=0,g=s;m!==g;++m){let y=n[m],M=y[u],b=y[p];y[f]=M,y[u]=b,y.pop()}}else{let u=--o,d=t[u];f!==u&&(e[d.uuid]=f),t[f]=d,t.pop();for(let p=0,v=s;p!==v;++p){let m=n[p];m[f]=m[u],m.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){let n=this._bindingsIndicesByPath,s=n[t],r=this._bindings;if(s!==void 0)return r[s];let o=this._paths,a=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,f=new Array(c);s=r.length,n[t]=s,o.push(t),a.push(e),r.push(f);for(let u=h,d=l.length;u!==d;++u){let p=l[u];f[u]=new Ee(p,t,e)}return f}unsubscribe_(t){let e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){let s=this._paths,r=this._parsedPaths,o=this._bindings,a=o.length-1,l=o[a],c=s[a];e[c]=n,o[n]=l,o.pop(),r[n]=r[a],r.pop(),s[n]=s[a],s.pop()}}},ec=class{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;let r=e.tracks,o=r.length,a=new Array(o),l={endingStart:ps,endingEnd:ps};for(let c=0;c!==o;++c){let h=r[c].createInterpolant(null);a[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Gp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n=!1){if(t.fadeOut(e),this.fadeIn(e),n===!0){let s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t._restoreTimeScale=t.timeScale,this._restoreTimeScale=this.timeScale,t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n=!1){return t.crossFadeFrom(this,e,n)}stopFading(){let t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){let s=this._mixer,r=s.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);let l=a.parameterPositions,c=a.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/o,c[1]=e/o,this}stopWarping(){let t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}let r=this._startTime;if(r!==null){let l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);let o=this._updateTime(e),a=this._updateWeight(t);if(a>0){let l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Df:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulateAdditive(a);break;case Gc:default:for(let h=0,f=l.length;h!==f;++h)l[h].evaluate(o),c[h].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(e===0?this.paused=!0:(this._restoreTimeScale!==null&&(e=this._restoreTimeScale),this.timeScale=e),this.stopWarping())}}return this._effectiveTimeScale=e,e}_updateTime(t){let e=this._clip.duration,n=this.loop,s=this.time+t,r=this._loopCount,o=n===Vp;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===kp){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){let a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);let l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){let c=t<0;this._setEndings(c,!c,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this._loopCount=r,this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){let s=this._interpolantSettings,r=s.endingStart,o=s.endingEnd;if(n?(s.endingStart=ms,s.endingEnd=ms):(t?s.endingStart=this.zeroSlopeAtStart?ms:ps:s.endingStart=ao,e?s.endingEnd=this.zeroSlopeAtEnd?ms:ps:s.endingEnd=ao),s.endingStart!==r||s.endingEnd!==o){let a=this._interpolants;for(let l=0,c=a.length;l!==c;++l)a[l]._cachedIndex=0}}_scheduleFading(t,e,n){let s=this._mixer,r=s.time,o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,l=o.sampleValues;return a[0]=r,l[0]=e,a[1]=r+t,l[1]=n,this}},MM=new Float32Array(1),Ou=class extends Un{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(t,e){let n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName,h=c.get(l);h===void 0&&(h=new Map,c.set(l,h));for(let f=0;f!==r;++f){let u=s[f],d=u.name,p=h.get(d);if(p!==void 0)++p.referenceCount,o[f]=p;else{if(p=o[f],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,d));continue}let v=e&&e._propertyBindings[f].binding.parsedPath;p=new tc(Ee.create(n,d,v),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,d),o[f]=p}a[f].resultBuffer=p.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){let n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){let e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){let s=this._actions,r=this._actionsByClip,o=r.get(e);if(o===void 0)o={knownActions:[t],actionByRoot:new Map},t._byClipCacheIndex=0,r.set(e,o);else{let a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot.set(n,t)}_removeInactiveAction(t){let e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;let r=t._clip.uuid,o=this._actionsByClip,a=o.get(r),l=a.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;let f=a.actionByRoot,u=(t._localRoot||this._root).uuid;f.delete(u),l.length===0&&o.delete(r),this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){let e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){let r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){let e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){let e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){let s=this._bindingsByRootAndName,r=this._bindings,o=s.get(e);o===void 0&&(o=new Map,s.set(e,o)),o.set(n,t),t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){let e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o.get(s),l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),a.delete(r),a.size===0&&o.delete(s)}_lendBinding(t){let e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){let e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){let t=this._controlInterpolants,e=this._nActiveControlInterpolants++,n=t[e];return n===void 0&&(n=new Uo(new Float32Array(2),new Float32Array(2),1,MM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){let e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){let s=e||this._root,r=s.uuid,o=typeof t=="string"?As.findByName(s,t):t,a=o!==null?o.uuid:t,l=this._actionsByClip.get(a),c=null;if(n===void 0&&(o!==null?n=o.blendMode:n=Gc),l!==void 0){let f=l.actionByRoot.get(r);if(f!==void 0&&f.blendMode===n)return f;c=l.knownActions[0],o===null&&(o=c._clip)}if(o===null)return null;let h=new ec(this,o,e,n);return this._bindAction(h,c),this._addInactiveAction(h,a,r),h}existingAction(t,e){let n=e||this._root,s=n.uuid,r=typeof t=="string"?As.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip.get(o);return a!==void 0&&a.actionByRoot.get(s)||null}stopAllAction(){let t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;let e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(s,t,r,o);let a=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)a[c].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(t)}getRoot(){return this._root}uncacheClip(t){let e=this._actions,n=t.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let o=r.knownActions;for(let a=0,l=o.length;a!==l;++a){let c=o[a];this._deactivateAction(c);let h=c._cacheIndex,f=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,f._cacheIndex=h,e[h]=f,e.pop(),this._removeInactiveBindingsForAction(c)}s.delete(n)}}uncacheRoot(t){let e=t.uuid,n=this._actionsByClip;for(let o of n.values()){let a=o.actionByRoot.get(e);a!==void 0&&(this._deactivateAction(a),this._removeInactiveAction(a))}let s=this._bindingsByRootAndName,r=s.get(e);if(r!==void 0)for(let o of r.values())o.restoreOriginalState(),this._removeInactiveBinding(o)}uncacheAction(t,e){let n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},Bu=class extends fo{constructor(t=1,e=1,n=1,s={}){super(t,e,s),this.isRenderTarget3D=!0,this.depth=n;for(let r=0;r<this.textures.length;r++){let o=new tr(null,t,e,n);o.isRenderTargetTexture=!0,o.renderTarget=this,this.textures[r]=o}this._setTextureOptions(s)}},zu=class i{constructor(t){this.value=t}clone(){return new i(this.value.clone===void 0?this.value:this.value.clone())}},bM=0,ku=class extends Un{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:bM++}),this.name="",this.usage=Vc,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){let e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){this.dispatchEvent({type:"dispose"})}copy(t){this.name=t.name,this.usage=t.usage;let e=t.uniforms;this.uniforms.length=0;for(let n=0,s=e.length;n<s;n++){let r=e[n];Array.isArray(r)?this.uniforms.push(r.map(o=>o.clone())):this.uniforms.push(r.clone())}return this}clone(){return new this.constructor().copy(this)}},Gu=class{constructor(t,e,n,s,r,o=!1){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=s,this.count=r,this.normalized=o,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}},Eg=new ie,Vu=class{constructor(t,e,n=0,s=1/0){this.ray=new pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Eg.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Eg),this}intersectObject(t,e=!0,n=[]){return pp(t,this,n,e),n.sort(Rg),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)pp(t[s],this,n,e);return n.sort(Rg),n}};function Rg(i,t){return i.distance-t.distance}function pp(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)pp(r[o],t,e,!0)}}var Hu=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Vt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Wu=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=re(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(re(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Xu=class{constructor(t=1,e=0,n=0){this.radius=t,this.theta=e,this.y=n}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}},um=class um{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};um.prototype.isMatrix2=!0;var qu=um,Cg=new Tt,nc=class{constructor(t=new Tt(1/0,1/0),e=new Tt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cg.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cg).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ig=new Z,jh=new Z,to=new Z,eo=new Z,tp=new Z,SM=new Z,wM=new Z,Yu=class{constructor(t=new Z,e=new Z){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Ig.subVectors(t,this.start),jh.subVectors(this.end,this.start);let n=jh.dot(jh);if(n===0)return 0;let r=jh.dot(Ig)/n;return e&&(r=re(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=SM,n=wM){let s=10000000000000001e-32,r,o,a=this.start,l=t.start,c=this.end,h=t.end;to.subVectors(c,a),eo.subVectors(h,l),tp.subVectors(a,l);let f=to.dot(to),u=eo.dot(eo),d=eo.dot(tp);if(f<=s&&u<=s)return e.copy(a),n.copy(l),e.distanceToSquared(n);if(f<=s)r=0,o=d/u,o=re(o,0,1);else{let p=to.dot(tp);if(u<=s)o=0,r=re(-p/f,0,1);else{let v=to.dot(eo),m=f*u-v*v;m!==0?r=re((v*d-p*u)/m,0,1):r=0,o=(v*r+d)/u,o<0?(o=0,r=re(-p/f,0,1)):o>1&&(o=1,r=re((v-p)/f,0,1))}}return e.copy(a).addScaledVector(to,r),n.copy(l).addScaledVector(eo,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Pg=new Z,Zu=class extends Ce{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";let n=new oe,s=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let o=0,a=1,l=32;o<l;o++,a++){let c=o/l*Math.PI*2,h=a/l*Math.PI*2;s.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new Yt(s,3));let r=new en({fog:!1,toneMapped:!1});this.cone=new Hn(n,r),this.add(this.cone),this.update()}dispose(){super.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorldNeedsUpdate=!0;let t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Pg.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Pg),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}},ds=new Z,Qh=new ie,ep=new ie,Ju=class extends Hn{constructor(t){let e=qv(t),n=new oe,s=[],r=[];for(let c=0;c<e.length;c++){let h=e[c];h.parent&&h.parent.isBone&&(s.push(0,0,0),s.push(0,0,0),r.push(0,0,0),r.push(0,0,0))}n.setAttribute("position",new Yt(s,3)),n.setAttribute("color",new Yt(r,3));let o=new en({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,o),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1;let a=new Wt(255),l=new Wt(65280);this.setColors(a,l)}updateMatrixWorld(t){let e=this.bones,n=this.geometry,s=n.getAttribute("position");ep.copy(this.root.matrixWorld).invert();for(let r=0,o=0;r<e.length;r++){let a=e[r];a.parent&&a.parent.isBone&&(Qh.multiplyMatrices(ep,a.matrixWorld),ds.setFromMatrixPosition(Qh),s.setXYZ(o,ds.x,ds.y,ds.z),Qh.multiplyMatrices(ep,a.parent.matrixWorld),ds.setFromMatrixPosition(Qh),s.setXYZ(o+1,ds.x,ds.y,ds.z),o+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}setColors(t,e){let s=this.geometry.getAttribute("color");for(let r=0;r<s.count;r+=2)s.setXYZ(r,t.r,t.g,t.b),s.setXYZ(r+1,e.r,e.g,e.b);return s.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function qv(i){let t=[];i.isBone===!0&&t.push(i);for(let e=0;e<i.children.length;e++)t.push(...qv(i.children[e]));return t}var Ku=class extends Ie{constructor(t,e,n){let s=new ws(e,4,2),r=new Ti({wireframe:!0,fog:!1,toneMapped:!1});super(s,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}},AM=new Z,Lg=new Wt,Dg=new Wt,$u=class extends Ce{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";let s=new Io(e);s.rotateY(Math.PI*.5),this.material=new Ti({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);let r=s.getAttribute("position"),o=new Float32Array(r.count*3);s.setAttribute("color",new Me(o,3)),this.add(new Ie(s,this.material)),this.update()}dispose(){super.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let e=t.geometry.getAttribute("color");Lg.copy(this.light.color),Dg.copy(this.light.groundColor);for(let n=0,s=e.count;n<s;n++){let r=n<s/2?Lg:Dg;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),t.lookAt(AM.setFromMatrixPosition(this.light.matrixWorld).negate())}},ju=class extends Hn{constructor(t=10,e=10,n=4473924,s=8947848){n=new Wt(n),s=new Wt(s);let r=e/2,o=t/e,a=t/2,l=[],c=[];for(let u=0,d=0,p=-a;u<=e;u++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let v=u===r?n:s;v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3,v.toArray(c,d),d+=3}let h=new oe;h.setAttribute("position",new Yt(l,3)),h.setAttribute("color",new Yt(c,3));let f=new en({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Qu=class extends Hn{constructor(t=10,e=16,n=8,s=64,r=4473924,o=8947848){r=new Wt(r),o=new Wt(o);let a=[],l=[];if(e>1)for(let f=0;f<e;f++){let u=f/e*(Math.PI*2),d=Math.sin(u)*t,p=Math.cos(u)*t;a.push(0,0,0),a.push(d,0,p);let v=f&1?r:o;l.push(v.r,v.g,v.b),l.push(v.r,v.g,v.b)}for(let f=0;f<n;f++){let u=f&1?r:o,d=t-t/n*f;for(let p=0;p<s;p++){let v=p/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d;a.push(m,0,g),l.push(u.r,u.g,u.b),v=(p+1)/s*(Math.PI*2),m=Math.sin(v)*d,g=Math.cos(v)*d,a.push(m,0,g),l.push(u.r,u.g,u.b)}}let c=new oe;c.setAttribute("position",new Yt(a,3)),c.setAttribute("color",new Yt(l,3));let h=new en({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},Ng=new Z,tu=new Z,Ug=new Z,tf=class extends Ce{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let s=new oe;s.setAttribute("position",new Yt([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));let r=new en({fog:!1,toneMapped:!1});this.lightPlane=new mi(s,r),this.add(this.lightPlane),s=new oe,s.setAttribute("position",new Yt([0,0,0,0,0,1],3)),this.targetLine=new mi(s,r),this.add(this.targetLine),this.update()}dispose(){super.dispose(),this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.matrixWorldNeedsUpdate=!0,this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),Ng.setFromMatrixPosition(this.light.matrixWorld),tu.setFromMatrixPosition(this.light.target.matrixWorld),Ug.subVectors(tu,Ng),this.lightPlane.lookAt(tu),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(tu),this.targetLine.scale.z=Ug.length()}},eu=new Z,ke=new dr,ef=class extends Hn{constructor(t){let e=new oe,n=new en({color:16777215,vertexColors:!0,toneMapped:!1}),s=[],r=[],o={};a("n1","n2"),a("n2","n4"),a("n4","n3"),a("n3","n1"),a("f1","f2"),a("f2","f4"),a("f4","f3"),a("f3","f1"),a("n1","f1"),a("n2","f2"),a("n3","f3"),a("n4","f4"),a("p","n1"),a("p","n2"),a("p","n3"),a("p","n4"),a("u1","u2"),a("u2","u3"),a("u3","u1"),a("c","t"),a("p","c"),a("cn1","cn2"),a("cn3","cn4"),a("cf1","cf2"),a("cf3","cf4");function a(p,v){l(p),l(v)}function l(p){s.push(0,0,0),r.push(0,0,0),o[p]===void 0&&(o[p]=[]),o[p].push(s.length/3-1)}e.setAttribute("position",new Yt(s,3)),e.setAttribute("color",new Yt(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=o,this.update();let c=new Wt(16755200),h=new Wt(16711680),f=new Wt(43775),u=new Wt(16777215),d=new Wt(3355443);this.setColors(c,h,f,u,d)}setColors(t,e,n,s,r){let a=this.geometry.getAttribute("color");return a.setXYZ(0,t.r,t.g,t.b),a.setXYZ(1,t.r,t.g,t.b),a.setXYZ(2,t.r,t.g,t.b),a.setXYZ(3,t.r,t.g,t.b),a.setXYZ(4,t.r,t.g,t.b),a.setXYZ(5,t.r,t.g,t.b),a.setXYZ(6,t.r,t.g,t.b),a.setXYZ(7,t.r,t.g,t.b),a.setXYZ(8,t.r,t.g,t.b),a.setXYZ(9,t.r,t.g,t.b),a.setXYZ(10,t.r,t.g,t.b),a.setXYZ(11,t.r,t.g,t.b),a.setXYZ(12,t.r,t.g,t.b),a.setXYZ(13,t.r,t.g,t.b),a.setXYZ(14,t.r,t.g,t.b),a.setXYZ(15,t.r,t.g,t.b),a.setXYZ(16,t.r,t.g,t.b),a.setXYZ(17,t.r,t.g,t.b),a.setXYZ(18,t.r,t.g,t.b),a.setXYZ(19,t.r,t.g,t.b),a.setXYZ(20,t.r,t.g,t.b),a.setXYZ(21,t.r,t.g,t.b),a.setXYZ(22,t.r,t.g,t.b),a.setXYZ(23,t.r,t.g,t.b),a.setXYZ(24,e.r,e.g,e.b),a.setXYZ(25,e.r,e.g,e.b),a.setXYZ(26,e.r,e.g,e.b),a.setXYZ(27,e.r,e.g,e.b),a.setXYZ(28,e.r,e.g,e.b),a.setXYZ(29,e.r,e.g,e.b),a.setXYZ(30,e.r,e.g,e.b),a.setXYZ(31,e.r,e.g,e.b),a.setXYZ(32,n.r,n.g,n.b),a.setXYZ(33,n.r,n.g,n.b),a.setXYZ(34,n.r,n.g,n.b),a.setXYZ(35,n.r,n.g,n.b),a.setXYZ(36,n.r,n.g,n.b),a.setXYZ(37,n.r,n.g,n.b),a.setXYZ(38,s.r,s.g,s.b),a.setXYZ(39,s.r,s.g,s.b),a.setXYZ(40,r.r,r.g,r.b),a.setXYZ(41,r.r,r.g,r.b),a.setXYZ(42,r.r,r.g,r.b),a.setXYZ(43,r.r,r.g,r.b),a.setXYZ(44,r.r,r.g,r.b),a.setXYZ(45,r.r,r.g,r.b),a.setXYZ(46,r.r,r.g,r.b),a.setXYZ(47,r.r,r.g,r.b),a.setXYZ(48,r.r,r.g,r.b),a.setXYZ(49,r.r,r.g,r.b),a.needsUpdate=!0,this}update(){let t=this.geometry,e=this.pointMap,n=1,s=1,r,o;if(ke.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),this.camera.reversedDepth===!0)r=1,o=0;else if(this.camera.coordinateSystem===Nn)r=-1,o=1;else if(this.camera.coordinateSystem===vs)r=0,o=1;else throw new Error("THREE.CameraHelper.update(): Invalid coordinate system: "+this.camera.coordinateSystem);qe("c",e,t,ke,0,0,r),qe("t",e,t,ke,0,0,o),qe("n1",e,t,ke,-n,-s,r),qe("n2",e,t,ke,n,-s,r),qe("n3",e,t,ke,-n,s,r),qe("n4",e,t,ke,n,s,r),qe("f1",e,t,ke,-n,-s,o),qe("f2",e,t,ke,n,-s,o),qe("f3",e,t,ke,-n,s,o),qe("f4",e,t,ke,n,s,o),qe("u1",e,t,ke,n*.7,s*1.1,r),qe("u2",e,t,ke,-n*.7,s*1.1,r),qe("u3",e,t,ke,0,s*2,r),qe("cf1",e,t,ke,-n,0,o),qe("cf2",e,t,ke,n,0,o),qe("cf3",e,t,ke,0,-s,o),qe("cf4",e,t,ke,0,s,o),qe("cn1",e,t,ke,-n,0,r),qe("cn2",e,t,ke,n,0,r),qe("cn3",e,t,ke,0,-s,r),qe("cn4",e,t,ke,0,s,r),t.getAttribute("position").needsUpdate=!0}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function qe(i,t,e,n,s,r,o){eu.set(s,r,o).unproject(n);let a=t[i];if(a!==void 0){let l=e.getAttribute("position");for(let c=0,h=a.length;c<h;c++)l.setXYZ(a[c],eu.x,eu.y,eu.z)}}var nu=new Ve,nf=class extends Hn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new oe;r.setIndex(new Me(n,1)),r.setAttribute("position",new Me(s,3)),super(r,new en({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&nu.setFromObject(this.object),nu.isEmpty())return;let t=nu.min,e=nu.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},sf=class extends Hn{constructor(t,e=16776960){let n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new oe;r.setIndex(new Me(n,1)),r.setAttribute("position",new Yt(s,3)),super(r,new en({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},rf=class extends mi{constructor(t,e=1,n=16776960){let s=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],o=new oe;o.setAttribute("position",new Yt(r,3)),o.computeBoundingSphere(),super(o,new en({color:s,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;let a=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new oe;l.setAttribute("position",new Yt(a,3)),l.computeBoundingSphere(),this.add(new Ie(l,new Ti({color:s,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}},Fg=new Z,iu,np,of=class extends Ce{constructor(t=new Z(0,0,1),e=new Z(0,0,0),n=1,s=16776960,r=n*.2,o=r*.2){super(),this.type="ArrowHelper",iu===void 0&&(iu=new oe,iu.setAttribute("position",new Yt([0,0,0,0,1,0],3)),np=new So(.5,1,5,1),np.translate(0,-.5,0)),this.position.copy(e),this.line=new mi(iu,new en({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ie(np,new Ti({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,o)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{Fg.set(t.z,0,-t.x).normalize();let e=Math.acos(t.y);this.quaternion.setFromAxisAngle(Fg,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},af=class extends Hn{constructor(t=1){let e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new oe;s.setAttribute("position",new Yt(e,3)),s.setAttribute("color",new Yt(n,3));let r=new en({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,n){let s=new Wt,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(n),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}},lf=class{constructor(){this.type="ShapePath",this.color=new Wt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new bs,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,o){return this.currentPath.bezierCurveTo(t,e,n,s,r,o),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,f=c.length;for(let u=0,d=f-1;u<f;d=u++){let p=c[u],v=c[d];p.y>l.y!=v.y>l.y&&l.x<(v.x-p.x)*(l.y-p.y)/(v.y-p.y)+p.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new Tt);if(t(h,l))return h;let f=h.y,u=[],d=l.length;for(let p=0;p<d;p++){let v=l[p],m=l[(p+1)%d];if(v.y>f!=m.y>f){let g=v.x+(f-v.y)*(m.x-v.x)/(m.y-v.y);u.push(g)}}return u.length>1&&(u.sort((p,v)=>p-v),h.x=(u[0]+u[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Vt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Yn.area(c);if(h===0)continue;let f=new nc;for(let u=0;u<c.length;u++)f.expandByPoint(c[u]);r.push({subPath:l,points:c,boundingBox:f,interiorPoint:e(c,f),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let f=l-1;f>=0;f--){let u=r[f];if(u.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,u.points)){c.container=u.exclude?u.container:u,h=u.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let o=[],a=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new Ss;c.curves=l.subPath.curves,o.push(c),a.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=a.get(l.container);if(!c)continue;let h=new bs;h.curves=l.subPath.curves,c.holes.push(h)}return o}},cf=class extends Un{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}},Wi=TM();function TM(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}function EM(i){Math.abs(i)>65504&&Vt("DataUtils.toHalfFloat(): Value out of range."),i=re(i,-65504,65504),Wi.floatView[0]=i;let t=Wi.uint32View[0],e=t>>23&511;return Wi.baseTable[e]+((t&8388607)>>Wi.shiftTable[e])}function RM(i){let t=i>>10;return Wi.uint32View[0]=Wi.mantissaTable[Wi.offsetTable[t]+(i&1023)]+Wi.exponentTable[t],Wi.floatView[0]}var hf=class{static toHalfFloat(t){return EM(t)}static fromHalfFloat(t){return RM(t)}};function CM(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2):(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0),i}function IM(i,t){let e=i.image&&i.image.width?i.image.width/i.image.height:1;return e>t?(i.repeat.x=t/e,i.repeat.y=1,i.offset.x=(1-i.repeat.x)/2,i.offset.y=0):(i.repeat.x=1,i.repeat.y=e/t,i.offset.x=0,i.offset.y=(1-i.repeat.y)/2),i}function PM(i){return i.repeat.x=1,i.repeat.y=1,i.offset.x=0,i.offset.y=0,i}function zf(i,t,e,n){let s=LM(n);switch(e){case Pf:return i*t;case lc:return i*t/s.components*s.byteLength;case qo:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case cc:return i*t*2/s.components*s.byteLength;case Lf:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case hc:return i*t*4/s.components*s.byteLength;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:case pc:return Math.max(i,16)*Math.max(t,8)/4;case uc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case mc:case gc:case xc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vc:case $o:case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Uc:case Fc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jo:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function LM(i){switch(i){case fn:case Ef:return{byteLength:1,components:1};case _r:case Rf:case Qn:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case An:case rc:case ln:return{byteLength:4,components:1};case Cf:case If:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var uf=class{static contain(t,e){return CM(t,e)}static cover(t,e){return IM(t,e)}static fill(t){return PM(t)}static getByteLength(t,e,n,s){return zf(t,e,n,s)}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function px(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function DM(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let p=1;p<u.length;p++){let v=u[d],m=u[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,u[d]=m)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let m=u[p];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var NM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,UM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,FM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,OM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,kM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,GM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,HM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,XM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,YM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ZM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,JM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,KM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,QM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ib=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,sb=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,rb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ab=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cb="gl_FragColor = linearToOutputTexel( gl_FragColor );",hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ub=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,db=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,pb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,gb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_b=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wb=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ab=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eb=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cb=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ib=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Pb=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Lb=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Db=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Nb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ub=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Fb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ob=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Hb=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yb=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$b=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jb=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,nS=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,iS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,oS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,aS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lS=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,cS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,gS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,vS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,yS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_S=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,MS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bS=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,SS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,AS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,TS=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ES=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,RS=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,CS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,IS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,PS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,LS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,DS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,NS=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,US=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FS=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,kS=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,GS=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,VS=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,HS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XS=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qS=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,YS=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,ZS=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JS=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,KS=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$S=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,jS=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,QS=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ew=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,nw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,sw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ow=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,lw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fe={alphahash_fragment:NM,alphahash_pars_fragment:UM,alphamap_fragment:FM,alphamap_pars_fragment:OM,alphatest_fragment:BM,alphatest_pars_fragment:zM,aomap_fragment:kM,aomap_pars_fragment:GM,batching_pars_vertex:VM,batching_vertex:HM,begin_vertex:WM,beginnormal_vertex:XM,bsdfs:qM,iridescence_fragment:YM,bumpmap_pars_fragment:ZM,clipping_planes_fragment:JM,clipping_planes_pars_fragment:KM,clipping_planes_pars_vertex:$M,clipping_planes_vertex:jM,color_fragment:QM,color_pars_fragment:tb,color_pars_vertex:eb,color_vertex:nb,common:ib,defaultnormal_vertex:sb,displacementmap_pars_vertex:rb,displacementmap_vertex:ob,emissivemap_fragment:ab,emissivemap_pars_fragment:lb,colorspace_fragment:cb,colorspace_pars_fragment:hb,envmap_fragment:ub,envmap_common_pars_fragment:fb,envmap_pars_fragment:db,envmap_pars_vertex:pb,envmap_physical_pars_fragment:Ab,envmap_vertex:mb,fog_vertex:gb,fog_pars_vertex:vb,fog_fragment:xb,fog_pars_fragment:yb,gradientmap_pars_fragment:_b,lightmap_pars_fragment:Mb,lights_lambert_fragment:bb,lights_lambert_pars_fragment:Sb,lights_pars_begin:wb,lights_toon_fragment:Tb,lights_toon_pars_fragment:Eb,lights_phong_fragment:Rb,lights_phong_pars_fragment:Cb,lights_physical_fragment:Ib,lights_physical_pars_fragment:Pb,lights_fragment_begin:Lb,lights_fragment_maps:Db,lights_fragment_end:Nb,lightprobes_pars_fragment:Ub,logdepthbuf_fragment:Fb,logdepthbuf_pars_fragment:Ob,logdepthbuf_pars_vertex:Bb,logdepthbuf_vertex:zb,map_fragment:kb,map_pars_fragment:Gb,map_particle_fragment:Vb,map_particle_pars_fragment:Hb,metalnessmap_fragment:Wb,metalnessmap_pars_fragment:Xb,morphinstance_vertex:qb,morphcolor_vertex:Yb,morphnormal_vertex:Zb,morphtarget_pars_vertex:Jb,morphtarget_vertex:Kb,normal_fragment_begin:$b,normal_fragment_maps:jb,normal_pars_fragment:Qb,normal_pars_vertex:tS,normal_vertex:eS,normalmap_pars_fragment:nS,clearcoat_normal_fragment_begin:iS,clearcoat_normal_fragment_maps:sS,clearcoat_pars_fragment:rS,iridescence_pars_fragment:oS,opaque_fragment:aS,packing:lS,premultiplied_alpha_fragment:cS,project_vertex:hS,dithering_fragment:uS,dithering_pars_fragment:fS,roughnessmap_fragment:dS,roughnessmap_pars_fragment:pS,shadowmap_pars_fragment:mS,shadowmap_pars_vertex:gS,shadowmap_vertex:vS,shadowmask_pars_fragment:xS,skinbase_vertex:yS,skinning_pars_vertex:_S,skinning_vertex:MS,skinnormal_vertex:bS,specularmap_fragment:SS,specularmap_pars_fragment:wS,tonemapping_fragment:AS,tonemapping_pars_fragment:TS,transmission_fragment:ES,transmission_pars_fragment:RS,uv_pars_fragment:CS,uv_pars_vertex:IS,uv_vertex:PS,worldpos_vertex:LS,background_vert:DS,background_frag:NS,backgroundCube_vert:US,backgroundCube_frag:FS,cube_vert:OS,cube_frag:BS,depth_vert:zS,depth_frag:kS,distance_vert:GS,distance_frag:VS,equirect_vert:HS,equirect_frag:WS,linedashed_vert:XS,linedashed_frag:qS,meshbasic_vert:YS,meshbasic_frag:ZS,meshlambert_vert:JS,meshlambert_frag:KS,meshmatcap_vert:$S,meshmatcap_frag:jS,meshnormal_vert:QS,meshnormal_frag:tw,meshphong_vert:ew,meshphong_frag:nw,meshphysical_vert:iw,meshphysical_frag:sw,meshtoon_vert:rw,meshtoon_frag:ow,points_vert:aw,points_frag:lw,shadow_vert:cw,shadow_frag:hw,sprite_vert:uw,sprite_frag:fw},ea=class extends Ze{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _s(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ms(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:Mr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:Es});r.uniforms.tEquirect.value=e;let o=new Ie(s,r),a=e.minFilter;return e.minFilter===Ii&&(e.minFilter=Fe),new mr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Vf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ie(new Ms(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===jn||t.mapping===Ci?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zv(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Yv(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zv(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yv(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hf(i,t,e){return new ea(i,{minFilter:Ii,generateMipmaps:t,type:Qn,colorSpace:lo,depthBuffer:e})}function na(i,t,e){return new $e({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:nn,blending:Es,depthTest:!1,depthWrite:!1})}function Yv(i){return na(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zv(i){return na(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dw=256,Jv=256,pw=512,pm=class{constructor(t){this._cubeMapGenerator=new Vf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Hc(6/r),16),dw),a=Math.min(2*o,Jv),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hf(o,!1,!1),n.texture.minFilter=Fe);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=mw());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/a),u.sourceSize.value=a,u.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===jn||t.mapping===Ci?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Hc(s),Jv),pw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function mw(){return na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ht={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},yi={basic:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:yn([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:yn([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:yn([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Wt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:yn([Ht.points,Ht.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:yn([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:yn([Ht.common,Ht.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:yn([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:yn([Ht.sprite,Ht.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:yn([Ht.common,Ht.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:yn([Ht.lights,Ht.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};yi.physical={uniforms:yn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};var kf={r:0,b:0,g:0},gw=new ie,mx=new le;mx.set(-1,0,0,0,1,0,0,0,1);function vw(i,t,e,n,s,r){let o=new Wt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null,d=new WeakMap,p=null;function v(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let x=S.mapping;(x===jn||x===Ci||x===xr||x===yr)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,x=d.get(w);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(w,x));let _=w.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==_){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new pm(i)),x.renderTarget=p.fromTexture(S,_,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=_}return x.renderTarget.texture}function g(w){let S=!1,x=v(w);x===null?M(o,a):x&&x.isColor&&(M(x,1),S=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?e.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let x=v(S);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new Ms(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:Mr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(_,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gw.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(mx),c.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,(h!==x||f!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new Ki(2,2),new $e({name:"BackgroundMaterial",uniforms:Mr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=pe.getTransfer(x.colorSpace)!==we,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||f!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,f=x.version,u=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function M(w,S){w.getRGB(kf,nm(i)),e.buffers.color.setClear(kf.r,kf.g,kf.b,S,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),a=S,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,M(o,a)},render:g,addToRenderList:y,dispose:b}}function xw(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(P,I,E,C,D){let B=!1,F=f(P,C,E,I);r!==F&&(r=F,c(r.object)),B=d(P,C,E,D),B&&p(P,C,E,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,b(P,I,E,C),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function f(P,I,E,C){let D=C.wireframe===!0,B=n[I.id];B===void 0&&(B={},n[I.id]=B);let F=P.isInstancedMesh===!0?P.id:0,H=B[F];H===void 0&&(H={},B[F]=H);let T=H[E.id];T===void 0&&(T={},H[E.id]=T);let N=T[D];return N===void 0&&(N=u(l()),T[D]=N),N}function u(P){let I=[],E=[],C=[];for(let D=0;D<e;D++)I[D]=0,E[D]=0,C[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:E,attributeDivisors:C,object:P,attributes:{},index:null}}function d(P,I,E,C){let D=r.attributes,B=I.attributes,F=0,H=E.getAttributes();for(let T in H)if(H[T].location>=0){let W=D[T],J=B[T];if(J===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(J=P.instanceColor)),W===void 0||W.attribute!==J||J&&W.data!==J.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function p(P,I,E,C){let D={},B=I.attributes,F=0,H=E.getAttributes();for(let T in H)if(H[T].location>=0){let W=B[T];W===void 0&&(T==="instanceMatrix"&&P.instanceMatrix&&(W=P.instanceMatrix),T==="instanceColor"&&P.instanceColor&&(W=P.instanceColor));let J={};J.attribute=W,W&&W.data&&(J.data=W.data),D[T]=J,F++}r.attributes=D,r.attributesNum=F,r.index=C}function v(){let P=r.newAttributes;for(let I=0,E=P.length;I<E;I++)P[I]=0}function m(P){g(P,0)}function g(P,I){let E=r.newAttributes,C=r.enabledAttributes,D=r.attributeDivisors;E[P]=1,C[P]===0&&(i.enableVertexAttribArray(P),C[P]=1),D[P]!==I&&(i.vertexAttribDivisor(P,I),D[P]=I)}function y(){let P=r.newAttributes,I=r.enabledAttributes;for(let E=0,C=I.length;E<C;E++)I[E]!==P[E]&&(i.disableVertexAttribArray(E),I[E]=0)}function M(P,I,E,C,D,B,F){F===!0?i.vertexAttribIPointer(P,I,E,D,B):i.vertexAttribPointer(P,I,E,C,D,B)}function b(P,I,E,C){v();let D=C.attributes,B=E.getAttributes(),F=I.defaultAttributeValues;for(let H in B){let T=B[H];if(T.location>=0){let N=D[H];if(N===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(N=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(N=P.instanceColor)),N!==void 0){let W=N.normalized,J=N.itemSize,q=t.get(N);if(q===void 0)continue;let G=q.buffer,L=q.type,O=q.bytesPerElement,j=L===i.INT||L===i.UNSIGNED_INT||N.gpuType===rc;if(N.isInterleavedBufferAttribute){let V=N.data,K=V.isInterleavedBuffer===!0?V.stride:V.itemSize,rt=N.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let Q=0;Q<T.locationSize;Q++)g(T.location+Q,V.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<T.locationSize;Q++)m(T.location+Q);i.bindBuffer(i.ARRAY_BUFFER,G);for(let Q=0;Q<T.locationSize;Q++)M(T.location+Q,J/T.locationSize,L,W,K*O,(rt+J/T.locationSize*Q)*O,j)}else{if(N.isInstancedBufferAttribute){for(let V=0;V<T.locationSize;V++)g(T.location+V,N.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let V=0;V<T.locationSize;V++)m(T.location+V);i.bindBuffer(i.ARRAY_BUFFER,G);for(let V=0;V<T.locationSize;V++)M(T.location+V,J/T.locationSize,L,W,J*O,J/T.locationSize*V*O,j)}}else if(F!==void 0){let W=F[H];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(T.location,W);break;case 3:i.vertexAttrib3fv(T.location,W);break;case 4:i.vertexAttrib4fv(T.location,W);break;default:i.vertexAttrib1fv(T.location,W)}}}}y()}function w(){R();for(let P in n){let I=n[P];for(let E in I){let C=I[E];for(let D in C){let B=C[D];for(let F in B)h(B[F].object),delete B[F];delete C[D]}}delete n[P]}}function S(P){if(n[P.id]===void 0)return;let I=n[P.id];for(let E in I){let C=I[E];for(let D in C){let B=C[D];for(let F in B)h(B[F].object),delete B[F];delete C[D]}}delete n[P.id]}function x(P){for(let I in n){let E=n[I];for(let C in E){let D=E[C];if(D[P.id]===void 0)continue;let B=D[P.id];for(let F in B)h(B[F].object),delete B[F];delete D[P.id]}}}function _(P){for(let I in n){let E=n[I],C=P.isInstancedMesh===!0?P.id:0,D=E[C];if(D!==void 0){for(let B in D){let F=D[B];for(let H in F)h(F[H].object),delete F[H];delete D[B]}delete E[C],Object.keys(E).length===0&&delete n[I]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:_,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function yw(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function _w(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let _=x===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==fn&&x!==ln&&!_&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Vt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:b,maxSamples:w,samples:S}}function Mw(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Dn,a=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,g=i.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,M=y*4,b=g.clippingState||null;l.value=b,b=h(p,u,M,d);for(let w=0;w!==M;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=d+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,b=d;M!==v;++M,b+=4)o.copy(f[M]).applyMatrix4(y,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Kv=256,bw=3,Sw=20,gx=256,vx=16,ww=3,Aw=new Z,Tw=new Wt,qc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=Aw}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Tw));let m=new mr(n,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Kv,Hc(t))}_fromTexture(t,e){t.mapping===jn||t.mapping===Ci?this._setSize(t.image.length===0?Kv:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Hf(t,!1,!1),n=Math.log2(t)-bw;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ew(),this._integrationMaterial=Rw());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/vx);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ww)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(gx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Cw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ew(){return na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rw(){return na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cw(){return na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sw}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Iw(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===xr||d===yr)if(t.has(u)){let p=t.get(u).texture;return a(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let v=new ea(p.height);return v.fromEquirectangularTexture(i,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,p=d===xr||d===yr,v=d===jn||d===Ci;if(p||v){let m=e.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new qc(i)),m=p?n.fromEquirectangular(u,m):n.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),m.texture;if(m!==void 0)return m.texture;{let y=u.image;return p&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new qc(i)),m=p?n.fromEquirectangular(u):n.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,e.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function a(u,d){return d===xr?u.mapping=jn:d===yr&&(u.mapping=Ci),u}function l(u){let d=0,p=6;for(let v=0;v<p;v++)u[v]!==void 0&&d++;return d===p}function c(u){let d=u.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Pw(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&on("WebGLRenderer: "+n+" extension not supported."),s}}}function Lw(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],i.ARRAY_BUFFER)}function f(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=v!==null?v.count:m.count-1,M=m.count>=65535?mo:po,b=new M(Math.ceil(y/3)*6,1),w=b.array;if(v!==null){let x=v.array;g=v.version;for(let _=0,R=0;_<y;_+=3){let A=x[_+0],P=x[_+1],I=x[_+2];w[R++]=A,w[R++]=P,w[R++]=P,w[R++]=I,w[R++]=I,w[R++]=A}}else{g=m.version;for(let x=0,_=0;x<y;x+=3){let R=x+0,A=x+1,P=x+2;w[_++]=R,w[_++]=A,w[_++]=A,w[_++]=P,w[_++]=P,w[_++]=R}}b.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function u(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function Dw(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),e.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),e.update(u,n,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let m=0;m<d;m++)v+=u[m];e.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Nw(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ee("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Uw(i,t,e){let n=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),v===!0&&(M=3);let b=a.attributes.position.count*M,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*w*4*f),x=new Qs(S,b,w,f);x.type=ln,x.needsUpdate=!0;let _=M*4;for(let A=0;A<f;A++){let P=m[A],I=g[A],E=y[A],C=b*w*4*A;for(let D=0;D<P.count;D++){let B=D*_;d===!0&&(s.fromBufferAttribute(P,D),S[C+B+0]=s.x,S[C+B+1]=s.y,S[C+B+2]=s.z,S[C+B+3]=0),p===!0&&(s.fromBufferAttribute(I,D),S[C+B+4]=s.x,S[C+B+5]=s.y,S[C+B+6]=s.z,S[C+B+7]=0),v===!0&&(s.fromBufferAttribute(E,D),S[C+B+8]=s.x,S[C+B+9]=s.y,S[C+B+10]=s.z,S[C+B+11]=E.itemSize===4?s.w:1)}}u={count:f,texture:x,size:new Tt(b,w)},n.set(a,u),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Fw(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Ow={[yf]:"LINEAR_TONE_MAPPING",[_f]:"REINHARD_TONE_MAPPING",[Mf]:"CINEON_TONE_MAPPING",[bf]:"ACES_FILMIC_TONE_MAPPING",[wf]:"AGX_TONE_MAPPING",[Af]:"NEUTRAL_TONE_MAPPING",[Sf]:"CUSTOM_TONE_MAPPING"};function Bw(i,t,e,n,s,r){let o=new Ze(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new oe;h.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Yt([0,2,0,0,2,0],2));let f=new Po({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ie(h,f),d=new ji(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,y=null,M=[],b=!1,w=performance.now();this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let _=0;_<M.length;_++){let R=M[_];R.setSize&&R.setSize(S,x)}},this.setEffects=function(S){M=S,b=M.length>0&&M[0].isRenderPass===!0;let x=o.width,_=o.height;M.length>0&&a===null&&(a=new Ze(x,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(x,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Kn(x,_),r===!0&&(c.format=xi,c.type=Cs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<M.length;A++){let P=M[A];P.setSize&&P.setSize(x,_),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===vi&&M.length===0)return!1;if(y=x,x!==null){let _=x.width,R=x.height;(o.width!==_||o.height!==R)&&this.setSize(_,R)}return b===!1&&S.setRenderTarget(o),g=S.toneMapping,S.toneMapping=vi,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),_=(x-w)/1e3;w=x;let R=o,A=a;for(let P=0;P<M.length;P++){let I=M[P];I.enabled!==!1&&(I.render(S,A,R,_),I.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==S.outputColorSpace||v!==S.toneMapping){p=S.outputColorSpace,v=S.toneMapping,f.defines={},pe.getTransfer(p)===we&&(f.defines.SRGB_TRANSFER="");let P=Ow[v];P&&(f.defines[P]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(y),S.render(u,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var xx=new We,yx=new Kn(1,1),_x=new _o(1),Mx=new Qs,bx=new tr,Sx=new _s,$v=[],jv=[],Qv=new Float32Array(16),tx=new Float32Array(9),ex=new Float32Array(4);function ia(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$v[s];if(r===void 0&&(r=new Float32Array(s),$v[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wf(i,t){let e=jv[t];e===void 0&&(e=new Int32Array(t),jv[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function kw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function Gw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function Vw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function Hw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;ex.set(n),i.uniformMatrix2fv(this.addr,!1,ex),Qe(e,n)}}function Ww(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;tx.set(n),i.uniformMatrix3fv(this.addr,!1,tx),Qe(e,n)}}function Xw(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,n))return;Qv.set(n),i.uniformMatrix4fv(this.addr,!1,Qv),Qe(e,n)}}function qw(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function Zw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function Jw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function Kw(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $w(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function jw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function Qw(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function Xf(i){return i.version===0&&(i.compareFunction=Ff,i.needsUpdate=!0),i}function t2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xf(yx):r=xx,e.setTexture2D(t||r,s)}function e2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bx,s)}function n2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xf(_x):r=Sx,e.setTextureCube(t||r,s)}function i2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mx,s)}function s2(i){switch(i){case 5126:return zw;case 35664:return kw;case 35665:return Gw;case 35666:return Vw;case 35674:return Hw;case 35675:return Ww;case 35676:return Xw;case 5124:case 35670:return qw;case 35667:case 35671:return Yw;case 35668:case 35672:return Zw;case 35669:case 35673:return Jw;case 5125:return Kw;case 36294:return $w;case 36295:return jw;case 36296:return Qw;case 35678:case 36198:case 36298:case 36306:case 35682:return t2;case 35679:case 36299:case 36307:return e2;case 35680:case 36300:case 36308:case 36293:return n2;case 36289:case 36303:case 36311:case 36292:return i2}}function r2(i,t){i.uniform1fv(this.addr,t)}function o2(i,t){let e=ia(t,this.size,2);i.uniform2fv(this.addr,e)}function a2(i,t){let e=ia(t,this.size,3);i.uniform3fv(this.addr,e)}function l2(i,t){let e=ia(t,this.size,4);i.uniform4fv(this.addr,e)}function c2(i,t){let e=ia(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function h2(i,t){let e=ia(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function u2(i,t){let e=ia(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f2(i,t){i.uniform1iv(this.addr,t)}function d2(i,t){i.uniform2iv(this.addr,t)}function p2(i,t){i.uniform3iv(this.addr,t)}function m2(i,t){i.uniform4iv(this.addr,t)}function g2(i,t){i.uniform1uiv(this.addr,t)}function v2(i,t){i.uniform2uiv(this.addr,t)}function x2(i,t){i.uniform3uiv(this.addr,t)}function y2(i,t){i.uniform4uiv(this.addr,t)}function _2(i,t,e){let n=this.cache,s=t.length,r=Wf(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Xf(yx):o=xx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function M2(i,t,e){let n=this.cache,s=t.length,r=Wf(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bx,r[o])}function b2(i,t,e){let n=this.cache,s=t.length,r=Wf(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Xf(_x):o=Sx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function S2(i,t,e){let n=this.cache,s=t.length,r=Wf(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mx,r[o])}function w2(i){switch(i){case 5126:return r2;case 35664:return o2;case 35665:return a2;case 35666:return l2;case 35674:return c2;case 35675:return h2;case 35676:return u2;case 5124:case 35670:return f2;case 35667:case 35671:return d2;case 35668:case 35672:return p2;case 35669:case 35673:return m2;case 5125:return g2;case 36294:return v2;case 36295:return x2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return _2;case 35679:case 36299:case 36307:return M2;case 35680:case 36300:case 36308:case 36293:return b2;case 36289:case 36303:case 36311:case 36292:return S2}}var mm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=s2(e.type)}},gm=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=w2(e.type)}},vm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},fm=/(\w+)(\])?(\[|\.)?/g;function nx(i,t){i.seq.push(t),i.map[t.id]=t}function A2(i,t,e){let n=i.name,s=n.length;for(fm.lastIndex=0;;){let r=fm.exec(n),o=fm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){nx(e,c===void 0?new mm(a,i,t):new gm(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new vm(a),nx(e,f)),e=f}}}var ta=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);A2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function ix(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T2=37297,E2=0;function R2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var sx=new le;function C2(i){pe._getMatrix(sx,pe.workingColorSpace,i);let t=`mat3( ${sx.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Vt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function rx(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+R2(i.getShaderSource(t),a)}else return r}function I2(i,t){let e=C2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P2={[yf]:"Linear",[_f]:"Reinhard",[Mf]:"Cineon",[bf]:"ACESFilmic",[wf]:"AgX",[Af]:"Neutral",[Sf]:"Custom"};function L2(i,t){let e=P2[t];return e===void 0?(Vt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Gf=new Z;function D2(){pe.getLuminanceCoefficients(Gf);let i=Gf.x.toFixed(4),t=Gf.y.toFixed(4),e=Gf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function U2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function F2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xc(i){return i!==""}function ox(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ax(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O2=/^[ \t]*#include +<([\w\d./]+)>/gm;function xm(i){return i.replace(O2,B2)}function B2(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xm(e)}var z2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lx(i){return i.replace(z2,k2)}function k2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cx(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var G2={[Ho]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function V2(i){return G2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var H2={[Ci]:"ENVMAP_MODE_REFRACTION"};function W2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var X2={[Wo]:"ENVMAP_BLENDING_MULTIPLY",[Op]:"ENVMAP_BLENDING_MIX",[Bp]:"ENVMAP_BLENDING_ADD"};function q2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X2[i.combine]||"ENVMAP_BLENDING_NONE"}function Y2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=V2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=W2(e),f=q2(e),u=N2(e),d=U2(r),p=s.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xc).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xc).join(`
`),m.length>0&&(m+=`
`)):(v=[cx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),m=[cx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?fe.tonemapping_pars_fragment:"",e.toneMapping!==vi?L2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,I2("linearToOutputTexel",e.outputColorSpace),D2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xc).join(`
`)),o=xm(o),o=ox(o,e),o=ax(o,e),a=xm(a),a=ox(a,e),a=ax(a,e),o=lx(o),a=lx(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Of?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Of?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,M=g+m+a,b=ix(s,s.VERTEX_SHADER,y),w=ix(s,s.FRAGMENT_SHADER,M);s.attachShader(p,b),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(A){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",I=s.getShaderInfoLog(b)||"",E=s.getShaderInfoLog(w)||"",C=P.trim(),D=I.trim(),B=E.trim(),F=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,b,w);else{let T=rx(s,b,"vertex"),N=rx(s,w,"fragment");ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+C+`
`+T+`
`+N)}else C!==""?Vt("WebGLProgram: Program Info Log:",C):(D===""||B==="")&&(H=!1);H&&(A.diagnostics={runnable:F,programLog:C,vertexShader:{log:D,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(b),s.deleteShader(w),x=new ta(s,p),_=F2(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,T2)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E2++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var Z2=0,ym=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new _m(t),e.set(t,n)),n}},_m=class{constructor(t){this.id=Z2++,this.code=t,this.usedTimes=0}};function J2(i){return i===ts||i===$o||i===jo}function K2(i,t,e,n,s,r){let o=new er,a=new ym,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,_,R,A,P,I){let E=A.fog,C=P.geometry,D=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||D,B),H=u[x.type],T=n.precision;x.precision!==null&&(T=n.getMaxPrecision(x.precision),T!==x.precision&&Vt("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let N=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=N!==void 0?N.length:0,J=0;C.morphAttributes.position!==void 0&&(J=1),C.morphAttributes.normal!==void 0&&(J=2),C.morphAttributes.color!==void 0&&(J=3);let q,G,L,O;if(H){let Et=yi[H];q=Et.vertexShader,G=Et.fragmentShader}else{q=x.vertexShader,G=x.fragmentShader;let Et=a.getVertexShaderStage(x),te=a.getFragmentShaderStage(x);a.update(x,Et,te),L=Et.id,O=te.id}let j=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),K=P.isInstancedMesh===!0,rt=P.isBatchedMesh===!0,Q=!!x.map,ut=!!x.matcap,xt=!!F,nt=xt&&F.isPMREMTexture===!0,lt=!!x.aoMap,Y=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,it=!!x.normalMap,at=!!x.displacementMap,ct=!!x.emissiveMap,Rt=!!x.metalnessMap,St=!!x.roughnessMap,Ct=x.anisotropy>0,X=x.clearcoat>0,Ft=x.diffuseRoughness>0,Ot=x.dispersion>0,Qt=x.retroreflectivity>0,wt=x.iridescence>0,Ut=x.sheen>0,At=x.transmission>0,Mt=Ct&&!!x.anisotropyMap,k=X&&!!x.clearcoatMap,U=X&&!!x.clearcoatNormalMap,et=X&&!!x.clearcoatRoughnessMap,bt=Ft&&!!x.diffuseRoughnessMap,vt=wt&&!!x.iridescenceMap,Pt=wt&&!!x.iridescenceThicknessMap,Lt=Ut&&!!x.sheenColorMap,_t=Ut&&!!x.sheenRoughnessMap,gt=!!x.specularMap,Dt=!!x.specularColorMap,qt=!!x.specularIntensityMap,$=At&&!!x.transmissionMap,pt=At&&!!x.thicknessMap,ot=!!x.gradientMap,yt=!!x.alphaMap,It=x.alphaTest>0,Nt=!!x.alphaHash,Zt=!!x.extensions,dt=vi;x.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=i.toneMapping);let Gt=nt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Bt={shaderID:H,shaderType:x.type,shaderName:x.name,vertexShader:q,fragmentShader:G,defines:x.defines,customVertexShaderID:L,customFragmentShaderID:O,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:rt,batchingColor:rt&&P._colorsTexture!==null,instancing:K,instancingColor:K&&P.instanceColor!==null,instancingMorph:K&&P.morphTexture!==null,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:ut,envMap:xt,envMapMode:xt&&F.mapping,envMapPMREM:nt,envMapMaxLod:nt?Gt.length-1:null,envMapSize:nt?Gt[0].width:null,aoMap:lt,lightMap:Y,bumpMap:st,normalMap:it,displacementMap:at,emissiveMap:ct,normalMapObjectSpace:it&&x.normalMapType===Wp,normalMapTangentSpace:it&&x.normalMapType===Pi,packedNormalMap:it&&x.normalMapType===Pi&&J2(x.normalMap.format),metalnessMap:Rt,roughnessMap:St,anisotropy:Ct,anisotropyMap:Mt,clearcoat:X,clearcoatMap:k,clearcoatNormalMap:U,clearcoatRoughnessMap:et,diffuseRoughness:Ft,diffuseRoughnessMap:bt,dispersion:Ot,retroreflection:Qt,iridescence:wt,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:Ut,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:gt,specularColorMap:Dt,specularIntensityMap:qt,transmission:At,transmissionMap:$,thicknessMap:pt,gradientMap:ot,opaque:x.transparent===!1&&x.blending===vr&&x.alphaToCoverage===!1,alphaMap:yt,alphaTest:It,alphaHash:Nt,combine:x.combine,mapUv:Q&&d(x.map.channel),aoMapUv:lt&&d(x.aoMap.channel),lightMapUv:Y&&d(x.lightMap.channel),bumpMapUv:st&&d(x.bumpMap.channel),normalMapUv:it&&d(x.normalMap.channel),displacementMapUv:at&&d(x.displacementMap.channel),emissiveMapUv:ct&&d(x.emissiveMap.channel),metalnessMapUv:Rt&&d(x.metalnessMap.channel),roughnessMapUv:St&&d(x.roughnessMap.channel),anisotropyMapUv:Mt&&d(x.anisotropyMap.channel),clearcoatMapUv:k&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:U&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:_t&&d(x.sheenRoughnessMap.channel),specularMapUv:gt&&d(x.specularMap.channel),specularColorMapUv:Dt&&d(x.specularColorMap.channel),specularIntensityMapUv:qt&&d(x.specularIntensityMap.channel),transmissionMapUv:$&&d(x.transmissionMap.channel),thicknessMapUv:pt&&d(x.thicknessMap.channel),alphaMapUv:yt&&d(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(it||Ct),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Q||yt),fog:!!E,useFog:x.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:J,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:dt,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&pe.getTransfer(x.map.colorSpace)===we,decodeVideoTextureEmissive:ct&&x.emissiveMap.isVideoTexture===!0&&pe.getTransfer(x.emissiveMap.colorSpace)===we,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||rt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function v(x){let _=[];if(x.shaderID?_.push(x.shaderID):(_.push(x.customVertexShaderID),_.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)_.push(R),_.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(m(_,x),g(_,x)),_.push(x.customProgramCacheKey),_.join()}function m(x,_){x.push(_.precision),x.push(_.outputColorSpace),x.push(_.envMapMode),x.push(_.envMapPMREM),x.push(_.envMapMaxLod),x.push(_.envMapSize),x.push(_.mapUv),x.push(_.alphaMapUv),x.push(_.lightMapUv),x.push(_.aoMapUv),x.push(_.bumpMapUv),x.push(_.normalMapUv),x.push(_.displacementMapUv),x.push(_.emissiveMapUv),x.push(_.metalnessMapUv),x.push(_.roughnessMapUv),x.push(_.anisotropyMapUv),x.push(_.clearcoatMapUv),x.push(_.clearcoatNormalMapUv),x.push(_.clearcoatRoughnessMapUv),x.push(_.diffuseRoughnessMapUv),x.push(_.iridescenceMapUv),x.push(_.iridescenceThicknessMapUv),x.push(_.sheenColorMapUv),x.push(_.sheenRoughnessMapUv),x.push(_.specularMapUv),x.push(_.specularColorMapUv),x.push(_.specularIntensityMapUv),x.push(_.transmissionMapUv),x.push(_.thicknessMapUv),x.push(_.combine),x.push(_.fogExp2),x.push(_.sizeAttenuation),x.push(_.morphTargetsCount),x.push(_.numSunLights),x.push(_.numDirLights),x.push(_.numPointLights),x.push(_.numSpotLights),x.push(_.numSpotLightMaps),x.push(_.numHemiLights),x.push(_.numRectAreaLights),x.push(_.numSunLightShadows),x.push(_.numDirLightShadows),x.push(_.numPointLightShadows),x.push(_.numSpotLightShadows),x.push(_.numSpotLightShadowsWithMaps),x.push(_.numLightProbeGrids),x.push(_.shadowMapType),x.push(_.toneMapping),x.push(_.numClippingPlanes),x.push(_.numClipIntersection),x.push(_.depthPacking)}function g(x,_){o.disableAll(),_.instancing&&o.enable(0),_.instancingColor&&o.enable(1),_.instancingMorph&&o.enable(2),_.matcap&&o.enable(3),_.envMap&&o.enable(4),_.normalMapObjectSpace&&o.enable(5),_.normalMapTangentSpace&&o.enable(6),_.clearcoat&&o.enable(7),_.iridescence&&o.enable(8),_.alphaTest&&o.enable(9),_.vertexColors&&o.enable(10),_.vertexAlphas&&o.enable(11),_.vertexUv1s&&o.enable(12),_.vertexUv2s&&o.enable(13),_.vertexUv3s&&o.enable(14),_.vertexTangents&&o.enable(15),_.anisotropy&&o.enable(16),_.alphaHash&&o.enable(17),_.batching&&o.enable(18),_.dispersion&&o.enable(19),_.retroreflection&&o.enable(24),_.diffuseRoughness&&o.enable(25),_.batchingColor&&o.enable(20),_.gradientMap&&o.enable(21),_.packedNormalMap&&o.enable(22),_.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reversedDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),_.numLightProbeGrids>0&&o.enable(22),_.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let _=u[x.type],R;if(_){let A=yi[_];R=im.clone(A.uniforms)}else R=x.uniforms;return R}function M(x,_){let R=h.get(_);return R!==void 0?++R.usedTimes:(R=new Y2(i,_,x,s),c.push(R),h.set(_,R)),R}function b(x){if(--x.usedTimes===0){let _=c.indexOf(x);c[_]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function w(x){a.remove(x)}function S(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function $2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function hx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ux(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,p,v,m,g){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:d,material:p,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},i[t]=y):(y.id=u.id,y.object=u,y.geometry=d,y.material=p,y.materialVariant=o(u),y.groupOrder=v,y.renderOrder=u.renderOrder,y.z=m,y.group=g),t++,y}function l(u,d,p,v,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(u,d,p,v,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(u,d,p,v,m,g){let y=a(u,d,p,v,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,d){e.length>1&&e.sort(u||j2),n.length>1&&n.sort(d||hx),s.length>1&&s.sort(d||hx)}function f(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function Q2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ux,i.set(n,[o])):s>=r.length?(o=new ux,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function t3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new Wt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function e3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var n3=0;function i3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function s3(i){let t=new t3,e=e3(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Z,r=new ie,o=new ie;function a(c){let h=0,f=0,u=0,d=0,p=0,v=0,m=0,g=0,y=0,M=0,b=0,w=0,S=0,x=0,_=0,R=0;c.sort(i3);for(let P=0,I=c.length;P<I;P++){let E=c[P],C=E.color,D=E.intensity,B=E.distance,F=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ts?F=E.shadow.map.texture:F=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=C.r*D,f+=C.g*D,u+=C.b*D;else if(E.isSunLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let T=E.shadow,N=e.get(E);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),n.sunShadow[p]=N,n.sunShadowMap[p]=F;let W=T.getViewportCount();for(let J=0;J<W;J++)n.sunShadowMatrix[v+J]=T.getMatrix(J),n.sunShadowCascade[v+J]=T._cascadeData[J];v+=W,p++}n.sun[d]=H,d++}else if(E.isDirectionalLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let T=E.shadow,N=e.get(E);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,n.directionalShadow[m]=N,n.directionalShadowMap[m]=F,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=H,m++}else if(E.isSpotLight){let H=t.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(C).multiplyScalar(D),H.distance=B,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[y]=H;let T=E.shadow;if(E.map&&(n.spotLightMap[_]=E.map,_++,T.updateMatrices(E),E.castShadow&&R++),n.spotLightMatrix[y]=T.matrix,E.castShadow){let N=e.get(E);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,n.spotShadow[y]=N,n.spotShadowMap[y]=F,x++}y++}else if(E.isRectAreaLight){let H=t.get(E);H.color.copy(C).multiplyScalar(D),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[M]=H,M++}else if(E.isPointLight){let H=t.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let T=E.shadow,N=e.get(E);N.shadowIntensity=T.intensity,N.shadowBias=T.bias,N.shadowNormalBias=T.normalBias,N.shadowRadius=T.radius,N.shadowMapSize=T.mapSize,N.shadowCameraNear=T.camera.near,N.shadowCameraFar=T.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=E.shadow.matrix,S++}n.point[g]=H,g++}else if(E.isHemisphereLight){let H=t.get(E);H.skyColor.copy(E.color).multiplyScalar(D),H.groundColor.copy(E.groundColor).multiplyScalar(D),n.hemi[b]=H,b++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==M||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==S||A.numSpotShadows!==x||A.numSpotMaps!==_)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=b,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+_-R,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=M,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=S,A.numSpotShadows=x,A.numSpotMaps=_,n.version=n3++)}function l(c,h){let f=0,u=0,d=0,p=0,v=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let b=c[y];if(b.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let w=n.directional[u];w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),u++}else if(b.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=n.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(b.isPointLight){let w=n.point[d];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),d++}else if(b.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function fx(i){let t=new s3(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){n.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function r3(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new fx(i),t.set(s,[a])):r>=o.length?(a=new fx(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var o3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l3=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],c3=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],dx=new ie,Wc=new Z,dm=new Z;function h3(i,t,e){let n=new Fn,s=new Tt,r=new Tt,o=new ve,a=new Do,l=new No,c={},h=e.maxTextureSize,f={[Qi]:nn,[nn]:Qi,[un]:un},u=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:o3,fragmentShader:a3}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new oe;p.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ie(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ho;let g=this.type;this.render=function(S,x,_){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xp&&(Vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ho);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Es),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=g!==this.type;E&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(D=>D.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,D=S.length;C<D;C++){let B=S[C],F=B.shadow;if(F===void 0){Vt("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=T,F.map===null||E===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===gr){if(B.isPointLight){Vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Ze(s.x,s.y,{format:ts,type:Qn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new Kn(s.x,s.y,ln),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=di,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re}else B.isPointLight?(F.map=new ea(s.x),F.map.depthTexture=new _o(s.x,An)):(F.map=new Ze(s.x,s.y),F.map.depthTexture=new Kn(s.x,s.y,An)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=di,this.type===Ho?(F.map.depthTexture.compareFunction=T?Uf:Nf,F.map.depthTexture.minFilter=Fe,F.map.depthTexture.magFilter=Fe):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Re,F.map.depthTexture.magFilter=Re);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let N=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,_);let W=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:_.layers;for(let J=0;J<N;J++){let q=F.getCamera(J);if(B.isPointLight){let G=F.camera,L=F.matrix,O=B.distance||G.far;O!==G.far&&(G.far=O,G.updateProjectionMatrix()),Wc.setFromMatrixPosition(B.matrixWorld),G.position.copy(Wc),dm.copy(G.position),dm.add(l3[J]),G.up.copy(c3[J]),G.lookAt(dm),G.updateMatrixWorld(),L.makeTranslation(-Wc.x,-Wc.y,-Wc.z),dx.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),F._frustum.setFromProjectionMatrix(dx,G.coordinateSystem,G.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,J),i.clear();else{J===0&&(i.setRenderTarget(F.map),i.clear());let G=F.getViewport(J);o.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),I.viewport(o)}n=F.getFrustum(J),b(x,_,q,B,W,this.type)}F.isPointLightShadow!==!0&&this.type===gr&&y(F,_),F.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(R,A,P)};function y(S,x){let _=t.update(v);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ze(s.x,s.y,{format:ts,type:Qn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,_,u,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,_,d,v,null)}function M(S,x,_,R){let A=null,P=_.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(P!==void 0)A=P;else if(A=_.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,E=x.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let D=C[E];D===void 0&&(D=A.clone(),C[E]=D,x.addEventListener("dispose",w)),A=D}if(A.visible=x.visible,A.wireframe=x.wireframe,R===gr?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:f[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,_.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=i.properties.get(A);I.light=_}return A}function b(S,x,_,R,A,P){if(S.visible===!1)return;if(S.layers.test(A)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&P===gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,S.matrixWorld);let C=t.update(S),D=S.material;if(Array.isArray(D)){let B=C.groups;for(let F=0,H=B.length;F<H;F++){let T=B[F],N=D[T.materialIndex];if(N&&N.visible){let W=M(S,N,R,P);S.onBeforeShadow(i,S,x,_,C,W,T),i.renderBufferDirect(_,null,C,W,S,T),S.onAfterShadow(i,S,x,_,C,W,T)}}}else if(D.visible){let B=M(S,D,R,P);S.onBeforeShadow(i,S,x,_,C,B,null),i.renderBufferDirect(_,null,C,B,S,null),S.onAfterShadow(i,S,x,_,C,B,null)}}let E=S.children;for(let C=0,D=E.length;C<D;C++)b(E[C],x,_,R,A,P)}function w(S){S.target.removeEventListener("dispose",w);for(let _ in c){let R=c[_],A=S.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function u3(i,t){function e(){let $=!1,pt=new ve,ot=null,yt=new ve(0,0,0,0);return{setMask:function(It){ot!==It&&!$&&(i.colorMask(It,It,It,It),ot=It)},setLocked:function(It){$=It},setClear:function(It,Nt,Zt,dt,Gt){Gt===!0&&(It*=dt,Nt*=dt,Zt*=dt),pt.set(It,Nt,Zt,dt),yt.equals(pt)===!1&&(i.clearColor(It,Nt,Zt,dt),yt.copy(pt))},reset:function(){$=!1,ot=null,yt.set(-1,0,0,0)}}}function n(){let $=!1,pt=!1,ot=null,yt=null,It=null;return{setReversed:function(Nt){if(pt!==Nt){let Zt=t.get("EXT_clip_control");Nt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),pt=Nt;let dt=It;It=null,this.setClear(dt)}},getReversed:function(){return pt},setTest:function(Nt){Nt?V(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Nt){ot!==Nt&&!$&&(i.depthMask(Nt),ot=Nt)},setFunc:function(Nt){if(pt&&(Nt=Uv[Nt]),yt!==Nt){switch(Nt){case Wa:i.depthFunc(i.NEVER);break;case Xa:i.depthFunc(i.ALWAYS);break;case qa:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}yt=Nt}},setLocked:function(Nt){$=Nt},setClear:function(Nt){It!==Nt&&(It=Nt,pt&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){$=!1,ot=null,yt=null,It=null,pt=!1}}}function s(){let $=!1,pt=null,ot=null,yt=null,It=null,Nt=null,Zt=null,dt=null,Gt=null;return{setTest:function(Bt){$||(Bt?V(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Bt){pt!==Bt&&!$&&(i.stencilMask(Bt),pt=Bt)},setFunc:function(Bt,Et,te){(ot!==Bt||yt!==Et||It!==te)&&(i.stencilFunc(Bt,Et,te),ot=Bt,yt=Et,It=te)},setOp:function(Bt,Et,te){(Nt!==Bt||Zt!==Et||dt!==te)&&(i.stencilOp(Bt,Et,te),Nt=Bt,Zt=Et,dt=te)},setLocked:function(Bt){$=Bt},setClear:function(Bt){Gt!==Bt&&(i.clearStencil(Bt),Gt=Bt)},reset:function(){$=!1,pt=null,ot=null,yt=null,It=null,Nt=null,Zt=null,dt=null,Gt=null}}}let r=new e,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,b=null,w=null,S=null,x=null,_=new Wt(0,0,0),R=0,A=!1,P=null,I=null,E=null,C=null,D=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(T)[1]),F=H>=1):T.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),F=H>=2);let N=null,W={},J=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),G=new ve().fromArray(J),L=new ve().fromArray(q);function O($,pt,ot,yt){let It=new Uint8Array(4),Nt=i.createTexture();i.bindTexture($,Nt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ot;Zt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,yt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(pt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Nt}let j={};j[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),j[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),j[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),j[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc($s),it(!1),at(df),V(i.CULL_FACE),Y(Es);function V($){h[$]!==!0&&(i.enable($),h[$]=!0)}function K($){h[$]!==!1&&(i.disable($),h[$]=!1)}function rt($,pt){return $===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===pt&&u[i.READ_FRAMEBUFFER]===pt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pt),u[i.DRAW_FRAMEBUFFER]=pt,u[i.READ_FRAMEBUFFER]=pt,!0):u[$]===pt?!1:(i.bindFramebuffer($,pt),u[$]=pt,!0)}function Q($){return $===i.FRAMEBUFFER&&($=i.DRAW_FRAMEBUFFER),u[$]||null}function ut($,pt){let ot=p,yt=!1;if($){ot=d.get(pt),ot===void 0&&(ot=[],d.set(pt,ot));let It=$.textures;if(ot.length!==It.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,Zt=It.length;Nt<Zt;Nt++)ot[Nt]=i.COLOR_ATTACHMENT0+Nt;ot.length=It.length,yt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,yt=!0);yt&&i.drawBuffers(ot)}function xt($){return v!==$?(i.useProgram($),v=$,!0):!1}let nt={[Rs]:i.FUNC_ADD,[_p]:i.FUNC_SUBTRACT,[Mp]:i.FUNC_REVERSE_SUBTRACT};nt[bp]=i.MIN,nt[Sp]=i.MAX;let lt={[wp]:i.ZERO,[Ap]:i.ONE,[Tp]:i.SRC_COLOR,[vf]:i.SRC_ALPHA,[Lp]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[Rp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[xf]:i.ONE_MINUS_SRC_ALPHA,[Pp]:i.ONE_MINUS_DST_COLOR,[Cp]:i.ONE_MINUS_DST_ALPHA,[Dp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Up]:i.CONSTANT_ALPHA,[Fp]:i.ONE_MINUS_CONSTANT_ALPHA};function Y($,pt,ot,yt,It,Nt,Zt,dt,Gt,Bt){if($===Es){m===!0&&(K(i.BLEND),m=!1);return}if(m===!1&&(V(i.BLEND),m=!0),$!==yp){if($!==g||Bt!==A){if((y!==Rs||w!==Rs)&&(i.blendEquation(i.FUNC_ADD),y=Rs,w=Rs),Bt)switch($){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pf:i.blendFunc(i.ONE,i.ONE);break;case mf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ee("WebGLState: Invalid blending: ",$);break}else switch($){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mf:ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gf:ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ee("WebGLState: Invalid blending: ",$);break}M=null,b=null,S=null,x=null,_.set(0,0,0),R=0,g=$,A=Bt}return}It=It||pt,Nt=Nt||ot,Zt=Zt||yt,(pt!==y||It!==w)&&(i.blendEquationSeparate(nt[pt],nt[It]),y=pt,w=It),(ot!==M||yt!==b||Nt!==S||Zt!==x)&&(i.blendFuncSeparate(lt[ot],lt[yt],lt[Nt],lt[Zt]),M=ot,b=yt,S=Nt,x=Zt),(dt.equals(_)===!1||Gt!==R)&&(i.blendColor(dt.r,dt.g,dt.b,Gt),_.copy(dt),R=Gt),g=$,A=!1}function st($,pt){$.side===un?K(i.CULL_FACE):V(i.CULL_FACE);let ot=$.side===nn;pt&&(ot=!ot),it(ot),$.blending===vr&&$.transparent===!1?Y(Es):Y($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let yt=$.stencilWrite;a.setTest(yt),yt&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Rt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function it($){P!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),P=$)}function at($){$!==gp?(V(i.CULL_FACE),$!==I&&($===df?i.cullFace(i.BACK):$===vp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=$}function ct($){$!==E&&(F&&i.lineWidth($),E=$)}function Rt($,pt,ot){$?(V(i.POLYGON_OFFSET_FILL),(C!==pt||D!==ot)&&(C=pt,D=ot,o.getReversed()&&(pt=-pt,ot=-ot),i.polygonOffset(pt,ot))):K(i.POLYGON_OFFSET_FILL)}function St($){$?V(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Ct($){$===void 0&&($=i.TEXTURE0+B-1),N!==$&&(i.activeTexture($),N=$)}function X($,pt,ot){ot===void 0&&(N===null?ot=i.TEXTURE0+B-1:ot=N);let yt=W[ot];yt===void 0&&(yt={type:void 0,texture:void 0},W[ot]=yt),(yt.type!==$||yt.texture!==pt)&&(N!==ot&&(i.activeTexture(ot),N=ot),i.bindTexture($,pt||j[$]),yt.type=$,yt.texture=pt)}function Ft(){let $=W[N];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function Qt(){try{i.compressedTexImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function wt(){try{i.texSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function Ut(){try{i.texSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function At(){try{i.compressedTexSubImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function Mt(){try{i.compressedTexSubImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function k(){try{i.texStorage2D(...arguments)}catch($){ee("WebGLState:",$)}}function U(){try{i.texStorage3D(...arguments)}catch($){ee("WebGLState:",$)}}function et(){try{i.texImage2D(...arguments)}catch($){ee("WebGLState:",$)}}function bt(){try{i.texImage3D(...arguments)}catch($){ee("WebGLState:",$)}}function vt($){return f[$]!==void 0?f[$]:i.getParameter($)}function Pt($,pt){f[$]!==pt&&(i.pixelStorei($,pt),f[$]=pt)}function Lt($){G.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),G.copy($))}function _t($){L.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),L.copy($))}function gt($,pt){let ot=c.get(pt);ot===void 0&&(ot=new WeakMap,c.set(pt,ot));let yt=ot.get($);yt===void 0&&(yt=i.getUniformBlockIndex(pt,$.name),i.uniformBlockBinding(pt,yt,yt),ot.set($,yt))}function Dt($,pt,ot){let It=c.get(pt).get($);l[It]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,ot),l[It]=ot)}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},N=null,W={},u={},l={},d=new WeakMap,p=[],v=null,m=!1,g=null,y=null,M=null,b=null,w=null,S=null,x=null,_=new Wt(0,0,0),R=0,A=!1,P=null,I=null,E=null,C=null,D=null,G.set(0,0,i.canvas.width,i.canvas.height),L.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:V,disable:K,bindFramebuffer:rt,getBoundFramebuffer:Q,drawBuffers:ut,useProgram:xt,setBlending:Y,setMaterial:st,setFlipSided:it,setCullFace:at,setLineWidth:ct,setPolygonOffset:Rt,setScissorTest:St,activeTexture:Ct,bindTexture:X,unbindTexture:Ft,compressedTexImage2D:Ot,compressedTexImage3D:Qt,texImage2D:et,texImage3D:bt,pixelStorei:Pt,getParameter:vt,updateUBOMapping:gt,uniformBlockBinding:Dt,texStorage2D:k,texStorage3D:U,texSubImage2D:wt,texSubImage3D:Ut,compressedTexSubImage2D:At,compressedTexSubImage3D:Mt,scissor:Lt,viewport:_t,reset:qt}}function f3(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,f=new Set,u,d=new WeakMap,p=new Set,v=new FinalizationRegistry(k=>p.delete(k)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,U){return m?new OffscreenCanvas(k,U):ho("canvas")}function y(k,U,et){let bt=1,vt=Mt(k);if((vt.width>et||vt.height>et)&&(bt=et/Math.max(vt.width,vt.height)),bt<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let Pt=Math.floor(bt*vt.width),Lt=Math.floor(bt*vt.height);u===void 0&&(u=g(Pt,Lt));let _t=U?g(Pt,Lt):u;return _t.width=Pt,_t.height=Lt,_t.getContext("2d").drawImage(k,0,0,Pt,Lt),Vt("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Pt+"x"+Lt+")."),_t}else return"data"in k&&Vt("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),k;return k}function M(k){return k.type===ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:k.generateMipmaps}function b(k){i.generateMipmap(k)}function w(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(k,U,et,bt,vt,Pt=!1){if(k!==null){if(i[k]!==void 0)return i[k];Vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let Lt;bt&&(Lt=t.get("EXT_texture_norm16"),Lt||Vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let _t=U;if(U===i.RED&&(et===i.FLOAT&&(_t=i.R32F),et===i.HALF_FLOAT&&(_t=i.R16F),et===i.UNSIGNED_BYTE&&(_t=i.R8),et===i.UNSIGNED_SHORT&&Lt&&(_t=Lt.R16_EXT),et===i.SHORT&&Lt&&(_t=Lt.R16_SNORM_EXT)),U===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.R8UI),et===i.UNSIGNED_SHORT&&(_t=i.R16UI),et===i.UNSIGNED_INT&&(_t=i.R32UI),et===i.BYTE&&(_t=i.R8I),et===i.SHORT&&(_t=i.R16I),et===i.INT&&(_t=i.R32I)),U===i.RG&&(et===i.FLOAT&&(_t=i.RG32F),et===i.HALF_FLOAT&&(_t=i.RG16F),et===i.UNSIGNED_BYTE&&(_t=i.RG8),et===i.UNSIGNED_SHORT&&Lt&&(_t=Lt.RG16_EXT),et===i.SHORT&&Lt&&(_t=Lt.RG16_SNORM_EXT)),U===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RG8UI),et===i.UNSIGNED_SHORT&&(_t=i.RG16UI),et===i.UNSIGNED_INT&&(_t=i.RG32UI),et===i.BYTE&&(_t=i.RG8I),et===i.SHORT&&(_t=i.RG16I),et===i.INT&&(_t=i.RG32I)),U===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),et===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),et===i.UNSIGNED_INT&&(_t=i.RGB32UI),et===i.BYTE&&(_t=i.RGB8I),et===i.SHORT&&(_t=i.RGB16I),et===i.INT&&(_t=i.RGB32I)),U===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),et===i.UNSIGNED_INT&&(_t=i.RGBA32UI),et===i.BYTE&&(_t=i.RGBA8I),et===i.SHORT&&(_t=i.RGBA16I),et===i.INT&&(_t=i.RGBA32I)),U===i.RGB&&(et===i.UNSIGNED_SHORT&&Lt&&(_t=Lt.RGB16_EXT),et===i.SHORT&&Lt&&(_t=Lt.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(_t=i.R11F_G11F_B10F)),U===i.RGBA){let gt=Pt?co:pe.getTransfer(vt);et===i.FLOAT&&(_t=i.RGBA32F),et===i.HALF_FLOAT&&(_t=i.RGBA16F),et===i.UNSIGNED_BYTE&&(_t=gt===we?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Lt&&(_t=Lt.RGBA16_EXT),et===i.SHORT&&Lt&&(_t=Lt.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function x(k,U){let et;return k?U===null||U===An||U===Cs?et=i.DEPTH24_STENCIL8:U===ln?et=i.DEPTH32F_STENCIL8:U===_r&&(et=i.DEPTH24_STENCIL8,Vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===An||U===Cs?et=i.DEPTH_COMPONENT24:U===ln?et=i.DEPTH_COMPONENT32F:U===_r&&(et=i.DEPTH_COMPONENT16),et}function _(k,U){return M(k)===!0||k.isFramebufferTexture&&k.minFilter!==Re&&k.minFilter!==Fe?Math.log2(Math.max(U.width,U.height))+1:k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?U.mipmaps.length:1}function R(k){let U=new WeakRef(k);n.get(k).__ref=U,p.add(U),v.register(k,U,U)}function A(k){let U=n.get(k).__ref;U!==void 0&&(p.delete(U),v.unregister(U))}function P(k){E(k.target)}function I(k){C(k.target)}function E(k){k.removeEventListener("dispose",P),A(k),B(k),k.isVideoTexture&&h.delete(k),k.isHTMLTexture&&f.delete(k)}function C(k){k.removeEventListener("dispose",I),A(k),H(k)}function D(){for(let k of p){let U=k.deref();U!==void 0&&(U.isRenderTarget===!0?C(U):E(U))}p.clear(),f.clear()}function B(k){let U=n.get(k);if(U.__webglInit===void 0)return;let et=k.source,bt=d.get(et);if(bt){let vt=bt[U.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&F(k),Object.keys(bt).length===0&&d.delete(et)}n.remove(k)}function F(k){let U=n.get(k);i.deleteTexture(U.__webglTexture);let et=k.source,bt=d.get(et);delete bt[U.__cacheKey],o.memory.textures--}function H(k){let U=n.get(k);U.__depthDisposeCallback&&U.__depthDisposeCallback();let et=k.depthTexture;if(et&&et.renderTarget===k&&E(et),k.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(U.__webglFramebuffer[vt]))for(let Pt=0;Pt<U.__webglFramebuffer[vt].length;Pt++)i.deleteFramebuffer(U.__webglFramebuffer[vt][Pt]);else i.deleteFramebuffer(U.__webglFramebuffer[vt]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[vt])}else{if(Array.isArray(U.__webglFramebuffer))for(let vt=0;vt<U.__webglFramebuffer.length;vt++)i.deleteFramebuffer(U.__webglFramebuffer[vt]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let vt=0;vt<U.__webglColorRenderbuffer.length;vt++)U.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[vt]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let bt=k.textures;for(let vt=0,Pt=bt.length;vt<Pt;vt++){let Lt=n.get(bt[vt]);Lt.__webglTexture&&(i.deleteTexture(Lt.__webglTexture),o.memory.textures--),n.remove(bt[vt])}n.remove(k)}let T=0;function N(){T=0}function W(){return T}function J(k){T=k}function q(){let k=T;return k>=s.maxTextures&&Vt("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,k}function G(k){let U=[];return U.push(k.wrapS),U.push(k.wrapT),U.push(k.wrapR||0),U.push(k.magFilter),U.push(k.minFilter),U.push(k.anisotropy),U.push(k.internalFormat),U.push(k.format),U.push(k.type),U.push(k.generateMipmaps),U.push(k.mipmapsAutoUpdate),U.push(k.premultiplyAlpha),U.push(k.flipY),U.push(k.unpackAlignment),U.push(k.colorSpace),U.join()}function L(k,U){let et=n.get(k);if(k.isVideoTexture&&Ut(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&et.__version!==k.version){let bt=k.image;if(bt===null)Vt("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)Vt("WebGLRenderer: Texture marked for update but image is incomplete");else{Y(et,k,U);return}}else k.isExternalTexture&&(et.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+U)}function O(k,U){let et=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&et.__version!==k.version){Y(et,k,U);return}else k.isExternalTexture&&(et.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+U)}function j(k,U){let et=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&et.__version!==k.version){Y(et,k,U);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+U)}function V(k,U){let et=n.get(k);if(k.version>0&&et.__version!==k.version){st(et,k,U);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+U)}let K={[gs]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[ro]:i.MIRRORED_REPEAT},rt={[Re]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[sc]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Q={[qp]:i.NEVER,[Ff]:i.ALWAYS,[Yp]:i.LESS,[Nf]:i.LEQUAL,[Zp]:i.EQUAL,[Uf]:i.GEQUAL,[Jp]:i.GREATER,[Kp]:i.NOTEQUAL};function ut(k,U){let et=U.magFilter,bt=U.minFilter;if(U.type===ln&&U.format!==di&&U.format!==xi&&t.has("OES_texture_float_linear")===!1&&((et!==Re||bt!==Re&&bt!==Xo)&&on("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=Re,bt=bt!==Re&&bt!==Fe&&U.mipmaps.length>0?Xo:Re),i.texParameteri(k,i.TEXTURE_WRAP_S,K[U.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,K[U.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,K[U.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,rt[et]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,rt[bt]),U.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Q[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Re||U.minFilter!==sc&&U.minFilter!==Ii||U.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let vt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,vt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,s.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function xt(k,U){let et=!1;k.__webglInit===void 0&&(k.__webglInit=!0,U.addEventListener("dispose",P),R(U));let bt=U.source,vt=d.get(bt);vt===void 0&&(vt={},d.set(bt,vt));let Pt=G(U);if(Pt!==k.__cacheKey){vt[Pt]===void 0&&(vt[Pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),vt[Pt].usedTimes++;let Lt=vt[k.__cacheKey];Lt!==void 0&&(vt[k.__cacheKey].usedTimes--,Lt.usedTimes===0&&F(U)),k.__cacheKey=Pt,k.__webglTexture=vt[Pt].texture}return et}function nt(k,U,et){return Math.floor(Math.floor(k/et)/U)}function lt(k,U,et,bt){let Pt=k.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,et,bt,U.data);else{Pt.sort((qt,$)=>qt.start-$.start);let Lt=0;for(let qt=1;qt<Pt.length;qt++){let $=Pt[Lt],pt=Pt[qt],ot=$.start+$.count,yt=nt(pt.start,U.width,4),It=nt($.start,U.width,4);pt.start<=ot+1&&yt===It&&nt(pt.start+pt.count-1,U.width,4)===yt?$.count=Math.max($.count,pt.start+pt.count-$.start):(++Lt,Pt[Lt]=pt)}Pt.length=Lt+1;let _t=e.getParameter(i.UNPACK_ROW_LENGTH),gt=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let qt=0,$=Pt.length;qt<$;qt++){let pt=Pt[qt],ot=Math.floor(pt.start/4),yt=Math.ceil(pt.count/4),It=ot%U.width,Nt=Math.floor(ot/U.width),Zt=yt,dt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,It,Nt,Zt,dt,et,bt,U.data)}k.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,_t),e.pixelStorei(i.UNPACK_SKIP_PIXELS,gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function Y(k,U,et){let bt=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(bt=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(bt=i.TEXTURE_3D);let vt=xt(k,U),Pt=U.source;e.bindTexture(bt,k.__webglTexture,i.TEXTURE0+et);let Lt=n.get(Pt);if(Pt.version!==Lt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&U.image instanceof ImageBitmap)===!1){let dt=pe.getPrimaries(pe.workingColorSpace),Gt=U.colorSpace===Li?null:pe.getPrimaries(U.colorSpace),Bt=U.colorSpace===Li||dt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment);let gt=y(U.image,!1,s.maxTextureSize);gt=At(U,gt);let Dt=r.convert(U.format,U.colorSpace),qt=r.convert(U.type),$=S(U.internalFormat,Dt,qt,U.normalized,U.colorSpace,U.isVideoTexture);ut(bt,U);let pt,ot=U.mipmaps,yt=U.isVideoTexture!==!0,It=Lt.__version===void 0||vt===!0,Nt=Pt.dataReady,Zt=_(U,gt);if(U.isDepthTexture)$=x(U.format===xi,U.type),It&&(yt?e.texStorage2D(i.TEXTURE_2D,1,$,gt.width,gt.height):e.texImage2D(i.TEXTURE_2D,0,$,gt.width,gt.height,0,Dt,qt,null));else if(U.isDataTexture)if(ot.length>0){yt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,$,ot[0].width,ot[0].height);for(let dt=0,Gt=ot.length;dt<Gt;dt++)pt=ot[dt],yt?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,pt.width,pt.height,Dt,qt,pt.data):e.texImage2D(i.TEXTURE_2D,dt,$,pt.width,pt.height,0,Dt,qt,pt.data);U.generateMipmaps=!1}else yt?(It&&e.texStorage2D(i.TEXTURE_2D,Zt,$,gt.width,gt.height),Nt&&lt(U,gt,Dt,qt)):e.texImage2D(i.TEXTURE_2D,0,$,gt.width,gt.height,0,Dt,qt,gt.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){yt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,$,ot[0].width,ot[0].height,gt.depth);for(let dt=0,Gt=ot.length;dt<Gt;dt++)if(pt=ot[dt],U.format!==cn)if(Dt!==null)if(yt){if(Nt)if(U.layerUpdates.size>0){let Bt=zf(pt.width,pt.height,U.format,U.type);for(let Et of U.layerUpdates){let te=pt.data.subarray(Et*Bt/pt.data.BYTES_PER_ELEMENT,(Et+1)*Bt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,Et,pt.width,pt.height,1,Dt,te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,pt.width,pt.height,gt.depth,Dt,pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,dt,$,pt.width,pt.height,gt.depth,0,pt.data,0,0);else Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,dt,0,0,0,pt.width,pt.height,gt.depth,Dt,qt,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,dt,$,pt.width,pt.height,gt.depth,0,Dt,qt,pt.data);U.layerUpdates.size>0&&U.clearLayerUpdates()}else{yt&&It&&e.texStorage2D(i.TEXTURE_2D,Zt,$,ot[0].width,ot[0].height);for(let dt=0,Gt=ot.length;dt<Gt;dt++)pt=ot[dt],U.format!==cn?Dt!==null?yt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,dt,0,0,pt.width,pt.height,Dt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,dt,$,pt.width,pt.height,0,pt.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,pt.width,pt.height,Dt,qt,pt.data):e.texImage2D(i.TEXTURE_2D,dt,$,pt.width,pt.height,0,Dt,qt,pt.data)}else if(U.isDataArrayTexture)if(yt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,$,gt.width,gt.height,gt.depth),Nt)if(U.layerUpdates.size>0){let dt=zf(gt.width,gt.height,U.format,U.type);for(let Gt of U.layerUpdates){let Bt=gt.data.subarray(Gt*dt/gt.data.BYTES_PER_ELEMENT,(Gt+1)*dt/gt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,gt.width,gt.height,1,Dt,qt,Bt)}U.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,gt.width,gt.height,gt.depth,Dt,qt,gt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,$,gt.width,gt.height,gt.depth,0,Dt,qt,gt.data);else if(U.isData3DTexture)yt?(It&&e.texStorage3D(i.TEXTURE_3D,Zt,$,gt.width,gt.height,gt.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,gt.width,gt.height,gt.depth,Dt,qt,gt.data)):e.texImage3D(i.TEXTURE_3D,0,$,gt.width,gt.height,gt.depth,0,Dt,qt,gt.data);else if(U.isFramebufferTexture){if(It)if(yt)e.texStorage2D(i.TEXTURE_2D,Zt,$,gt.width,gt.height);else{let dt=gt.width,Gt=gt.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(i.TEXTURE_2D,Bt,$,dt,Gt,0,Dt,qt,null),dt>>=1,Gt>>=1}}else if(U.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let dt=i.canvas;if(dt.getAttribute("content")!=="drawable"&&dt.setAttribute("content","drawable"),gt.hasAttribute("drawable")||gt.setAttribute("drawable",""),gt.parentNode!==dt){dt.appendChild(gt),f.add(U),dt.onpaint=te=>{let ue=te.changedElements;for(let he of f)ue.includes(he.image)&&(he.needsUpdate=!0)},dt.requestPaint();return}let Gt;try{Gt=dt.getElementImageDefaultSize(gt)}catch(te){if(te.name!=="InvalidStateError")throw te;dt.requestPaint();return}let Bt=Math.ceil(Gt.width),Et=Math.ceil(Gt.height);if(Bt===0||Et===0)return;(It||k.__width!==Bt||k.__height!==Et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Bt,Et,0,i.RGBA,i.UNSIGNED_BYTE,null),k.__width=Bt,k.__height=Et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,gt,{width:Bt,height:Et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(yt&&It){let dt=Mt(ot[0]);e.texStorage2D(i.TEXTURE_2D,Zt,$,dt.width,dt.height)}for(let dt=0,Gt=ot.length;dt<Gt;dt++)pt=ot[dt],yt?Nt&&e.texSubImage2D(i.TEXTURE_2D,dt,0,0,Dt,qt,pt):e.texImage2D(i.TEXTURE_2D,dt,$,Dt,qt,pt);U.generateMipmaps=!1}else if(yt){if(It){let dt=Mt(gt);e.texStorage2D(i.TEXTURE_2D,Zt,$,dt.width,dt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,qt,gt)}else e.texImage2D(i.TEXTURE_2D,0,$,Dt,qt,gt);M(U)&&U.mipmapsAutoUpdate===!0&&b(bt),Lt.__version=Pt.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function st(k,U,et){if(U.image.length!==6)return;let bt=xt(k,U),vt=U.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+et);let Pt=n.get(vt);if(vt.version!==Pt.__version||bt===!0){e.activeTexture(i.TEXTURE0+et);let Lt=pe.getPrimaries(pe.workingColorSpace),_t=U.colorSpace===Li?null:pe.getPrimaries(U.colorSpace),gt=U.colorSpace===Li||Lt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Dt=U.isCompressedTexture||U.image[0].isCompressedTexture,qt=U.image[0]&&U.image[0].isDataTexture,$=[];for(let Et=0;Et<6;Et++)!Dt&&!qt?$[Et]=y(U.image[Et],!0,s.maxCubemapSize):$[Et]=qt?U.image[Et].image:U.image[Et],$[Et]=At(U,$[Et]);let pt=$[0],ot=r.convert(U.format,U.colorSpace),yt=r.convert(U.type),It=S(U.internalFormat,ot,yt,U.normalized,U.colorSpace),Nt=U.isVideoTexture!==!0,Zt=Pt.__version===void 0||bt===!0,dt=vt.dataReady,Gt=_(U,pt);ut(i.TEXTURE_CUBE_MAP,U);let Bt;if(U.isDepthTexture){if(It=x(U.format===xi,U.type),Zt)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,pt.width,pt.height);else for(let Et=0;Et<6;Et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,It,pt.width,pt.height,0,ot,yt,null)}else if(Dt){Nt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,It,pt.width,pt.height);for(let Et=0;Et<6;Et++){Bt=$[Et].mipmaps;for(let te=0;te<Bt.length;te++){let ue=Bt[te];U.format!==cn?ot!==null?Nt?dt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,ue.width,ue.height,ot,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,It,ue.width,ue.height,0,ue.data):Vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,0,0,ue.width,ue.height,ot,yt,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te,It,ue.width,ue.height,0,ot,yt,ue.data)}}}else{if(Bt=U.mipmaps,Nt&&Zt){Bt.length>0&&Gt++;let Et=Mt($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,It,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(qt){Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,$[Et].width,$[Et].height,ot,yt,$[Et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,It,$[Et].width,$[Et].height,0,ot,yt,$[Et].data);for(let te=0;te<Bt.length;te++){let he=Bt[te].image[Et].image;Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,he.width,he.height,ot,yt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,It,he.width,he.height,0,ot,yt,he.data)}}else{Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ot,yt,$[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,It,ot,yt,$[Et]);for(let te=0;te<Bt.length;te++){let ue=Bt[te];Nt?dt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,0,0,ot,yt,ue.image[Et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,te+1,It,ot,yt,ue.image[Et])}}}M(U)&&U.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),Pt.__version=vt.version,U.onUpdate&&U.onUpdate(U)}k.__version=U.version}function it(k,U,et,bt,vt,Pt){let Lt=r.convert(et.format,et.colorSpace),_t=r.convert(et.type),gt=S(et.internalFormat,Lt,_t,et.normalized,et.colorSpace),Dt=n.get(U),qt=n.get(et);if(qt.__renderTarget=U,!Dt.__hasExternalTextures){let $=Math.max(1,U.width>>Pt),pt=Math.max(1,U.height>>Pt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Pt,gt,$,pt,U.depth,0,Lt,_t,null):e.texImage2D(vt,Pt,gt,$,pt,0,Lt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),wt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,bt,vt,qt.__webglTexture,0,Qt(U)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,bt,vt,qt.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(k,U,et){if(i.bindRenderbuffer(i.RENDERBUFFER,k),U.depthBuffer){let bt=U.depthTexture,vt=bt&&bt.isDepthTexture?bt.type:null,Pt=x(U.stencilBuffer,vt),Lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;wt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(U),Pt,U.width,U.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(U),Pt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,k)}else{let bt=U.textures;for(let vt=0;vt<bt.length;vt++){let Pt=bt[vt],Lt=r.convert(Pt.format,Pt.colorSpace),_t=r.convert(Pt.type),gt=S(Pt.internalFormat,Lt,_t,Pt.normalized,Pt.colorSpace);wt(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(U),gt,U.width,U.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(U),gt,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,gt,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(k,U,et){let bt=U.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(U.depthTexture);vt.__renderTarget=U;let Pt=bt?U.depthTexture.image[0]:U.depthTexture.image;(!vt.__webglTexture||Pt.width!==U.width||Pt.height!==U.height)&&(Pt.width=U.width,Pt.height=U.height,U.depthTexture.needsUpdate=!0),bt?V(U.depthTexture,0):L(U.depthTexture,0);let Lt=vt.__webglTexture,_t=Qt(U),gt=bt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Dt=U.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(U.depthTexture.format===di)wt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,gt,Lt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,gt,Lt,0);else if(U.depthTexture.format===xi)wt(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,gt,Lt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,gt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(k){let U=n.get(k),et=k.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==k.depthTexture){let bt=k.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),bt){let vt=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,bt.removeEventListener("dispose",vt)};bt.addEventListener("dispose",vt),U.__depthDisposeCallback=vt}U.__boundDepthTexture=bt}if(k.depthTexture&&!U.__autoAllocateDepthBuffer)if(et)for(let bt=0;bt<6;bt++)ct(U.__webglFramebuffer[bt],k,bt);else k.texture.mipmaps.length>0?ct(U.__webglFramebuffer[0],k,0):ct(U.__webglFramebuffer,k,0);else if(et){U.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[bt]),U.__webglDepthbuffer[bt]===void 0)U.__webglDepthbuffer[bt]=i.createRenderbuffer(),at(U.__webglDepthbuffer[bt],k,!1);else{let vt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=U.__webglDepthbuffer[bt];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Pt)}}else if(k.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),at(U.__webglDepthbuffer,k,!1);else{let vt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function St(k,U,et){let bt=n.get(k);U!==void 0&&it(bt.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&Rt(k)}function Ct(k){let U=k.texture,et=n.get(k),bt=n.get(U);k.addEventListener("dispose",I),R(k);let vt=k.textures,Pt=k.isWebGLCubeRenderTarget===!0,Lt=vt.length>1;if(Lt||(bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture()),bt.__version=U.version,o.memory.textures++),Pt){et.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(U.mipmaps.length>0){et.__webglFramebuffer[_t]=[];for(let gt=0;gt<U.mipmaps.length;gt++)et.__webglFramebuffer[_t][gt]=i.createFramebuffer()}else et.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(U.mipmaps.length>0){et.__webglFramebuffer=[];for(let _t=0;_t<U.mipmaps.length;_t++)et.__webglFramebuffer[_t]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let _t=0,gt=vt.length;_t<gt;_t++){let Dt=n.get(vt[_t]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&wt(k)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let _t=0;_t<vt.length;_t++){let gt=vt[_t];et.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[_t]);let Dt=r.convert(gt.format,gt.colorSpace),qt=r.convert(gt.type),$=S(gt.internalFormat,Dt,qt,gt.normalized,gt.colorSpace,k.isXRRenderTarget===!0),pt=Qt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,$,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,et.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),at(et.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,bt.__webglTexture),ut(i.TEXTURE_CUBE_MAP,U);for(let _t=0;_t<6;_t++)if(U.mipmaps.length>0)for(let gt=0;gt<U.mipmaps.length;gt++)it(et.__webglFramebuffer[_t][gt],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,gt);else it(et.__webglFramebuffer[_t],k,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);M(U)?b(i.TEXTURE_CUBE_MAP):U.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}else if(Lt){for(let _t=0,gt=vt.length;_t<gt;_t++){let Dt=vt[_t],qt=n.get(Dt),$=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&($=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture($,qt.__webglTexture),ut($,Dt),it(et.__webglFramebuffer,k,Dt,i.COLOR_ATTACHMENT0+_t,$,0),M(Dt)&&b($)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(_t=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,bt.__webglTexture),ut(_t,U),U.mipmaps.length>0)for(let gt=0;gt<U.mipmaps.length;gt++)it(et.__webglFramebuffer[gt],k,U,i.COLOR_ATTACHMENT0,_t,gt);else it(et.__webglFramebuffer,k,U,i.COLOR_ATTACHMENT0,_t,0);M(U)?b(_t):U.mipmaps.length>0&&i.texParameteri(_t,i.TEXTURE_MAX_LEVEL,U.mipmaps.length-1),e.unbindTexture()}k.depthBuffer&&Rt(k)}function X(k){let U=k.textures;for(let et=0,bt=U.length;et<bt;et++){let vt=U[et];if(M(vt)&&vt.mipmapsAutoUpdate===!0){let Pt=w(k),Lt=n.get(vt).__webglTexture;e.bindTexture(Pt,Lt),b(Pt),e.unbindTexture()}}}let Ft=[];function Ot(k){if(k.samples>0){if(wt(k)===!1){let U=k.textures,et=k.width,bt=k.height,vt=i.COLOR_BUFFER_BIT,Pt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(k),_t=U.length>1;if(_t)for(let Dt=0;Dt<U.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<U.length;Dt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let qt=n.get(U[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,qt,0)}i.blitFramebuffer(0,0,et,bt,0,0,et,bt,vt,i.NEAREST),l===!0&&(Ft.length=0,Ft.push(i.COLOR_ATTACHMENT0+Dt),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&Ft.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let Dt=0;Dt<U.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);let qt=n.get(U[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&l){let U=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Qt(k){return Math.min(s.maxSamples,k.samples)}function wt(k){let U=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function Ut(k){let U=o.render.frame;h.get(k)!==U&&(h.set(k,U),k.update())}function At(k,U){let et=k.colorSpace,bt=k.format,vt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||et!==lo&&et!==Li&&(pe.getTransfer(et)===we?(bt!==cn||vt!==fn)&&Vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ee("WebGLTextures: Unsupported texture color space:",et)),U}function Mt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=N,this.getTextureUnits=W,this.setTextureUnits=J,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=St,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=wt,this.dispose=D}function wx(i,t){function e(n,s=Li){let r,o=pe.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===oc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===If)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ef)return i.BYTE;if(n===Rf)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===rc)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===Qn)return i.HALF_FLOAT;if(n===Pf)return i.ALPHA;if(n===Lf)return i.RGB;if(n===cn)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===lc)return i.RED;if(n===qo)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===cc)return i.RG_INTEGER;if(n===hc)return i.RGBA_INTEGER;if(n===Yo||n===Zo||n===Jo||n===Ko)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uc||n===fc||n===dc||n===pc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mc||n===gc||n===vc||n===xc||n===yc||n===$o||n===_c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mc||n===gc)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xc)return r.COMPRESSED_R11_EAC;if(n===yc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$o)return r.COMPRESSED_RG11_EAC;if(n===_c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Mc||n===bc||n===Sc||n===wc||n===Ac||n===Tc||n===Ec||n===Rc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc||n===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ac)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Uc||n===Fc||n===Oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Uc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bc||n===zc||n===jo||n===kc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var d3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Mm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new $e({vertexShader:d3,fragmentShader:p3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new Ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bm=class extends Un{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Mm,g={},y=e.getContextAttributes(),M=null,b=null,w=[],S=[],x=new Tt,_=null,R=null,A=new Oe;A.viewport=new ve;let P=new Oe;P.viewport=new ve;let I=[A,P],E=new $l,C=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let L=w[G];return L===void 0&&(L=new nr,w[G]=L),L.getTargetRaySpace()},this.getControllerGrip=function(G){let L=w[G];return L===void 0&&(L=new nr,w[G]=L),L.getGripSpace()},this.getHand=function(G){let L=w[G];return L===void 0&&(L=new nr,w[G]=L),L.getHandSpace()};function B(G){let L=S.indexOf(G.inputSource);if(L===-1)return;let O=w[L];O!==void 0&&(O.update(G.inputSource,G.frame,c||o),O.dispatchEvent({type:G.type,data:G.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let G=0;G<w.length;G++){let L=S[G];L!==null&&(S[G]=null,w[G].disconnect(L))}C=null,D=null,m.reset();for(let G in g)delete g[G];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,b=null,q.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(x.width,x.height,!1),R!==null){let G=R.camera;G.fov=R.fov,G.zoom=R.zoom,G.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&Vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let O=null,j=null,V=null;y.depth&&(V=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=y.stencil?xi:di,j=y.stencil?Cs:An);let K={colorFormat:e.RGBA8,depthFormat:V,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(K),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new Ze(u.textureWidth,u.textureHeight,{format:cn,type:fn,depthTexture:new Kn(u.textureWidth,u.textureHeight,j,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let O={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Ze(d.framebufferWidth,d.framebufferHeight,{format:cn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),q.setContext(s),q.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(G){for(let L=0;L<G.removed.length;L++){let O=G.removed[L],j=S.indexOf(O);j>=0&&(S[j]=null,w[j].disconnect(O))}for(let L=0;L<G.added.length;L++){let O=G.added[L],j=S.indexOf(O);if(j===-1){for(let K=0;K<w.length;K++)if(K>=S.length){S.push(O),j=K;break}else if(S[K]===null){S[K]=O,j=K;break}if(j===-1)break}let V=w[j];V&&V.connect(O)}}function T(G,L){L===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(L.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let L=G.near,O=G.far;m.texture!==null&&(m.depthNear>0&&(L=m.depthNear),m.depthFar>0&&(O=m.depthFar)),E.near=P.near=A.near=L,E.far=P.far=A.far=O,(C!==E.near||D!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,D=E.far),E.layers.mask=G.layers.mask|6,A.layers.mask=E.layers.mask&-5,P.layers.mask=E.layers.mask&-3;let j=G.parent,V=E.cameras;T(E,j);for(let K=0;K<V.length;K++)T(V[K],j);E.projectionMatrix.copy(A.projectionMatrix),E.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&G.isPerspectiveCamera&&(R={camera:G,fov:G.fov,zoom:G.zoom}),N(G,E,j)};function N(G,L,O){O===null?G.matrix.copy(L.matrixWorld):(G.matrix.copy(O.matrixWorld),G.matrix.invert(),G.matrix.multiply(L.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(L.projectionMatrix),G.projectionMatrixInverse.copy(L.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=js*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(G){return g[G]};let W=null;function J(G,L){if(h=L.getViewerPose(c||o),p=L,h!==null){let O=h.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let j=!1;O.length!==E.cameras.length&&(E.cameras.length=0,j=!0);for(let Q=0;Q<O.length;Q++){let ut=O[Q],xt=null;if(d!==null)xt=d.getViewport(ut);else{let lt=f.getViewSubImage(u,ut);xt=lt.viewport,Q===0&&(t.setRenderTargetTextures(b,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(b))}let nt=I[Q];nt===void 0&&(nt=new Oe,nt.layers.enable(Q),nt.viewport=new ve,I[Q]=nt),nt.matrix.fromArray(ut.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(ut.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(xt.x,xt.y,xt.width,xt.height),Q===0&&(E.matrix.copy(nt.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),j===!0&&E.cameras.push(nt)}let V=s.enabledFeatures;if(V&&V.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Q=f.getDepthInformation(O[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(V&&V.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let Q=0;Q<O.length;Q++){let ut=O[Q].camera;if(ut){let xt=g[ut];xt||(xt=new Mo,g[ut]=xt);let nt=f.getCameraImage(ut);xt.sourceTexture=nt}}}}for(let O=0;O<w.length;O++){let j=S[O],V=w[O];j!==null&&V!==void 0&&V.update(j,L,c||o)}W&&W(G,L),L.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:L}),p=null}let q=new px;q.setAnimationLoop(J),this.setAnimationLoop=function(G){W=G},this.dispose=function(){}}},m3=new ie,Ax=new le;Ax.set(-1,0,0,0,1,0,0,0,1);function g3(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,nm(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),f(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&d(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===nn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===nn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),M=y.envMap,b=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(m3.makeRotationFromEuler(b)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Ax),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function v3(i,t,e,n){let s={},r={};function o(y,M){let b=M.program;n.uniformBlockBinding(y,b,s[y.id])}function a(y,M){let b=s[y.id];b===void 0&&(p(y),b=l(y),s[y.id]=b,y.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function l(y){let M=i.createBuffer(),b=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],b=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=b.length;S<x;S++){let _=b[S];if(Array.isArray(_))for(let R=0,A=_.length;R<A;R++)h(_[R],S,R,w);else h(_,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,b,w){if(u(y,M,b,w)===!0){let S=y.__offset,x=y.value;if(Array.isArray(x)){let _=0;for(let R=0;R<x.length;R++){let A=x[R],P=v(A,!0);f(A,y.__data,_),_+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,M,b){typeof y=="number"||typeof y=="boolean"?M[b]=y:y.isMatrix3?(M[b]=y.elements[0],M[b+1]=y.elements[1],M[b+2]=y.elements[2],M[b+3]=0,M[b+4]=y.elements[3],M[b+5]=y.elements[4],M[b+6]=y.elements[5],M[b+7]=0,M[b+8]=y.elements[6],M[b+9]=y.elements[7],M[b+10]=y.elements[8],M[b+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-b),b):y.toArray(M,b)}function u(y,M,b,w){let S=y.value,x=M+"_"+b;if(Array.isArray(S)){w[x]===void 0&&(w[x]=[]);let _=w[x],R=!1;for(let A=0;A<S.length;A++)d(S[A],_,A)===!0&&(R=!0);return R}return d(S,w,x)}function d(y,M,b){if(M[b]===void 0)return typeof y=="number"||typeof y=="boolean"?M[b]=y:ArrayBuffer.isView(y)?M[b]=y.slice():M[b]=y.clone(),!0;{let w=M[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return M[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let M=y.uniforms,b=0,w=16;for(let x=0,_=M.length;x<_;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let A=0,P=R.length;A<P;A++){let I=R[A],E=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(M[x])||Array.isArray(I.value),D=b;for(let F=0,H=E.length;F<H;F++){let T=E[F],N=v(T,C),W=b%w,J=W%N.boundary,q=W+J;b+=J,q!==0&&w-q<N.storage&&(b+=w-q),F===0&&(D=b),b+=N.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((b-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}let S=b%w;return S>0&&(b+=w-S),y.__size=b,y.__cache={},this}function v(y,M){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?Vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):Vt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var x3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function y3(){return Di===null&&(Di=new an(x3,16,16,ts,Qn),Di.name="DFG_LUT",Di.minFilter=Fe,Di.magFilter=Fe,Di.wrapS=Sn,Di.wrapT=Sn,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var Yc=class{constructor(t={}){let{canvas:e=$p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=d,m=new Set([hc,cc,qo]),g=new Set([fn,An,_r,Cs,oc,ac]),y=new Uint32Array(4),M=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,x=[],_=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,P=!1,I=null,E=null,C=null,D=null;this._outputColorSpace=rn;let B=0,F=0,H=null,T=-1,N=null,W=new ve,J=new ve,q=null,G=new Wt(0),L=0,O=e.width,j=e.height,V=1,K=null,rt=null,Q=new ve(0,0,O,j),ut=new ve(0,0,O,j),xt=!1,nt=new Fn,lt=new xo,Y=!1,st=!1,it=new ie,at=new Z,ct=new ve,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},St=!1;function Ct(){return H===null?V:1}let X=n;function Ft(z,tt){return e.getContext(z,tt)}let Ot,Qt,wt,Ut,At,Mt,k,U,et,bt,vt,Pt,Lt,_t,gt,Dt,qt,$,pt,ot,yt,It,Nt;try{let z={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),X===null){let tt="webgl2";if(X=Ft(tt,z),X===null)throw Ft(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(z){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),ee("WebGLRenderer: "+z.message),z}function Zt(){Ot=new Pw(X),Ot.init(),yt=new wx(X,Ot),Qt=new _w(X,Ot,t,yt),wt=new u3(X,Ot),Qt.reversedDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),E=X.createFramebuffer(),C=X.createFramebuffer(),D=X.createFramebuffer(),Ut=new Nw(X),At=new $2,Mt=new f3(X,Ot,wt,At,Qt,yt,Ut),k=new Iw(A),U=new DM(X),It=new xw(X,U),et=new Lw(X,U,Ut,It),bt=new Fw(X,et,U,It,Ut),$=new Uw(X,Qt,Mt),gt=new Mw(At),vt=new K2(A,k,Ot,Qt,It,gt),Pt=new g3(A,At),Lt=new Q2,_t=new r3(Ot),qt=new vw(A,k,wt,bt,p,l),Dt=new h3(A,bt,Qt),Nt=new v3(X,Ut,Qt,wt),pt=new yw(X,Ot,Ut),ot=new Dw(X,Ot,Ut),Ut.programs=vt.programs,A.capabilities=Qt,A.extensions=Ot,A.properties=At,A.renderLists=Lt,A.shadowMap=Dt,A.state=wt,A.info=Ut}v!==fn&&(R=new Bw(v,e.width,e.height,a,s,r));let dt=new bm(A,X);this.xr=dt,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let z=Ot.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Ot.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(z){z===void 0||z===V||(V=z,this.setSize(O,j,!1))},this.getSize=function(z){return z.set(O,j)},this.setSize=function(z,tt,mt=!0){if(dt.isPresenting){Vt("WebGLRenderer: Can't change size while VR device is presenting.");return}O=z,j=tt,e.width=Math.floor(z*V),e.height=Math.floor(tt*V),mt===!0&&(e.style.width=z+"px",e.style.height=tt+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.getDrawingBufferSize=function(z){return z.set(O*V,j*V).floor()},this.setDrawingBufferSize=function(z,tt,mt){O=z,j=tt,V=mt,e.width=Math.floor(z*mt),e.height=Math.floor(tt*mt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,z,tt)},this.setEffects=function(z){if(v===fn){ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(z){for(let tt=0;tt<z.length;tt++)if(z[tt].isOutputPass===!0){Vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(z||[])},this.getCurrentViewport=function(z){return z.copy(W)},this.getViewport=function(z){return z.copy(Q)},this.setViewport=function(z,tt,mt,ht){z.isVector4?Q.set(z.x,z.y,z.z,z.w):Q.set(z,tt,mt,ht),wt.viewport(W.copy(Q).multiplyScalar(Ct()).round())},this.getScissor=function(z){return z.copy(ut)},this.setScissor=function(z,tt,mt,ht){z.isVector4?ut.set(z.x,z.y,z.z,z.w):ut.set(z,tt,mt,ht),wt.scissor(J.copy(ut).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(z){wt.setScissorTest(xt=z)},this.setOpaqueSort=function(z){K=z},this.setTransparentSort=function(z){rt=z},this.getClearColor=function(z){return z.copy(qt.getClearColor())},this.setClearColor=function(){qt.setClearColor(...arguments)},this.getClearAlpha=function(){return qt.getClearAlpha()},this.setClearAlpha=function(){qt.setClearAlpha(...arguments)},this.clear=function(z=!0,tt=!0,mt=!0){let ht=0;if(z){let ft=!1;if(H!==null){let zt=H.texture.format;ft=m.has(zt)}if(ft){let zt=H.texture.type,Kt=g.has(zt),kt=qt.getClearColor(),Xt=qt.getClearAlpha(),se=kt.r,ae=kt.g,ge=kt.b;Kt?(y[0]=se,y[1]=ae,y[2]=ge,y[3]=Xt,X.clearBufferuiv(X.COLOR,0,y)):(M[0]=se,M[1]=ae,M[2]=ge,M[3]=Xt,X.clearBufferiv(X.COLOR,0,M))}else ht|=X.COLOR_BUFFER_BIT}tt&&(ht|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ht|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&X.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(z){z.setRenderer(this),I=z},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),R!==null&&R.dispose(),qt.dispose(),Lt.dispose(),_t.dispose(),Mt.dispose(),At.dispose(),k.dispose(),bt.dispose(),et.dispose(),It.dispose(),Nt.dispose(),vt.dispose(),dt.dispose(),dt.removeEventListener("sessionstart",Ds),dt.removeEventListener("sessionend",sn),dn.stop()};function Gt(z){z.preventDefault(),uo("WebGLRenderer: Context Lost."),P=!0}function Bt(){uo("WebGLRenderer: Context Restored."),P=!1;let z=Ut.autoReset,tt=Dt.enabled,mt=Dt.autoUpdate,ht=Dt.needsUpdate,ft=Dt.type;Zt(),Ut.autoReset=z,Dt.enabled=tt,Dt.autoUpdate=mt,Dt.needsUpdate=ht,Dt.type=ft}function Et(z){ee("WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function te(z){let tt=z.target;tt.removeEventListener("dispose",te),ue(tt)}function ue(z){he(z),At.remove(z)}function he(z){let tt=At.get(z).programs;tt!==void 0&&(tt.forEach(function(mt){vt.releaseProgram(mt)}),(z.isShaderMaterial||z.isNodeMaterial)&&vt.releaseShaderCache(z))}this.renderBufferDirect=function(z,tt,mt,ht,ft,zt){tt===null&&(tt=Rt);let Kt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,kt=as(z,tt,mt,ht,ft);wt.setMaterial(ht,Kt);let Xt=mt.index,se=1;if(ht.wireframe===!0){if(Xt=et.getWireframeAttribute(mt),Xt===void 0)return;se=2}let ae=mt.drawRange,ge=mt.attributes.position,ne=ae.start*se,de=(ae.start+ae.count)*se;zt!==null&&(ne=Math.max(ne,zt.start*se),de=Math.min(de,(zt.start+zt.count)*se)),Xt!==null?(ne=Math.max(ne,0),de=Math.min(de,Xt.count)):ge!=null&&(ne=Math.max(ne,0),de=Math.min(de,ge.count));let ze=de-ne;if(ze<0||ze===1/0)return;It.setup(ft,ht,kt,mt,Xt);let De,Pe=pt;if(Xt!==null&&(De=U.get(Xt),Pe=ot,Pe.setIndex(De)),ft.isMesh)ht.wireframe===!0?(wt.setLineWidth(ht.wireframeLinewidth*Ct()),Pe.setMode(X.LINES)):Pe.setMode(X.TRIANGLES);else if(ft.isLine){let pn=ht.linewidth;pn===void 0&&(pn=1),wt.setLineWidth(pn*Ct()),ft.isLineSegments?Pe.setMode(X.LINES):ft.isLineLoop?Pe.setMode(X.LINE_LOOP):Pe.setMode(X.LINE_STRIP)}else ft.isPoints?Pe.setMode(X.POINTS):ft.isSprite&&Pe.setMode(X.TRIANGLES);if(ft.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))Pe.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let pn=ft._multiDrawStarts,$t=ft._multiDrawCounts,Mn=ft._multiDrawCount,Se=Xt?U.get(Xt).bytesPerElement:1,Os=At.get(ht).currentProgram.getUniforms();for(let mn=0;mn<Mn;mn++)Os.setValue(X,"_gl_DrawID",mn),Pe.render(pn[mn]/Se,$t[mn])}else if(ft.isInstancedMesh)Pe.renderInstances(ne,ze,ft.count);else if(mt.isInstancedBufferGeometry){let pn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,$t=Math.min(mt.instanceCount,pn);Pe.renderInstances(ne,ze,$t)}else Pe.render(ne,ze)};function _e(z,tt,mt,ht){I!==null&&z.isNodeMaterial&&I.setObject(ht,z),Y===!0&&gt.setState(z,mt,!1),z.transparent===!0&&z.side===un&&z.forceSinglePass===!1?(z.side=nn,z.needsUpdate=!0,os(z,tt,ht),z.side=Qi,z.needsUpdate=!0,os(z,tt,ht),z.side=un):os(z,tt,ht)}this.compile=function(z,tt,mt=null){mt===null&&(mt=z),I!==null&&I.renderStart(z,tt,mt),S=_t.get(mt),S.init(tt),_.push(S),mt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(S.pushLight(ft),ft.castShadow&&S.pushShadow(ft))}),z!==mt&&z.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(S.pushLight(ft),ft.castShadow&&S.pushShadow(ft))}),S.setupLights(),I!==null&&I.updateLights(S.state.lightsArray),st=this.localClippingEnabled,Y=gt.init(this.clippingPlanes,st),Y===!0&&gt.setGlobalState(this.clippingPlanes,tt),I!==null&&Dt.render(S.state.shadowsArray,mt,tt);let ht=new Set;return z.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let zt=ft.material;if(zt)if(Array.isArray(zt))for(let Kt=0;Kt<zt.length;Kt++){let kt=zt[Kt];_e(kt,mt,tt,ft),ht.add(kt)}else _e(zt,mt,tt,ft),ht.add(zt)}),S=_.pop(),I!==null&&I.renderEnd(),ht},this.compileAsync=function(z,tt,mt=null){let ht=this.compile(z,tt,mt);return new Promise(ft=>{function zt(){if(ht.forEach(function(Kt){let Xt=At.get(Kt).currentProgram;(Xt===void 0||Xt.isReady())&&ht.delete(Kt)}),ht.size===0){ft(z);return}setTimeout(zt,10)}Ot.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let xe=null;function Ne(z){xe&&xe(z)}function Ds(){dn.stop()}function sn(){dn.start()}let dn=new px;dn.setAnimationLoop(Ne),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(z){xe=z,dt.setAnimationLoop(z),z===null?dn.stop():dn.start()},dt.addEventListener("sessionstart",Ds),dt.addEventListener("sessionend",sn),this.render=function(z,tt){if(tt!==void 0&&tt.isCamera!==!0){ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(z,tt);let mt=dt.enabled===!0&&dt.isPresenting===!0,ht=R!==null&&(H===null||mt)&&R.begin(A,H);if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),dt.enabled===!0&&dt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(dt.cameraAutoUpdate===!0&&dt.updateCamera(tt),tt=dt.getCamera()),z.isScene===!0&&z.onBeforeRender(A,z,tt,H),S=_t.get(z,_.length),S.init(tt),S.state.textureUnits=Mt.getTextureUnits(),_.push(S),it.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?lt.setFromArrayCamera(tt):nt.setFromProjectionMatrix(it,Nn,tt.reversedDepth),st=this.localClippingEnabled,Y=gt.init(this.clippingPlanes,st),w=Lt.get(z,x.length),w.init(),x.push(w),this.info.render.frame++,dt.enabled===!0&&dt.isPresenting===!0){let Kt=A.xr.getDepthSensingMesh();Kt!==null&&Ns(Kt,tt,-1/0,A.sortObjects)}Ns(z,tt,0,A.sortObjects),w.finish(),I!==null&&I.updateLights(S.state.lightsArray),A.sortObjects===!0&&w.sort(K,rt),St=dt.enabled===!1||dt.isPresenting===!1||dt.hasDepthSensing()===!1,St&&qt.addToRenderList(w,z),this.info.autoReset===!0&&this.info.reset(),Y===!0&&gt.beginShadows();let ft=S.state.shadowsArray;if(Dt.render(ft,z,tt),Y===!0&&gt.endShadows(),(ht&&R.hasRenderPass())===!1){let Kt=w.opaque,kt=w.transmissive;if(S.setupLights(),tt.isArrayCamera){let Xt=tt.cameras;if(kt.length>0)for(let se=0,ae=Xt.length;se<ae;se++){let ge=Xt[se];Dr(Kt,kt,z,ge)}St&&qt.render(z);for(let se=0,ae=Xt.length;se<ae;se++){let ge=Xt[se];Lr(w,z,ge,ge.viewport)}}else kt.length>0&&Dr(Kt,kt,z,tt),St&&qt.render(z),Lr(w,z,tt)}H!==null&&F===0&&(Mt.updateMultisampleRenderTarget(H),Mt.updateRenderTargetMipmap(H)),ht&&R.end(A),z.isScene===!0&&z.onAfterRender(A,z,tt),It.resetDefaultState(),T=-1,N=null,_.pop(),_.length>0?(S=_[_.length-1],Mt.setTextureUnits(S.state.textureUnits),Y===!0&&gt.setGlobalState(A.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?w=x[x.length-1]:w=null,I!==null&&I.renderEnd()};function Ns(z,tt,mt,ht){if(z.visible===!1)return;if(z.layers.test(tt.layers)){if(z.isGroup)mt=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(tt);else if(z.isLight)S.pushLight(z),z.castShadow&&S.pushShadow(z);else if(z.isSprite){let Kt=tt.isArrayCamera?lt:nt;if(!z.frustumCulled||z.intersectsFrustum(Kt)){ht&&ct.setFromMatrixPosition(z.matrixWorld).applyMatrix4(it);let kt=bt.update(z),Xt=z.material;Xt.visible&&w.push(z,kt,Xt,mt,ct.z,null,tt)}}else if(z.isMesh||z.isLine||z.isPoints){let Kt=tt.isArrayCamera?lt:nt;if(!z.frustumCulled||z.intersectsFrustum(Kt)){let kt=bt.update(z),Xt=z.material;if(ht&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ct.copy(z.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),ct.copy(kt.boundingSphere.center)),ct.applyMatrix4(z.matrixWorld).applyMatrix4(it)),Array.isArray(Xt)){let se=kt.groups;for(let ae=0,ge=se.length;ae<ge;ae++){let ne=se[ae],de=Xt[ne.materialIndex];de&&de.visible&&w.push(z,kt,de,mt,ct.z,ne,tt)}}else Xt.visible&&w.push(z,kt,Xt,mt,ct.z,null,tt)}}}let zt=z.children;for(let Kt=0,kt=zt.length;Kt<kt;Kt++)Ns(zt[Kt],tt,mt,ht)}function Lr(z,tt,mt,ht){let{opaque:ft,transmissive:zt,transparent:Kt}=z;S.setupLightsView(mt),Y===!0&&gt.setGlobalState(A.clippingPlanes,mt),ht&&wt.viewport(W.copy(ht)),ft.length>0&&rs(ft,tt,mt),zt.length>0&&rs(zt,tt,mt),Kt.length>0&&rs(Kt,tt,mt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Dr(z,tt,mt,ht){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ht.id]===void 0){let ne=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ht.id]=new Ze(1,1,{generateMipmaps:!0,type:ne?Qn:fn,minFilter:Ii,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let zt=S.state.transmissionRenderTarget[ht.id],Kt=ht.viewport||W;zt.setSize(Kt.z*A.transmissionResolutionScale,Kt.w*A.transmissionResolutionScale);let kt=A.getRenderTarget(),Xt=A.getActiveCubeFace(),se=A.getActiveMipmapLevel();A.setRenderTarget(zt),A.getClearColor(G),L=A.getClearAlpha(),L<1&&A.setClearColor(16777215,.5),A.clear(),St&&qt.render(mt);let ae=A.toneMapping;A.toneMapping=vi;let ge=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),S.setupLightsView(ht),Y===!0&&gt.setGlobalState(A.clippingPlanes,ht),rs(z,mt,ht),Mt.updateMultisampleRenderTarget(zt),Mt.updateRenderTargetMipmap(zt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let de=0,ze=tt.length;de<ze;de++){let De=tt[de],{object:Pe,geometry:pn,material:$t,group:Mn}=De;if($t.side===un&&Pe.layers.test(ht.layers)){let Se=$t.side;$t.side=nn,$t.needsUpdate=!0,Aa(Pe,mt,ht,pn,$t,Mn),$t.side=Se,$t.needsUpdate=!0,ne=!0}}ne===!0&&(Mt.updateMultisampleRenderTarget(zt),Mt.updateRenderTargetMipmap(zt))}A.setRenderTarget(kt,Xt,se),A.setClearColor(G,L),ge!==void 0&&(ht.viewport=ge),A.toneMapping=ae}function rs(z,tt,mt){let ht=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,zt=z.length;ft<zt;ft++){let Kt=z[ft],{object:kt,geometry:Xt,group:se}=Kt,ae=Kt.material;ae.allowOverride===!0&&ht!==null&&(ae=ht),kt.layers.test(mt.layers)&&Aa(kt,tt,mt,Xt,ae,se)}}function Aa(z,tt,mt,ht,ft,zt){I!==null&&ft.isNodeMaterial&&I.setObject(z,ft),z.onBeforeRender(A,tt,mt,ht,ft,zt),z.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ft.onBeforeRender(A,tt,mt,ht,z,zt),ft.transparent===!0&&ft.side===un&&ft.forceSinglePass===!1?(ft.side=nn,ft.needsUpdate=!0,A.renderBufferDirect(mt,tt,ht,ft,z,zt),ft.side=Qi,ft.needsUpdate=!0,A.renderBufferDirect(mt,tt,ht,ft,z,zt),ft.side=un):A.renderBufferDirect(mt,tt,ht,ft,z,zt),z.onAfterRender(A,tt,mt,ht,ft,zt)}function ri(z){let tt=0;for(let mt of z)mt.texture!==null&&tt++;return tt}function os(z,tt,mt){tt.isScene!==!0&&(tt=Rt);let ht=At.get(z),ft=S.state.lights,zt=S.state.shadowsArray,Kt=ft.state.version,kt=vt.getParameters(z,ft.state,zt,tt,mt,S.state.lightProbeGridArray),Xt=vt.getProgramCacheKey(kt),se=ht.programs;ht.environment=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?tt.environment:null,ht.fog=tt.fog;let ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap;ht.envMap=k.get(z.envMap||ht.environment,ae),ht.envMapRotation=ht.environment!==null&&z.envMap===null?tt.environmentRotation:z.envMapRotation,se===void 0&&(z.addEventListener("dispose",te),se=new Map,ht.programs=se,ht.programVariants=new Map);let ge=se.get(Xt);if(ge!==void 0){if(ht.currentProgram===ge&&ht.lightsStateVersion===Kt)return Ur(z,kt),ge}else kt.uniforms=vt.getUniforms(z),I!==null&&z.isNodeMaterial&&I.build(z,mt,kt),z.onBeforeCompile(kt,A),ge=vt.acquireProgram(kt,Xt),se.set(Xt,ge),ht.uniforms=kt.uniforms;let ne=ht.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(ne.clippingPlanes=gt.uniform),Ur(z,kt),ht.needsLights=Fs(z),ht.lightsStateVersion=Kt,ht.needsLights&&(ne.ambientLightColor.value=ft.state.ambient,ne.sunLights.value=ft.state.sun,ne.sunLightShadows.value=ft.state.sunShadow,ne.directionalLights.value=ft.state.directional,ne.directionalLightShadows.value=ft.state.directionalShadow,ne.spotLights.value=ft.state.spot,ne.spotLightShadows.value=ft.state.spotShadow,ne.rectAreaLights.value=ft.state.rectArea,ne.ltc_1.value=ft.state.rectAreaLTC1,ne.ltc_2.value=ft.state.rectAreaLTC2,ne.pointLights.value=ft.state.point,ne.pointLightShadows.value=ft.state.pointShadow,ne.hemisphereLights.value=ft.state.hemi,ne.sunShadowMatrix.value=ft.state.sunShadowMatrix,ne.sunShadowCascade.value=ft.state.sunShadowCascade,ne.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,ne.spotLightMatrix.value=ft.state.spotLightMatrix,ne.spotLightMap.value=ft.state.spotLightMap,ne.pointShadowMatrix.value=ft.state.pointShadowMatrix),ht.numLightProbeGrids=ri(S.state.lightProbeGridArray),ht.currentProgram=ge,ht.uniformsList=null,ge}function Nr(z,tt,mt,ht,ft){let zt=At.get(z),Kt=zt.currentProgram.id+","+ht+","+ft,kt=zt.programVariants.get(Kt);return kt===void 0?(kt=os(z,tt,mt),zt.programVariants.set(Kt,kt)):(zt.currentProgram=kt,zt.uniformsList=null,zt.outputColorSpace=ht,zt.toneMapping=ft),kt}function Us(z){if(z.uniformsList===null){let tt=z.currentProgram.getUniforms();z.uniformsList=ta.seqWithValue(tt.seq,z.uniforms)}return z.uniformsList}function Ur(z,tt){let mt=At.get(z);mt.outputColorSpace=tt.outputColorSpace,mt.batching=tt.batching,mt.batchingColor=tt.batchingColor,mt.instancing=tt.instancing,mt.instancingColor=tt.instancingColor,mt.instancingMorph=tt.instancingMorph,mt.skinning=tt.skinning,mt.morphTargets=tt.morphTargets,mt.morphNormals=tt.morphNormals,mt.morphColors=tt.morphColors,mt.morphTargetsCount=tt.morphTargetsCount,mt.numClippingPlanes=tt.numClippingPlanes,mt.numIntersection=tt.numClipIntersection,mt.vertexAlphas=tt.vertexAlphas,mt.vertexTangents=tt.vertexTangents,mt.toneMapping=tt.toneMapping}function as(z,tt,mt,ht,ft){tt.isScene!==!0&&(tt=Rt),Mt.resetTextureUnits();let zt=tt.fog,Kt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?tt.environment:null,kt=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:pe.workingColorSpace,Xt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,se=k.get(ht.envMap||Kt,Xt),ae=ht.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,ge=!!mt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),ne=!!mt.morphAttributes.position,de=!!mt.morphAttributes.normal,ze=!!mt.morphAttributes.color,De=vi;ht.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(De=A.toneMapping);let Pe=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,pn=Pe!==void 0?Pe.length:0,$t=At.get(ht),Mn=S.state.lights;if(Y===!0&&(st===!0||z!==N)){let Ue=z===N&&ht.id===T;gt.setState(ht,z,Ue)}let Se=!1,Os=!1;ht.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==Mn.state.version||ft.isBatchedMesh&&$t.batching===!1||!ft.isBatchedMesh&&$t.batching===!0||ft.isBatchedMesh&&$t.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&$t.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&$t.instancing===!1||!ft.isInstancedMesh&&$t.instancing===!0||ft.isSkinnedMesh&&$t.skinning===!1||!ft.isSkinnedMesh&&$t.skinning===!0||ft.isInstancedMesh&&$t.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&$t.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&$t.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&$t.instancingMorph===!1&&ft.morphTexture!==null||$t.envMap!==se||ht.fog===!0&&$t.fog!==zt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==gt.numPlanes||$t.numIntersection!==gt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==ge||$t.morphTargets!==ne||$t.morphNormals!==de||$t.morphColors!==ze||$t.morphTargetsCount!==pn||$t.numLightProbeGrids!==ri(S.state.lightProbeGridArray)?Se=!0:($t.outputColorSpace!==kt||$t.toneMapping!==De)&&(Os=!0):(Se=!0,$t.__version=ht.version);let mn=$t.currentProgram;(Se===!0||Os===!0)&&(mn=Os===!0?Nr(ht,tt,ft,kt,De):os(ht,tt,ft),I&&ht.isNodeMaterial&&I.onUpdateProgram(ht,mn,$t));let ch=!1,ls=!1,Bs=!1,ye=mn.getUniforms(),tn=$t.uniforms;if(wt.useProgram(mn.program)&&(ch=!0,ls=!0,Bs=!0),ht.id!==T&&(T=ht.id,ls=!0),ch||N!==z){wt.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),ye.setValue(X,"projectionMatrix",z.projectionMatrix),ye.setValue(X,"viewMatrix",z.matrixWorldInverse);let Ke=ye.map.cameraPosition;Ke!==void 0&&Ke.setValue(X,at.setFromMatrixPosition(z.matrixWorld)),Qt.logarithmicDepthBuffer&&ye.setValue(X,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&ye.setValue(X,"isOrthographic",z.isOrthographicCamera===!0),N!==z&&(N=z,ls=!0,Bs=!0)}if($t.needsLights&&(Mn.state.sunShadowMap.length>0&&ye.setValue(X,"sunShadowMap",Mn.state.sunShadowMap,Mt),Mn.state.directionalShadowMap.length>0&&ye.setValue(X,"directionalShadowMap",Mn.state.directionalShadowMap,Mt),Mn.state.spotShadowMap.length>0&&ye.setValue(X,"spotShadowMap",Mn.state.spotShadowMap,Mt),Mn.state.pointShadowMap.length>0&&ye.setValue(X,"pointShadowMap",Mn.state.pointShadowMap,Mt)),ft.isSkinnedMesh){ye.setOptional(X,ft,"bindMatrix"),ye.setOptional(X,ft,"bindMatrixInverse");let Ue=ft.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ye.setValue(X,"boneTexture",Ue.boneTexture,Mt))}ft.isBatchedMesh&&(ye.setOptional(X,ft,"batchingTexture"),ye.setValue(X,"batchingTexture",ft._matricesTexture,Mt),ye.setOptional(X,ft,"batchingIdTexture"),ye.setValue(X,"batchingIdTexture",ft._indirectTexture,Mt),ye.setOptional(X,ft,"batchingColorTexture"),ft._colorsTexture!==null&&ye.setValue(X,"batchingColorTexture",ft._colorsTexture,Mt));let oi=mt.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&$.update(ft,mt,mn),(ls||$t.receiveShadow!==ft.receiveShadow)&&($t.receiveShadow=ft.receiveShadow,ye.setValue(X,"receiveShadow",ft.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&tt.environment!==null&&(tn.envMapIntensity.value=tt.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=y3()),ls){if(ye.setValue(X,"toneMappingExposure",A.toneMappingExposure),$t.needsLights&&Oi(tn,Bs),zt&&ht.fog===!0&&Pt.refreshFogUniforms(tn,zt),Pt.refreshMaterialUniforms(tn,ht,V,j,S.state.transmissionRenderTarget[z.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Ue=b,Ke=0;for(let Mi of S.state.lightProbeGridArray)Mi.texture!==null&&(Ue.textures[Ke]=Mi.texture,Ue.min[Ke]=Mi.boundingBox.min,Ue.max[Ke]=Mi.boundingBox.max,Ue.resolution[Ke]=Mi.resolution,Ue.intensity[Ke]=Mi.intensity,Ke++);for(let Mi in Ue)Ue[Mi].length=Ke;tn.probesSH.value=Ue.textures,tn.probesMin.value=Ue.min,tn.probesMax.value=Ue.max,tn.probesResolution.value=Ue.resolution,tn.probesIntensity.value=Ue.intensity}ta.upload(X,Us($t),tn,Mt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(ta.upload(X,Us($t),tn,Mt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&ye.setValue(X,"center",ft.center),ye.setValue(X,"modelViewMatrix",ft.modelViewMatrix),ye.setValue(X,"normalMatrix",ft.normalMatrix),ye.setValue(X,"modelMatrix",ft.matrixWorld),ht.uniformsGroups!==void 0){let Ue=ht.uniformsGroups;for(let Ke=0,Mi=Ue.length;Ke<Mi;Ke++){let g0=Ue[Ke];Nt.update(g0,mn),Nt.bind(g0,mn)}}return mn}function Oi(z,tt){z.ambientLightColor.needsUpdate=tt,z.sunLights.needsUpdate=tt,z.sunLightShadows.needsUpdate=tt,z.directionalLights.needsUpdate=tt,z.directionalLightShadows.needsUpdate=tt,z.pointLights.needsUpdate=tt,z.pointLightShadows.needsUpdate=tt,z.spotLights.needsUpdate=tt,z.spotLightShadows.needsUpdate=tt,z.rectAreaLights.needsUpdate=tt,z.hemisphereLights.needsUpdate=tt}function Fs(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(z,tt,mt){let ht=At.get(z);ht.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),At.get(z.texture).__webglTexture=tt,At.get(z.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:mt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,tt){let mt=At.get(z);mt.__webglFramebuffer=tt,mt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(z,tt=0,mt=0){H=z,B=tt,F=mt;let ht=null,ft=!1,zt=!1;if(z){let kt=At.get(z);if(kt.__useDefaultFramebuffer!==void 0){wt.bindFramebuffer(X.FRAMEBUFFER,kt.__webglFramebuffer),W.copy(z.viewport),J.copy(z.scissor),q=z.scissorTest,wt.viewport(W),wt.scissor(J),wt.setScissorTest(q),T=-1;return}else if(kt.__webglFramebuffer===void 0)Mt.setupRenderTarget(z);else if(kt.__hasExternalTextures)Mt.rebindTextures(z,At.get(z.texture).__webglTexture,At.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let ae=z.depthTexture;if(kt.__boundDepthTexture!==ae){if(ae!==null&&At.has(ae)&&(z.width!==ae.image.width||z.height!==ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(z)}}let Xt=z.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(zt=!0);let se=At.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(se[tt])?ht=se[tt][mt]:ht=se[tt],ft=!0):z.samples>0&&Mt.useMultisampledRTT(z)===!1?ht=At.get(z).__webglMultisampledFramebuffer:Array.isArray(se)?ht=se[mt]:ht=se,W.copy(z.viewport),J.copy(z.scissor),q=z.scissorTest}else W.copy(Q).multiplyScalar(V).round(),J.copy(ut).multiplyScalar(V).round(),q=xt;if(mt!==0&&(ht=E),wt.bindFramebuffer(X.FRAMEBUFFER,ht)&&wt.drawBuffers(z,ht),wt.viewport(W),wt.scissor(J),wt.setScissorTest(q),ft){let kt=At.get(z.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+tt,kt.__webglTexture,mt)}else if(zt){let kt=tt;for(let Xt=0;Xt<z.textures.length;Xt++){let se=At.get(z.textures[Xt]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Xt,se.__webglTexture,mt,kt)}}else if(z!==null&&mt!==0){let kt=At.get(z.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,kt.__webglTexture,mt)}T=-1};function m0(z){let tt=At.get(z);return(tt.__readFormat!==z.format||tt.__readType!==z.type)&&(tt.__readFormat=z.format,tt.__readType=z.type,tt.__formatReadable=Qt.textureFormatReadable(z.format),tt.__typeReadable=Qt.textureTypeReadable(z.type)),tt}this.readRenderTargetPixels=function(z,tt,mt,ht,ft,zt,Kt,kt=0){if(!(z&&z.isWebGLRenderTarget)){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=At.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let se=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Xt);try{let ae=z.textures[kt],ge=ae.format,ne=ae.type;z.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt);let de=m0(ae);if(de.__formatReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(de.__typeReadable===!1){ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=z.width-ht&&mt>=0&&mt<=z.height-ft&&X.readPixels(tt,mt,ht,ft,yt.convert(ge),yt.convert(ne),zt)}finally{wt.bindFramebuffer(X.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(z,tt,mt,ht,ft,zt,Kt,kt=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=At.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Kt!==void 0&&(Xt=Xt[Kt]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if(tt>=0&&tt<=z.width-ht&&mt>=0&&mt<=z.height-ft){let se=wt.getBoundFramebuffer(X.READ_FRAMEBUFFER);wt.bindFramebuffer(X.READ_FRAMEBUFFER,Xt);let ae=z.textures[kt],ge=ae.format,ne=ae.type;z.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+kt);let de=m0(ae);if(de.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(de.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,ze),X.bufferData(X.PIXEL_PACK_BUFFER,zt.byteLength,X.STREAM_READ),X.readPixels(tt,mt,ht,ft,yt.convert(ge),yt.convert(ne),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),wt.bindFramebuffer(X.READ_FRAMEBUFFER,se);let De=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Nv(X,De,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,ze),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,zt),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(ze),X.deleteSync(De),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,tt=null,mt=0){let ht=Math.pow(2,-mt),ft=Math.floor(z.image.width*ht),zt=Math.floor(z.image.height*ht),Kt=tt!==null?tt.x:0,kt=tt!==null?tt.y:0;Mt.setTexture2D(z,0),wt.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,mt,0,0,Kt,kt,ft,zt),wt.unbindTexture()},this.copyTextureToTexture=function(z,tt,mt=null,ht=null,ft=0,zt=0){let Kt,kt,Xt,se,ae,ge,ne,de,ze,De=z.isCompressedTexture?z.mipmaps[zt]:z.image;if(mt!==null)Kt=mt.max.x-mt.min.x,kt=mt.max.y-mt.min.y,Xt=mt.isBox3?mt.max.z-mt.min.z:1,se=mt.min.x,ae=mt.min.y,ge=mt.isBox3?mt.min.z:0;else{let ye=Math.pow(2,-ft);Kt=Math.floor(z.width*ye),kt=Math.floor(z.height*ye),z.isDataArrayTexture?Xt=De.depth:z.isData3DTexture?Xt=Math.floor(De.depth*ye):Xt=1,se=0,ae=0,ge=0}ht!==null?(ne=ht.x,de=ht.y,ze=ht.z):(ne=0,de=0,ze=0);let Pe=yt.convert(tt.format),pn=yt.convert(tt.type),$t;tt.isData3DTexture?(Mt.setTexture3D(tt,0),$t=X.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Mt.setTexture2DArray(tt,0),$t=X.TEXTURE_2D_ARRAY):(Mt.setTexture2D(tt,0),$t=X.TEXTURE_2D),wt.activeTexture(X.TEXTURE0),wt.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,tt.flipY),wt.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),wt.pixelStorei(X.UNPACK_ALIGNMENT,tt.unpackAlignment);let Mn=wt.getParameter(X.UNPACK_ROW_LENGTH),Se=wt.getParameter(X.UNPACK_IMAGE_HEIGHT),Os=wt.getParameter(X.UNPACK_SKIP_PIXELS),mn=wt.getParameter(X.UNPACK_SKIP_ROWS),ch=wt.getParameter(X.UNPACK_SKIP_IMAGES);wt.pixelStorei(X.UNPACK_ROW_LENGTH,De.width),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De.height),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,se),wt.pixelStorei(X.UNPACK_SKIP_ROWS,ae),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,ge);let ls=z.isDataArrayTexture||z.isData3DTexture,Bs=tt.isDataArrayTexture||tt.isData3DTexture;if(z.isDepthTexture){let ye=At.get(z),tn=At.get(tt),oi=At.get(ye.__renderTarget),Ue=At.get(tn.__renderTarget);wt.bindFramebuffer(X.READ_FRAMEBUFFER,oi.__webglFramebuffer),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ke=0;Ke<Xt;Ke++)ls&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,At.get(z).__webglTexture,ft,ge+Ke),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,At.get(tt).__webglTexture,zt,ze+Ke)),X.blitFramebuffer(se,ae,se+Kt,ae+kt,ne,de,ne+Kt,de+kt,X.DEPTH_BUFFER_BIT,X.NEAREST);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ft!==0||z.isRenderTargetTexture||At.has(z)){let ye=At.get(z),tn=At.get(tt);wt.bindFramebuffer(X.READ_FRAMEBUFFER,C),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,D);for(let oi=0;oi<Xt;oi++)ls?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ye.__webglTexture,ft,ge+oi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,ye.__webglTexture,ft),Bs?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,tn.__webglTexture,zt,ze+oi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,tn.__webglTexture,zt),ft!==0?X.blitFramebuffer(se,ae,se+Kt,ae+kt,ne,de,ne+Kt,de+kt,X.COLOR_BUFFER_BIT,X.NEAREST):Bs?X.copyTexSubImage3D($t,zt,ne,de,ze+oi,se,ae,Kt,kt):X.copyTexSubImage2D($t,zt,ne,de,se,ae,Kt,kt);wt.bindFramebuffer(X.READ_FRAMEBUFFER,null),wt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Bs?z.isDataTexture||z.isData3DTexture?X.texSubImage3D($t,zt,ne,de,ze,Kt,kt,Xt,Pe,pn,De.data):tt.isCompressedArrayTexture?X.compressedTexSubImage3D($t,zt,ne,de,ze,De.width,De.height,Xt,Pe,De.data):X.texSubImage3D($t,zt,ne,de,ze,Kt,kt,Xt,Pe,pn,De):z.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,zt,ne,de,Kt,kt,Pe,pn,De.data):z.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,zt,ne,de,De.width,De.height,Pe,De.data):X.texSubImage2D(X.TEXTURE_2D,zt,ne,de,Kt,kt,Pe,pn,De);wt.pixelStorei(X.UNPACK_ROW_LENGTH,Mn),wt.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Se),wt.pixelStorei(X.UNPACK_SKIP_PIXELS,Os),wt.pixelStorei(X.UNPACK_SKIP_ROWS,mn),wt.pixelStorei(X.UNPACK_SKIP_IMAGES,ch),zt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&X.generateMipmap($t),wt.unbindTexture()},this.initRenderTarget=function(z){At.get(z).__webglFramebuffer===void 0&&Mt.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Mt.setTextureCube(z,0):z.isData3DTexture?Mt.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Mt.setTexture2DArray(z,0):Mt.setTexture2D(z,0),wt.unbindTexture()},this.resetState=function(){B=0,F=0,H=null,wt.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Sm="10026",es=i=>i+"?v="+Sm;function Tx(i,t,e){let n=new i.PerspectiveCamera;n.userData.walkReflection=!0;let s=new i.Color,r=new i.Vector3,o=new i.Vector3,a,l,c,h,f,u=320;function d(){l??(l=new i.WebGLRenderTarget(u,u,{stencilBuffer:!1})),h=e.getRenderTarget(),e.getClearColor(s),c=e.getClearAlpha(),f=e.autoClear,e.autoClear=!1,e.setClearColor(0,0),e.setRenderTarget(l),e.clear()}function p(){e.setRenderTarget(h),e.setClearColor(s,c),e.autoClear=f}function v(m,g,y,M){let b=y.portraitGain.value;if(b.set(0,0),!M||g.distance>49||!e||(a??(a=t.getObjectByName("校园漫步")),!a?.visible||!a.userData.walkerQuality))return;let w=M.position;r.set(m.x,m.y+1.28,m.z).sub(w);let S=r.length();if(M.getWorldDirection(o),r.dot(o)<-1.6||S>11.6)return;let x=Math.sin(Math.atan(Math.tan(M.fov*Math.PI/360)*Math.hypot(1,M.aspect)));if(o.cross(r).length()>S*x+2.1)return;let _=g.angle,R=Math.abs(_)<1e-4,A=2.65,P=!1;try{for(let I=R?0:-1;I<=1;I+=2){let E=m.yaw+I*_,C=Math.cos(E),D=-Math.sin(E),B=m.x+I*m.half*Math.cos(m.yaw),F=m.z-I*m.half*Math.sin(m.yaw),H=C*(w.z-F)-D*(w.x-B),T=Math.sign(H),N=Math.abs(H),W=a.position,J=T*(C*(W.z-F)-D*(W.x-B));if(N<.09||J<.08)continue;let q=C*(w.x-B)+D*(w.z-F),G=C*(W.x-B)+D*(W.z-F),L=(q*J+G*N)/(J+N),O=-I*m.half*.5,j=R?m.half:m.half*.5;if(Math.abs(L-O)>j+.62)continue;let V=T*(q-O);n.position.set(w.x+2*D*H,w.y,w.z-2*C*H),n.rotation.set(0,E+(T>0?Math.PI:0),0),n.near=N,n.far=N+11,n.projectionMatrix.makePerspective(V-j,V+j,m.y+A-w.y,m.y-w.y,N,n.far),n.projectionMatrixInverse.copy(n.projectionMatrix).invert(),n.updateMatrixWorld(),P||(d(),P=!0),l.viewport.set(I===1?u/2:0,0,R?u:u/2,u),e.setRenderTarget(l),e.render(a,n);let K=T*Math.min(1,(J-.08)*6,(N-.09)*6,(49-g.distance)/19);I<=0&&(b.x=K),I>=0&&(b.y=K),y.portrait.value=l.texture}}finally{P&&p()}}return{update:v,dispose(){l?.dispose()}}}var Ex=[{id:"lynn",x:-175.59,y:22.65,z:230.962,yaw:-Math.PI/2,half:1.37,width:1.351,height:2.59,sill:0,stop:-Math.PI*.473},{id:"yidan",x:-194.5,y:23.458,z:-12.14,yaw:0,half:1.36,width:1.3475,height:2.592,sill:.017,stop:Math.PI*.51}];function Rx(i,t){let e=0,n=0,s=!1,r=1/0,o=i.id==="lynn",a={angle:0,amount:0,distance:1/0};function l(h,f){let u=f.x-i.x,d=f.z-i.z;if(a.distance=u*u+d*d,a.distance>100&&e===0)return r=1/0,a;let p=Math.abs(o?u:d),v=Math.abs(o?d:u),m=Math.max(0,v-i.half),g=Math.abs((f.y??i.y)-i.y),y=Math.max(0,Math.min(.12,h)),M=r<9?(r-p)/Math.max(y,.008):0;r=p;let b=2.5+Math.min(3.6,Math.max(0,M-2)*.67),w=g<1.65&&v<2.18&&p*p+m*m<b*b,S=e>0&&g<2.15&&v<2.56&&p<3.53;n=w||S?.54:Math.max(0,n-y);let x=o?u>0:d>0,_=1-e,R=x&&M>2.15?Math.max(1/.72,Math.min(5,_*M/Math.max(.19,p-1.05))):1/.72,A=Math.max(0,Math.min(1,e+y*(n>0?R:-1/1.02)));if(A===e)return a;e=A,a.amount=e*e*(3-2*e),a.angle=a.amount*i.stop;let P=a.amount>.957;return P!==s&&(s=P,t.setDoor(i.id,P)),a}function c(){s&&t.setDoor(i.id,!1)}return{update:l,dispose:c}}function Cx(i,t){let{half:e,width:n,height:s,sill:r}=t,o=t.id==="lynn",a=new i.BoxGeometry,l=new i.CylinderGeometry(1,1,1,12),c=new i.PlaneGeometry,h=new i.CircleGeometry(1,10),f=[],u=[],d=0,p=new i.Color,v=new i.Vector3,m=new i.Vector3;function g(F,H,T,N,W,J,q,G,L,O=0){let j=L===6?u:f,V=F.attributes,K=F.index;p.setHex(G);let rt=Math.cos(O),Q=Math.sin(O);for(let ut=0;ut<K.count;ut++){let xt=K.array[ut];v.fromBufferAttribute(V.position,xt),m.fromBufferAttribute(V.normal,xt);let nt=V.uv.getX(xt),lt=1-V.uv.getY(xt);j.push(H+W*v.x,T+J*rt*v.y-q*Q*v.z,N+J*Q*v.y+q*rt*v.z,m.x,m.y*rt-m.z*Q,m.y*Q+m.z*rt,p.r,p.g,p.b,nt,L===4?(lt+(o?0:1))*.5:lt,d,L)}}let y=12436676,M=14146262,b=o?9016728:7438464,w=3292224,S=1317664,x=(F,H,T,N,W,J,q=b,G=0)=>g(a,F,H,T,N,W,J,q,G),_=(F,H,T,N,W,J=M,q=1,G=0)=>g(l,F,H,T,N,W,N,J,q,G),R=(F,H,T,N,W,J,q=1)=>_(F,H,T,N,W,J,q,Math.PI*.5);for(let F of[-1,1]){let H=F*(e+.013);x(H,1.314,0,.061,2.628,.118,w,2);for(let T of[-1,1]){x(H,1.323,T*.061,.026,2.571,.009,y);for(let N of[.086,.619,1.78,2.537])R(H,N,T*.067,.005,.004,y)}}x(0,.009,0,e*2,.016,.162,b);for(let F of[-.06,-.032,0,.032,.06])x(0,.018,F,2*e,.002,.003,w,2);x(0,2.679,0,2*e+.11,.119,.184,w,2),x(0,2.627,0,2*e+.12,.017,.193,y);for(let F of[-1,1]){x(0,2.676,F*.102,.223,.057,.055,S,2),x(0,2.672,F*.133,.179,.039,.01,1386544,1),x(0,2.672,F*.14,.026,.006,.004,16777215,5);for(let H of[-1,1])x(H*1.02,2.635,F*.105,.403,.034,.04,b)}let A=o?5.076:3.757,P=o?.552:.488,I=o?2.986:3.066,E=o?.126:.219,C=o?10333097:11707273;x(0,I,E-.048,A,P,.09,o?2438200:3747110,2);for(let F of[-1,1]){x(0,I+F*(P*.5-.005),E-.002,A,.009,.012,C,1),x(F*(A*.5-.005),I,E-.002,.009,P,.012,C,1),x(0,I+F*P*.5,E-.039,A-.014,.004,.037,b,1);for(let H of[-1,1])R(F*(A*.5-.043),I+.368*P*H,E+.004,.008,.009,C)}g(c,0,I,E+8e-4,A-.016,P-.018,1,16777215,4);for(let F of[-1,1]){d=F;let H=d*e,T=d*(e-n/2),N=d*(e-n),J=N+d*(o?.146:.16),q=o?.082:.109,G=o?.033:.064,L=o?.046:.078,O=o?.417:.775,j=o?2.039:1.605,V=o?.102:.15,K=o?.08:.104,rt=r+V+.01,Q=s+r-K-.005;for(let nt of[H-d*G/2,N+d*G/2]){x(nt,r+s*.5,0,G,s,L,b);for(let lt of[-1,1])x(nt-d*G*.28,r+s*.5,lt*L*.5,.004,s,.004,y)}x(T,r+.01+V*.5,0,n,V,L+.003,y),x(T,r+s-K*.5-.003,0,n,K,L+.003,y),x(T,r+.008,0,n-.006,.014,L-.01,S,2),o||x(T,1.02+r,0,n-.106,.048,.064,b);for(let nt of[r+.061,r+s-.064]){x(H-d*.098,nt,0,.193,.086,L+.02,b),_(H-d*.022,nt,0,.019,.119,b,0);for(let lt of[-1,1])for(let Y of[.044,.152])R(H-d*Y,nt,lt*(L/2+.01),.008,.009,y),R(H-d*Y,nt,lt*(L/2+.016),.003,.002,S,2)}let ut=r+(o?1.32:1.316);for(let nt=0;nt<17;nt++){let lt=H-d*(.092+nt*(n-.184)/16);g(h,lt,ut,.001,.011,.011,1,13097946,3)}for(let nt of[-1,1]){let lt=nt*q;_(J,r+(O+j)*.5,lt,o?.0195:.017,j-O);for(let Y of[-1,1]){let st=r+(Y<0?O:j),it=st-Y*(o?.184:.1);_(J,st-Y*.004,lt,.0198,.006,b,0),_(J,st-Y*5e-4,lt,.018,.001,y,1),R(J,it,lt*.5,.012,q,y),R(J,it,nt*.015,.029,.006,S,2),R(J,it,nt*.02,.026,.01,b,0),R(J,it,nt*.025,.022,.006,y),R(J,it,lt-nt*.017,.015,.009,M)}}let xt=n-G*2;for(let nt of[-1,1])x(T+nt*xt*.5,(rt+Q)*.5,0,.009,Q-rt,.022,S,2),x(T,nt<0?rt:Q,0,xt,.01,.022,S,2);g(c,T,(rt+Q)*.5,0,xt,Q-rt,1,16777215,6)}function D(F){let H=new i.BufferGeometry,T=new i.InterleavedBuffer(new Float32Array(F),13);for(let[N,W,J]of[["position",3,0],["normal",3,3],["albedo",3,6],["uv",2,9],["part",2,11]])H.setAttribute(N,new i.InterleavedBufferAttribute(T,W,J));return H.boundingSphere=new i.Sphere(new i.Vector3(0,1.6,0),3.15),H}let B=[D(f),D(u)];return a.dispose(),l.dispose(),c.dispose(),h.dispose(),B}var _3=`
  uniform vec3 swing;
  #ifdef GLAZING
    uniform vec2 portraitGain;
    varying vec3 image;
  #endif
  attribute vec2 part;
  attribute vec3 albedo;
  varying vec3 p,n,tint;
  varying vec2 st;
  flat varying int style;
  void main(){
    float pivot=swing.x*part.x;
    float s=-swing.y*part.x, c=mix(1.,swing.z,abs(part.x));
    mat2 hinge=mat2(c,s,-s,c);
    #ifdef GLAZING
      float gain=part.x<0.?portraitGain.x:portraitGain.y;
      float centreU=.5+(abs(swing.y)<.0001?0.:.25*part.x);
      float u=.5+position.x*(.5/swing.x);
      image=vec3(gain>0.?centreU*2.-u:u,position.y/2.65,abs(gain));
    #endif
    vec3 here=position;
    here.xz=hinge*(here.xz-vec2(pivot,0.))+vec2(pivot,0.);
    vec4 world=modelMatrix*vec4(here,1.);
    p=world.xyz;
    vec3 dir=normal;
    dir.xz=hinge*dir.xz;
    n=mat3(modelMatrix)*dir;
    st=uv;tint=albedo;style=int(part.y+.5);
    gl_Position=projectionMatrix*viewMatrix*world;
  }
`,M3=`
  uniform sampler2D probe,letters;
  #ifdef GLAZING
    uniform sampler2D portrait;
    varying vec3 image;
  #endif
  uniform vec3 centre,room;
  uniform float ready,signs,activeDoor;
  varying vec3 p,n,tint;
  varying vec2 st;
  flat varying int style;
  vec3 sampleRoom(vec3 ray,float lod){
    vec3 extent=vec3(room.x,ray.y>.0?room.y:1.36,room.z);
    vec3 delta=p-centre;
    vec3 hits=(extent-sign(ray)*delta)/max(abs(ray),vec3(.0001));
    float time=max(.1,min(hits.x,min(hits.y,hits.z)));
    vec3 d=normalize(delta+time*ray);
    vec2 uv=vec2(atan(d.x,d.z)*.159154943+.5,.5-asin(clamp(d.y,-1.,1.))*.318309886);
    vec3 hall=textureLod(probe,uv,lod).rgb;
    vec3 fallback=mix(vec3(.057,.068,.063),vec3(.35,.46,.57),smoothstep(-.14,.48,d.y));
    return mix(fallback,hall,ready);
  }
  void main(){
    vec3 v=normalize(cameraPosition-p);
    vec3 normal=normalize(n)*(gl_FrontFacing?1.:-1.);
    float f=pow(1.-clamp(dot(v,normal),0.,1.),5.);
    vec3 r=reflect(-v,normal);
    float alpha=1.;
    vec3 c;
    #ifdef GLAZING
      float border=min(min(st.x,1.-st.x),min(st.y,1.-st.y)*1.9);
      float edge=1.-smoothstep(.0,.024,border);
      float warp=.002*sin(7.*st.y+2.*st.x)+.004*edge;
      vec3 glow=sampleRoom(normalize(r+vec3(warp*.7,warp,0.)),.65);
      if(image.z>.001){
        vec4 actor=texture2D(portrait,image.xy);
        glow+=image.z*(actor.rgb-actor.a*glow);
      }
      float film=clamp(.115+.69*f+.35*edge,.0,.94);
      alpha=film+.104;
      c=(glow*film+.104*vec3(.058,.114,.13))/alpha;
      c*=vec3(.847,.957,.96);
    #else
      vec3 env=sampleRoom(r,style==1?2.1:3.85);
      vec3 light=mix(vec3(.201,.178,.154),vec3(.47,.51,.56),.5+.5*normal.y);
      c=tint*light;
      if(style<2){
        // Fine circumferential brush marks disappear at a subpixel scale.
        float y=p.y+.0004*sin(11.7*st.x);
        float brush=sin(y*2459.)*(1.-smoothstep(.00045,.00173,fwidth(y)));
        float lobe=pow(max(.0,dot(r,normalize(vec3(.21,.46,.71)))),36.);
        vec3 silver=env*(.72+tint*.72)+vec3(.87,.82,.71)*(.31*lobe);
        c=mix(c,silver,style==1?.71+.23*f:.34+.36*f);
        c*=.976+.052*brush+.023*sin(34.5*p.y);
        c+=vec3(.094,.09,.076)*smoothstep(.32,.98,r.y);
      }else if(style==3){
        c=tint*.81;
      }else if(style==4){
        vec3 paint=texture2D(letters,st).rgb;
        c=mix(c,paint*(.73+.25*env)+env*.063,signs);
      }else if(style==5){
        c=mix(vec3(.32,.57,.50),vec3(.059,.98,.62),activeDoor);
      }
      c=mix(c,vec3(.544,.688,.769),.12*smoothstep(22.,83.,length(cameraPosition-p)));
    #endif
    gl_FragColor=vec4(c,min(1.,alpha));
    #include <colorspace_fragment>
  }
`;function Ix(i,t,e,n){let s=t.id==="lynn",r={swing:{value:new i.Vector3(t.half,0,1)},activeDoor:{value:0},centre:{value:new i.Vector3(t.x-(s?.354:0),t.y+1.39,t.z+(s?0:.354))},room:{value:s?new i.Vector3(12,2.26,7.41):new i.Vector3(9.71,3.23,13)},portraitGain:{value:new i.Vector2},portrait:{value:null},letters:e,signs:n,probe:{value:null},ready:{value:0}};return{uniforms:r,materials:[!1,!0].map(o=>new i.ShaderMaterial({vertexShader:_3,fragmentShader:M3,uniforms:r,side:i.DoubleSide,transparent:o,depthWrite:!o,forceSinglePass:!0,defines:o?{GLAZING:1}:{}}))}}function Px({THREE:i,root:t,nav:e,renderer:n,light:s}){let r=new i.Group;r.name="图书馆感应门",t.add(r);let o=new i.TextureLoader,a=s?.weather?.panorama,l={value:null},c={value:0},h=[],f=!1,u=!1;function d(M,b,w,S){let x=o.load(new URL("./walk/doors/"+M+".webp",document.baseURI).href,_=>{f||(_.colorSpace=i.SRGBColorSpace,_.flipY=!1,_.anisotropy=Math.min(4,n?.capabilities.getMaxAnisotropy()??1),S&&(_.wrapS=i.RepeatWrapping),b.value=_,w.value=1)},void 0,()=>{});h.push(x)}function p(M){let b=new i.Group;b.position.set(M.x,M.y,M.z),b.rotation.y=M.yaw,b.name=M.id==="lynn"?"琳恩图书馆正门":"一丹图书馆正门",r.add(b);let{uniforms:w,materials:S}=Ix(i,M,l,c),x=Cx(i,M);for(let _=0;_<2;_++){let R=new i.Mesh(x[_],S[_]);_&&(R.renderOrder=2),R.name=_?"玻璃门扇":"门楣与双拉手",b.add(R),h.push(S[_],x[_])}return{shell:b,uniforms:w,probed:!1}}let v,m=Ex.map(M=>({spec:M,control:Rx(M,e),entry:null}));function g(M,b){let w=!1;for(let S of m){let x=S.control.update(M,b);if(!(x.distance<6241)){S.entry&&(S.entry.shell.visible=!1);continue}let{shell:R,uniforms:A}=S.entry??(S.entry=p(S.spec));if(R.visible=!0,u||(u=!0,d("plates",l,c,!1)),a){let P=a.value?.image?.src?.includes("/doors/"+S.spec.id);A.probe.value=P?a.value:null,A.ready.value=P?1:0}else x.distance<1444&&!S.entry.probed&&(S.entry.probed=!0,d(S.spec.id,A.probe,A.ready,!0));A.swing.value.set(S.spec.half,Math.sin(x.angle),Math.cos(x.angle)),A.activeDoor.value=x.amount,x.distance<100&&(w=!0),x.distance<49&&(v??(v=Tx(i,t,n))),v?.update(S.spec,x,A,b.camera)}if(v&&!w){v.dispose(),v=null;for(let S of m)S.entry&&(S.entry.uniforms.portrait.value=null)}}function y(){f=!0,v?.dispose(),r.removeFromParent();for(let M of m)M.control.dispose();for(let M of h)M.dispose();h.length=0}return{update:g,dispose:y}}function wm({meshes:i,buffers:t}){for(let e=0;e<i.length;e++){let n=i[e],s=n[0],r=n[2];if(e<2){let o=e===0?168:144,a=new Float32Array(1+Math.ceil(r.length/o)*5);a[0]=o;for(let l=0,c=1;l<r.length;l+=o){let h=1e6,f=1e6,u=1e6,d=-1e6,p=-1e6,v=-1e6,m=Math.min(r.length,l+o);for(let y=l;y<m;y++){let M=r[y]*3,b=s[M],w=s[M+1],S=s[M+2];h=Math.min(h,b),f=Math.min(f,w),u=Math.min(u,S),d=Math.max(d,b),p=Math.max(p,w),v=Math.max(v,S)}let g=e===0&&f<1.4?.59:0;a[c++]=(h+d)*.5,a[c++]=(f+p)*.5,a[c++]=(u+v)*.5,a[c++]=.5*Math.sqrt((d-h)*(d-h)+(v-u)*(v-u)),a[c++]=.5*(p-f)+g}n[3]=a,t.push(a.buffer)}else{let o=0,a=1e6,l=-1e6;for(let c=0;c<s.length;c+=3){let h=Math.sqrt(s[c]*s[c]+s[c+2]*s[c+2]),f=s[c+1];o=Math.max(o,h*1.426+Math.abs(f)*.156),a=Math.min(a,f-h*.33),l=Math.max(l,f+h*.33)}n[3]=[o,(l-a)*.5,(l+a)*.5]}}}function Lx(i,t){let e=new WeakMap,n=[],s=[],r=new i.Matrix4,o=new i.Quaternion,a=new i.Vector3,l=new i.Matrix4,c=new i.Frustum,h=new Float64Array(36),f=0;function u(y){if(f&&a.distanceToSquared(y.position)<.0625&&Math.abs(o.dot(y.quaternion))>.999967&&r.equals(y.projectionMatrix))return;f++,a.copy(y.position),o.copy(y.quaternion),r.copy(y.projectionMatrix),y.updateMatrixWorld(),l.multiplyMatrices(r,y.matrixWorldInverse),c.setFromProjectionMatrix(l);let M=0;for(let{normal:b,constant:w}of c.planes)h[M++]=b.x,h[M++]=b.y,h[M++]=b.z,h[M++]=w+.31,h[M++]=Math.hypot(b.x,b.z),h[M++]=Math.abs(b.y)}function d(y,M,b,w,S){let x=y-a.x,_=M-a.y,R=b-a.z,A=.0165*(Math.sqrt(x*x+_*_+R*R)+w+S);for(let P=0;P<36;P+=6)if(y*h[P]+M*h[P+1]+b*h[P+2]+h[P+3]+w*h[P+4]+S*h[P+5]+A<0)return!1;return!0}function p(y,M){let b={g:y,rev:-1,stamp:0,visible:!1};e.set(M,b);function w(){M.removeEventListener("dispose",w),e.delete(M),y.dispose()}return M.addEventListener("dispose",w),b}function v(y){let M=new i.InstancedBufferGeometry;M.attributes={...y.attributes};let b=y.attributes.offsetScale,w=y.attributes.origin,S=b||w,x=p(M,y);if(b&&b.data.count===1){let B=y.index.array,F=y.userData.plant,H=F[0],T=b.getX(0),N=b.getY(0),W=b.getZ(0);M.setIndex(new i.BufferAttribute(new B.constructor(B.length),1).setUsage(i.DynamicDrawUsage));let J=M.index.array;return M.instanceCount=1,x.refresh=()=>{let q=-1,G=0,L=0;for(let O=1;O<F.length;O+=5,L+=H)d(T+F[O],N+F[O+1],W+F[O+2],F[O+3],F[O+4])?q<0&&(q=L):q>=0&&(J.set(B.subarray(q,L),G),G+=L-q,q=-1);q>=0&&(J.set(B.subarray(q),G),G+=B.length-q),x.visible=G>0,G&&(M.setDrawRange(0,G),M.index.clearUpdateRanges(),M.index.addUpdateRange(0,G),M.index.needsUpdate=!0)},x}M.index=y.index;let[_,R,A]=y.userData.plant||[0,0,0],P=S.data,I=P.stride,E=P.array,C=new i.InstancedInterleavedBuffer(new Float32Array(E.length),I);C.setUsage(i.DynamicDrawUsage);let D=C.array;for(let[B,F]of Object.entries(M.attributes))F.data===P&&M.setAttribute(B,new i.InterleavedBufferAttribute(C,F.itemSize,F.offset,F.normalized));return x.buffer=P,x.refresh=()=>{let B=0,F=y.instanceCount*I;for(let H=0;H<F;H+=I){let T=E[H+3];if(b){let N=E[H+4],W=E[H+5];if(!d(E[H],E[H+1]+A*T,E[H+2],_*Math.sqrt(N*N+W*W),R*T))continue}else if(!d(E[H],E[H+1]+.058*T,E[H+2],.358*T,.092*T))continue;for(let N=0;N<I;N++)D[B++]=E[H+N]}x.visible=B>0,B&&(M.instanceCount=B/I,C.clearUpdateRanges(),C.addUpdateRange(0,B),C.needsUpdate=!0)},x}function m(y){if(!(!y.isPerspectiveCamera||y.userData.walkReflection)){u(y);for(let M of t.children){if(!M.visible||!M.geometry)continue;let b=M.geometry,w=b.attributes;if(!w.origin&&!(w.offsetScale&&!M.material.defines.GROVE))continue;let S=e.get(b)||v(b),x=S.buffer?.version||0;(S.stamp!==f||S.rev!==x)&&(S.stamp=f,S.rev=x,S.refresh()),n.push(M),s.push(b),S.visible?M.geometry=S.g:M.visible=!1}}}function g(){for(let y=0;y<n.length;y++){let M=n[y];M.visible=!0,M.geometry=s[y]}n.length=s.length=0}return{crop:m,restore:g}}var b3=[[-192.6,-19.94],[-184.169,-23.965],[-182.75,-18.922],[-199.25,-14.161],[-176.44,-39.48]],Dx=23.458,Nx=1.48,Ux=2*Math.PI,{sin:qf,cos:Am,PI:Fx}=Math;function S3(i){let t=[],e=[],n=[],s=[],r=[],o=[],a=(p,v,m,g,y)=>{t.push(p,Dx+v,m),e.push(y*g.r,y*g.g,y*g.b)};for(let[p,v]of b3){let m=[[.014,.39],[.189,.395],[.217,.28],[.276,.115],[.388,.028],[.49,0]];for(let A=0;A<m.length;A++){let[P,I]=m[A];for(let E=0;E<=18;E++){let C=s.length/3,D=Ux*E/18;s.push(p+P*qf(D),Dx+.018,v+P*Am(D)),r.push(.014,.013,.009,I),A&&E&&o.push(C-20,C-1,C,C-20,C,C-19)}}let g=p*534346+v*937713|0,y=()=>(g=Math.imul(g,1664525)+1013904223>>>0)/4294967296,M=new i.Color(14735303),b=new i.Color(5456948),w=new i.Color(6510920),S=[[.014,.206,.29,w],[.021,.208,.42,w],[.026,.198,.42,M],[.448,.217,.58,M],[.45,.221,.69,M],[.468,.221,.58,M],[.472,.211,.79,M],[.463,.205,.46,M],[.456,.205,.51,b],[.471,0,.41,b]],x=18;for(let A=0;A<S.length;A++){let[P,I,E,C]=S[A];for(let D=0;D<=x;D++){let B=Ux*D/x,F=t.length/3;a(p+I*qf(B),P,v+I*Am(B),C,E*(.7+.277*Am(B-.7))),A&&D&&n.push(F-x-2,F-1,F,F-x-2,F,F-x-1)}}let _=new i.Vector3,R=new i.Euler;for(let A=0;A<29;A++){let P=A*2.391,I=A/29,E=.67+.57*y(),C=Nx*(.071+.282*(1-I*.48))*E;R.set(.469-.871*I+.32*(y()-.5),P,.21*(y()-.5),"YXZ");let D=new i.Color(A%3?4351542:8229187),B=(.669+y()*.69)*(.51+.31*I),F=Nx*(.41+.391*I);for(let H=0;H<=5;H++){let T=H*.2,N=Math.pow(Math.max(0,qf(Fx*T)),.834)*.47+.004;for(let W=-1;W<=1;W++){let J=t.length/3,q=.274*qf(T*Fx*.88)+T*.337-.145*T*T;_.set(W*N*.466,q-(W===0?0:.096*N),T).multiplyScalar(C).applyEuler(R),a(p+_.x,F+_.y,v+_.z,D,B*(.62+.48*T+(W===0?.214:-.083*W))),W>-1&&H&&n.push(J-4,J-1,J,J-4,J,J-3)}}}}let l=new i.BufferGeometry;l.setAttribute("position",new i.Float32BufferAttribute(t,3)),l.setAttribute("color",new i.Float32BufferAttribute(e,3)),l.setIndex(n),l.computeBoundingSphere();let c=new i.MeshBasicMaterial({side:i.DoubleSide,vertexColors:!0}),h=new i.Mesh(l,c);h.name="一丹一层 · 盆栽";let f=new i.BufferGeometry;f.setAttribute("position",new i.Float32BufferAttribute(s,3)),f.setAttribute("color",new i.Float32BufferAttribute(r,4)),f.setIndex(o);let u=new i.MeshBasicMaterial({vertexColors:!0,transparent:!0,side:i.DoubleSide,depthWrite:!1});u.forceSinglePass=!0;let d=new i.Mesh(f,u);return d.name="一丹一层 · 盆边影",h.add(d),h}function Ox(i,t){let e=null;return(n,s)=>{let r=(n+189)**2+(s+23)**2;return r<1600&&!e?(e=S3(i),t.add(e)):r>5184&&e&&(t.remove(e),e.traverse(o=>{o.geometry.dispose(),o.material.dispose()}),e=null),e?(e.geometry.index.count+e.children[0].geometry.index.count)/3:0}}var _n=[-9,-9,1,-523,-568,-511,-564,-8,-9,1,-513,-568,-486,-565,-5,3,0,-268,248,-255,257,-5,4,0,-270,255,-255,260,-4,2,0,-248,129,-191,193,-4,3,0,-257,191,-239,254,-4,4,0,-257,255,-247,258,-3,-4,1,-188,-217,-183,-212,-3,-3,0,-171,-180,-127,-151,-3,-2,0,-149,-107,-131,-72,-3,-1,0,-155,-65,-136,1,-3,-1,1,-155,-8,-139,1,-3,0,0,-151,1,-127,49,-3,0,1,-157,-1,-139,9,-3,1,0,-151,94,-138,104,-3,2,0,-193,129,-180,149,-3,7,0,-134,508,-127,513,-3,8,0,-134,511,-127,514,-2,-4,0,-121,-226,-67,-191,-2,-3,0,-129,-193,-87,-151,-2,0,0,-129,33,-72,55,-2,6,0,-66,440,-63,444,-2,7,0,-129,447,-63,513,-1,-15,0,-20,-902,-5,-895,-1,-14,0,-39,-897,0,-831,-1,-13,0,-50,-833,-4,-767,-1,-12,0,-24,-769,-3,-755,-1,0,1,-43,58,-23,65,-1,1,1,-43,63,-33,71,-1,6,0,-65,441,-60,448,-1,7,0,-65,469,-46,485,0,-13,0,0,-790,28,-780,0,-12,0,5,-756,65,-728,0,-7,0,18,-385,21,-383,0,-6,0,11,-385,55,-319,0,-5,0,16,-321,51,-308,1,-13,0,121,-797,127,-793,1,-12,0,63,-766,129,-709,1,-6,0,93,-339,116,-328,2,-20,0,166,-1237,184,-1217,2,-19,0,155,-1217,187,-1187,2,-12,0,127,-758,193,-703,2,-11,0,145,-705,163,-697,3,-20,0,192,-1273,257,-1215,3,-19,0,196,-1217,257,-1196,3,-12,0,191,-736,223,-720,4,-20,0,255,-1251,283,-1223,4,-19,0,255,-1217,271,-1180,4,-13,0,316,-790,321,-767,4,-12,0,314,-769,319,-750,4,-9,0,260,-524,265,-511,4,-8,0,256,-513,264,-447,4,-7,0,259,-449,286,-409,5,-13,0,319,-802,324,-780,5,-12,0,344,-731,348,-727,6,-1,0,430,-47,449,-21,7,-1,0,447,-39,468,-11,8,1,0,546,63,577,92,9,-2,1,624,-117,630,-112,9,1,0,575,69,583,76,11,-2,0,759,-68,762,-63,11,-1,0,759,-65,762,-6,11,0,0,746,38,763,45,12,-2,0,780,-67,783,-63,12,-1,0,780,-65,783,-6,12,-1,1,830,-61,833,-57,12,0,0,768,15,795,44,13,-1,1,831,-62,835,-57];var w3=[[-143.82,31.45,4.45,8.04,7.2],[-153.61,32.37,4.44,-6.49,7.44],[-151.4,32.6,.52,7.93,9.28],[-149.22,34.64,3.78,-8.06,10.03],[-150.62,32.04,5.18,5.47,7.54],[-146.45,30.77,-3.45,-10.82,8.27],[-146.58,32.38,1.03,7.74,9.04],[-142.82,30.77,.01,-7.95,8.04],[-147.51,32.32,6.07,6.15,10.36],[-39.97,29.07,65.66,-7.35,9.54],[-37.31,29.7,63.37,7.68,8.66],[-36.46,29.25,66.85,-7.85,8.03],[-26.56,36.01,62.12,6.78,5.68]];function Bx(i,t,e,n,s,r){for(let[o,a,l,c,h]of w3){let f=o-t,u=l-e,d=f*f+u*u;if(d>27225||d<289||f*n+u*s<Math.sqrt(d)*r-10)continue;let p=.794+.051*(a-30),v=Math.min(1,(d-289)/1520),m=.19+.81*v*v*(3-2*v);i.add(o,a,l,c*m,h*m,1/3,0,1,.851*p,p,1.012*p)}}function zx(i,t,e,n,s){let r=[3350,6100,9400],o=[27,41,57],a=[49,64,75],l=[];for(let _=0;_<_n.length;_+=7)l.push({id:_n[_]+"_"+_n[_+1]+(_n[_+2]?"a":""),crown:_n[_+2],i:_,epoch:0});let c=[],h=new i.InstancedInterleavedBuffer(new Uint16Array(r[2]*8),8);h.setUsage(i.DynamicDrawUsage);let f=new i.InstancedBufferGeometry;f.setAttribute("position",new i.Float32BufferAttribute([-.5,-.5,0,.5,-.5,0,-.5,0,.086,.5,0,.151,-.5,.5,.064,.5,.5,-.028],3)),f.setAttribute("parcel",new i.InterleavedBufferAttribute(h,4,0)),f.setAttribute("axes",new i.InterleavedBufferAttribute(h,4,4)),f.setIndex([0,1,3,0,3,2,2,3,5,2,5,4]),f.instanceCount=0;let u=new i.ShaderMaterial({side:i.DoubleSide,uniforms:{sprig:{value:n},clock:s},vertexShader:`
   uniform float clock;
   attribute vec4 parcel,axes;
   varying vec2 uvLeaf;
   varying vec3 light;
   void main(){
    vec3 o=vec3((parcel.x+65536.*floor(parcel.z/16384.))*.006-640.,
                 mod(parcel.z,16384.)*.004+8.,
                 (parcel.y+65536.*floor(parcel.w/8192.))*.005-1280.);
    float extent=mod(parcel.w,2048.)*(1./(640.*127.));
    float slot=mod(floor(parcel.w/2048.),4.);
    vec4 lo=mod(axes,256.),hi=floor(axes/256.);
    vec3 x=(vec3(lo.x,hi.x,lo.y)-127.)*extent;
    vec3 y=(vec3(hi.y,lo.z,hi.z)-127.)*extent;
    float f=position.y+.5;
    vec3 p=o+x*position.x+y*position.y;
    p+=cross(x,y)*(position.z*inversesqrt(.0001+dot(x,x)));
    p+=vec3(.006,.003,.002)*f*sin(1.937*clock+o.x*1.8+o.z);
    float growth=.57+.46*f;
    float warm=hi.w*.00392;
    vec3 leaf=mix(vec3(.647,.92,.872),vec3(1.296,.991,.741),warm);
    light=leaf*(.29+lo.w*.0045)*growth;
    uvLeaf=vec2(mod(slot,2.),1.-floor(slot*.5))*.5+(position.xy+.5)*.491+.0045;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 uvLeaf;
   varying vec3 light;
   uniform sampler2D sprig;
   void main(){
    vec4 texel=texture2D(sprig,uvLeaf);
    float edge=max(fwidth(uvLeaf.x),fwidth(uvLeaf.y));
    if(texel.a<mix(.45,.246,smoothstep(.002,.019,edge)))discard;
    gl_FragColor=vec4(texel.rgb*light,1.);
    #include <colorspace_fragment>
   }`}),d=new i.Mesh(f,u);d.name="一丹与溪桥 · 花箱、绿篱及沿水植栽",d.renderOrder=6,d.frustumCulled=d.visible=!1,t.add(d);let p=!1,v=1e6,m=1e6,g=0,y=1,M=-1,b=0;async function w(_){let R=++_.epoch;_.controller=new AbortController;try{let A=await fetch(e+"beds/"+_.id+".bin",{signal:_.controller.signal,priority:"low"});if(!A.ok)throw Error("Planter "+_.id+": "+A.status);let P=new Uint16Array(await A.arrayBuffer());if(_.epoch!==R)return;let I=[],E=1+2*P[0];for(let C=0;C<P[0];C++){let D=P[2*C+1],B=P[2*C+2],F=_n[_.i]*64+(D&7)*8+4,H=_n[_.i+1]*64+(D>>3)*8+4;I.push({x:F,z:H,start:E,count:B,packed:P,want:0}),E+=B*8}_.born=null,_.chunks=I,p=!0}catch(A){A.name!=="AbortError"&&console.warn(A)}}function S(_){_.epoch++,_.controller?.abort(),_.controller=_.chunks=null}function x(_,R,A,P,I,E,C,D){let B=I===-1;if(D&&(p=!0),!p&&E===M&&C<b&&(v-_)**2+(m-R)**2<.405&&A*g+P*y>.967)return f.instanceCount;v=_,m=R,g=A,y=P,M=E,p=!1,b=1/0;let F=0;c.length=0;for(let N of l){let W=N.i+1,J=N.crown?a[E]:o[E],q=Math.max(0,_n[W+2]-_,_-_n[W+4]),G=Math.max(0,_n[W+3]-R,R-_n[W+5]),L=q*q+G*G;if(N.controller){if(L>(J+26)**2)S(N);else if(N.chunks){B?N.born=C-1:N.born==null&&(N.born=C);let O=Math.min(1,Math.max(0,(C-N.born)/.74)),j=O*O*(3-2*O);O<1&&(b=Math.min(b,C+.025));for(let V of N.chunks){let K=V.x-_,rt=V.z-R,Q=Math.sqrt(K*K+rt*rt);if(Q<J+5.7&&K*A+rt*P>Q*I-10){let ut=Math.min(1,Math.max(0,(J+5.7-Q)*.067)),xt=ut*ut*(3-2*ut);V.want=V.count*j*xt/(1+Math.max(0,Q-13)*(N.crown?.025:.041)),F+=V.want,c.push(V)}}}}else if(L<(J+8)**2){let O=A>0?_n[W+4]-_:_n[W+2]-_,j=P>0?_n[W+5]-R:_n[W+3]-R;if(B||L<676||O*A+j*P>8){let V=N.crown?2.23:1.42;B||C>V||L<841?w(N):b=Math.min(b,V+.01)}}}let H=Math.min(1,r[E]/Math.max(1,F)),T=0;for(let N of c){let W=Math.min(r[E]-T,Math.floor(N.want*H));W<1||(h.array.set(N.packed.subarray(N.start,N.start+8*W),T*8),T+=W)}return T&&(h.clearUpdateRanges(),h.addUpdateRange(0,T*8),h.needsUpdate=!0),f.instanceCount=T,d.visible=T!==0,T}return{update:x,dispose(){for(let _ of l)S(_);c.length=0}}}var A3=[0,1,2,1,3,4,1,1,0,1,2,2,3,0,3];function kx(i,t){let e=new DataView(i);for(let n=0;n+10<=e.byteLength;n+=10){let s=e.getInt16(n,!0)*.05,r=e.getInt16(n+2,!0)*.05-300,o=e.getUint16(n+4,!0),a=(o&4095)/32,l=o>>12,c=A3[l],h=e.getUint8(n+9)*.02463994238,f=(e.getUint8(n+6)/129)**2*(c===4?10:1),u=f*e.getUint8(n+7)/96,d=e.getUint8(n+8)/128;t(s,a,r,c,u,f,h,d,l)}}var Gx=(i,t)=>(i===4?3:i===3?5:1)+t*.1583,Vx=`
 vec3 form(vec3 p,float key){
  if(key<.5)return p;
  vec3 twist=fract(vec3(.641,1.167,3.281)*key)*2.-1.;
  float h=key>2.&&key<4.?p.y:p.y*.1;
  float branches=smoothstep(.145,.744,h);
  float amount=key>4.?.32:1.;
  vec2 xz=p.xz;
  p.xz*=1.+vec2(.188,.159)*twist.xy*branches;
  p.xz+=vec2(-xz.y,xz.x)*(.237*twist.z*branches);
  p.xz+=p.y*twist.zy*amount*(.053+.057*branches);
  p.y+=amount*dot(xz,twist.yx)*(.233*branches);
  return p;
 }`;var Is=4,Tm=[7.5,10.5,13],Hx=[36,49,64];function Xx(i,t){let e=Math.imul(i-31,2059999689)^Math.imul(t+145,1926966003);return()=>((e=Math.imul(e,1664525)+1013904223|0)>>>0)/4294967296}function Wx(i,t,e,n,s,r){let o=[],a=[],l=[],c=(m,g,y,M)=>{o.push(m,g,y),a.push(M)},h=Xx(8,18);if(r)c(-.074,.003,0,.61),c(-.016,.005,.034,.97),c(-.017,.011,0,.84),c(-.015,.004,-.03,.68),c(.038,.003,.028,.82),c(.029,.012,0,.97),c(.034,.004,-.024,.58),c(.082,.015,.002,.92),c(-.086,0,-.003,.24),c(-.008,0,.035,.29),c(-.011,0,-.033,.23),c(.079,0,-.004,.24),l.push(8,9,10,9,11,10),l.push(0,1,2,0,2,3,1,4,2,2,4,5,2,5,3,3,5,6,4,7,5,5,7,6);else for(let m=0;m<11;m++){let g=m*2.39996,y=.048+.15*h(),M=Math.cos(g),b=Math.sin(g),w=y*M,S=y*b,x=.048+.083*h(),_=.004+.0059*h(),R=.016+.049*h(),A=o.length/3;c(w+b*_,-.013,S-M*_,.46),c(w-b*_,-.013,S+M*_,.49),c(w+R*M,x,S+R*b,.95+.22*h()),l.push(A,A+1,A+2)}let f=r?860:4300,u=new i.InstancedBufferGeometry;u.setAttribute("position",new i.Float32BufferAttribute(o,3)),u.setAttribute("level",new i.Float32BufferAttribute(a,1)),u.setIndex(l);let d=new i.InstancedInterleavedBuffer(new Float32Array(f*8),8);d.setUsage(i.DynamicDrawUsage),u.setAttribute("origin",new i.InterleavedBufferAttribute(d,4,0)),u.setAttribute("turn",new i.InterleavedBufferAttribute(d,4,4)),u.instanceCount=0;let p=new i.ShaderMaterial({side:i.DoubleSide,uniforms:{clock:e,visitor:n,reach:s},defines:{LITTER:+r},vertexShader:`
   uniform vec3 visitor;
   uniform float reach, clock;
   attribute vec4 origin, turn;
   attribute float level;
   varying vec3 tint;
   void main(){
    vec3 d=origin.xyz-visitor;
    float d2=dot(d.xz,d.xz);
    float fade=1.-smoothstep(reach*.64,reach,sqrt(d2));
    vec3 p=position;
    p.xz=mat2(turn.x,-turn.y,turn.y,turn.x)*p.xz;
    #if LITTER
     tint=mix(vec3(.119,.046,.012),vec3(.529,.276,.049),turn.z);
     tint=mix(tint,vec3(.164,.226,.027),smoothstep(.774,.978,turn.z));
    #else
     float pressure=(1.-smoothstep(.02,.21,dot(d,d)))*max(p.y,0.);
     p.xz+=pressure*d.xz*1.7;
     p.y-=pressure*.59;
     p.x+=p.y*.116*sin(clock*2.56+origin.x*.98-origin.z*1.54);
     tint=mix(vec3(.035,.075,.016),vec3(.214,.295,.076),turn.z);
    #endif
    tint*=level*mix(vec3(1.),vec3(.34,.42,.53),turn.w);
    p*=origin.w*fade;
    gl_Position=projectionMatrix*viewMatrix*vec4(origin.xyz+p,1.);
   }`,fragmentShader:`
   varying vec3 tint;
   void main(){
    gl_FragColor=vec4(tint,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
   }`}),v=new i.Mesh(u,p);return v.renderOrder=6,v.frustumCulled=!1,v.name=r?"榕树草坪 · 落叶":"草丝",v.visible=!1,t.add(v),{fill(m,g,y,M,b,w,S){let x=0;for(let _ of m){let R=r?_.leaves:_.blades;if(!R||R.length===0)continue;let A=d.array;for(let P=0;P<R.length;P+=8){let I=R[P]-g,E=R[P+2]-y,C=I*I+E*E;if(C>S*S||C>8&&I*M+E*b<w*Math.sqrt(C)-.94)continue;if(x>=A.length)break;for(let F=0;F<8;F++)A[x++]=R[P+F];if(r||C>29||x+8>A.length)continue;let D=R[P+4],B=R[P+5];A[x++]=R[P]+.101*D,A[x++]=R[P+1]-.016,A[x++]=R[P+2]+.101*B,A[x++]=R[P+3]*.79,A[x++]=-B,A[x++]=D,A[x++]=1-R[P+6],A[x++]=R[P+7]}}return u.instanceCount=x/8,v.visible=!!x,x&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0),l.length/3*u.instanceCount}}}function qx(i,t,e,n,s){if(!n)return;let r={value:new i.Vector3},o={value:0},a=Wx(i,t,e,r,o,!1),l=Wx(i,t,e,r,o,!0),c=new Map,h=[],f=1e6,u=1e6,d=0,p=0,v=1e6,m=1e6,g=-1,y=0,M=!1,b=0,w=1/0;function S(R,A,P){let I=Math.floor(R/Is),E=Math.floor(A/Is);if(I===v&&E===m&&P===g)return;g!==P&&c.clear(),v=I,m=E,g=P;let C=Tm[P]+Is*Math.SQRT2,D=Math.ceil(C/Is);h.length=0;for(let[B,F]of c)(F.i-I)**2+(F.j-E)**2>D*D&&c.delete(B);for(let B=-D;B<=D;B++)for(let F=-D;F<=D;F++){if(Is*Is*(B*B+F*F)>C*C)continue;let H=I+B,T=E+F,N=H*65536+T,W=c.get(N);W||(W={i:H,j:T,when:0},c.set(N,W)),W.order=B*B+F*F,h.push(W)}h.sort((B,F)=>B.order-F.order),y=0,w=1/0,M=!0}function x(R,A,P){let I=Xx(R.i,R.j),E=Hx[A],C=Math.sqrt(E),D=[],B=[],F=0;for(let H=0;H<E;H++){let T=(R.i+(H%C+I())/C)*Is,N=(R.j+(Math.floor(H/C)+I())/C)*Is,W=I()*6.283185,J=Math.cos(W),q=Math.sin(W),G=.55+.69*I(),L=I(),O=I(),j=n(T,N);if(!j){F++;continue}if(j.kind<8||j.kind>10)continue;let V=(T- -182.62)**2+(N-75.31)**2,K=s?.(T,N)||0,rt=j.kind===10?.75:j.kind===9?1.22:1;V>3.61&&D.push(T,j.y,N,G*rt,J,q,L,K),O<(V<45?.63:V<137?.32:j.kind===9?.157:.029)&&B.push(T,j.y+.003,N,.53+.41*L,J,q,L,K)}R.blades=new Float32Array(D),R.leaves=new Float32Array(B),R.pass=(R.pass||0)+1,R.when=F>0?P+Math.min(15,1.3**R.pass):R.pass>1?1/0:P+.86}function _(R,A,P,I,E,C,D,B,F,H,T){T&&(M=!0),r.value.set(R,A,P),o.value=Tm[I],S(R,P,I);let N=B?.position.x??R,W=B?.position.z??P;if(((N-f)**2+(W-u)**2>1.44||d*C+p*D<.968)&&(M=!0),y===h.length&&E<w&&!M)return b;y===h.length&&E>=w&&(y=0,w=1/0);let J=performance.now(),q=0;for(;y<h.length;){let G=h[y++];if(E>=G.when&&(x(G,I,E),q+=Hx[I],M=!0),w=Math.min(w,G.when),q>=196||q>0&&performance.now()-J>1.24)break}if(M){let G=H?-1:Math.cos(Math.min(Math.PI,F+.55)),L=Tm[I]+1.24+Math.hypot(N-R,W-P);b=a.fill(h,N,W,C,D,G,L)+l.fill(h,N,W,C,D,G,L),f=N,u=W,d=C,p=D,M=!1}return b}return{update:_}}function Em(i=1){let t=Math.sin,e=Math.cos,n=Math.sqrt,s=Math.PI,r=2*s,o=Math.max,a=Math.min,l=T=>o(0,a(T,1)),c=(T,N,W)=>T+(N-T)*W,h=T=>()=>((T=Math.imul(1664525,T)+1013904223|0)>>>0)/4294967296,f=T=>n(T[0]*T[0]+T[1]*T[1]+T[2]*T[2]),u=(T,N,W=1)=>[T[0]+W*N[0],T[1]+W*N[1],T[2]+W*N[2]],d=T=>{let N=1/(f(T)||1);return[T[0]*N,T[1]*N,T[2]*N]},p=(T,N,W)=>[c(T[0],N[0],W),c(T[1],N[1],W),c(T[2],N[2],W)],v=(T,N,W)=>[N*e(T),W,N*t(T)],m=(T,N)=>T[0]*N[0]+T[1]*N[1]+T[2]*N[2],g=(T,N)=>[T[1]*N[2]-T[2]*N[1],T[2]*N[0]-T[0]*N[2],T[0]*N[1]-T[1]*N[0]],y=[0,1,0],M=[1,0,0],b=T=>d(g(Math.abs(T[1])>.9?M:y,T)),w=[],S=[],x=[],_=[],R=[],A=()=>{x=[],_=[],R=[]};function P(){let T=[new Float32Array(x),new Float32Array(_),new(x.length/3>65535?Uint32Array:Uint16Array)(R)];w.push(T),S.push(T[0].buffer,T[1].buffer,T[2].buffer),A()}function I(T,N){let W=T.length-1,J=a(W-1,Math.floor(N*W)),q=N*W-J,G=T[o(0,J-1)],L=T[J],O=T[J+1],j=T[a(W,J+2)],V=.5*q*(1-q),K=-V*(1-q),rt=V*q;return[0,1,2].map(Q=>c(L[Q],O[Q],q)+K*(G[Q]-L[Q]+O[Q]-L[Q])+rt*(O[Q]-j[Q]+O[Q]-L[Q]))}function E(T,N,W,J,q,G,L=0,O=0){let j,V=O,K=T[0],rt=0;for(let Q=0;Q<=q;Q++){let ut=Q/q,xt=q===T.length-1?T[Q]:I(T,ut),nt=Q===q?xt:q===T.length-1?T[Q+1]:I(T,(Q+1)/q),lt=d(u(nt,K,-1));j=j?d(u(j,lt,-m(j,lt))):b(lt);let Y=g(lt,j);V+=f(u(xt,K,-1))*.445,rt=x.length/3;let st=c(N,W,ut**.82)*(1+L*.057*t(ut*11+O));for(let it=0;it<=J;it++){let at=r*it/J,ct=e(at),Rt=t(at),St=j[0]*ct+Y[0]*Rt,Ct=j[1]*ct+Y[1]*Rt,X=j[2]*ct+Y[2]*Rt,Ft=L*(.123*e(3*at+ut*2.7-O)+.083*e(6*at+ut*1.8)+.065*t(9*at-ut*3.4+O)),Ot=st*(1+Ft),Qt=xt[1]+Ot*Ct,wt=(.63+.33*l(Qt*.43))*(.65+.21*Ct+.42*o(0,.42*St+.804*Ct+.42*X));if(x.push(xt[0]+St*Ot,Qt,xt[2]+X*Ot),_.push(O+it/J*o(.08,3.15*N),V,G*wt*(1+Ft*1.05),o(0,.42*St+.804*Ct+.42*X)),Q&&it){let Ut=rt+it,At=Ut-J-1;R.push(At-1,At,Ut,At-1,Ut,Ut-1)}}K=xt}return Q=>I(T,Q)}function C(T,N,W,J,q,G,L,O=0){let j=d(u(N,T,-1)),V=b(j),K=g(j,V),rt=u([e(J)*V[0],e(J)*V[1],e(J)*V[2]],K,t(J)),Q=g(j,rt),ut=L?2:1,xt=x.length/3,nt=q%2*.5+.003,lt=1-Math.floor(q/2)*.5-.497;for(let Y=0;Y<=ut;Y++){let st=Y/ut,it=p(T,N,st);if(Y===1&&ut===2){let ct=L*W;it[0]+=Q[0]*ct,it[1]+=Q[1]*ct+O*.21,it[2]+=Q[2]*ct}let at=.5*W*(1-.17*st);for(let ct=0;ct<2;ct++){let Rt=(Y===ut?W*L:0)*(ct-.5),St=ct?at:-at;x.push(it[0]+rt[0]*St+Q[0]*Rt,it[1]+rt[1]*St+Q[1]*Rt,it[2]+rt[2]*St+Q[2]*Rt),_.push(nt+ct*.494,lt+st*.494,G*(.78+.26*st+(ct-.5)*L),st)}if(Y){let ct=xt+Y*2;R.push(ct-2,ct-1,ct+1,ct-2,ct+1,ct)}}}function D(){let T=h(95536),N=h(18078),W=h(21337),J=()=>2*T()-1,q=.86,G=h(90732),L=i===0?0:1;E([[0,-.38,0],[.07,1.42,.026],[.32,3.17,-.15],[-.47,5.86,-.14],[.26,8.9,.28],[-.36,11.67,.63]],1.58,.28,21+L*9,15+L*5,q,1.33);for(let V=0;V<33;V++){let K=V*2.399963,rt=.128+T()**2*.35,Q=2.41+T()**2*3.41,ut=1.12+T()*.5,xt=J()*.41,nt=v(K+xt,Q,-.22),lt=[v(K+xt,.62,3.35+T()*2),v(K+xt*.4,ut*.93,1.67),v(K,ut+.41,.36),v(K+xt*.16,a(Q*.88,ut+.83),.094),v(K+xt*.42,Q*.87,.013),nt],st=E(lt,rt+.06,.022,rt>.3?10:6,8+L*4,q*(.73+T()*.52),.94,K)(.64);Q>3.12&&(L||V%2===0)&&E([st,u(st,v(K+.35,.33,.03)),v(K+.23,Q*.86,-.012),v(K+.175,Q+.34,-.095)],rt*.31,.016,4,4,.66,.42,K)}for(let V=0;V<45;V++){let K=V*2.4+.075*J(),rt=J()*.78,Q=1.81+.3*J(),ut=2.73+T()*4.07,xt=[v(K,Q+.126,-.22),v(K+rt*.195,Q,.78),v(K+rt*.493,Q*.84,ut*.56),v(K+rt*.718,1.25,ut*.853),v(K+rt,1.04,ut)];E(xt,.047+T()**2*.2,.05+T()*.202,5,6+L*2,q*(.66+T()*.58),.74,K)}for(let V=0;V<39;V++){let K=V*2.4+.18*G(),rt=1.935+G()*.347,Q=2.21+4.9*G(),ut=.028+.094*G()**1.3,xt=(G()-.5)*1.33,nt=[];for(let lt=0;lt<7;lt++){let Y=lt/6,st=K+xt*Y+.054*t(8.317*Y+K);nt.push(v(st,rt-.47*Y-.516*Y*Y+.141*t(7.3*Y+K),-.141+Y*Q))}L||V%2===0?E(nt,ut,ut*(.68+G()*.58),4,6,.568+G()*.35,.81,K):(G(),G())}let O=[];function j(V,K,rt){let Q=Math.hypot(V[0],V[2]),ut=rt&&Q<4.95,xt=ut?V[1]+.18:a(V[1]-(rt?1.79:2.5),.64+N()*4.8);if(xt<=.19)return;let nt=ut?5:1+L+(N()>.77?1:0),lt=N()*r,Y=N()-.5,st=[V[0]*a(1,3.52/Q),-.18,V[2]*a(1,3.52/Q)];for(let it=0;it<nt;it++){let at=ut?K*(it?.215+.286*N():1.21):a(.026,K)*(.617+.51*N()),ct=xt*(ut?1:.39+N()*.61),Rt=[V];for(let St=1;St<=6;St++){let Ct=St/6,X=v(lt+it*2.44+St*.83,(ut?.181:.051)*(.44+N()),0),Ft=ut?p(V,st,Ct):u(V,[Y*.186*Ct,-ct*Ct,Y*.23*Ct]);Rt.push(u(Ft,X))}if(ut&&!it)for(let St=0;St<5;St++){let Ct=St*2.397+lt;E([Rt[5],u(st,v(Ct,.24,.32)),u(st,v(Ct,.58,.185)),u(st,v(Ct,1.26,.092))],at*.78,.019,4,3,.78,.73,Ct)}E(Rt,at,at*(ut?1.26:.084),ut&&!it?7:3,ut?6:3,q*(.5+N()*.44),.58,lt)}}for(let V=0;V<25;V++){let K=V*2.39996+J()*.177,rt=V/25,Q=V%2?1:-1,ut=c(14.77,3.19,rt**1.47)*(.878+.214*T()),xt=5.04+rt*10.83+J()*.83,nt=[v(K-.74*Q,.26,1.37+rt*3.87),v(K-.133*Q,ut*.165,3.42+rt*3.53),v(K+.112*Q,ut*.423,xt*.74+J()*.63),v(K-.097*Q,ut*.754,xt*.83+J()*.31),v(K,ut,xt)],lt=E(nt,.615-rt*.365,.048,L?10:V<12?8:5,L?17:V<12?11:8,q*(.83+.18*T()),.83,K);if(V<12){let Y=lt(V%4===0?.62:.27+.135*T());j(Y,V%3===0?.125:.074,V!==2&&V!==7);for(let st=0;st<6;st++)j(lt(.25+T()*.6),.011+.035*T(),!1)}for(let Y=0;Y<9;Y++){let st=.394+.075*Y,it=lt(st),at=Y%2===0?1:-1,ct=K+at*(.42+T()*.93),Rt=.84+(1.04+T()*2.33)*(1.19-.428*st),St=u(it,v(ct-.245*at,Rt*.47,.45+J()*.79)),Ct=u(St,v(ct+.121*at,Rt*.53,.68+J()*.86));Ct[1]=a(16.9,Ct[1]);let X=E([it,St,Ct],.058+.14*(1-st),.025,L?5:V<12?4:3,L?4:V<12?3:2,q*.86,.53,ct);V<12&&T()<.46&&j(X(.41+.57*T()),.011+T()*.014,!1);for(let Ft=0;Ft<4;Ft++){let Ot=X(.27+Ft*.237),Qt=ct+1.37*J(),wt=u(Ot,v(Qt,.54+T()*.82,.24+J()*.88));(L||V<12&&Ft%2===0)&&E([Ot,wt],.031,.006,3,1,.615),O.push([wt,Qt])}}}P();for(let V=0;V<O.length;V++){let[K,rt]=O[V],Q=K[1],ut=l((Math.hypot(K[0],K[2])-6)/8),xt=l((Q-4)/12),nt=l(.46+.052*(K[0]+K[2])),lt=.181+.181*xt+.294*ut+.18*nt+.233*xt*nt,Y=.98+.61*W();for(let st=0;st<8;st++){let it=rt+W()*4.84-2.42,at=st*2.39996+V*.17,ct=Y*(.67+.67*W()),Rt=v(at,.18+.51*W(),(W()-.45)*.69),St=u(K,Rt,.182),Ct=(st%4===0?-.63:.07)+.65*xt-.285*ut+(W()-.47)*1.24,X=u(St,d(u(v(it,1,Ct),Rt)),ct),Ft=ct*(.775+.261*W()),Ot=(W()-.5)*2.97,Qt=lt*(.58+W()*.81)*(st%4===0?.85:1),wt=(W()-.44)*.55;st>(L?6:4)||C(St,X,Ft*(L?1:1.18),Ot,st%5===0?0:1,Qt,st<(L?5:Q<6.5?3:1)?wt:0,.33)}}P()}D();function B(T,N){if(T===3){H(N);return}if(T===4){F(N);return}let W=h(13473+T*374),J=h(61738+T*611),q=h(87512+T*143),G=T===0,L=T===2,O=G?.193:L?.158:.228,j=W()*r,V=.12+W()*.28,K=L?7.47:G?6.02:6.49,rt=[[0,-.41,0],v(j,.033,.18),v(j,V*.44,K*.205),v(j-.42,V*.91,K*.435),v(j+.21,V*1.37,K*.648),v(j-.12,V*1.71,K*.847),v(j+.24,V*2.17,K)],Q=E(rt,O*1.46,O*.32,N?9:5,N?8:5,.96,.53,j);if(N)for(let lt=0;lt<6;lt++){let Y=(lt+q()*.76)*r/6;E([Q(.15+q()*.12),v(Y,O*(1.09+q()*.58),.124),v(Y+.215,O*(2.15+1.58*q()),-.25)],O*(.26+q()*.36),O*.09,4,2,.71)}let ut=L?4:5,xt=[],nt=G?3.61:L?3.06:3.86;for(let lt=0;lt<ut;lt++){let Y=lt*2.39996+j+(W()-.5)*.63,st=lt/(ut-1),it=Q(.397+.338*st+.072*W()),at=nt*(.871+.247*W()+.123*e(Y-j)),ct=v(Y,at*(.239+.195*W()),.91+.86*W()),Rt=u(it,ct),St=u(p(it,Rt,.536),v(Y+1.37,(W()-.5)*.395,.11)),Ct=O*(.76-.33*st)*(.944+.12*W()),X=E([it,St,Rt],Ct,Ct*.53,N?6:4,N?3:2,.844,.37,Y);for(let Ft=0;Ft<3;Ft++){let Ot=(Ft+.116+.56*W())/3,Qt=Y+(Ft===1?-1:1)*(.144+.501*W()),wt=(G?4.13:L?4.94:4.23)+(L?4.61:4.8)*Ot+(W()-.425)*1.22,Ut=Ft===0?X(.54+W()*.41):Rt,At=v(Qt,at*(1-.812*Ot**(L?1.64:2.21))*(1.047+.218*W()),o(Ut[1]+.39,wt)),Mt=u(p(Ut,At,.47),v(Qt+1.45,(W()-.5)*.758,.157-.49*W())),k=E([Ut,Mt,At],Ct*(.48+.23*W()),.017,N?4:3,2,.863,.38,Qt),U=N?3:2;for(let et=0;et<U;et++){let bt=(et+.73)/U,vt=k(bt),Pt=Qt+(et%2?1:-1)*(.91+.83*J()),Lt=u(vt,v(Pt,(.42+.376*J())*(et===U-1?.638:1),.13+.713*J()));N&&E([vt,Lt],.028+.019*J(),.009,3,1,.682),xt.push([Lt,Pt,Ot])}}}P();for(let[lt,Y,st]of xt){let it=N?6:3,at=l((lt[1]-3.12)*.176);for(let ct=0;ct<it;ct++){let Rt=Y+ct*2.39996+(q()-.5)*.88,St=(G?1.54:L?1.53:1.66)*(N?1:1.43)*(.765+q()*.446),Ct=(ct?.41*st-.91:.26)+q()*(ct?1.468:1.032)-(G?.148:0),X=u(lt,d(v(Rt,.762+q()*.45,Ct)),St),Ft=(.419+at*.466)*(.733+q()*.415),Ot=L?2:G?0:1;C(lt,X,St*(.84+q()*.252),(q()-.49)*2.75,Ot,Ft,N&&ct%2?(q()-.47)*.46:0,.36)}}P()}function F(T){let N=h(725494),W=h(72155),J=[];for(let q=0;q<12;q++){let G=q*2.4+N()*.47,L=(q+N()*.71)/12,O=v(G,.038+N()*.098,-.045),j=(.28+.562*L)*(.894+N()*.166),V=v(G-.27,.144+.077*N(),.072+.451*j),K=v(G,(.434+.105*N())*(1-.743*L*L),j);(T||q%3===0)&&E([O,V,K],.021,.006,3,2,.542),J.push([K,G,L]),T&&J.push([u(p(V,K,.56),v(G+1.19,.118,.036)),G+1.21,L])}P();for(let[q,G,L]of J)for(let O=0;O<(T?5:4);O++){let j=G+O*2.39996+W()*.61,V=(T?.27:.392)*(.731+.5*W()),K=u(q,d(v(j,1,O?-.63+W()*1.21:.77+W()*.75)),V);K[1]=o(.036,a(K[1],.911+.057*t(j+L))),C(q,K,V*(1.04+.29*W()),(W()-.532)*2.91,O%3===0?0:1,(.411+.442*L)*(.866+.238*W()),0)}P()}function H(T){let N=h(83463),W=[0,-.34,0],J=[.04,7.83,.08];E([W,[.02,.24,.07],[.088,1.62,.104],[.061,3.7,.076],[.048,5.86,.097],[.04,6.77,.068],J],.248,.11,T?11:7,T?7:4,1.08,.19);let q=[];for(let G=0;G<(T?19:14);G++){let L=G*2.4,O=G/19,j=2.46-1.65*O**2,V=-1.54+4.883*O,K=J;for(let rt=1;rt<=4;rt++){let Q=rt/4,ut=u(J,v(L,j*Q,(V+1.78+.18*N())*Q-2.12*Q*Q));T&&E([K,ut],.043-.008*rt,.039-.008*rt,3,1,.76),q.push([K,ut,G,rt]),K=ut}}P();for(let[G,L,O,j]of q){let V=d(u(L,G,-1)),K=d(g(V,y));for(let rt of[-1,1]){let Q=u(u(L,K,rt*.61),V,.19);Q[1]-=.32,C(G,Q,.82,1.53,3,.66+N()*.51,T?.17:0)}}P()}for(let T=0;T<5;T++)B(T,!0),B(T,!1);return{meshes:w,buffers:S}}function Yf(i,t,e,n,s,r=!1,o=null){let a=n==="leaf",l=n==="card";return new i.ShaderMaterial({side:i.DoubleSide,defines:{[a?"SPRIG":l?"GROVE":"BARK"]:1,PLANTED:+r,SUNSPOTS:+!!o},uniforms:{albedo:{value:t},clock:e,sun:{value:s},...o?{canopy:o}:{}},vertexShader:`
   varying float mist;
   ${Vx}
   uniform float clock;
   uniform vec3 sun;
   attribute vec4 elm;
   #if PLANTED
    attribute vec4 offsetScale;
    attribute vec4 shape;
    attribute vec3 tint;
    varying float coverage;
   #endif
   #if SUNSPOTS
    varying vec3 gap;
   #endif
   varying vec2 uv0;
   varying vec3 light;
   void main(){
    vec3 p=position;
    uv0=elm.xy;
    #if PLANTED
     coverage=shape.w;
     if(abs(coverage)>1.5){
      float u=smoothstep(0.,shape.z<0.?.73:.205,clock-(abs(coverage)-2.));
      coverage=coverage<0.?-max(.0001,u):u;
     }
    #endif
    #ifdef GROVE
     // A far crown tile is drawn only beyond the 3D branch range.
     vec3 origin=offsetScale.xyz;
     vec2 axis=normalize(vec2(cameraPosition.z-origin.z,origin.x-cameraPosition.x));
     p.xz=axis*position.x*offsetScale.w;
     p.y=position.y*shape.x;
     p+=origin;
     uv0=vec2(shape.y,max(shape.z,0.))+uv0*vec2(1./3.,.5);
     light=tint;
    #else
     #if PLANTED
      p=form(p,shape.z);
      p.xz=mat2(shape.x,-shape.y,shape.y,shape.x)*p.xz;
      p.y*=offsetScale.w;
      p+=offsetScale.xyz;
      light=tint;
     #else
      light=vec3(1.);
     #endif
     #ifdef SPRIG
      float sway=sin(dot(p.xz,vec2(.54,.66))+clock*1.68);
      float flutter=sin(clock*3.86+p.z*2.03+p.y*3.15);
      p+=vec3(.019,.008,.011)*elm.w*(sway+.42*flutter);
      float t=elm.z/(1.+.363*max(elm.z-.454,0.));
      float rim=clamp(t-.27,0.,1.);
      vec3 ray=normalize(cameraPosition-(modelMatrix*vec4(p,1.)).xyz);
      float backlit=max(0.,-dot(ray,sun));
      light*=t*mix(vec3(.883,.822,.944),vec3(1.371,1.177,.973),rim);
      light+=vec3(.474,.387,.051)*backlit*backlit*(.17+.69*rim)*t;
     #else
      #if SUNSPOTS
       gap=vec3((position.xz-position.y*sun.xz/sun.y+29.)/48.,shape.z<=0.?elm.w:-1.);
      #endif
      float ankle=1.-smoothstep(.037,1.27,position.y);
      light=vec3(.806,.89,.941)*elm.z*light.g;
      light*=mix(vec3(1.),vec3(.627,.89,.545),ankle);
     #endif
    #endif
    vec4 mvPosition=modelViewMatrix*vec4(p,1.);
    gl_Position=projectionMatrix*mvPosition;
    float d=length(mvPosition.xyz);
    mist=min(1.,smoothstep(53.,422.,d)*.92+.13*(1.-exp(-d*.010)));
   }`,fragmentShader:`
   varying float mist;
   uniform sampler2D albedo;
   #if SUNSPOTS
    uniform sampler2D canopy;
   #endif
   #if PLANTED
    varying float coverage;
   #endif
   #if SUNSPOTS
    varying vec3 gap;
   #endif
   varying vec2 uv0;
   varying vec3 light;
   void main(){
    vec4 texel=texture2D(albedo,uv0);
    #if !defined(BARK)
     float footprint=max(fwidth(uv0.x),fwidth(uv0.y));
     #ifdef SPRIG
      float cutoff=mix(.47,.275,smoothstep(.0017,.011,footprint));
     #else
      float cutoff=mix(.48,.32,smoothstep(.0017,.019,footprint));
     #endif
     if(texel.a<cutoff)discard;
    #endif
    #if PLANTED
     // Complementary screens avoid transparent sorting at a level change.
     if(coverage<.9999){
      vec3 seed=fract(floor(gl_FragCoord.xyx)*.1031);
      seed+=dot(seed,seed.yzx+33.33);
      float threshold=fract((seed.x+seed.y)*seed.z);
      if(coverage>=0. ? threshold>=coverage : threshold< -coverage)discard;
     }
    #endif
    #if defined(BARK)
     vec3 detail=texture2D(albedo,uv0*vec2(2.617,1.728)+vec2(3.764,.428)).rgb;
     float relief=.46+2.138*detail.g;
     texel.rgb*=relief;
    #endif
    vec3 lit=texel.rgb*light;
    #if SUNSPOTS
     // Reproject canopy gaps onto sub-canopy wood along the sun vector.
     // The footprint remains fixed in the world as the viewer walks.
     if(gap.z>=0.){
      vec3 layer=texture2D(canopy,gap.xy).rgb;
      float edge=max(abs(gap.x-.604167),abs(gap.y-.604167));
      float exposure=mix(layer.b*layer.b,1.-layer.r,smoothstep(.211,.245,edge));
      float glow=smoothstep(.031,.583,exposure);
      float direct=(.068+.925*gap.z)*smoothstep(.091,.412,light.g);
      lit+=texel.rgb*vec3(1.294,.969,.702)*glow*direct;
     }
    #endif
    #if PLANTED
     lit=mix(lit,vec3(.546,.687,.784),mist);
    #endif
    gl_FragColor=vec4(lit,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>

   }`})}function Rm(i,[t,e,n],s){let r=s?new i.InstancedBufferGeometry:new i.BufferGeometry;return s&&(r.setAttribute("offsetScale",new i.InterleavedBufferAttribute(s,4,0)),r.setAttribute("shape",new i.InterleavedBufferAttribute(s,4,4)),r.setAttribute("tint",new i.InterleavedBufferAttribute(s,3,8)),r.instanceCount=0),r.setAttribute("position",new i.BufferAttribute(t,3)),r.setAttribute("elm",new i.BufferAttribute(e,4)),r.setIndex(new i.BufferAttribute(n,1)),s||r.computeBoundingSphere(),r}var E3=[[1.022,.97,.795],[.945,.984,.945],[1.015,1.032,1.024],[1.28,1.04,.674],[.927,.963,.836],[1.08,1.06,.845],[1.292,1.114,.727],[1.114,.97,.91],[1.174,.95,.841],[1.092,.9,1.1],[1.018,1.032,.874],[1.158,1.044,.819],[.99,1.02,1.04],[1.115,1.02,.901],[1,1.035,.845]];function R3(i){let t=new Float32Array(i.byteLength/10*16),e=[],n,s=0;return kx(i,(r,o,a,l,c,h,f,u,d)=>{let p=Math.floor(r/32)*32+16,v=Math.floor(a/32)*32+16;(!n||p!==n.x||v!==n.z)&&(n={x:p,z:v,start:s,end:s,data:t,range:0},e.push(n));let m=E3[d],g=u*(.924+.081*Math.sin(27*f));t[s++]=r,t[s++]=o,t[s++]=a,t[s++]=l,t[s++]=h,t[s++]=c,t[s++]=c*Math.cos(f),t[s++]=c*Math.sin(f),t[s++]=m[0]*g,t[s++]=m[1]*u,t[s++]=m[2]*(2*u-g),t[s++]=.85+.154*Math.cos(10*f)+.142*Math.min(1.7,h),t[s++]=Gx(l,f),s+=3,n.end=s}),e}async function Yx(i,t){let e=new Map,n=!1;async function s(a,l){let c=a+"_"+l,h={cx:-182.62+a*832,cz:75.31+l*832,controller:new AbortController};e.set(c,h);try{let f=await fetch(i+"stands/"+c+".bin",{signal:h.controller.signal});if(!f.ok)throw Error("Green stand "+c+": "+f.status);let u=await f.arrayBuffer();!n&&e.get(c)===h&&(h.patches=R3(u),t())}catch(f){if(f.name==="AbortError")return;if(h.unavailable=!0,a===0&&l===0)throw f;console.warn(f)}}let r=[];function o(a,l,c,h,f,u){r.length=0;for(let d=-1;d<=2;d++)for(let p=-2;p<=1;p++){let v=d+"_"+p,m=e.get(v),g=Math.max(0,Math.abs(a- -182.62-d*832)-832*.5),y=Math.max(0,Math.abs(l-75.31-p*832)-832*.5),M=g*g+y*y;if(!m)M<(u+29)**2&&s(d,p).catch(b=>console.warn(b));else if(M>(u+125)**2)m.controller.abort(),e.delete(v);else if(m.patches)for(let b of m.patches){let w=b.x-a,S=b.z-l,x=w*w+S*S;if(x>(u+24)**2)continue;let _=Math.sqrt(x);_>54&&c*w+h*S<_*f-37||(b.range=x,r.push(b))}}return r.sort((d,p)=>d.range-p.range),r}return await s(0,0),{scan:o,regions:e,dispose(){n=!0;for(let a of e.values())a.controller.abort();e.clear(),r.length=0}}}var C3=[[18,43,253,49e3],[32,71,312,113e3],[49,99,367,228e3]],I3=[new Float32Array([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0]),new Float32Array([0,0,1,0,1,0,1,0,0,1,1,0,1,1,1,0]),new Uint16Array([0,1,2,2,1,3])],Zx=Math.cos,P3=Math.sqrt,ra=Math.min,Qx=Math.max,Im=i=>Qx(0,ra(i,1)),Jx=i=>ra(2,Qx(0,i|0));function Kx(i,t){let e=0;for(let r of i)e+=r[0].length/3;if(!t||t.byteLength!==Math.ceil(e/4)*3)return;let n=new Uint8Array(t),s=0;for(let[,r]of i)for(let o=2;o<r.length;o+=4){let a=(s>>2)*3,l=s++&3,c=l!==3?n[a+l]&63:n[a]>>6|n[a+1]>>6<<2|n[a+2]>>6<<4;r[o]*=2.34*(c/63)**2}}function $x(i,t,e){let s=new Float32Array(289);for(let r=0;r<289;r++){let o=r%17*.875-7,a=Math.floor(r/17)*.875-7;s[r]=Math.max(-.55,Math.min(.55,t(-182.62+o,75.31+a)-e))}for(let r=0;r<i.length;r+=3){let o=i[r+1];if(o>1.4)continue;let a=i[r]/.875+8,l=i[r+2]/.875+8;if(a<=0||l<=0||a>=16||l>=16)continue;let c=Math.floor(a),h=Math.floor(l),f=h*17+c,u=a-c,d=l-h,p=(s[f]*(1-u)+s[f+1]*u)*(1-d)+(s[f+17]*(1-u)+s[f+17+1]*u)*d;i[r+1]+=p*Im(1.4-o)-.028*Im(1-o)}}async function jx(i){if(typeof Worker<"u"){let e,n;try{let s="self.onmessage=e=>{const t=("+Em.toString()+")(e.data);("+wm.toString()+")(t);postMessage(t.meshes,t.buffers)}";return n=URL.createObjectURL(new Blob([s],{type:"text/javascript"})),e=new Worker(n),await new Promise((r,o)=>{e.onmessage=a=>r(a.data),e.onerror=a=>{a.preventDefault(),o(a)},e.postMessage(i)})}catch{}finally{e?.terminate(),n&&URL.revokeObjectURL(n)}}let t=Em(i);return wm(t),t.meshes}function Cm(i,t,e,n,s){let r=new i.InstancedInterleavedBuffer(new Float32Array(e*11),11,1);r.setUsage(i.DynamicDrawUsage);let o=0,a=n.map(([l,c])=>{o+=l[2].length/3;let h=Rm(i,l,r);h.userData.plant=l[3];let f=new i.Mesh(h,c);return f.name=s,f.renderOrder=c.defines.BARK?4:c.defines.SPRIG?5:7,f.frustumCulled=!1,t.add(f),f});return{n:0,count:e,cost:o,releaseBuffers(){for(let l of a)l.geometry.dispose()},replace(l){this.cost=0;for(let c=0;c<a.length;c++){let h=a[c];h.geometry.dispose(),h.geometry=Rm(i,l[c],r),h.geometry.userData.plant=l[c][3],this.cost+=l[c][2].length/3}},add(l,c,h,f,u,d,p,v,m,g,y){if(this.n>=e)return!1;let M=this.n++*11,b=r.array;return b[M++]=l,b[M++]=c,b[M++]=h,b[M++]=f,b[M++]=u,b[M++]=d,b[M++]=p,b[M++]=v,b[M++]=m,b[M++]=g,b[M]=y,!0},flush(){this.n&&(r.clearUpdateRanges(),r.addUpdateRange(0,this.n*11),r.needsUpdate=!0);for(let l of a)l.geometry.instanceCount=this.n,l.visible=this.n>0}}}function L3(i,t,e,n){let s=new i.PlaneGeometry(48,48,32,32);s.rotateX(-Math.PI/2);let r=s.attributes.position;for(let l=0;l<r.count;l++)r.setY(l,e(-182.62-5+r.getX(l),75.31-5+r.getZ(l))+.008);let o=new i.ShaderMaterial({uniforms:{roots:{value:n}},transparent:!0,blending:i.CustomBlending,blendSrc:i.ZeroFactor,blendDst:i.SrcColorFactor,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
   uniform sampler2D roots;
   varying vec2 vUv;
   void main(){
    vec2 m=texture2D(roots,vUv).rg;
    vec3 t=mix(vec3(1.),vec3(.38,.45,.55),m.r);
    t*=mix(vec3(1.),vec3(.46,.45,.41),m.g);
    gl_FragColor=vec4(t,1.);
    #include <colorspace_fragment>
   }`}),a=new i.Mesh(s,o);return a.name="榕树 · 冠影",a.position.set(-182.62-5,0,75.31-5),t.add(a),a}async function ty({THREE:i,root:t,url:e,quality:n=1,height:s,ground:r,shade:o,renderer:a,sun:l,canopy:c,bakedRoot:h=!1}){let f=String(e).replace(/\/?$/,"/"),u=Jx(n),d=new i.TextureLoader,p={value:0},v=l||new i.Vector3(.42,.804,.42).normalize(),m=[],g=!0,y=!1;async function M(Ut){let At=u<2&&(Ut==="sprig"||Ut==="bark"),Mt=await d.loadAsync(f+Ut+(At?"-q"+u:"")+".webp");return y?(Mt.dispose(),Mt):(m.push(Mt),Ut!=="roots"&&(Mt.colorSpace=i.SRGBColorSpace),Ut==="bark"&&(Mt.wrapS=Mt.wrapT=i.RepeatWrapping,Mt.anisotropy=ra(u===0?1:4,a?.capabilities.getMaxAnisotropy()||1)),Mt)}let b=new i.Group;b.name="中心大榕树与校园植被";let w,S,x,_=new Set;function R(){y=!0,x?.abort(),w?.dispose(),S?.dispose(),b.removeFromParent(),b.traverse(Ut=>{Ut.geometry?.dispose(),Ut.material&&_.add(Ut.material)});for(let Ut of _)Ut.dispose();for(let Ut of m)Ut.dispose();_.clear(),m.length=0,b.clear()}let A=Yx(f,()=>{g=!0}).then(Ut=>(y&&Ut.dispose(),w=Ut)),[P,I,E,C,D,B]=await Promise.all([jx(u===0?0:1),M("bark"),M("sprig"),M("grove"),h?null:M("roots"),fetch(f+"canopy"+(u===0?0:1)+".bin").then(Ut=>Ut.ok?Ut.arrayBuffer():null).catch(()=>null),A]).catch(Ut=>{throw R(),Ut});Kx(P,B);let F=s(-182.62,75.31);$x(P[0][0],s,F);let H=Yf(i,I,p,"wood",v,!0,c),T=Yf(i,E,p,"leaf",v,!0),N=Yf(i,C,p,"card",v,!0),W=Ut=>[[P[Ut],H],[P[Ut+1],T]],J=["荔枝","榕树","乔木","棕榈","灌木"],q=Cm(i,b,1,W(0),"南科大中心 · 大榕树"),G=[];for(let Ut=0;Ut<10;Ut++)G.push(Cm(i,b,Ut%2?518:137,W(2+Ut*2),J[Ut>>1]));let L=Cm(i,b,5600,[[I3,N]],"林缘"),O=[q,...G,L],j=D?L3(i,b,s,D):null;t.add(b);let V=qx(i,b,p,r,o);S=zx(i,b,f,E,p);let K=Ox(i,b),rt={planters:0,sprigs:0,grass:0,branches:0,backdrop:0,triangles:0,cells:0,batches:0},Q=u>0?1:0,ut=Q,xt=0,nt=[];nt[ut]=B;function lt(Ut,At,Mt){let k=Ut===0?0:1;if(Q!==k&&(Q=k,xt=p.value+.72),ut===k||x||p.value<xt||(At- -182.62)**2+(Mt-75.31)**2>13689)return;x=new AbortController;let U=f+"canopy"+k+".bin";Promise.all([jx(k),nt[k]||fetch(U,{signal:x.signal,priority:"low"}).then(et=>et.ok?et.arrayBuffer():null).catch(()=>null)]).then(([et,bt])=>{y||(bt&&(nt[k]=bt),Q===k&&(Kx(et,bt),$x(et[0][0],s,F),q.replace(et),g=!0,ut=k))}).finally(()=>{x=null})}let Y=!0,st=0,it=!1,at=1/0,ct=1e5,Rt=1e5,St=0,Ct=0,X=-1,Ft=1/0;function Ot(Ut,At,Mt,k,U){if(k===0){let et=Ut===4,bt=et?2.16:15.2;L.add(At[Mt],At[Mt+1]+(et?.49:5.1)*At[Mt+4],At[Mt+2],bt*(At[Mt+7]>0?At[Mt+5]:-At[Mt+5]),bt*At[Mt+4],Ut%3/3,Ut<3?.5:0,U,At[Mt+8],At[Mt+9],At[Mt+10])}else G[Ut*2+2-k].add(At[Mt],At[Mt+1],At[Mt+2],At[Mt+4],At[Mt+6],At[Mt+7],At[Mt+12],U,At[Mt+8],At[Mt+9],At[Mt+10])}let Qt=new i.Vector3;function wt(Ut,At){if(y)return;let{x:Mt,z:k,camera:U}=At,et=Jx(At.quality??u);p.value=At.time??p.value+Ut,lt(et,Mt,k);let[bt,vt,Pt,Lt]=C3[et],_t=At.yaw||0,gt=-Math.sin(_t),Dt=-Zx(_t);if(U){Qt.set(0,0,-1).applyQuaternion(U.quaternion);let _e=Math.hypot(Qt.x,Qt.z);_e>.05&&(gt=Qt.x/_e,Dt=Qt.z/_e)}let qt=!!At.panorama,$=U?Math.atan(Math.tan(U.fov*.008726646)*U.aspect):1.42,pt=qt?-1:Zx(ra(Math.PI,$+.47)),ot=Math.abs(at-pt)>.015;ot&&(at=pt,g=!0);let yt=V?.update(Mt,At.y??F,k,et,p.value,gt,Dt,U,$,qt,ot)||0;rt.triangles+=yt-rt.grass,rt.grass=yt;let It=K(Mt,k);rt.triangles+=It-rt.planters,rt.planters=It;let Nt=S.update(Mt,k,gt,Dt,pt,et,p.value,ot);rt.triangles+=(Nt-rt.sprigs)*4,rt.sprigs=Nt;let Zt=(Mt-ct)*(Mt-ct)+(k-Rt)*(k-Rt);if(!g&&et===X&&Zt<.75&&St*gt+Ct*Dt>.982&&p.value<Ft)return;let dt=Zt>16||et!==X||gt*St+Dt*Ct<.647;Ft=1/0,ct=Mt,Rt=k,St=gt,Ct=Dt,X=et,g=!1;let Gt=w.scan(Mt,k,gt,Dt,pt,Pt);for(let _e of O)_e.n=0;let Bt=0,Et=Math.hypot(Mt- -182.62,k-75.31),te=Et<31||(-182.62-Mt)*gt+(75.31-k)*Dt>=Et*pt-26,ue=Et<vt*.94+(Y?21:18);(dt||ue!==Y)&&(st=dt||!te||qt?0:p.value+2,Y=ue);let he=st>1&&p.value<st-2+.73;if(he&&(Ft=ra(Ft,st-2+.732)),te&&(Y||he)?(it=!1,q.add(-182.62,F,75.31,1,1,0,-1,he?Y?st:-st:1,1,1,1)):!it&&Et>193&&(q.releaseBuffers(),it=!0),te&&(!Y||he)&&Et<Pt+46){let _e=et===0?45.48:44.41,xe=et===0?.764:et===1?.718:.65;L.add(-182.62,F+(et===0?8.87:8.62),75.31,_e,_e,2/3,-1,he?Y?-st:st:1,xe,xe,xe)}Bx(L,Mt,k,gt,Dt,pt),j&&(j.visible=Et<95);for(let _e of Gt){let xe=_e.data;for(let Ne=_e.start;Ne<_e.end;Ne+=16){let Ds=xe[Ne],sn=xe[Ne+2],dn=xe[Ne+3],Ns=Ds-Mt,Lr=sn-k,Dr=dn===4,rs=Dr?bt*1.93+32:Pt,Aa=Ns*Ns+Lr*Lr;if(Aa>rs*rs)continue;let ri=P3(Aa);if(ri>27&&Ns*gt+Lr*Dt<ri*pt-13)continue;let os=dn*2,Nr=G[os],Us=G[os+1],Ur=xe[Ne+11]*(Dr?.474:1),as=xe[Ne+13]-1,Oi=0;ri<bt*Ur+(as===2?1.3:0)&&Nr.n<Nr.count&&(Bt+Nr.cost<=Lt||ri<=10)?(Oi=2,Bt+=Nr.cost):ri<vt*Ur+(as===1?2:0)&&Us.n<Us.count&&(Bt+Us.cost<=Lt||ri<=15)&&(Oi=1,Bt+=Us.cost),(dt||as<0||as!==Oi)&&(xe[Ne+13]=Oi+1,xe[Ne+14]=as,xe[Ne+15]=!dt&&as>=0&&ri<vt*Ur+9?p.value+2:0);let Fs=xe[Ne+15];Fs>1.5&&p.value<Fs-2+.205?(Ot(dn,xe,Ne,Oi,Fs),Ot(dn,xe,Ne,xe[Ne+14],-Fs),Ft=ra(Ft,Fs-2+.207)):Ot(dn,xe,Ne,Oi,Oi?1:Im((rs-ri)/(Dr?9:32)))}}rt.branches=rt.batches=0,rt.triangles=rt.planters+rt.grass+4*rt.sprigs;for(let _e of O)_e.flush(),_e.n&&(rt.triangles+=_e.n*_e.cost,_e!==L?(rt.branches+=_e.n,rt.batches+=2):rt.batches++);rt.backdrop=L.n,rt.cells=w.regions.size}return wt(0,{x:-182.62,y:F,z:75.31,yaw:0,quality:u}),{update:wt,dispose:R,stats:rt,shade:o,...Lx(i,b)}}var eA=`
attribute vec2 octNormal;
attribute vec4 pigment;
attribute vec4 links;
attribute vec4 blend;
#ifdef HANDS
attribute vec3 curl;
attribute vec3 curlNormal;
uniform float gripping;
#endif
uniform mat4 joints[JOINTS];
uniform float viewScale;
varying vec2 st;
varying vec3 nWorld, eye, dye;
varying float item;

void main() {
  vec3 n = vec3(octNormal, 1.0 - dot(abs(octNormal), vec2(1.0)));
  n.xy += (step(vec2(0.), n.xy)*-2.+1.) * max(-n.z, 0.);
  n = normalize(n);
  vec3 p = position;
  // Smooth corneal normals survive the compact eye topology.
  if(abs(pigment.w*255.-7.)<.4){
    vec3 centre=vec3(sign(p.x)*.0312,1.6377,.1301);
    n=normalize(p-centre);
  }
  #ifdef HANDS
    float t = step(.5,dot(curlNormal,curlNormal))*gripping;
    p += curl * t;
    n = mix(n, curlNormal, t);
  #endif
  ivec4 l = ivec4(links);
  mat4 skin = joints[l.x]*blend.x + joints[l.y]*blend.y +
              joints[l.z]*blend.z + joints[l.w]*blend.w;
  mat4 pose = modelMatrix * skin;
  vec4 world = pose*vec4(p,1.);
  nWorld = normalize(mat3(pose)*n);
  eye = cameraPosition - world.xyz;
  st = uv;
  dye = pigment.rgb * (pigment.rgb * (pigment.rgb*.305306011+.682171111)+.012522878);
  item = floor(pigment.w*255.+.5);
  gl_Position = projectionMatrix*viewMatrix*world;
  // A slightly wider lens for the grips and rider on narrow portrait screens.
  // Both meshes use the same optical centre. The campus camera stays unchanged.
  gl_Position.xy *= viewScale;
  gl_Position.y -= gl_Position.w*(1.-viewScale)*.46;
}
`,nA=`
uniform sampler2D textile;
uniform float sunlit;
varying vec2 st;
varying vec3 nWorld, eye, dye;
varying float item;

void main() {
  vec4 swatch = texture2D(textile,st);
  if (swatch.a < .34) discard;
  vec3 V = normalize(eye);
  vec3 N = normalize(nWorld);
  if (!gl_FrontFacing) N = -N;
  #ifdef DETAIL
    // Obtain fabric relief from the already sampled cloth, keeping the same
    // texture and sampler count. Derivatives are in world metres.
    if (abs(item-2.5)<.69 || abs(item-4.)<.35 || abs(item-8.)<.35) {
      vec3 dx=-dFdx(eye), dy=-dFdy(eye);
      vec3 a=cross(dy,N),b=cross(N,dx);
      float area=dot(dx,a), height=dot(swatch.rgb,vec3(.3,.58,.12));
      float amp=abs(item-4.)<.35 ? .0041 : .00178;
      vec3 gradient=(a*dFdx(height)+b*dFdy(height))*amp*sign(area)/max(abs(area),1.e-8);
      N=normalize(N-gradient*inversesqrt(1.+dot(gradient,gradient)*11.));
    }
  #endif
  const vec3 L = vec3(.42005,.80411,.42005);
  vec3 H = normalize(L+V);
  float nl = max(dot(N,L),0.);
  float nv = clamp(dot(N,V),.0,1.);
  float nh = max(dot(N,H),.0);
  float rim = pow(1.-nv,3.);
  vec3 base = swatch.rgb*dye;
  vec3 sky = mix(vec3(.253,.206,.151),vec3(.39,.44,.492),N.y*.5+.5);
  vec3 sun = vec3(.770,.653,.482) * sunlit;
  float gloss = .016, tight = 19., velvet = .018;
  if (item < 1.5) {
    // A broad red lobe under cheekbones, restrained highlights on the skin.
    nl = max(dot(N,L)*.84+.16,0.);
    sky += vec3(.061,.039,.023);
    velvet = .014; gloss = .027; tight = 37.;
  } else if (abs(item - 4.)<.4) {
    gloss = .028; tight = 32.; velvet = .028;
  } else if (abs(item - 7.)<.4) {
    gloss = .42; tight = 106.; velvet = .03;
  } else if (abs(item - 9.)<.4) {
    gloss = .39; tight = 55.; velvet = .084;
  } else if (item > 7.5) {
    velvet = .012; gloss = .010;
  }
  vec3 light = base * (sky + sun*nl);
  if (abs(item-7.)<.4) {
    vec3 cornea=reflect(-V,N);
    float skyBand=smoothstep(.04,.45,cornea.y);
    float gleam=pow(max(0.,dot(N,normalize(V+vec3(.37,.47,-.03)))),474.);
    vec2 point=(st*vec2(2048.,1024.)-vec2(263.5,909.5))/109.;
    vec2 iris=point.y>.5?vec2(.298,.704):vec2(.701,.296);
    vec2 window=point-iris-vec2(-.032,-.029)-.012*cornea.xy;
    float size=max(.021,fwidth(point.x));
    float glint=1.-smoothstep(.006,size,length(window));
    light*=vec3(.835,1.07,1.16);
    light+=base*.156+vec3(.012,.015,.016)*(.42+skyBand);
    light+=vec3(.49,.57,.62)*glint*min(1.,.028/size);
    light+=vec3(.79,.842,.82)*gleam*(.48+.49*sunlit);
  }
  light += (sun*nl*pow(nh,tight)*gloss + sky*rim*velvet) * clamp(dye+.28,0.,1.);
  if (abs(item - 4.)<.4) {
    vec3 curlAxis = vec3(0.,1.,.039);
    vec3 flow = normalize(curlAxis-dot(curlAxis,N)*N+vec3(.0001,0.,0.));
    float h = dot(flow,H);
    float hair = pow(max(.0,1.-h*h),23.);
    light+=sun*hair*.021*nl*(.25+dye);
    light+=sky*clamp(dye,.0,.8)*.009*(.38+pow(1.-nv,2.));
  }else if(abs(item-6.)<.4){
    light=mix(.43*sky*vec3(.9,.54,.35),light*1.41,smoothstep(.28,.93,swatch.a));
  }else if(abs(item-9.)<.4){
    vec3 refl=reflect(-V,N);
    light+=vec3(.055,.066,.075)*smoothstep(.41,.9,refl.y)*(.68+.7*rim);
  }
  gl_FragColor = vec4(light,1.);
  #include <colorspace_fragment>
}
`;async function iA(i){let t=await fetch(i);if(!t.ok)throw Error("人物资源加载失败 "+t.status);if(typeof DecompressionStream<"u"&&t.body){let n=t.body.pipeThrough(new DecompressionStream("gzip"));return new Response(n).arrayBuffer()}let{gunzipSync:e}=await Promise.resolve().then(()=>(ad(),od));return e(new Uint8Array(await t.arrayBuffer())).buffer}async function Fy(i,t,e){let n=await new i.TextureLoader().loadAsync(t);return n.colorSpace=i.SRGBColorSpace,n.flipY=!1,n.anisotropy=e?2:1,n}async function ld(i,t,e,n=!1){let s=await iA(t),[r,o,a,l]=new Uint32Array(s,0,4),c=new Float32Array(s,16,l*3),h=Array.from({length:l},(T,N)=>new i.Vector3().fromArray(c,N*3)),f=h.map(()=>new i.Matrix4),u=new Float32Array(r*3),d=new Int8Array(r*2),p=new Uint16Array(r*2),v=new Uint8Array(r*4),m=new Uint8Array(r*4),g=new Uint8Array(r*4),y=new Uint8Array(s),M=new i.BufferGeometry,b=(T,N,W,J=!1)=>M.setAttribute(T,new i.BufferAttribute(N,W,J)),w=16+l*12;function S(T,N,W,J=1){let q=0;for(let G=W;G<T.length;G+=N)q=q+y[w++]&255,T[G]+=q*J}for(let T=0;T<3;++T){S(u,3,T),S(u,3,T,256);for(let N=T;N<u.length;N+=3)u[N]=(u[N]<<16>>16)/16e3}S(d,2,0),S(d,2,1);for(let T=0;T<2;++T)S(p,2,T),S(p,2,T,256);for(let T of[v,m,g])for(let N=0;N<4;++N)S(T,4,N);b("position",u,3),b("octNormal",d,2,!0),b("uv",p,2,!0),b("pigment",v,4,!0),b("links",m,4),b("blend",g,4,!0);let x=new Uint16Array(o),_=0;for(let T=0;T<o;++T){let N=0,W=0,J;do J=y[w++],W|=(J&127)<<N,N+=7;while(J&128);x[T]=_+=W>>>1^-(W&1)}M.setIndex(new i.BufferAttribute(x,1));let R={JOINTS:l};if(n&&(R.DETAIL=1),w<s.byteLength){let T=new DataView(s),N=T.getUint32(w,!0);w+=4;let W=new Float32Array(r*3),J=new Int8Array(r*3);for(let q=0;q<N;q++){let G=3*T.getUint16(w,!0);w+=2;for(let L=0;L<3;L++,w+=2)W[G+L]=T.getInt16(w,!0)/16e3;for(let L=0;L<3;L++)J[G+L]=T.getInt8(w++)}b("curl",W,3),b("curlNormal",J,3,!0),R.HANDS=1}let A={textile:{value:e},joints:{value:f},sunlit:{value:1},gripping:{value:0},viewScale:{value:1}},P=new i.ShaderMaterial({vertexShader:eA,fragmentShader:nA,defines:R,uniforms:A,side:i.DoubleSide}),I=new i.Mesh(M,P);I.frustumCulled=!1;let E=o,C=1;I.onBeforeRender=(T,N,W)=>{W.userData.walkReflection&&(M.setDrawRange(0,o),A.viewScale.value=1)},I.onAfterRender=(T,N,W)=>{W.userData.walkReflection&&(M.setDrawRange(0,E),A.viewScale.value=C)};let D=new i.Vector3;function B(T,N,W){let J=f[T];J.makeRotationFromQuaternion(W),D.copy(h[T]).applyQuaternion(W),J.setPosition(N.x-D.x,N.y-D.y,N.z-D.z)}function F(T,N,W,J){E=T?a:o,C=J,M.setDrawRange(0,E),A.sunlit.value=N,A.gripping.value=W,A.viewScale.value=J}function H(){I.removeFromParent(),M.dispose(),P.dispose()}return{mesh:I,points:h,transform:B,appearance:F,dispose:H}}var{sin:Le,cos:Wn,sqrt:Qm,atan2:sA,abs:cd,exp:t0,max:_i,min:hd,PI:e0}=Math,Ma=(i,t,e)=>hd(e,_i(t,i)),Pn=(i,t,e)=>i+(t-i)*e,Tr=i=>(i=Ma(i,0,1),i*i*(3-2*i)),Oy=2*e0;function rA(i){let t=Wn(i),e=Le(i);return _i(.0757*t-.057*e,.081*t-.012*e,.0874*t+.109*e,.085*t+.153*e,.0794*t+.177*e,.074*t+.2*e)}function By(i,t){let e=t.points,n=(O,j,V)=>new i.Vector3(O,j,V),s=()=>new i.Quaternion,r=e.map(O=>O.clone()),o=e.map(s),a=e.map((O,j)=>j?O.distanceTo(e[j-1]):0),l=[0,0],c=[0,0],h=[n(),n()],f=[0,0],u=[1,-1].map(O=>{let j=n(.265,-.302*O,-.552*O).normalize(),V=n(.471*O,-.538,.793).cross(j).normalize();return s().setFromRotationMatrix(new i.Matrix4().makeBasis(j,V,n().crossVectors(j,V))).invert()}),d=new i.Euler(0,0,0,"YXZ"),p=s(),v=s(),m=new i.Matrix4,g=n(),y=n(),M=n(),b=n(),w=n(),S=n();function x(O,j,V,K){o[O].setFromEuler(d.set(j,V,K,"YXZ"))}function _(O,j){r[O].subVectors(e[O],e[j]).applyQuaternion(o[j]).add(r[j])}function R(O,j){w.subVectors(e[O+1],e[O]).normalize(),b.subVectors(r[O+1],r[O]).normalize(),o[O].setFromUnitVectors(w,b),j&&o[O].premultiply(p.setFromAxisAngle(b,j))}function A(O,j,V,K=0){let rt=a[O+1],Q=a[O+2],ut=Ma(g.subVectors(j,r[O]).length(),cd(rt-Q)+.001,rt+Q-4e-4);g.normalize();let xt=(rt*rt+ut*ut-Q*Q)/(2*ut),nt=Qm(_i(0,rt*rt-xt*xt));M.copy(V).addScaledVector(g,-g.dot(V)).normalize(),r[O+1].copy(r[O]).addScaledVector(g,xt).addScaledVector(M,nt),r[O+2].copy(r[O]).addScaledVector(g,ut),R(O,K*.36),R(O+1,K)}let P,I=!1,E=0,C=0,D=0,B=1,F=0,H=0,T=0,N=0,W=0,J=0,q=0,G={points:r,rotations:o,feet:h,tip:l,ground:c,grip:0,turn:0};function L(O,j,V,K){let{speed:rt=0,vx:Q=0,vz:ut=0,yaw:xt=0,grounded:nt=!0}=j,lt=!!K,Y=P===void 0||lt!==I,st=Y?0:xt-P,it=sA(Le(st),Wn(st)),at=Ma(it/_i(.005,O),-4,4),ct=Y?1:1-t0(-14*O);W=Pn(W,at,ct),P=xt,I=lt,H+=O;let Rt=j.time??H,St=cd(rt),Ct=lt?1:0,X=lt?0:Tr((St-.015)/.61),Ft=X*Tr((St-1.93)/1.07),Ot=(1-X)*Tr((cd(W)-.29)/1.87)*(1-Ct);Ot>.2?J=.11:J=_i(0,J-O);let Qt=_i(X,Ot*.67,J*4.9);if(E=Pn(E,Qt,ct),C=Pn(C,Ft,ct),N=Pn(N,St,ct),F=Pn(F,nt?0:1,1-t0(-10*O)),St>.06){let dt=(-Le(xt)*Q-Wn(xt)*ut)/St,Gt=(-Wn(xt)*Q+Le(xt)*ut)/St,Bt=Math.hypot(dt,Gt),Et=Y?1:1-t0(-21*O);B=Pn(B,Bt>.01?dt/Bt:1,Et),D=Pn(D,Bt>.01?Gt/Bt:0,Et)}let wt=Ma(.534+.466*N+.323*C,.56,2.83),Ut=St/wt+.86*Ot;T=(T+Ut*O)%1;let At=Oy*T,Mt=K?.phase??0,k=.575-.285*C,U=Le(Rt*2.4)+.24*Le(Rt*1.13),et=Le(.827*Rt)-.29*Le(Rt*1.12);q=Pn(q,1-E,ct);let bt=Wn(At-.18)*E,vt=Le(At-.325)*E,Pt=.019*vt*(1-C*.5)+.0058*et*q,Lt=wt*.5*k*(1-.61*Ot),_t=lt?1:Math.hypot(1,V(0,1),V(1,0)),gt=Ma(V(D,B),-.16,.16),Dt=-.052+.011*C+.65*gt;for(let dt=0;dt<2;dt++){let Gt=1-2*dt,Bt=(T+dt*.5)%1,Et=h[dt],te,ue,he;if(Bt<k){let sn=Bt/k;te=Lt*(1-2*sn),ue=0,he=-.185*(1-Tr(sn*4.95))+.462*Tr((sn-.676)*3.085)}else{let sn=(Bt-k)/(1-k),dn=Tr(sn);te=-Lt+2*Lt*dn-(.069+.031*C)*Le(Oy*sn),he=.462-.647*dn+(.323+.406*C)*Le(e0*sn),ue=(.078+.164*C)*Le(e0*sn)**1.33}let _e=Pn(Gt*.118,Gt*(.088-.026*C)+D*te,E),xe=Pn(.039*Gt,(te+Dt)*B,E);he*=E*B,ue=ue*E+_i(0,-he*.04),F>.001&&(ue+=F*(dt?.072:.212),xe+=F*(dt?-.164:.151),he+=F*(dt?.47:-.06));let Ne=Gt*(.121-.064*E)+D*.22;if(lt){let sn=K.pedals[dt];he=.085+.172*Gt*Wn(Mt+.54),_e=sn.x,xe=sn.z-.098*Wn(he)+.087*Le(he),ue=sn.y+.016+.087*Wn(he)+.098*Le(he),Ne=.022*Gt}let Ds=lt?0:V(_e,xe);c[dt]=Ds,l[dt]=he,f[dt]=Ne,Et.set(_e,Ds+ue+(lt?0:rA(he)*_t),xe)}let qt=.026*Pt+.001*U,$=lt?-.029*Le(Mt):-.118*bt*B+.013*q*et,pt=.921;if(lt)r[0].set(.005*Le(Mt),1.018-.004*Wn(2*Mt),-.242),x(0,.219,$,.018*Le(Mt));else{r[0].set(Pt,pt,-.016-.011*E+.009*C),x(0,.023+.059*C,$,.018*vt+.011*et*q);for(let te=0;te<2;te++){let ue=11+3*te;_(ue,0);let he=h[te],_e=he.x-r[ue].x,xe=he.z-r[ue].z,Ne=a[ue+1]+a[ue+2]-.0011;pt=hd(pt,he.y+Qm(_i(.374,Ne*Ne-_e*_e-xe*xe))+r[0].y-r[ue].y)}let dt=Tr((N-.25)/1.65),Gt=.921-E*(.021+.027*dt*(1+Wn(2*At+.14))),Bt=.851-.06*cd(gt)-.032*Wn(2*At-1.08),Et=Pn(Gt,Bt,C);r[0].y=Ma(hd(pt,Et),.722,.921)+qt}_(1,0);let ot=lt?.533:.015+.039*E+.115*C,yt=lt?.027*Le(Mt-.4):.106*bt+.013*et,It=lt?-.034*W+.024*Wn(Mt):-.029*vt-.022*W;x(1,ot*.84,yt*.54,It*.5),_(2,1),x(2,ot+.006*U,yt,It),r[2].y+=.00225*U,_(3,2),x(3,ot*.57+.019,yt*.44+.059*W,It*.43),_(4,3),x(4,.014+.016*Le(Rt*1.12)*q+.045*C+.014*E,.076*W+.091*q*(.56*Le(.795*Rt)+Le(Rt*.47)),.013*Le(.664*Rt)+.009*vt);let Nt=lt?0:Math.atan(V(0,1)),Zt=lt?0:Math.atan(V(1,0));for(let dt=0;dt<2;++dt){let Gt=1-2*dt,Bt=11+dt*3,Et=5+dt*3;_(Bt,0),A(Bt,h[dt],y.set(Gt*(lt?.166:.078),.012,1)),x(Bt+2,l[dt]-Nt,f[dt],Zt),_(Et,2),r[Et].y+=.0023*U;let te=r[Et];if(lt){v.setFromEuler(d.set(.194,K.steer+.39*Gt,-.022*Gt,"YXZ")),S.set(-Gt*.022,-.036,.081).applyQuaternion(v).negate().add(K.grips[dt]);let ue=te.distanceTo(S),he=_i(0,ue-a[Et+1]-a[Et+2]+.008);he>0&&te.lerp(S,hd(.056,he)/ue),A(Et,S,y.set(Gt*.603,-.906,-.541),Gt*.062),o[Et+2].multiplyQuaternions(v,u[dt])}else{let ue=a[Et+1]+a[Et+2],he=Gt*Wn(At-.323)*E,_e=Gt*(.24+.019*E-.006*C+.004*Le(Rt*1.291+Gt))+.011*vt,xe=Pn(.069-.221*he+.017*Le(Rt*1.28+Gt)*q,.19-.24*he,C),Ne=Pn(Qm(_i(.042,(ue-.02)**2-xe*xe-(_e-Gt*.183)**2)),.237+.113*he,C);S.set(_e+Gt*.086*F,te.y-Ne+F*.143,xe+F*.092),A(Et,S,y.set(Gt*.414,-.214,-1),Gt*(.104+.15*he)),g.set(.026*Gt,Pn(-.92,-.136-.45*he,C),Pn(.105-.402*he,.92,C)).normalize(),M.set(Gt,.08,-.175),b.crossVectors(M,g).normalize(),M.crossVectors(g,b),o[Et+2].setFromRotationMatrix(m.makeBasis(b,M,g)).multiply(u[dt])}}_(17,2),x(17,ot+.004*U+.012*vt,yt-.022*vt,It+.018*bt),r[17].y+=.004*E*Le(At*2-.64),_(18,17),x(18,_i(.009,ot*.56+.064+.107*E*Le(At*2+.67)),yt-.231*vt,It+.14*E*Le(At+.69)+.014*et);for(let dt=0;dt<19;++dt)t.transform(dt,r[dt],o[dt]);return G.grip=lt?1:.192+.029*E+.515*C,G.turn=W,G}return L}var oA=`
uniform vec2 slope;
uniform vec4 bounds;
varying vec2 at;
void main() {
  at=bounds.xy+position.xy*bounds.zw;
  vec3 point=vec3(at.x,dot(slope,at)+.02,at.y);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
}
`,aA=`
varying vec2 at;
uniform vec4 edge[14];
uniform vec4 ground;
uniform float sun, bike;
uniform vec2 light;

float stroke(vec4 seg, float radius, float feather) {
  vec2 a=at-seg.xy, b=seg.zw;
  vec2 p=a-b*clamp(dot(a,b)/max(.00001,dot(b,b)),0.,1.);
  float r=radius+feather;
  return 1.-smoothstep(radius*radius,r*r,dot(p,p));
}
float wheel(float z) {
  vec2 p = at - vec2(0., z) - light*.335;
  float a=p.x*sign(light.x)/max(.084,abs(light.x));
  float d=length(vec2(a,p.y-light.y*a));
  return 1.-smoothstep(.014,.105,abs(.335-d));
}
void main() {
  float shade=0.;
  if (sun>.01) {
    shade=stroke(edge[0],.116,.109);
    shade=max(shade,stroke(edge[1],.073,.105));
    shade=max(shade,stroke(edge[2],.051,.084));
    shade=max(shade,stroke(edge[3],.041,.057));
    shade=max(shade,stroke(edge[4],.051,.084));
    shade=max(shade,stroke(edge[5],.041,.057));
    shade=max(shade,stroke(edge[6],.031,.088));
    shade=max(shade,stroke(edge[7],.031,.088));
    #ifdef FULL
      shade=max(shade,stroke(edge[8],.022,.068));
      shade=max(shade,stroke(edge[9],.022,.068));
      shade=max(shade,stroke(edge[10],.089,.105));
    #endif
    if(bike>.5) {
      shade=max(shade,.76*max(wheel(.534),wheel(-.534)));
      shade=max(shade,stroke(edge[11],.039,.093));
    }
  }
  float soft=1.-smoothstep(.0,.255,dot(at,at));
  float contactStrength=max(ground.x*stroke(edge[12],.026,ground.z),
                  ground.y*stroke(edge[13],.026,ground.w));
  float alpha=min(.712,contactStrength*.47+soft*.129+shade*sun*.378);
  gl_FragColor=vec4(.014,.019,.026,alpha);
  #include <colorspace_fragment>
}
`;function zy(i,t,e){let n=Array.from({length:14},()=>new i.Vector4),s=new i.Vector4,r=new i.Vector4,o=new i.Vector2,a=new i.Vector2,l={slope:{value:o},bounds:{value:r},edge:{value:n},ground:{value:s},light:{value:a},sun:{value:1},bike:{value:0}},c=new i.PlaneGeometry(1,1),h=new i.ShaderMaterial({transparent:!0,depthWrite:!1,side:i.DoubleSide,forceSinglePass:!0,uniforms:l,vertexShader:oA,fragmentShader:aA,defines:e?{FULL:1}:{}}),f=new i.Mesh(c,h);f.frustumCulled=!1,t.add(f);let u=new Float32Array(19),d=new Float32Array(19),p,v,m,g;function y(b,w,S){n[b].set(u[w],d[w],u[S]-u[w],d[S]-d[w])}function M(b,w,S,x,_,R,A){if(f.visible=R,!!R){if(o.set(S,x),l.sun.value=_,l.bike.value=+w,p=-.5,v=.5,m=w?1:.5,g=-m,_>.01){let P=Math.cos(A),I=Math.sin(A),E=(P-I)*.52239,C=(P+I)*.52239,D=1/Math.max(.64,1+S*E+x*C);a.set(E*D,C*D);for(let B=0;B<18;B++){let F=b[B],H=F.y+(B===4?.114:0)-F.x*S-F.z*x,T=F.x+H*a.x,N=F.z+H*a.y;u[B]=T,d[B]=N,p=Math.min(p,T-.23),v=Math.max(v,T+.23),g=Math.min(g,N-.23),m=Math.max(m,N+.23)}y(0,0,3),y(1,3,4),y(2,11,12),y(3,12,13),y(4,14,15),y(5,15,16),y(6,5,e?6:7),y(7,8,e?9:10),y(8,6,7),y(9,9,10),y(10,5,8),w&&(n[11].set(.335*a.x,-.534+.335*a.y,.34*a.x,1.067+.34*a.y),g=Math.min(g,-1+a.y*.43),m=Math.max(m,1+a.y*.43))}if(w)n[12].set(0,.462,0,.144),n[13].set(0,-.606,0,.144),s.set(1,1,.063,.063);else for(let P=0;P<2;P++){let I=b[13+3*P],E=Math.max(0,I.y-(I.x*S+I.z*x)-.087);n[P+12].set(I.x,I.z-.043,0,.187),s.setComponent(P,1/(1+E*19)),s.setComponent(P+2,.096+E*.46),g=Math.min(g,I.z-.21),m=Math.max(m,I.z+.313)}r.set((p+v)*.5,(g+m)*.5,v-p,m-g)}}return{update:M,dispose(){f.removeFromParent(),h.dispose(),c.dispose()}}}async function ky(i,t,e){let n=await ld(i,t+"bike.bin",e),s=n.points,r=[new i.Vector3,new i.Vector3],o=[new i.Vector3,new i.Vector3],a=new i.Quaternion,l=new i.Quaternion,c=new i.Quaternion,h=new i.Quaternion,f=new i.Vector3(0,1,0),u=new i.Vector3(1,0,0),d=new i.Vector3,p={grips:r,pedals:o,phase:.91,steer:0},v,m=0;n.mesh.name="校园单车";let g=M=>M.sub(s[1]).applyQuaternion(a).add(s[1]);function y(M,b,w,S){let x=b.yaw||0,_=v===void 0?0:x-v,R=Math.atan2(Math.sin(_),Math.cos(_))/Math.max(.004,M);v=x;let A=b.speed||0,P=Math.atan(1.0675*R/Math.max(2,Math.abs(A)));p.steer+=(Math.max(-.41,Math.min(.41,P))-p.steer)*(1-Math.exp(-10*M));let I=A*M;m=(m+I/.335)%(2*Math.PI),p.phase=(p.phase+Math.min(9.8*M,I*1.485))%(2*Math.PI),a.setFromAxisAngle(f,p.steer),l.setFromAxisAngle(u,m),h.setFromAxisAngle(u,p.phase),n.transform(1,s[1],a),n.transform(2,s[2],l),n.transform(3,g(d.copy(s[3])),l.premultiply(a)),n.transform(4,s[4],h);for(let E=0;E<2;++E)g(r[E].set(E?-.239:.239,1.126,.4585)),o[E].subVectors(s[5+E],s[4]).applyQuaternion(h).add(s[4]),n.transform(5+E,o[E],c);return n.appearance(!1,w,0,S),p}return{mesh:n.mesh,update:y,dispose:n.dispose}}async function Gy({THREE:i,root:t,url:e,quality:n=1,groundAt:s}){let r=e.endsWith("/")?e:e+"/",o=n===0?"-lite":n>1?"-hd":"",[a,l]=await Promise.all([ld(i,r+"walk"+o+".bin",null,n>0),Fy(i,r+"cloth"+o+".webp",n)]);a.mesh.material.uniforms.textile.value=l;let c=new i.Group;c.name="校园漫步",c.userData.walkerQuality=n,c.add(a.mesh),a.mesh.name="学生",t.add(c);let h=By(i,a),f=zy(i,c,n),u,d,p=!1,v=!1,m=0,g=0,y=1e6,M=1e6,b=0,w=0,S=0,x=0;function _(I,E){return m*I+g*E}function R(I,E){let C=I?.y??I,D=E?.y??E;return!Number.isFinite(C)||!Number.isFinite(D)?0:Math.min(.48,Math.max(-.48,(C-D)/.56))}function A(I,E){let C=E.yaw||0,D=!!E.first||E.cameraDistance<.68;if(s){let G=Math.abs(E.x-y)+Math.abs(E.z-M);G>.108&&(y=E.x,M=E.z,S=R(s(E.x+.28,E.z),s(E.x-.28,E.z)),x=R(s(E.x,E.z+.28),s(E.x,E.z-.28)));let L=G>1?1:1-Math.exp(-27*I);b+=(S-b)*L,w+=(x-w)*L}let B=Math.cos(C),F=Math.sin(C);m=s?-B*b+F*w:0,g=s?-F*b-B*w:0;let H=D?E.bike?.143:.233:0;c.position.set(E.x+F*H,E.y-g*H,E.z+B*H);let T=1-Math.min(1,Math.max(0,E.shade||0));!E.bike&&p&&(d=void 0,p=!1),E.bike&&!d&&(d=ky(i,r,l).then(G=>{v?G.dispose():(u=G,c.add(G.mesh))}).catch(G=>{p=!0,console.warn("单车加载失败",G)}));let N=E.bike&&u;u&&(u.mesh.visible=!!N),c.rotation.set(N?-Math.atan(g):0,C+Math.PI,0,"YXZ");let W=D&&N?Math.min(1,Math.max(.63,(E.viewAspect??1)*1.51)):1,J=N?u.update(I,E,T,W):null,q=h(Math.max(0,Math.min(.09,I)),E,_,J);a.appearance(D,T,q.grip,W),f.update(q.points,!!N,m,N?0:g,T,E.grounded!==!1,C)}function P(){v=!0,u?.dispose(),a.dispose(),f.dispose(),l.dispose(),c.removeFromParent()}return{update:A,dispose:P}}var ud=[0],Vy=[0];for(let i=1;i<=32;i++){let t=2.39996322973*i,e=64*Math.sqrt((i-.3)/32);ud.push(e*Math.cos(t)),Vy.push(e*Math.sin(t))}var Er=new Float64Array(ud.length);function lA(i,t,e,n,s){if(!i?.data)return;let{v:r,idx:o,bucket:a,list:l}=i.data,c=(t-i.x)*256,h=(e-i.z)*256,f=Math.max(0,Math.floor((c-64)/1024)+32),u=Math.min(63,Math.floor((c+64)/1024)+32);if(u<f)return;let d=Math.max(0,Math.floor((h-64)/1024)+32),p=Math.min(63,Math.floor((h+64)/1024)+32);for(let v=d;v<=p;v++){let m=a[v*64+u+1];for(let g=a[v*64+f];g<m;g++){let y=l[g],M=o[y]*8,b=o[y+1]*8,w=o[y+2]*8,S=r[M+3]&31;if(S===2||S>=4&&S<=7||S>=24)continue;let x=r[M+1],_=r[b+1],R=r[w+1];if(x<n&&_<n&&R<n||x>s&&_>s&&R>s)continue;let A=r[M],P=r[b],I=r[w];if(Math.min(A,P,I)>c+64||Math.max(A,P,I)<c-64)continue;let E=r[M+2],C=r[b+2],D=r[w+2];if(Math.min(E,C,D)>h+64||Math.max(E,C,D)<h-64)continue;let B=P-A,F=C-E,H=I-A,T=D-E,N=B*T-H*F;if(Math.abs(N)<(S<8?960:1))continue;let W=_-x,J=R-x,q=F*J-T*W,G=H*W-B*J;if(!(q*q+G*G>N*N))for(let L=0;L<ud.length;L++){let O=c+ud[L]-A,j=h+Vy[L]-E,V=(O*T-j*H)/N,K=(j*B-O*F)/N;if(V<-1e-5||K<-1e-5||V+K>1.00001)continue;let rt=x+V*W+K*J;rt>=n&&rt<=s&&rt>Er[L]&&(Er[L]=rt)}}}}function eh(i,t,e,n){if(!i)return e;let s=(e-84)*256;Er.fill(-1/0);for(let u=0;u<3;u++){let d=u?64:128,p=Math.floor(t/d),v=Math.floor(n/d);for(let m=p-1;m<=p+1;m++){let g=u+"_"+m+"_";for(let y=v-1;y<=v+1;y++)lA(i.get(g+y),t,n,s-76,s+70)}}if(Er[0]===-1/0)return e;let r=0,o=1/0,a=-1/0,l=0;for(let u=0;u<Er.length;u++){let d=Er[u];d!==-1/0&&(o=Math.min(o,d),a=Math.max(a,d),r+=d,l++)}if(l<8)return e;let c=(r-o-a)/(l-2),h=Math.max(0,Math.min(1,(17-(a-o))/15));return(c+(Er[0]-c)*h)/256+84}var n0={west:{x:-215.87,z:-27.52},yidan:{x:-194.5,z:-9.9},lynn:{x:-178.8,z:230.96}},cA=[["ystudy","一丹 24 小时学习区","yidan",-194.21,-15.48,"一丹 24 小时学习区"],["yhall","一丹一层中庭","yidan",-187.43,-19.03,"一丹一层中庭"],["ybooks","一丹灯光书墙","yidan",-177.42,-26.3,"一丹一层 · 灯光书墙"],["lhall","琳恩服务大厅","lynn",-167.72,230.42,"琳恩图书馆 · 十字游廊"],["lpress","琳恩报刊阅览区","lynn",-169.75,224.15,"琳恩图书馆 · 报刊阅览区"],["lstudy","琳恩一层自习区","lynn",-166.91,213.36,"琳恩图书馆 · 一层自习区"],["ywest","一丹西门学习区","yidan",-211.83,-24.68,"一丹 24 小时学习区"]];function Hy(i,t){if(t<=-12.14&&t>=-38.95&&i>-218&&i<=-171.5){let e=t<-34.67?-208.09+(-34.67-t)*6.6/11.71:t<-20.84?-217.84+(-20.84-t)*9.75/13.83:t<-13.45?-217.84+(t+20.84)*8.12/7.39:-209.72+(t+13.45)*4.27/1.31;if(i>=e&&(i<=-176.75||t<=-22.23||(i+176.75)**2+(t+22.23)**2<10.09**2))return"yidan"}return i>=-175.59&&i<-153.8&&t>209.8&&t<241.2?"lynn":null}function hA(i,t,e=0){let n=i+214.0375,s=t+26.2337,r=n*.8173+s*.5762;return r<=0&&r>-1.18-e&&Math.abs(n*.5762-s*.8173)<1.27+e}function Rr(i,t){return i<-212&&hA(i,t)||t<-10.04&&t>=-12.14&&Math.abs(i+194.5)<2.23?"yidan":i>-177.7&&i<=-175.59&&Math.abs(t-230.962)<1.93?"lynn":Hy(i,t)}function Wy(i,t,e){let n,s={yidan:!1,lynn:!1},r=cA.map(([h,f,u,d,p,v])=>({id:h,name:f,library:u,x:d,z:p,at:v,y:u==="yidan"?23.47:22.66,kind:"室内"}));function o(h,f,u,d){if(h!=="yidan")return n0[h];let p=n0.yidan,v=n0.west;if(d.id==="ywest"&&Math.hypot(f-p.x,u-p.z)>6)return v;let m=g=>Math.hypot(f-g.x,u-g.z)+Math.hypot(d.x-g.x,d.z-g.z);return m(v)<m(p)?v:p}function a(h,f,u){if(!n)return u.library?[]:t().route(h,f,u);let d=Rr(h,f),p=Rr(u.x,u.z);if(!d&&!p)return t().route(h,f,u);if(!i.covers(u.x,u.z))return[];if(d===p)return n.route(h,f,u);let v=[];if(d){let y=o(d,h,f,u),M=n.route(h,f,y);if(!M.length)return[];v.push(...M.slice(0,-1)),h=y.x,f=y.z}let m=p?o(p,h,f,u):u;if(Math.hypot(h-m.x,f-m.z)>.001){let y=t().route(h,f,m);if(!y.length)return[];if(!p)return v.concat(y);v.push(...y.slice(0,-1))}if(!p)return v.concat(t().nearest(m.x,m.z));let g=n.route(m.x,m.z,u);return g.length?v.concat(g):[]}function l(h,f,u,d){if(!n||Math.abs(f+24)>19&&Math.abs(f-225)>23||h<-220||h>-150)return t().move(h,f,u,d);let p=Math.ceil(Math.hypot(u,d)/.1)||1;u/=p,d/=p;let v;for(let m=0;m<p;m++){let g=Rr(h,f);if(g){let M=u,b=d;s[g]||(g==="yidan"&&Math.abs(h+194.5)<1.65&&Math.abs(f+d+12.14)<.38&&(f+12.14)*d<0&&(b=0),g==="lynn"&&Math.abs(f-230.962)<1.65&&Math.abs(h+u+175.59)<.38&&(h+175.59)*u<0&&(M=0)),v=n.move(h,f,M,b)}else v=t().move(h,f,u,d);let y=Rr(v.x,v.z);if(g!==y&&!(y?n:t()).free(v.x,v.z)){v=(g?n:t()).nearest(h,f);break}h=v.x,f=v.z}return v}let c=(h,f)=>n&&Rr(h,f)?n:t();return{indoor:r,inside:Hy,move:l,route:a,attachHalls(h){return n||(n=e(h,new Map)),i},setDoor(h,f){(h==="yidan"||h==="lynn")&&(s[h]=!!f)},height(h,f){return c(h,f).height(h,f)},nearest(h,f){return c(h,f).nearest(h,f)},routes(h,f,u){return u.map(d=>a(h,f,d))},way(h,f,u){if(!Rr(h,f)&&!Rr(u.x,u.z))return t().way(h,f,u);let d=a(h,f,u),p=d.length?0:1/0;for(let v=1;v<d.length;v++){let m=d[v-1],g=d[v];p+=Math.hypot(m.x-g.x,m.y-g.y,m.z-g.z)}return{points:d,distance:p,next:d[1]||d[0]||null}}}}function Xy(i,t,e,n,s){var _,R;let{count:r,size:o}=e,a=Math.ceil(i/o),l=A=>Math.floor(A%i/o)+Math.floor(A/i/o)*a,c=new Array(a*Math.ceil(t/o)),h=new Uint32Array(r),f=new Uint32Array(r),u=new Uint32Array(r+1),d=(A,P)=>l(h[A])===P?h[A]:f[A],p=new DataView(n.buffer,n.byteOffset,n.byteLength);for(let A=0;A<r;A++){let P=p.getUint32(4*A,!0);h[A]=P&16777215,f[A]=h[A]+(P>>>24?i:1),(c[_=l(h[A])]??(c[_]=[])).push(A),(c[R=l(f[A])]??(c[R]=[])).push(A)}let v=4*r;for(let A of c)if(A)for(let P=0;P<A.length;P++)for(let I=P+1;I<A.length;I++)n[v++]&&(u[A[P]+1]++,u[A[I]+1]++);if(v!==n.length)throw Error("校园分区数据不完整");for(let A=1;A<=r;A++)u[A]+=u[A-1];let m=new Uint32Array(u[r]),g=u.slice();v=4*r;for(let A=0;A<c.length;A++){let P=c[A];if(P)for(let I=0;I<P.length;I++)for(let E=I+1;E<P.length;E++){let C=n[v++];if(!C)continue;let D=P[I],B=P[E];m[g[D]++]=C<<16|B,m[g[B]++]=C<<16|D}}let y=new Uint32Array(r),M=new Int32Array(r),b=new Uint32Array(r),w=new Map;function S(A,P,I){let E=l(A);if(!c[E])return[];if(c[E].length===1)return[[c[E][0],1]];P(A,-1,E);let C=[];for(let D of c[E]){let B=d(D,E),F=I.page(B)[B&255]>>>4;F&&C.push([D,F+5*s(B)])}return C}function x(A,P,I,E){let{reset:C,push:D,pop:B}=E,F=l(A),H=l(P),T=S(A,I,E);w.has(P)||(w.size>128&&w.clear(),w.set(P,S(P,I,E)));let N=P%i,W=Math.floor(P/i),J=V=>{let K=h[V];return Math.round(104*Math.hypot(K%i-N,Math.floor(K/i)-W))};C(),y.fill(0),b.fill(0);for(let[V,K]of w.get(P))b[V]=K;for(let[V,K]of T)y[V]=K,M[V]=-1,D(V,K+J(V));let q=-1,G=1/0;for(;;){let V=B();if(V<0)break;let K=y[V];if(!(K&2147483648)){if(K+J(V)>=G)break;y[V]|=2147483648,b[V]&&K+b[V]<G&&(q=V,G=K+b[V]);for(let rt=u[V];rt<u[V+1];rt++){let Q=m[rt]&65535,ut=m[rt]>>>16,xt=K+ut*ut*2;y[Q]&&(y[Q]&2147483648||xt>=y[Q])||(y[Q]=xt,M[Q]=V,D(Q,xt+J(Q)))}}}if(q===-1)return[];let L=[];for(let V=q;V>=0;V=M[V])L.push(V);L.reverse();let O=[],j=F;for(let V=0;V<L.length;V++){let K=L[V],rt=L[V+1],Q=l(h[K])===j?l(f[K]):l(h[K]);if(!(V+1<L.length&&l(h[rt])!==Q&&l(f[rt])!==Q)&&!(V+1===L.length&&j===H)){if(l(h[K])!==j&&l(f[K])!==j)return[];O.push([d(K,j),d(K,Q),j]),j=Q}}return j!==H?[]:(O.push([P,P,H]),O)}return{corridor:x,tile:l}}function i0(i,t){let e=new Uint16Array(i*t+255>>>8),n=[null],s=new Uint32Array(1024),r=new Uint32Array(1024),o=0,a=0;function l(){e.fill(0),o=a=0}function c(u){let d=e[u>>>8];return d||(e[u>>>8]=d=++o,n[d]?n[d].fill(0):n[d]=new Uint32Array(256)),n[d]}function h(u,d){let p=a++;if(p===s.length){let v=new Uint32Array(p*2),m=new Uint32Array(p*2);v.set(s),m.set(r),s=v,r=m}for(;p>0;){let v=p-1>>>1;if(r[v]<=d)break;s[p]=s[v],r[p]=r[v],p=v}s[p]=u,r[p]=d}function f(){if(!a)return-1;let u=s[0],d=s[--a],p=r[a],v=0;for(;;){let m=2*v+1;if(m>=a||(m+1<a&&r[m+1]<r[m]&&m++,r[m]>=p))break;s[v]=s[m],r[v]=r[m],v=m}return s[v]=d,r[v]=p,u}return{reset:l,page:c,push:h,pop:f}}function qy({W:i,H:t,X:e,Z:n,S:s,pass:r,price:o,node:a,point:l,center:c,nearest:h,covers:f,cache:u,portals:d,packed:p}){let v=[1,i,-1,-i,1+i,i-1,-i-1,1-i],m=(I,E)=>Math.hypot(E.x-I.x,E.z-I.z),g,y;function M(I,E,C=-1,D=1/0){g??(g=i0(i,t));let{reset:B,page:F,push:H,pop:T}=g;B();let N=E%i,W=Math.floor(E/i),J=Math.abs(N-I%i)+Math.abs(W-Math.floor(I/i)),q=E<0?0:J<360?12:17;for(F(I)[I&255]=16,H(I,0);;){let L=T();if(L<0)return[];if(L===E)break;let O=F(L),j=O[L&255];if(j&8)continue;if(O[L&255]=j|8,--D<=0)return[];let V=j>>>4,K=o(L);for(let rt=0;rt<8;rt++){let Q=L+v[rt];if(C>=0&&y.tile(Q)!==C||!r(L,Q))continue;let ut=F(Q),xt=ut[Q&255];if(xt&8)continue;let nt=V+(K+o(Q))*(rt<4?5:7);if(xt&&xt>>>4<=nt)continue;ut[Q&255]=nt<<4|rt;let lt=Math.abs(Q%i-N),Y=Math.abs(Math.floor(Q/i)-W);H(Q,nt+q*(10*Math.max(lt,Y)+4*Math.min(lt,Y)))}}let G=[];for(let L=E;G.push(L),L!==I;L-=v[F(L)[L&255]&7]);return G.reverse()}function b(I,E){if(g??(g=i0(i,t)),!d)return M(I,E);if(Math.abs(E%i-I%i)+Math.abs(Math.floor(E/i)-Math.floor(I/i))<480){let H=M(I,E,-1,4800);if(H.length)return H}y??(y=Xy(i,t,d,p,o));let D=y.corridor(I,E,M,g),B=I,F=[I];for(let[H,T,N]of D){let W=M(B,H,N);if(!W.length)break;for(let J=1;J<W.length;J++)F.push(W[J]);T!==H&&F.push(T),B=T}return B===E?F:M(I,E)}function w(I,E,C=1/0){let D=(I.x-e)/s+.5,B=(I.z-n)/s+.5,F=(E.x-I.x)/s,H=(E.z-I.z)/s,T=F>0?1:-1,N=H>0?1:-1,W=Math.floor(D),J=Math.floor(B),q=Math.abs(Math.floor(D+F)-W),G=Math.abs(Math.floor(B+H)-J),L=J*i+W,O=Math.hypot(F,H),j=Math.abs(1/F),V=Math.abs(1/H),K=q?(W+(F>0?1:0)-D)/F:1/0,rt=G?(J+(H>0?1:0)-B)/H:1/0,Q=0,ut=0;for(;q||G;){let xt=Math.min(K,rt);if(ut+=(xt-Q)*o(L)*O,ut>C||Math.abs(K-rt)*O<.36&&!r(L,L+T+N*i))return!1;let nt=L+(K<rt?T:N*i);if(!r(L,nt))return!1;K<rt?K=--q?K+j:1/0:rt=--G?rt+V:1/0,L=nt,Q=xt}return ut+(1-Q)*o(L)*O<=C}function S(I,E,C){if(!I.length)return[];if(I.length<2)return[E,C];let D=[E],B=I.length-1,F=0;for(;F<B;){let H=F+1,T=0,N=D[D.length-1];for(let J=H;J<=Math.min(B,F+56);J++){let q=I[J-1],G=I[J],L=Math.abs(G-q);T+=(o(q)+o(G))*(L===1||L===i?.5:.7071);let O=J===B?C:c(G);if(w(N,O,T*1.05+7))H=J;else if(J-H>3)break}let W=H===B?C:c(I[H]);if(!w(N,W)){let J=c(I[F]),q=c(I[H]);m(N,J)>1e-4&&D.push(J),m(q,W)>1e-4&&D.push(q)}D.push(W),F=H}return D}function x(I,E){let C=a(I.x,I.z),D=a(E.x,E.z),B=u.get(D);if(B&&m(B.end,E)<.01&&m(B.position,I)<=7){let H=B.line,T=10,N=-1,W=Math.min(B.cursor+14,H.length-1);for(let J=Math.max(1,B.cursor-8);J<=W;J++){let q=H[J-1],G=H[J],L=G.x-q.x,O=G.z-q.z,j=L*L+O*O,V=j?((I.x-q.x)*L+(I.z-q.z)*O)/j:1,K=Math.min(1,Math.max(0,V)),rt=(q.x+K*L-I.x)**2+(q.z+K*O-I.z)**2;rt<=T&&(T=rt,N=J)}if(N>0){for(let J=Math.min(N+2,H.length-1);J>=N;J--)if(!(J<H.length-1&&m(I,H[J])<.1)&&w(I,H[J]))return B.position=I,B.cursor=N,_([I,H[J]]).concat(H.slice(J+1))}}let F=_(S(b(C,D),I,E));return F.length&&(u.size>96&&u.clear(),u.set(D,{line:F,end:E,position:I,cursor:1})),F}function _(I){if(!I.length)return[];let E=[I[0]];for(let C=1;C<I.length;C++){let D=I[C-1],B=I[C],F=Math.ceil(m(D,B)/2.1);for(let H=1;H<F;H++){let T=H/F;E.push(l(D.x+T*(B.x-D.x),D.z+T*(B.z-D.z)))}E.push(B)}return E}function R(I,E,C){return f(C.x,C.z)?x(h(I,E),h(C.x,C.z)):[]}function A(I,E,C){let D=h(I,E);return C.map(B=>f(B.x,B.z)?x(D,h(B.x,B.z)):[])}function P(I,E,C){let D=R(I,E,C);if(!D.length)return{distance:1/0,next:null,points:D};let B=0,F=D[1]||D[0];for(let H=1;H<D.length;H++){let T=D[H-1],N=D[H];B+=Math.hypot(T.x-N.x,T.y-N.y,T.z-N.z),B<=6&&w(D[0],N)&&(F=N)}return{distance:B,next:F,points:D}}return{route:R,routes:A,way:P}}function uA(i){let t=i.indexOf(10),e=JSON.parse(new TextDecoder().decode(i.subarray(0,t))),{blocks:n,runs:s,size:r}=e,o=e.rect?e.rect[2]:e.W,a=e.rect?e.rect[3]:e.H,l=new Uint32Array(o*a>>>5),c=new Uint16Array(n+(e.reserve||0)+1<<5),h=t+1,f=h+s,u=0,d=0,p=0,v=f;function m(){let g=0,y=0,M;do M=i[h++],g|=(M&127)<<y,y+=7;while(M>=128);return g}for(;h<v;){d+=m();let g=m(),y=(g&15)<<12,M=d+(g>>>4)+1;for(p+=M-d;d<M;d++){let b=d>>>5;l[b]||(l[b]=++u<<5);let w=l[b]+(d&31),S=i[f++];S&128&&(S=S&127|i[f++]<<7);let x=d-1,_=d-o,R=(c[l[x>>>5]+(x&31)]||c[l[_>>>5]+(_&31)])&4095;c[w]=y|R+(S>>>1^-(S&1))}}if(u!==n||p!==r||f>i.length)throw Error("校园步道数据不完整");return{...e,strips:l,cells:c,packed:i.slice(f)}}async function Yy(i,t){let e=new URL(t,i);e.searchParams.set("v",Sm);let n=await fetch(e);if(!n.ok)throw Error("校园步道加载失败 "+n.status);let s;if(typeof DecompressionStream=="function"&&n.body){let r=n.body.pipeThrough(new DecompressionStream("gzip"));s=new Uint8Array(await new Response(r).arrayBuffer())}else{let{gunzipSync:r}=await Promise.resolve().then(()=>(ad(),od));s=r(new Uint8Array(await n.arrayBuffer()))}return uA(s)}function s0(i,t){if(!i.rect)return i;if(t.reserve!==i.blocks||t.W!==i.W||t.H!==i.H)throw Error("校园步道分区版本不一致");let[e,n,s,r]=i.rect,o=t.blocks*32;t.cells.set(i.cells.subarray(32),o+32);let a=s/32;for(let l=0;l<r;l++){let c=((n+l)*t.W+e)/32;for(let h=0;h<a;h++){let f=i.strips[l*a+h];f&&(t.strips[c+h]=f+o)}}return t.blocks+=t.reserve,t.size+=i.size,t.reserve=0,t.poi=i.poi,t}async function Zy(i,t="full"){let e=await Yy(i,t==="halls"?"halls.bin":t==="rest"?"rest.bin":"surface.bin");return t==="full"&&e.rect&&(e=s0(e,await Yy(i,"rest.bin"))),{data:e,transfers:[e.strips.buffer,e.cells.buffer,e.packed.buffer]}}async function Jy({url:i,data:t,halls:e,part:n="full"}){if(t||(t=(await Zy(i,n)).data),t.reserve)throw Error("请先加载大榕树附近步道");let s=new Map,r=r0(t,s),o={start:r.start,poi:t.poi,get full(){return!t.rect},covers(a,l,c=0){return r.covers(a,l,c)},expand(a){return t.rect&&(t=s0(t,a),r=r0(t,s)),o}};return Object.assign(o,Wy(o,()=>r,r0)),e&&o.attachHalls(e),o}function r0(i,t){let{W:e,H:n,X:s,Z:r,S:o,unit:a,cells:l,strips:c,weights:h,poi:f}=i,u=Math.round(.55/a),d=Float64Array.from({length:4096},(L,O)=>O*a),p=i.datums||[];for(let L=0;L<p.length;L+=2)d[p[L]]=p[L+1]*.001;let v=(L,O,j)=>L<O?O:L>j?j:L,m=L=>Math.round((L-s)/o),g=L=>Math.round((L-r)/o),[y,M,b,w]=i.rect||[0,0,e,n],S=y+b,x=M+w,_=i.rect?L=>{let O=L%e,j=Math.floor(L/e);if(O<y||O>=S||j<M||j>=x)return 0;let V=(j-M)*b+O-y;return l[c[V>>>5]+(V&31)]}:L=>l[c[L>>>5]+(L&31)],R=i.rect?(L,O,j=0)=>L>=s+o*(y-.5)+j&&L<s+o*(S-.5)-j&&O>=r+o*(M-.5)+j&&O<r+o*(x-.5)-j:()=>!0,A=L=>_(L)&4095,P=L=>h[_(L)>>>12],I=(L,O)=>g(O)*e+m(L),E=L=>s+L%e*o,C=L=>r+Math.floor(L/e)*o;function D(L,O){let j=v((L-s)/o,y,S-1),V=v((O-r)/o,M,x-1),K=v(Math.round(j),0,e-1),rt=v(Math.round(V),0,n-1),Q=1/0,ut=-1;for(let xt=0;xt<Math.max(e,n);xt++){let nt=Math.max(0,K-xt),lt=Math.min(e-1,K+xt);for(let Y=Math.max(0,rt-xt);Y<=Math.min(n-1,rt+xt);Y++){let st=Y===rt-xt||Y===rt+xt;for(let it=nt;it<=lt;it+=st?1:Math.max(1,lt-nt)){let at=it+Y*e;if(!_(at))continue;let ct=(it-j)**2+(Y-V)**2;ct<Q&&(ut=at,Q=ct)}}if((xt+.5)**2>=Q)break}return ut}function B(L,O){let j=(L-s)/o,V=(O-r)/o,K=Math.round(j),rt=Math.round(V);if(K<0||rt<0||K>=e||rt>=n)return 0;let Q=rt*e+K,ut=A(Q);if(!ut)return d[A(D(L,O))];let xt=j<K?-1:1,nt=V<rt?-e:e,lt=Math.abs(j-K),Y=Math.abs(V-rt),st=A(Q+xt),it=A(Q+nt),at=A(Q+xt+nt),ct=d[ut],Rt=Math.abs(st-ut)<=u?d[st]:ct,St=Math.abs(it-ut)<=u?d[it]:ct,Ct=st&&it&&Math.abs(at-ut)<=u*1.45?d[at]:Rt+St-ct;return(ct+(Rt-ct)*lt)*(1-Y)+(St+(Ct-St)*lt)*Y}let F=(L,O)=>({x:L,y:B(L,O),z:O}),H=L=>({x:E(L),y:d[A(L)],z:C(L)});function T(L,O){return m(L)>=0&&m(L)<e&&g(O)>=0&&g(O)<n&&_(I(L,O))?F(L,O):H(D(L,O))}function N(L,O){if(L===O)return!0;let j=A(L),V=A(O);if(!V)return!1;let K=Math.abs(O-L);if(K===1||K===e)return Math.abs(V-j)<=u;let rt=O%e-L%e,Q=A(L+rt),ut=A(O-rt);return!!Q&&!!ut&&Math.abs(Q-j)<=u&&Math.abs(ut-j)<=u&&Math.abs(V-Q)<=u&&Math.abs(V-ut)<=u}function W(L,O,j,V){let K=I(L,O);if(m(L)<0||m(L)>=e||g(O)<0||g(O)>=n||!_(K)){let Q=T(L,O);L=Q.x,O=Q.z,K=I(L,O)}let rt=Math.ceil(Math.hypot(j,V)/(o*.35))||1;j/=rt,V/=rt;for(let Q=0;Q<rt;Q++){let ut=I(L+j,O+V);if(N(K,ut)){L+=j,O+=V,K=ut;continue}let xt=0,nt=1;for(let Ct=0;Ct<7;Ct++){let X=(xt+nt)*.5;N(K,I(L+X*j,O+X*V))?xt=X:nt=X}L+=j*xt,O+=V*xt,K=I(L,O);let lt=j*(1-xt),Y=V*(1-xt),st=0,it=0,at=0,ct=0,Rt=0;for(let Ct=-1;Ct<=1;Ct++)for(let X=-1;X<=1;X++){let Ft=K+X+e*Ct;(!_(Ft)||Math.abs(A(K)-A(Ft))>u)&&(st+=X,it+=Ct)}let St=st*st+it*it;if(St){let Ct=(lt*st+Y*it)/St,X=lt-st*Ct,Ft=Y-it*Ct;N(K,I(L+X,O+Ft))&&(ct=X,Rt=Ft,at=X*X+Ft*Ft)}lt*lt>at&&N(K,I(L+lt,O))&&(ct=lt,Rt=0,at=lt*lt),Y*Y>at&&N(K,I(L,O+Y))&&(ct=0,Rt=Y),L+=ct,O+=Rt,K=I(L,O)}return F(L,O)}for(let L of f)L.y==null&&(L.y=B(L.x,L.z));let J=f.find(L=>L.id==="banyan"),q=J&&{...F(J.x,J.z),yaw:Math.atan2(J.x+182.62,J.z-75.31)},G=qy({W:e,H:n,X:s,Z:r,S:o,pass:N,price:P,node:I,point:F,center:H,nearest:T,covers:R,cache:t,portals:i.portals,packed:i.packed});return{start:q,poi:f,height:B,move:W,nearest:T,covers:R,free:(L,O)=>!!_(I(L,O)),...G}}var Ky={"world/s-2_-5.webp":3,"world/s5_-5.webp":1,"world/s-5_-5.webp":1,"world/s-2_-3.webp":1,"world/s3_-2.webp":1,"world/s-2_0.webp":3,"world/s4_-5.webp":3,"world/s-1_1.webp":3,"world/s0_-5.webp":3,"world/s-3_3.webp":3,"world/s5_-1.webp":1,"world/s4_-4.webp":1,"world/s1_-6.webp":3,"world/s1_1.webp":3,"world/s-3_-3.webp":1,"world/s-1_-10.webp":1,"world/s-2_-1.webp":3,"world/s3_-3.webp":1,"world/s-1_-3.webp":3,"world/s2_-6.webp":3,"world/s0_0.webp":1,"world/s1_-1.webp":1,"world/s-4_2.webp":3,"world/s0_6.webp":1,"world/s4_-2.webp":1,"world/s0_-7.webp":1,"world/s2_-7.webp":1,"world/s1_-10.webp":3,"world/s6_0.webp":3,"world/s-1_0.webp":3,"world/s2_0.webp":1,"world/s1_-3.webp":1,"world/s-4_1.webp":1,"world/s-3_1.webp":3,"world/s2_1.webp":1,"world/s1_-2.webp":1,"world/s-1_-4.webp":3,"world/s3_-4.webp":1,"world/s-2_1.webp":3,"world/s2_-3.webp":3,"world/s-3_0.webp":3,"world/s3_0.webp":1,"world/s0_-6.webp":3,"world/s-4_-3.webp":3,"world/s2_-10.webp":1,"world/s-3_4.webp":1,"world/s-1_3.webp":3,"world/s2_-4.webp":1,"world/s2_-2.webp":3,"world/s-4_-6.webp":1,"world/s4_0.webp":1,"world/s-3_-4.webp":3,"world/s5_-3.webp":1,"world/s3_-5.webp":1,"world/s5_-4.webp":1,"world/s3_-1.webp":3,"world/s-4_3.webp":1,"world/s-1_-2.webp":3,"world/s-4_-5.webp":3,"world/s6_-2.webp":3,"world/s0_-3.webp":3,"world/s0_5.webp":1,"world/s-1_-5.webp":3,"world/s0_1.webp":3,"world/s-4_-4.webp":3,"world/s4_-3.webp":1,"world/s1_2.webp":3,"world/s-3_2.webp":3,"world/s5_-2.webp":3,"world/s-2_-2.webp":1,"world/s-4_0.webp":1,"world/s-1_-7.webp":1,"world/s2_-1.webp":1,"world/s-2_2.webp":3,"world/s-3_-2.webp":1,"world/s4_-1.webp":1,"world/s5_0.webp":3,"world/s-2_-4.webp":3,"world/s0_4.webp":1,"world/s-1_2.webp":3,"world/s0_-4.webp":3,"world/s-3_-5.webp":3,"world/grain.webp":3,"green/roots.webp":3,"world/weave.webp":3,"world/library1.webp":3,"world/library2.webp":1};var jt=i=>document.getElementById(i),dA=new URL("./walk/",document.baseURI),Xn=i=>new URL(i,dA).href,nh=(i,t=2)=>Ky[i]&1<<t?i.slice(0,-5)+"-q"+t+".webp":i,$y=fetch(Xn(es("banyan.pack")),{priority:"high"}).then(async i=>{if(!i.ok)return null;let t=await i.arrayBuffer(),e=new Uint8Array(t),n=e.indexOf(10),s=JSON.parse(new TextDecoder().decode(e.subarray(0,n))),r=new Map,o=n+1;for(let[a,l]of s)r.set(a,[o,o+l]),o+=l;return o!==t.byteLength?null:a=>{let l=r.get(a);return l&&t.slice(...l)}}).catch(()=>null);async function ih(i){return(await $y)?.(i)}var me=(i,t,e)=>Math.max(t,Math.min(i,e)),Cr=(i,t,e,n)=>i+(t-i)*(1-Math.exp(-e*n)),Bn=i=>Math.atan2(Math.sin(i),Math.cos(i)),ba=(i,t)=>Math.atan2(i.x-t.x,i.z-t.z),be=(i,t)=>Math.hypot(t.x-i.x,t.z-i.z);function fd(i){let t=new an(new Uint8Array([i,i,i,255]),1,1,cn,fn);return t.needsUpdate=!0,t}var pA=new zo;async function Ir(i,t=!1){let e=await pA.loadAsync(Xn(i));return e.flipY=!1,t&&(e.colorSpace=rn),e}async function Sa(i){let t=await ih(i),e=t?new Response(t):await fetch(Xn(es(i)));if(!e.ok)throw Error("校区数据未送达 "+e.status);if(typeof DecompressionStream<"u"&&e.body)return new Response(e.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();let{gunzipSync:n}=await Promise.resolve().then(()=>(ad(),od));return n(new Uint8Array(await e.arrayBuffer())).buffer}async function o0(i){if((await $y)?.(i))return JSON.parse(new TextDecoder().decode(await Sa(i)));let t=await fetch(Xn(es(i)));if(!t.ok)throw Error("缺少地图 "+t.status);return t.json()}function jy(){return!!navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||"")}async function Qy(){return JSON.parse(new TextDecoder().decode(await Sa("world/plan.bin")))}function sh(i){return i<1e3?Math.max(1,Math.round(i))+" 米":(i/1e3).toFixed(1)+" 公里"}var wa=new Z(.42,.804,.42).normalize(),a0=new Wt(12835045),t1=`
uniform vec3 sun;
uniform vec3 haze;
vec3 atmosphere(vec3 dir){
  // Increasing forward scatter towards the hazy Shenzhen skyline.
  float mu=max(0.,dot(dir,sun)), h=smoothstep(-.11,.86,dir.y);
  vec3 zenith=mix(vec3(.106,.305,.576),vec3(.189,.427,.665),1.-dir.y);
  vec3 sky=mix(haze*1.19,zenith,pow(h,.52));
  vec3 glow=vec3(1.,.879,.679);
  sky+=glow*(.07*pow(mu,4.)+.29*pow(mu,12.)+.37*pow(mu,96.)+3.1*pow(mu,1700.));
  return sky;
}
vec3 distanceFog(vec3 c,float d){
  float t=smoothstep(53.,422.,d);
  return mix(c,haze,min(1.,t*.92+.13*(1.-exp(-d*.010))));
}
vec3 shoulder(vec3 c){
  vec3 t=max(c-.65,vec3(0.));
  return min(c,vec3(.65))+.36*(1.-exp(-t/.36));
}
`;function e1(i,t,e=1){let n=new ur(15069951,12627088,1.55),s=new pr(16772559,2.42);s.position.copy(wa).multiplyScalar(100),i.fog=new ir(a0,135,560),i.background=a0,i.add(n,s);let r=fd(255),o=fd(0),a=fd(128),l={sun:{value:wa},haze:{value:a0},clock:{value:0},grain:{value:a},banyan:{value:o},occlusion:{value:r},shadowMatrix:{value:new ie},shadowSize:{value:0},mirror:{value:o},mirrorMatrix:{value:new ie},mirrorHeight:{value:-100},library:{value:new Tt},floorLamp:{value:a},floorWoven:{value:a},reading:{value:0},panorama:{value:o},probeMix:{value:0},eye:{value:new Z},detail:{value:1}},c=new Ie(new ws(1,32,16),new $e({side:nn,depthWrite:!1,uniforms:l,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }
    `,fragmentShader:t1+`
      varying vec3 ray;
      void main(){
        vec3 d=normalize(ray);
        gl_FragColor=vec4(shoulder(atmosphere(d)),1.);
        #include <colorspace_fragment>
      }
    `}));c.name="南方的天空",c.renderOrder=30,c.frustumCulled=!1,i.add(c);function h(){return new $e({name:"浮雕、外墙及铺装",side:un,uniforms:{...l,treeShade:{value:o},signs:{value:r},usesSigns:{value:0},shelf:{value:new Tt}},vertexShader:mA,fragmentShader:t1+gA})}let f=[Ir(nh("world/grain.webp",e)).then(u=>{u.anisotropy=Math.min(4,t.capabilities.getMaxAnisotropy()),l.grain.value=u}),Ir(nh("green/roots.webp",e)).then(u=>l.banyan.value=u)];return{white:r,black:o,weather:l,material:h,ready:Promise.allSettled(f)}}async function n1(i){let t=new Int16Array(await Sa("world/hills.bin")),[e,n,s,r,o,a,l,c,h,f]=t,u=t.subarray(10,10+s*r),d=t.subarray(10+s*r);for(let S=1;S<u.length;S++)u[S]+=u[S-1];function p(S,x,_,R){let A=S|0,P=x|0,I=P*_+A,E=S-A,C=x-P;return(1-C)*(R[I]*(1-E)+R[I+1]*E)+C*(R[I+_]*(1-E)+R[I+_+1]*E)}function v(S,x){let _=(S-a)/f,R=(x-l)/f;return _>=0&&_<c-1&&R>=0&&R<h-1?.01*p(_,R,c,d):.2*p(me((S-e)/o,0,s-1.01),me((x-n)/o,0,r-1.01),s,u)}let m=new Ki((s-1)*o,(r-1)*o,s-1,r-1);m.rotateX(-Math.PI/2),m.translate(e+(s-1)*o/2,0,n+(r-1)*o/2);for(let S=0;S<s*r;S++)m.attributes.position.setY(S,.2*u[S]-4.3);m.computeVertexNormals();let g=38,y=new Me(new Uint16Array(g*g*24),1).setUsage(Qo);m.setIndex(y);let M=-9e3,b=-9e3;v.follow=(S,x)=>{let _=Math.round((S-e)/o),R=Math.round((x-n)/o);if(Math.abs(_-M)<7&&Math.abs(R-b)<7)return;M=_,b=R;let A=Math.min(s-1,_+g),P=Math.min(r-1,R+g),I=0;for(let E=Math.max(0,R-g);E<P;E++)for(let C=Math.max(0,_-g);C<A;C++){let D=E*s+C;y.array[I++]=D,y.array[I++]=D+s,y.array[I++]=D+1,y.array[I++]=D+1,y.array[I++]=D+s,y.array[I++]=D+s+1}y.needsUpdate=!0,m.setDrawRange(0,I)},v.follow(-187.14,83.52);let w=new Ie(m,new lr({color:6322524}));return w.renderOrder=12,w.name="远山",i.add(w),v}var mA=`
attribute float style;
attribute vec4 detailData;
uniform vec3 eye;
varying vec3 vEye;
varying vec4 vTint;
varying vec2 vUV;
varying float vDirect;
flat varying int vKind;
flat varying int vGrain;
void main(){
  int flag=int(style);
  vKind=flag&31;
  vGrain=(flag>>5)&15;
  vDirect=float(flag>>9)/63.;
  int a=int(detailData.x),b=int(detailData.y);
  vec3 r=vec3(float(a&255),float((a>>8)&255),float(b&255))/206.;
  vTint=vec4(r*r,float((b>>8)&255)/255.);
  vUV=detailData.zw/(vKind==24?1024.:vKind==31?256.:32767.);
  vec4 p=modelMatrix*vec4(position,1.);
  vEye=p.xyz-eye;
  gl_Position=projectionMatrix*(viewMatrix*p);
}
`,gA=`
uniform vec3 eye;
uniform highp sampler2D treeShade, grain, signs, banyan, occlusion, mirror;
uniform highp sampler2D floorLamp,floorWoven,panorama;
uniform float reading,probeMix;
uniform vec2 shelf,library;
uniform mat4 shadowMatrix, mirrorMatrix;
uniform float usesSigns,clock,shadowSize,mirrorHeight,detail;
varying vec3 vEye;
varying vec4 vTint;
varying vec2 vUV;
varying float vDirect;
flat varying int vKind;
flat varying int vGrain;
float hash(vec2 a){
  vec3 z=fract(a.xyx*vec3(.1031,.103,.0973));
  z+=dot(z,z.yzx+33.33);
  return fract((z.x+z.y)*z.z);
}
float square(vec2 v){return max(abs(v.x),abs(v.y));}
float textureAt(vec2 p,int t){
  vec2 c=vec2(t&3,t>>2);
  vec2 q=(c+fract(p)*.97916+.01042)*.25;
  return textureGrad(grain,q,dFdx(p)*.24479,dFdy(p)*.24479).x*2.;
}
float shadowTap(vec2 coord,float dist){
  return smoothstep(-.00015,.00015,texture2D(occlusion,coord).x-dist);
}
float sunlit(vec3 p,vec3 n,float nl) {
  float value=clamp(vDirect*1.5-.25,0.,1.);
  if(shadowSize<=0.)return value;
  vec3 q=(shadowMatrix*vec4(p+n*.042,1.)).xyz*.5+.5;
  float border=square(q.xy-.5);
  if(border>.5)return value;
  float bias=.000091+.00027*(1.-nl);
  vec2 d=vec2(.403,.792)/shadowSize;
  float s=shadowTap(q.xy,q.z-bias)*2.;
  s+=shadowTap(q.xy+d.xy,q.z-bias)+shadowTap(q.xy-d.xy,q.z-bias);
  d.x=-d.x;
  s+=shadowTap(q.xy+d.yx,q.z-bias)+shadowTap(q.xy-d.yx,q.z-bias);
  return mix(s/6.,value,smoothstep(.42,.50,border));
}
vec3 reflection(vec3 d,vec3 p){
  vec3 s=atmosphere(d);
  float bend=.015*sin(29.*d.x+4.*p.z)+.031*sin(16.*d.z+2.*p.x);
  vec3 fallback=mix(vec3(.08,.129,.109)*(.86+.14*d.x),s,smoothstep(.018,.114,d.y+bend));
  if(probeMix<.001)return fallback;
  vec2 uv=vec2(atan(d.x,d.z)*.159154943+.5,.5-asin(clamp(d.y,-1.,1.))*.31830989);
  vec3 probe=textureLod(panorama,uv,1.25).rgb;
  return mix(fallback,probe,probeMix*.90);
}
vec3 water(vec3 p,vec3 view,float dist){
  vec2 a=p.xz;
  float t=clock;
  vec2 slope=vec2(.016,.022)*cos(dot(a,vec2(3.1,4.2))-t*4.3);
  slope+=vec2(.019,-.011)*cos(dot(a,vec2(7.1,-4.3))-t*6.1);
  slope+=vec2(.014,.012)*sin(dot(a,vec2(15.4,13.7))+t*8.2);
  slope+=vec2(.006,.019)*cos(dot(a,vec2(27.1,47.7))-t*12.1);
  slope*=1.-.78*smoothstep(9.,104.,dist);
  vec3 n=normalize(vec3(slope.x,1.,slope.y)),r=reflect(-view,n);
  vec3 sky=reflection(r,p);
  if(abs(p.y-mirrorHeight)<.065){
    vec4 u=mirrorMatrix*vec4(p+vec3(slope.x,0.,slope.y)*clamp(.19*dist,.4,6.),1.);
    vec2 uv=.5+.5*u.xy/u.w;
    sky=mix(sky,texture2D(mirror,uv).rgb,1.-smoothstep(.456,.50,square(uv-.5)));
  }
  float f=.021+.979*pow(1.-max(.025,dot(n,view)),5.);
  vec3 c=mix(vec3(.013,.07,.056),vec3(.045,.173,.152),vTint.w*.6+.4*vDirect);
  return mix(c,sky,f*.88+.096)+vec3(1.,.923,.76)*pow(max(dot(r,sun),0.),690.)*3.;
}
void main(){
  vec3 p=vEye+eye, dpdx=dFdx(vEye),dpdy=dFdy(vEye);
  float dist=length(vEye);
  vec3 v=-vEye/max(.01,dist);
  vec3 n=normalize(cross(dpdx,dpdy));
  float nl=clamp(dot(n,sun),0.,1.);
  vec3 albedo=vTint.rgb;
  float ao=vTint.w;
  bool ground=vKind>=8&&vKind<=23;
  bool horizontal=n.y>.65;
  bool pane=vKind==2||vKind==27;
  bool inside=vKind>=25&&vKind<30&&vKind!=27;
  float opacity=1.;
  bool vegetation=vKind==5;
  float rough=.73;
  if(vKind==6||vKind==26||vegetation){
    if(usesSigns==0.)discard;
    vec4 icon=texture2D(signs,vUV);
    if(icon.a<(vegetation?.43:.265))discard;
    albedo*=icon.rgb;
    if(vegetation)nl=.37+abs(dot(n,sun))*.38;
  }
  if(vKind==30){
    bool one=p.z<114.;
    vec2 fuv=one?(p.xz+vec2(220.,41.))/vec2(54.,30.):(p.xz-vec2(-177.,203.))/vec2(30.,45.);
    vec3 strength=vec3(.45,.442,.455);
    if((one?reading>0.:reading<0.)&&square(fuv-.5)<.5){
      vec3 lum=texture2D(floorLamp,fuv).rgb*1.46552;
      strength=mix(strength,lum*lum,1.-smoothstep(.473,.50,square(fuv-.5)));
      vec2 uv=p.xz*(vGrain<2?.76:.274);
      vec2 pattern=(vec2(vGrain&1,vGrain>>1)+.01042+.97916*fract(uv))*.5;
      float yarn=textureGrad(floorWoven,pattern,dFdx(uv)*.48958,dFdy(uv)*.48958).r-.5;
      strength*=1.+clamp(yarn,-.37,.50)*(vGrain<2?1.45:.86);
      if(vGrain<2){
        vec2 cell=p.xz*2.;
        float q=hash(floor(cell));
        float edge=square(fract(cell)-.5);
        float factor=1.+.1*(q-.5)-(.16*smoothstep(.483,.5,edge));
        strength*=mix(1.,factor,1.-smoothstep(2.,7.,dist));
      }else{
        float fres=pow(1.-max(0.,dot(n,v)),5.);
        strength+=vec3(.109,.101,.12)+reflection(reflect(-v,n),p)*(.20+.33*fres);
      }
    }
    gl_FragColor=vec4(shoulder(distanceFog(albedo*strength,dist)),1.);
    #include <colorspace_fragment>
    return;
  }
  if(vKind==31){
    vec2 q=fract(vUV);
    float bay=hash(floor(vUV));
    pane=q.x>.081&&q.x<.919&&q.y>.189&&q.y<.877;
    if(pane){
      if(abs(q.x-.5)<.022||abs(q.y-.718)<.016){albedo*=.19;pane=false;}
      else albedo*=vec3(.664,.822,.873)*(.75+.5*bay);
    }else{
      if(q.y<.049||q.y>.948)albedo*=.52;
      albedo*=vec3(.853,.876,.88);
    }
  }
  if(vKind==24){
    vec2 module=fract(vUV);
    float top=module.y;
    pane=module.x>.116&&module.x<.886&&top>.228&&top<.87;
    if(pane){
      if(abs(module.x-.5)<.014||abs(top-.70)<.014){pane=false;albedo*=.23;}
      else albedo*=.69+.27*hash(floor(vUV));
    }else if(top<.044||top>.9)albedo*=.72;
  }
  if(dist<128.&&vKind!=6&&vKind!=26&&!pane&&!vegetation&&vKind!=4){
    vec2 axis=abs(n.y)>.63?p.xz:abs(n.x)>abs(n.z)?vec2(p.z,-p.y):vec2(p.x,-p.y);
    vec2 freq=vec2(.39);
    if(vGrain==0)freq=vec2(.279);
    if(vGrain==1)freq=vec2(.26);
    if(vGrain==2)freq=vec2(.281);
    if(vGrain==3)freq=vec2(.116);
    if(vGrain==4)freq=vec2(.324);
    if(vGrain==9||vGrain==14)freq=vec2(.52,.26);
    vec2 a=axis*freq;
    float g=textureAt(a,vGrain);
    float fade=1.-smoothstep(68.,128.,dist);
    float patina=textureAt(a*.17+vec2(.48,.18),13);
    albedo*=mix(1.,min(2.05,max(.12,g*g)),(ground?.88:.7)*fade);
    albedo*=mix(1.,patina,.36*fade);
    if(ground&&vKind>=8&&vKind<=10){
      albedo*=vec3(.84,1.17,.982)*(1.03+.28*(patina-1.));
    }
    if(vKind==11||vKind==14||vKind==23)rough=.52;
    if(vKind==12||vKind==16)rough=.92;
    if(vKind==3)rough=.4;
  }
  if(inside){
    vec3 c=albedo*1.06;
    if(vKind==29)c+=reflection(reflect(-v,n),p)*(.08+.14*pow(1.-max(0.,dot(n,v)),5.));
    if(vKind==28){
      if(abs(p.x+183.)<9.1&&abs(p.z+31.)<6.2&&p.y<26.9){
        vec3 panel=p-vec3(-184.966,23.458,-34.326);
        vec2 pitch=vec2(panel.z<panel.x?1.04483:1.02456,.387);
        vec2 q=vec2(max(panel.z,panel.x)-.356,panel.y-1.511);
        vec2 edge=abs(fract(q/pitch)-.5)*pitch;
        float fall=smoothstep(.302,.521,edge.x)*.22+smoothstep(.105,.187,edge.y)*.245;
        float scatter=.055*cos(panel.y*2.124+.916*q.x);
        c=vec3(.947,.872,.757)*(1.+scatter-fall);
      }else c=albedo*vec3(1.33,1.16,.995);
    }
    gl_FragColor=vec4(shoulder(distanceFog(c,dist)),1.);
    #include <colorspace_fragment>
    return;
  }
  float trees=0.;
  if((ground||horizontal||vegetation)&&dist<135.){
    vec2 st=(p.xz-shelf)/128.;
    vec2 bt=(p.xz+vec2(211.62,-46.31))/48.;
    float canopy=texture2D(treeShade,st).r;
    vec2 treeTex=texture2D(banyan,bt).rg;
    float hero=treeTex.r;
    albedo*=mix(vec3(1.),vec3(.46,.45,.41),treeTex.g*(1.-smoothstep(.46,.5,square(bt-.5))));
    trees=max(canopy*(1.-smoothstep(.488,.504,square(st-.5))),hero*(1.-smoothstep(.492,.5,square(bt-.5))));
    trees*=1.-smoothstep(94.,135.,dist);
  }
  float shade=nl>0.?sunlit(p,n,nl):0.;
  float vis=shade*(1.-trees*.95);
  vec3 sunlight=vec3(.956,.842,.664)*nl*vis;
  vec3 fill=mix(vec3(.247,.204,.176),vec3(.372,.464,.56),n.y*.5+.5);
  fill*=mix(.389,1.,ao)*(1.-.158*trees);
  vec3 c=albedo*(sunlight+fill);
  if(vKind==4){
    if(mirrorHeight< -300.)discard;
    c=water(p,v,dist);
  }
  else if(pane||vKind==1){
    vec3 r=reflect(-v,n);
    float f=pow(1.-max(0.,dot(n,v)),5.);
    vec3 refl=reflection(r,p);
    if(pane){
      vec3 glass=vec3(.61,.824,.904);
      vec3 inner=.045*albedo+vec3(.01,.021,.026);
      float level=.8+.14*hash(floor(vec2(dot(p.xz,n.zx),p.y)*.32));
      c=inner*(1.-f)+refl*glass*mix(.265,.83,f)*level*(.43+.57*ao);
      if(vKind==31)c=mix(c,vec3(.089,.141,.174)+albedo*.29,.48+.25*hash(floor(vUV)));
      if(vKind==27&&(p.z<55.?library.x:library.y)>.5){
        opacity=.21+.61*f;
        c=refl*glass*.73+vec3(.029,.048,.043);
      }
    }else c=mix(c,refl*(.22+.62*albedo),.16+.39*f);
    c+=vec3(1.,.942,.832)*pow(max(0.,dot(r,sun)),pane?186.:59.)*vis*.75;
  }
  else if(vKind==7)c+=albedo*.47;
  else if(!vegetation&&dist<86.){
    float spec=pow(max(0.,dot(normalize(sun+v),n)),mix(113.,8.,rough));
    c+=vec3(1.,.91,.78)*spec*vis*(.08-.06*rough);
  }
  gl_FragColor=vec4(shoulder(distanceFog(c,dist)),opacity);
  #include <colorspace_fragment>
}
`;var l0={banyan:{x:-187.14,y:26.18,z:83.52},center:{x:-199.02,y:26.84,z:10.57},lecture:{x:-247.34,y:26.08,z:137.29},lynn:{x:-175.944,y:24.033,z:230.962},yidan:{x:-194.5,y:24.854,z:-11.786}};function vA(i){let t=i.weather,e=Object.entries(l0),n="",s="",r=0,o=0,a=0,l=!1;function c(h,f){if(f<o||f<.25)return;o=f+.16;let u,d=135;for(let[p,v]of e){let m=Math.hypot(h.x-v.x,h.z-v.z)-(p===n?6:0);m<d&&(d=m,u=p)}if(r=d,u&&u!==n&&!s&&(s=u,Ir("doors/"+u+".webp",!0).then(p=>{if(l){p.dispose();return}p.wrapS=gs,n&&t.panorama.value.dispose(),t.panorama.value=p,n=u,a=0}).catch(()=>{o=f+10}).finally(()=>{s=""})),!u&&n&&d>=130){let p=l0[n];Math.hypot(h.x-p.x,h.z-p.z)>155&&(t.panorama.value.dispose(),t.panorama.value=i.black,n="")}a=Math.min(1,a+.31),t.probeMix.value=n?me((121-r)*.021,0,.97)*a:0}return{update:c,dispose(){l=!0,n&&t.panorama.value.dispose()}}}function i1(i,t,e,n){let s=e.weather,r=vA(e),o=new ie,a=new Fn,l=new Z,c=new Z,h=new Ge,f=new Z,u=new Z,d=new Dn,p=new ve,v=new ve,m=new Oe;m.userData.walkReflection=!0;let g=null,y=-100,M=-2,b=0,w=-10,S=0,x=0,_=0,R=null;Sa("world/waters.bin").then(D=>{R=new Uint16Array(D)}).catch(()=>{R=!1});function A(D,B){if(R===!1)return!0;if(!R)return!1;let F=R[Math.floor((D.x+600)/3.2)+608*Math.floor((D.z+1416)/3.2)];if(!F)return!1;let H=Math.round(D.yaw*(8/Math.PI))&15,T=Math.ceil(Math.atan(Math.tan(B.fov*Math.PI/360)*B.aspect)*(8/Math.PI))+(D.pitch<-.36?2:1),N=(1<<2*T+1)-1;return!!((F|F<<16)>>>(H-T&15)&N)}function P(){g?.dispose(),g=null,s.mirror.value=e.black,s.mirrorHeight.value=y=-100}function I(D,B,F,H){let T=D.position;(!g||g.width!==F||g.height!==Math.round(F/H))&&(P(),g=new Ze(F,Math.round(F/H),{stencilBuffer:!1})),m.position.copy(T),m.position.y=2*B-T.y,D.getWorldDirection(c),c.y=-c.y,f.set(0,1,0).applyQuaternion(D.quaternion),f.y=-f.y,m.up.copy(f),m.lookAt(c.add(m.position)),m.fov=D.fov,m.aspect=D.aspect,m.near=D.near,m.far=Math.min(D.far,294),m.updateProjectionMatrix(),m.updateMatrixWorld(!0);let N=m.projectionMatrix,W=N.elements;W[0]*=.846,W[5]*=.846,d.setComponents(0,1,0,-B-.014).applyMatrix4(m.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant),v.set((Math.sign(p.x)+W[8])/W[0],(Math.sign(p.y)+W[9])/W[5],-1,(1+W[10])/W[14]);let J=p.dot(v);if(J<1e-4){s.mirrorHeight.value=-100;return}p.multiplyScalar(2/J),W[2]=p.x,W[6]=p.y,W[10]=p.z+1,W[14]=p.w,m.projectionMatrixInverse.copy(N).invert();let q=t.getRenderTarget();u.copy(s.eye.value),s.eye.value.copy(m.position),s.mirror.value=e.black,s.mirrorHeight.value=-1e3,t.setRenderTarget(g),t.render(i,m),t.setRenderTarget(q),s.eye.value.copy(u),s.mirror.value=g.texture,s.mirrorMatrix.value.multiplyMatrices(N,m.matrixWorldInverse),y=s.mirrorHeight.value=B,x++,_+=t.info.render.triangles}function E(D,B,F,H,T){r.update(D,F);let N=-100,W=[26,47,68][H],J=B.position;if(o.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),a.setFromProjectionMatrix(o),!D.room&&A(D,B))for(let j of n)for(let V of j.data.water){if(V.h>J.y-.245||V.h<J.y-17)continue;let K=V.box.distanceToPoint(J);K<W&&a.intersectsBox(V.box)&&(N=V.h,W=K)}if(N===-100){s.mirrorHeight.value=-100,g&&F-S>4&&P();return}S=F;let q=y!==N||Math.abs(B.fov-b)>2.8||M!==T,G=l.distanceToSquared(J)>.001||Math.abs(h.dot(B.quaternion))<.99996;if(!q&&!G){s.mirrorHeight.value=N;return}if(g&&F-w<[.123,.074,.046][H]&&N===y){s.mirrorHeight.value=N;return}let L=me(B.aspect,.55,2.7),O=Math.round([258,418,640][H]*Math.min(1,L));I(B,N,O,L),b=B.fov,l.copy(J),h.copy(B.quaternion),w=F,M=T}function C(D,B){if(!R||!R[Math.floor((D+600)/3.2)+608*Math.floor((B+1416)/3.2)])return 0;let F=28;for(let H of n)for(let T of H.data.water)F=Math.min(F,T.box.distanceToPoint(u.set(D,T.h,B)));return Math.max(0,1-F/28)}return{update:E,shore:C,stats:()=>({count:x,casts:_,height:s.mirrorHeight.value,resolution:g?.width||0}),dispose(){r.dispose(),P()}}}var s1=new ie,r1=new Fn,zn=new Float64Array(42),rh=new Z,o1=new Ge,a1=new ie,dd=0;function xA(i){if(dd&&rh.distanceToSquared(i.position)<.0625&&Math.abs(o1.dot(i.quaternion))>.999967&&a1.equals(i.projectionMatrix))return;dd++,rh.copy(i.position),o1.copy(i.quaternion),a1.copy(i.projectionMatrix),i.updateMatrixWorld(),s1.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),r1.setFromProjectionMatrix(s1);let t=0;for(let{normal:e,constant:n}of r1.planes)zn[t++]=e.x>0?3:0,zn[t++]=e.y>0?4:1,zn[t++]=e.z>0?5:2,zn[t++]=e.x,zn[t++]=e.y,zn[t++]=e.z,zn[t++]=n*256+6}function l1(i,t,e){for(let n=0;n<42;n+=7)if(zn[n+3]*i[t+zn[n]]+zn[n+4]*i[t+zn[n+1]]+zn[n+5]*i[t+zn[n+2]]+zn[n+6]<-e)return!1;return!0}function yA(i,t){let{span:e,glassStart:n,pool:s,visible:r}=i,o=0,a;for(let l=8;l<e.length;l+=8){if(!l1(e,l,t))continue;let c=e[l+6],h=e[l+7],f=c===n?1:0;a&&f===a.materialIndex&&c-(a.start+a.count)<3*1150?a.count=h-a.start:(a=s[o]??(s[o]={}),a.start=c,a.count=h-c,a.materialIndex=f,r[o++]=a)}return r.length=o,r}function c1(i,t,e,n){xA(e);for(let{data:s}of n){let{span:r,mesh:o}=s;if(s.pass!==dd){s.pass=dd;let a=o.geometry.boundingSphere,l=o.position.x-rh.x+a.center.x/256,c=o.position.y-rh.y+a.center.y/256,h=o.position.z-rh.z+a.center.z/256,f=64+.0165*(256*Math.sqrt(l*l+c*c+h*h)+a.radius);s.drawGroups=l1(r,0,f)?r.length===16?s.all:yA(s,f):null}s.drawGroups?.length?o.geometry.groups=s.drawGroups:o.visible=!1}i.render(t,e);for(let{data:s}of n)s.mesh.visible=!0,s.mesh.geometry.groups=s.all}var Pr=(i,t)=>i+"_"+t,h1=(i,t)=>Pr(Math.floor(i/128),Math.floor(t/128)),u1=(i,t,e)=>Math.hypot(Math.max(0,Math.abs(i)-e),Math.max(0,Math.abs(t)-e)),c0=document.createElement("canvas"),f1=c0.getContext("2d",{willReadFrequently:!0});function d1(i,t){c0.width=c0.height=t,f1.drawImage(i.image,0,0,t,t);let e=f1.getImageData(0,0,t,t).data,n=new Uint8Array(t*t);for(let s=0;s<n.length;s++)n[s]=e[s*4];return(s,r)=>s<0||r<0||s>=1||r>=1?0:n[(r*t|0)*t+(s*t|0)]/255}function _A(i,t,e,{v:n,idx:s,span:r,bucket:o,list:a,glassStart:l,water:c}){let h=new Yi(n,8),f=new oe;f.setAttribute("position",new Jn(h,3,0)),f.setAttribute("style",new Jn(h,1,3)),f.setAttribute("detailData",new Jn(h,4,4)),f.setIndex(new Me(s,1)),f.boundingBox=new Ve(new Z().fromArray(r),new Z().fromArray(r,3)),f.boundingSphere=f.boundingBox.getBoundingSphere(new He);for(let v=0;v<r.length;v+=8)for(let m=v;m<v+6;m+=3)r[m]+=e.x*256,r[m+1]+=84*256,r[m+2]+=e.z*256;let u=t.material();u.uniforms.shelf.value.set(Math.floor(e.x/128)*128,Math.floor(e.z/128)*128);let d;l<s.length&&(d=t.material(),d.name="通透门窗",d.transparent=!0,d.forceSinglePass=!0,d.depthWrite=!1,d.uniforms=u.uniforms,f.addGroup(0,l,0),f.addGroup(l,s.length-l,1));for(let v of c)v.box=new Ve(new Z(e.x+v.x0,v.h-.04,e.z+v.z0),new Z(e.x+v.x1,v.h+.04,e.z+v.z1));d||f.addGroup(0,s.length,0);let p=new Ie(f,d?[u,d]:[u]);return p.position.set(e.x,84,e.z),p.scale.setScalar(1/256),p.name=e.name,e.room||p.layers.enable(1),p.matrixAutoUpdate=!1,p.updateMatrix(),p.updateMatrixWorld(),p.renderOrder=e.level,i.add(p),{v:n,idx:s,bucket:o,list:a,mesh:p,mat:u,water:c,span:r,glassStart:l,pool:[],visible:[],all:f.groups,bytes:r.byteLength+n.byteLength+s.byteLength+o.byteLength+a.byteLength,dispose(){p.removeFromParent(),f.dispose(),u.dispose(),d?.dispose()}}}async function x1({scene:i,renderer:t,light:e,quality:n,origin:s,onError:r,worker:o}){let a=jy()?2:n===0?4:6,[l,c]=await Promise.all([o0("world/world.json"),o0("green/shade/index.json").catch(()=>[])]),h=new Set(c),f=0,u=0,d=0,p=0,v=0,m=0,g=new Map,y=new Map,M=new Set,b=new Set,w=[],S=[],x=new Set,_={requested:0,success:0,errors:0,evicted:0,cancelled:0,received:0},R=new Set,A=h1(s.x,s.z),P=e.ready.then(()=>e.weather.banyan.value!==e.black?d1(e.weather.banyan.value,384):null),I=null;P.then(Y=>{I=Y});for(let[Y,st,it,at,ct,Rt]of l){let St=Y?64:128,Ct=(st+.5)*St,X=(it+.5)*St,Ft=Y+"_"+Pr(st,it),Ot=h1(Ct,X),Qt={level:Y,i:st,j:it,name:Ft,cell:Ot,size:at,tris:ct,decals:Rt,x:Ct,z:X,half:St/2,ticket:0,failures:0};g.set(Ft,Qt);let wt=u1(Ct-s.x,X-s.z,St/2);(Y===0&&wt<19||Y===1&&wt<13||Y===2&&wt<5)&&R.add(Qt)}let E=[[1,-64,-194.5,-12.14],[2,192,-175.59,230.962]];for(let[Y,st,it,at]of E)for(let ct=0;ct<=1;ct++){let Rt="library"+Y,St=Rt+"_"+ct;g.set(St,{name:St,room:Y,cell:Rt,level:ct+3,x:-192,z:st,half:64,gx:it,gz:at,decals:!0,ticket:0,failures:0})}function C(Y){let st=y.get(Y);return st||(st={id:Y,owners:new Set},y.set(Y,st)),st}function D(Y,st){let it=Y.data.mat.uniforms;it.treeShade.value=st.shade||e.black,it.signs.value=st.atlas||e.white,it.usesSigns.value=st.atlas?1:0}function B(Y,st,it,at){let ct=st+"Task";if(Y[ct])return;let Rt=nh(it,n);Y[ct]=Ir(at?es(Rt):Rt,at).then(St=>{if(Y.closed){St.dispose();return}let Ct=[640,1024,1536][n];if(at&&Math.max(St.image.width,St.image.height)>Ct){let X=document.createElement("canvas"),Ft=Ct/Math.max(St.image.width,St.image.height);X.width=Math.round(St.image.width*Ft),X.height=Math.round(St.image.height*Ft),X.getContext("2d").drawImage(St.image,0,0,X.width,X.height),St.image=X}st==="shade"&&(Y.sample=d1(St,192)),Y[st]=St;for(let X of Y.owners)D(X,Y);m++}).catch(()=>{Y[ct]=null,Y.retry=f+8})}function F(Y,st){let it=Y.region;if(it||(it=Y.region=C(Y.cell),it.owners.add(Y),D(Y,it)),!(it.retry>f)){if(Y.room){(Y.level===4||st<31)&&(B(it,"atlas","world/"+Y.cell+".webp",!0),B(it,"lum","world/floor"+Y.room+".webp",!1),B(it,"weave","world/weave.webp",!1));return}st<99&&h.has(it.id)&&B(it,"shade","green/shade/"+it.id+".webp",!1),st<[31,56,75][n]&&Y.decals&&B(it,"atlas","world/s"+it.id+".webp",!0)}}function H(Y){if(Y.region){let st=Y.region;st.owners.delete(Y),st.owners.size||(st.closed=!0,st.shade?.dispose(),st.atlas?.dispose(),st.lum?.dispose(),st.weave?.dispose(),y.delete(st.id)),Y.region=null}v-=Y.data.bytes,M.delete(Y),Y.data.dispose(),Y.data=null,_.evicted++,p++}function T(){for(;w.length&&b.size<a&&S.length<a;){let Y=w.shift();if(Y.data||b.has(Y)||Y.waiting||Y.seen!==d||Y.retry>f)continue;Y.ticket++,b.add(Y),_.requested++;let st="world/"+Y.name+".bin",it=Y.ticket,at=ct=>{Y.ticket===it&&o.postMessage({id:Y.name+"@"+it,path:Xn(es(st)),seed:ct,priority:R.has(Y)?"high":Y.level===2?"low":"auto"},ct?[ct]:[])};R.has(Y)?ih(st).then(at):at()}}o.onmessage=({data:Y})=>{if(!Y.id)return;let[st,it]=Y.id.split("@"),at=g.get(st);at.ticket===Number(it)&&(b.delete(at),Y.error?(_.errors++,at.failures++,at.retry=f+Math.min(.6*2**at.failures,12),!at.data&&R.has(at)&&at.failures>=3?r("大榕树附近有地块未能加载，请检查网络。"):u=-1):(_.success++,at.size??(at.size=Y.size),at.tris??(at.tris=Y.idx.length/3),_.received+=at.size,at.waiting=!0,S.push([at,Y])),T())},o.onerror=()=>r("浏览器无法解码校园模型，请刷新页面。");let N={x:s.x,y:s.y,z:s.z,yaw:s.yaw},W=1/0,J=0,q=0;function G(){W=N.x,J=N.z,q=N.yaw,u=f,d++;let Y=n===2?[237,107,47]:n===1?[192,85,34]:[135,62,21],st=-Math.sin(N.yaw),it=-Math.cos(N.yaw);w.length=0;for(let at of g.values()){let{level:ct,x:Rt,z:St,half:Ct}=at,X=Rt-N.x,Ft=St-N.z;if(!L&&!R.has(at))continue;if(at.room){let U=Math.hypot(N.x-at.gx,N.z-at.gz),et=at.room===1?Math.hypot(N.x+214.04,N.z+26.23):1/0,bt=Math.min(U,et),vt=at.room===1?N.x>=-218&&N.x<=-168&&N.z>=-39&&N.z<-12:N.x>=-176&&N.x<=-149&&N.z>=204&&N.z<=246;if(!vt&&bt>(ct===3?[34,47,56][n]:[16,23,28][n])+(at.data||b.has(at)?14:0))continue;at.seen=d,at.distance=vt?0:bt,at.data?F(at,at.distance):!at.waiting&&!b.has(at)&&(at.rank=at.distance*1.4-(ct===3?45:12),w.push(at));continue}let Ot=Y[ct],Qt=at.data?Ct*.52+10:12;if(Math.max(Math.abs(X),Math.abs(Ft))>Ot+Ct+Qt)continue;let wt=u1(X,Ft,Ct),Ut=(st*X+it*Ft)/Math.max(.5,Math.hypot(X,Ft)),At=Ot*(Ut<-.1?.59:Ut<.24?.79:1),Mt=!L&&R.has(at),k=wt-At;if(!(!Mt&&k>(at.data||b.has(at)?Qt:0))){if(at.seen=d,at.distance=wt,at.data){F(at,wt);continue}at.waiting||b.has(at)||(at.rank=(Mt?-400:0)+wt*(1+ct*.62)-Math.max(-1,Ut)*14+ct*5,w.push(at))}}for(let at of M)at.seen!==d&&H(at);for(let at of b)at.seen!==d&&(o.postMessage({abort:!0,id:at.name+"@"+at.ticket}),b.delete(at),at.ticket++,_.cancelled++);for(let at of y.values()){if(!at.atlas)continue;let ct=1/0;for(let Rt of at.owners)Rt.decals&&(ct=Math.min(ct,Rt.distance));if(ct>[58,84,112][n]){at.atlas.dispose(),at.atlas=at.atlasTask=null;for(let Rt of at.owners)D(Rt,at)}}w.sort((at,ct)=>at.rank-ct.rank),T()}let L=!1,O=0,j=-1,V=SA(i,t,e),K=i1(i,t,e,M);function rt(Y,st,it,at=!1){f=st;let ct=it!==n;n=it,Object.assign(N,Y),(ct||u<0||Math.abs(Y.x-W)+Math.abs(Y.z-J)>3.1||Math.abs(q-Y.yaw)>.48&&f-u>.22||f-u>1.15)&&G();let Rt=performance.now()+(at?5:1.4),St=0;for(;S.length;){let[Ct,X]=S.shift();if(Ct.waiting=!1,Ct.seen===d&&(Ct.data=_A(i,e,Ct,X),v+=Ct.data.bytes,x.add(Ct),F(Ct,Ct.distance),p++,M.add(Ct),performance.now()>=Rt||++St>=(at?8:3)))break}return St&&T(),!L&&[...R].every(Ct=>Ct.data)&&(L=!0,u=-1),L}function Q(Y,st,it){let at=e.weather;at.eye.value.copy(st.position),at.clock.value=it,at.library.value.set(g.get("library1_0").data?1:0,g.get("library2_0").data?1:0),at.detail.value=n;let ct=y.get(Y.z<114?"library1":"library2");at.reading.value=ct?.lum&&ct.weave?Y.z<114?1:-1:0,at.floorLamp.value=ct?.lum||e.black,at.floorWoven.value=ct?.weave||e.black,(j!==p&&it-O>.19||V.needs(Y,n))&&(V.refresh(Y,n),j=p,O=it),K.update(Y,st,it,n,p)}let ut=(Y,st)=>MA(g,Y,st);function xt(Y,st){let it=Math.floor(Y/128),at=Math.floor(st/128),ct=y.get(Pr(it,at))?.sample;return Math.max(I?.((Y+211.62)/48,(st-46.31)/48)||0,ct?.(Y/128-it,st/128-at)||0)}function nt(){let Y=0,st=0;for(let it of M)Y+=it.tris;for(let it of y.values())for(let at of[it.shade,it.atlas,it.weave,it.lum])at&&(st+=at.image.width*at.image.height);return{..._,water:K.stats(),total:g.size,unique:x.size,live:M.size,faces:Y,bytes:v,texels:st,pending:w.length+b.size+S.length,core:R.size,left:[...R].filter(it=>!it.data).length,ready:L,arrivals:m,revision:p,anchor:A}}function lt(){o.terminate(),V.dispose(),K.dispose();for(let Y of M)H(Y)}return G(),{ready:()=>L,stats:nt,update:rt,shade:xt,ground:ut,relight:Q,shore:K.shore,draw:Y=>c1(t,i,Y,M),obstruction:(Y,st)=>bA(M,Y,st),dispose:lt,scenePages:g}}function MA(i,t,e){let n=Math.floor(t/128),s=Math.floor(e/128),r=i.get("0_"+Pr(n,s));if(!r?.data)return null;let o=null;function a(l){if(!l?.data)return;let{v:c,idx:h,bucket:f,list:u}=l.data,d=(t-l.x)*256,p=(e-l.z)*256,v=Math.floor(d/1024)+32+64*(Math.floor(p/1024)+32);for(let m=f[v];m<f[v+1];m++){let g=u[m],y=h[g]*8,M=h[g+1]*8,b=h[g+2]*8,w=c[y+3]&31;if(w<8||w>23)continue;let S=c[M]-c[y],x=c[M+2]-c[y+2],_=c[b]-c[y],R=c[b+2]-c[y+2],A=S*R-x*_;if(Math.abs(A)<.001)continue;let P=((d-c[y])*R-(p-c[y+2])*_)/A,I=((p-c[y+2])*S-(d-c[y])*x)/A;if(P<-1e-4||I<-1e-4||P+I>1.0001)continue;let E=(c[y+1]*(1-P-I)+c[M+1]*P+c[b+1]*I)/256+84;(!o||E>o.y)&&(o={kind:w,y:E})}}if(a(r),!o){let l=t-r.x>0?1:-1,c=e-r.z>0?1:-1;a(i.get("0_"+Pr(n+l,s))),a(i.get("0_"+Pr(n,s+c))),a(i.get("0_"+Pr(n+l,s+c)))}return o}var p1=new Z,m1=new Z,g1=new Z,v1=new Z,pd=new pi;function bA(i,t,e){let s=t.distanceTo(e);pd.direction.subVectors(e,t).normalize();for(let r of i){let{idx:o,v:a,list:l,bucket:c,mesh:h}=r.data,f=r.x,u=r.z;if(Math.abs(f-t.x)>h.geometry.boundingSphere.radius/256+r.half+9||Math.abs(u-t.z)>h.geometry.boundingSphere.radius/256+r.half+9)continue;let d=me(Math.floor((Math.min(t.x,e.x)-f)/4)+32,0,63),p=me(Math.floor((Math.max(t.x,e.x)-f)/4)+32,0,63),v=me(Math.floor((Math.min(t.z,e.z)-u)/4)+32,0,63),m=me(Math.floor((Math.max(t.z,e.z)-u)/4)+32,0,63),g=256*(Math.min(t.y,e.y)-84),y=256*(Math.max(t.y,e.y)-84);pd.origin.set((t.x-f)*256,(t.y-84)*256,(t.z-u)*256);for(let M=v;M<=m;M++){let b=c[M*64+p+1];for(let w=c[M*64+d];w<b;w++){let S=l[w],x=o[S]*8,_=o[S+1]*8,R=o[S+2]*8;a[x+1]<g&&a[_+1]<g&&a[R+1]<g||a[x+1]>y&&a[_+1]>y&&a[R+1]>y||(p1.fromArray(a,x),m1.fromArray(a,_),g1.fromArray(a,R),pd.intersectTriangle(p1,m1,g1,!1,v1)&&(s=Math.min(s,v1.distanceTo(pd.origin)/256)))}}}return s}function SA(i,t,e){let n=new ji(-44,44,44,-44,1,254);n.layers.set(1);let s=new $e({side:un,colorWrite:!1,vertexShader:"attribute float style;flat varying int id;void main(){id=int(style)&31;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"flat varying int id;void main(){if(id==4||id==5||id==6||id==7||id==27)discard;gl_FragColor=vec4(1.);}"}),r=e.weather,o=null,a=0,l=0,c=-1;function h(u,d){return c!==d||Math.abs(u.x-a)>14||Math.abs(u.z-l)>14}function f(u,d){c=d,a=u.x,l=u.z;let p=[768,1280,2048][d];(!o||o.width!==p)&&(o?.dispose(),o=new Ze(p,p,{depthTexture:new Kn(p,p,An),minFilter:Re,magFilter:Re})),n.position.set(a,u.y,l).addScaledVector(wa,148),n.lookAt(a,u.y,l),n.updateMatrixWorld();let v=i.overrideMaterial,m=t.getRenderTarget();i.overrideMaterial=s,t.setRenderTarget(o),t.render(i,n),t.setRenderTarget(m),i.overrideMaterial=v,r.shadowMatrix.value.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.shadowSize.value=p,r.occlusion.value=o.depthTexture}return{refresh:f,needs:h,dispose(){o?.dispose(),s.dispose()}}}var y1={yidan:[0,.135],lynn:[-1.5708,.012],banyan:[-.503,.118],center:[.3524,.1518],canteen:[-1.06,.197],gallery:[-.498,.358],first:[1.0285,.2227],second:[.326,.2342],zhihua:[-.6849,.0407],museum:[-.555,.15],future:[-.67,.048],science:[-.6821,.0558],business:[-.6575,.0492],admin:[-.166,.11],hall:[2.5002,.2174],lab1:[.7775,.1506],lab2:[1.427,.207],lab3:[.2,.249],biology:[.94,.124],taizhou:[1.074,.321],testing:[2.394,.1986],garden:[.8764,-.0282],yue:[1.18,-.064],jing:[.0196,-.1169],park:[-.2594,-.0578],jiuhua:[2.2246,-.1582],lakeside:[-1.48,.164],students:[-.566,.115],gym:[-1.67,.328],pool:[-1.393,-.027],lynnnorth:[-2.9397,.1039],hanyong:[-1.34,.092],engnorth:[1.6041,.1174],engsouth:[-2.264,.045],humanities:[2.704,.034],office:[.5325,.1274],medicine:[-.091,.353],songhe:[-1.3231,.0865],runyang:[-.49,.112],training:[-1.3035,.2296],basketball:[-2.6407,.0757],tennis:[-2.7755,-.0038],faculty:[-1.5617,.2041],facultyclub:[-1.2378,.0491],service:[-1.5344,.0402],walkpark:[-3.06,-.095],woods:[.6745,-.185],baishan:[-1.1311,.1158],chuang:[.1776,-.0148],hui:[1.8849,.158],li:[-.72,.165],xin:[-1.7015,.1273],dorm:[-.596,.25],football:[-2.7443,-.0484],xintennis:[-2.7368,-.0038],main:[.8944,.0828],stone:[.5426,.0404],gate1:[.5568,.1082],gate2:[1.0062,-.0675],gate3:[1.0152,.0087],gate4:[-.17,.053],gate5:[-1.4563,.0277],gate6:[-2.17,-.033],gate7:[-1.141,.027],gate8:[-1.93,.01],bridge1:[.4164,.0211],bridge2:[-2.2383,.0144],bridge3:[.9214,.0612],bridge4:[-.249,.1256],welcome:[.3751,.0033],xiuyuan:[-.4777,-.0428],boguan:[-1.6424,-.0302],river:[-2.12,.049]};var oh=new Z,md=new Z,_1=new Z,cE=new Z,wA=1.65,AA=1.62,h0=4.12,M1=5.42,b1={...y1,ystudy:[-1.43,-.052],yhall:[.129,.137],ybooks:[.91,.032],ywest:[-2.799,-.058],lhall:[1.82,-.052],lpress:[-.75,-.047],lstudy:[-1.318,-.031]};function S1(i,t,e,n,s,r){let o=ba(i.start,i.way(i.start.x,i.start.z,i.poi.find(C=>C.id==="yidan")).next)+.39*me((1.58-e.aspect)/1.1,0,1),a={...i.start,first:!1,bike:!1,yaw:o,body:o,pitch:-.085,vx:0,vz:0,speed:0,phase:0,automatic:!1,arrived:!1,remaining:0,look:0,path:[],index:0,moving:!1,distance:0,running:!1,eyeY:i.start.y,zoom:e.aspect<.88?3.59:3.69},l=a.yaw,c=0,h=a.zoom,f=0,u=!0,d=C=>i.poi.find(D=>D.id===C)||i.indoor?.find(D=>D.id===C);function p(){a.vx=a.vz=a.speed=f=c=0,a.automatic=!1}function v(){if(!a.destination)return;let C=i.way(a.x,a.z,a.destination);a.path=C.points,a.index=1,a.remaining=C.distance,a.path.length||(r("这条路暂时无法通行，请换个目的地。"),m())}function m(){a.destination=null,a.path=[],a.arrived=!1,p()}function g(){a.arrived=!0,b1[a.destination.id]&&a.look<=0&&(a.look=-1),a.remaining=0,p()}function y(C,D=!1){if(typeof C=="string"&&(C=d(C)),!!C){if(p(),C.library&&a.bike&&I(),a.destination=C,a.arrived=!1,be(a,C)<1.75){g();return}v(),a.destination&&(a.automatic=D,a.look=0)}}function M(){a.destination&&!a.arrived&&(a.automatic?p():y(a.destination,!0))}function b(C,D=C.yaw??a.yaw){m();let B=i.nearest(C.x,C.z);Object.assign(a,B,{yaw:D,body:D,pitch:-.085,eyeY:B.y,look:0}),h=a.zoom,f=0,l=D,s.clear()}function w(){b(i.start,o),a.first=!1,a.bike=!1,r("回到大榕树下")}function S(C){let D=a;for(let B=a.index;B<a.path.length;B++){let F=a.path[B],H=be(D,F);if(C<H){let T=C/H;return{x:D.x+T*(F.x-D.x),z:D.z+T*(F.z-D.z)}}D=F,C-=H}return D}function x(C,D){a.yaw=Bn(a.yaw-C),a.pitch=me(a.pitch-D,a.first?-1.32:-.92,a.first?1.25:.72),a.look=1.35}function _(C,D){a.automatic&&D&&p();let B=a.bike?4.6:12;a.running=!a.bike&&s.run;let F=a.bike?s.run?7.6:M1:a.running?h0:AA;a.automatic&&(F=a.bike?M1:s.run?h0:1.82);let H=a.automatic?F:F*s.power;f+=me(H-f,-(a.bike?7.6:15)*C,B*C),!D&&!a.automatic&&f<.06&&(f=0);let T=a.x,N=a.z;if(a.automatic){if(!a.destination||a.index>=a.path.length){a.destination?g():m();return}let G=S(a.bike?3:1.74);l=ba(a,G),a.look<=0&&(a.yaw+=me(Bn(l-a.yaw)*(1-Math.exp(-C*5.8)),-C*2.7,C*2.7),a.pitch=Cr(a.pitch,a.first?-.041:-.106,2.25,C));let L=f*C;a.look<=0&&Math.abs(Bn(l-a.yaw))>1.32&&(L=0);let O=0;for(;L>1e-5&&a.index<a.path.length&&++O<10;){let j=a.path[a.index],V=be(a,j);if(V<.022){a.index++;continue}let K=Math.min(.14,L,V),rt=i.move(a.x,a.z,(j.x-a.x)*K/V,(j.z-a.z)*K/V),Q=be(rt,a);if(Object.assign(a,rt),L-=K,a.remaining=Math.max(0,a.remaining-Q),Q<K*.25){c+=C;break}be(a,j)<.018&&a.index++,c=0}c>.3&&(v(),c=0),a.destination&&(be(a,a.destination)<.52||a.index>=a.path.length)&&g()}else if(f>.001){if(D){let O=Bn(a.yaw+Math.atan2(-s.right,s.forward));a.bike?a.speed<.18?l=O:l+=me(Bn(O-l),-C*3.55,C*3.55):l=O}let G=f*C,L=i.move(a.x,a.z,-G*Math.sin(l),-G*Math.cos(l));Object.assign(a,L),a.destination&&!a.arrived&&be(a,a.destination)<1.38&&g(),a.destination&&a.arrived&&be(a,a.destination)>8&&m()}let W=Math.max(.001,C);a.vx=(a.x-T)/W,a.vz=(a.z-N)/W;let J=Math.hypot(a.vx,a.vz);a.speed=Cr(a.speed,J,18,C),a.moving=a.speed>.07,a.moving&&(a.distance+=J*C);let q=a.first||a.look<0&&!a.bike?a.yaw:a.automatic?l:J>.03?Math.atan2(-a.vx,-a.vz):a.body;a.body=Bn(a.body+Bn(q-a.body)*(1-Math.exp(-C*(a.bike?11:16)))),a.first&&(a.body=a.yaw),a.phase+=J*C*(a.bike?3.11:a.running?2.56:4.66)}function R(C,D){let B=a.pitch,F=a.yaw;e.rotation.set(B,F,0,"YXZ");let H=a.bike?1.569:wA,T=s.reduce?0:me(a.speed*.56,0,1)*(a.bike?.004:a.running?.032:.021);a.eyeY=Math.abs(a.eyeY-a.y)>.54?a.y:Cr(a.eyeY,a.y,19,C);let N=a.eyeY+H,W=Math.sin(F),J=Math.cos(F);md.set(a.x,N,a.z);let q=0,G=a.zoom+(a.bike?.57:0);if(!a.first){let j=e.aspect<.9?.19:.35;oh.set(W*Math.cos(B)*G+J*j,-Math.sin(B)*G,J*Math.cos(B)*G-W*j),_1.copy(md).add(oh);let V=t.obstruction(md,_1);q=Math.min(oh.length(),Math.max(0,V-.19)),q<(e.aspect<.8?1.07:.78)+(u?0:.11)&&(q=0)}h=q<=h?q:Cr(h,q,9.5,C);let L=!a.first&&h>.68;if(e.position.copy(md),L)e.position.addScaledVector(oh,h/oh.length()),e.position.y+=Math.cos(a.phase*2)*T*.16;else{let j=T*.7*Math.sin(a.phase);e.position.x+=j*J,e.position.z-=j*W,e.position.y+=-T*Math.cos(2*a.phase)+(s.reduce?0:.002*Math.sin(2.1*D))}a.arm=L?h:0,u=L;let O=(e.aspect<.84?74:62)+(L?0:7)+(a.bike?2:0);Math.abs(e.fov-O)>.001&&(e.fov=Cr(e.fov,O,10,C),e.updateProjectionMatrix()),e.updateMatrixWorld()}function A(C,D){if(a.look>=0)a.look=Math.max(0,a.look-C);else if(a.arrived&&!s.power){let[H,T]=b1[a.destination.id],N=a.first?1.93:2.32,W=T-(a.first?0:.032);a.yaw+=me(Bn(H-a.yaw)*(1-Math.exp(-C*3.9)),-N*C,N*C),a.pitch=Cr(a.pitch,W,3.8,C),Math.abs(Bn(H-a.yaw))<.01&&Math.abs(a.pitch-W)<.01&&(a.look=0)}else a.look=0;(s.horizontal||s.vertical)&&x(s.horizontal*C*1.91,s.vertical*C*1.55);let B=s.power>.015,F=Math.ceil(C/.036)||1;for(let H=0;H<F;H++)_(C/F,B);a.yaw=Bn(a.yaw),a.room=i.inside?.(a.x,a.z),a.bike&&a.room&&I(),a.y=a.room?i.height(a.x,a.z):eh(t.scenePages,a.x,i.height(a.x,a.z),a.z),R(C,D),a.shade=a.room?.78:t.shade(a.x,a.z),n.update(C,{x:a.x,y:a.y,z:a.z,yaw:u?a.body:a.yaw,first:!u,bike:a.bike,grounded:!0,vx:a.vx,vz:a.vz,speed:a.speed,time:D,phase:a.phase,shade:a.shade,viewAspect:e.aspect,run:a.running,cameraDistance:a.arm})}function P(){a.first=!a.first,a.pitch=me(a.pitch,-.85,.69),a.first||(h=a.zoom),r(a.first?"第一人称":"第三人称")}function I(){if(!a.bike&&a.room){r("馆内请步行");return}a.bike=!a.bike,a.bike||(f=Math.min(h0,f)),r(a.bike?"骑上自行车":"改为步行")}function E(C){if(a.first&&C>0){a.zoom=1.38,P();return}a.first||(a.zoom=me(a.zoom+C,1,5.1),a.zoom===1&&P())}return{p:a,stop:p,cancel:m,plan:v,ahead:S,arrive:g,home:w,relocate:b,resume:M,orient:x,update:A,toggleCamera:P,cycle:I,zoom:E,setGoal:y}}var u0={stone0:[.073,.553],stone1:[.699,.553],stone2:[1.325,.553],stone3:[1.951,.553],stone4:[2.577,.552979],stone5:[3.202979,.553021],leaves0:[3.829,.553021],leaves1:[4.455021,.553],leaves2:[5.081021,.552979],leaves3:[5.707,.553021],leaves4:[6.333021,.553021],leaves5:[6.959042,.553],leaves6:[7.585042,.553021],wood0:[8.211063,.553],wood1:[8.837063,.553021],wood2:[9.463083,.553],wood3:[10.089083,.553],wood4:[10.715083,.553],bell:[11.341083,3.28],wheel:[14.694083,2.994],open:[17.761083,.881],shut:[18.715083,.926],air:[19.714083,1.654],ball0:[21.441083,.550021],ball1:[22.064104,.55],ball2:[22.687104,.55],ball3:[23.310104,.550021],ball4:[23.933125,.55],ball5:[24.556125,.55],ball6:[25.179125,.55],ball7:[25.802125,.55],ball8:[26.425125,.549979],string:[27.048104,.297021],crack:[27.418125,.612021],swoop:[28.103146,.582021],paddle:[28.758167,1.404],splash0:[30.235167,1.002021],splash1:[31.310188,.797],splash2:[32.180188,1.27],splash3:[33.523187,1.658]};function w1(i,t,e){let n=window.AudioContext||window.webkitAudioContext,s,r,o=!1,a,l=-1,c=0,h=!1,f,u=-5,d={},p={};n||(e.hidden=!0);function v(S,x,_=.38){!S||Math.abs(x-S.target)<.001||(S.gain.gain.setTargetAtTime(x,s.currentTime,_),S.target=x)}function m(S,x){let _=s.createBufferSource();_.buffer=S,_.loop=!0;let R=s.createGain();if(R.gain.value=0,_.connect(R).connect(r),x==="wheel"){let[A,P]=u0.wheel;_.loopStart=A,_.loopEnd=A+P,_.start(0,A)}else _.start(0);d[x]={node:_,gain:R,target:0}}function g(S){p[S]||(p[S]=fetch(Xn("sound/"+S+".mp3"),{priority:"low"}).then(x=>{if(!x.ok)throw Error();return x.arrayBuffer()}).then(x=>s.decodeAudioData(x)).then(x=>{S==="fx"?(a=x,m(x,"wheel")):m(x,S)}).catch(()=>{o&&S==="fx"&&t("声音加载失败，再打开一次即可重试"),p[S]=null}))}function y(){n&&(o=!o,o&&(s||(s=new n({latencyHint:"playback"}),r=s.createGain(),r.gain.value=.65,r.connect(s.destination)),g("fx"),g("grove"),u=-5),M(!1),e.setAttribute("aria-pressed",String(o)),e.textContent=o?"声音已开":"声音已关",e.closest("dialog").open||t(o?"已开启校园环境声":"已关闭声音"))}function M(S){s&&(S||!o?s.suspend().catch(()=>{}):s.resume().catch(()=>{}))}function b(S,x,_=1,R=0){if(!o||!a||s.state!=="running")return;let[A,P]=u0[S],I=s.createBufferSource(),E=s.createGain();if(I.buffer=a,I.playbackRate.value=_,E.gain.value=x,I.connect(E),R&&s.createStereoPanner){let C=s.createStereoPanner();C.pan.value=R,E.connect(C).connect(r)}else E.connect(r);I.start(0,A,P)}function w(S,x){if(!o)return;let _=!!S.room,R=Math.floor(S.phase/Math.PI+.125);if(!S.bike&&l!==R&&l>=0&&S.speed>.27){let P=i.ground(S.x,S.z)?.kind,E=_?"wood"+c%5:P===8||P===9||P===10||P===15||P===20||P===22?"leaves"+c%7:"stone"+c%6,C=Math.min(1,S.speed*.42);b(E,(_?.215:.389)*C,.935+.053*C+.065*Math.random(),c&1?.117:-.117),c++}if(l=R,S.bike&&!h&&b("bell",.25),f!==void 0&&_!==f&&b(_?"open":"shut",.17),f=_,h=S.bike,x-u<.21)return;u=x;let A=i.shore(S.x,S.z);A>.28&&!p.lake&&g("lake"),v(d.grove,_?.022:.17-A*.082),v(d.lake,_?0:.25*A),v(d.wheel,S.bike?me(S.speed*.02,0,.125):0,.125),S.bike&&d.wheel&&d.wheel.node.playbackRate.setTargetAtTime(.53+.11*S.speed,s.currentTime,.12)}return{toggle:y,pause:M,walk:w,stats:()=>[s?.state,o,c,Object.keys(d)]}}function A1({button:i,wake:t,paused:e,look:n,zoom:s}){let r=new Set,o=jt("joystick"),a=jt("world"),l=null,c=null,h=0,f=0,u=0,d=0,p=!1,v=_=>Number(r.has(_)),m=new Set(["KeyW","KeyS","KeyA","KeyD","ShiftLeft","ShiftRight","ArrowLeft","ArrowRight","ArrowUp","ArrowDown"]),g={KeyV:"view",KeyB:"ride",KeyM:"map",KeyH:"help",KeyR:"sprint",KeyE:"follow",KeyF:"full",KeyN:"sound",Escape:"escape",Space:"follow"};function y(){u=d=0,l=null,o.style.setProperty("--x","0px"),o.style.setProperty("--z","0px"),o.classList.remove("moving")}function M(){r.clear(),c=null,y(),document.body.classList.remove("drag")}function b(){M(),document.pointerLockElement&&document.exitPointerLock()}function w(){return r.size||c!==null||l!==null}window.addEventListener("keydown",_=>{if(!(_.ctrlKey||_.altKey||_.metaKey||_.isComposing)){if(_.code==="Escape"){i("escape");return}if(!/INPUT|TEXTAREA|SELECT/.test(_.target.tagName)&&!(e()&&_.code!=="KeyM"&&_.code!=="KeyH")){if(m.has(_.code)){r.add(_.code),_.preventDefault(),t(!0);return}_.code==="Space"&&_.target.closest("button,a")&&_.target.matches(":focus-visible")||g[_.code]&&!_.repeat&&(_.preventDefault(),i(g[_.code]),t(!0))}}}),window.addEventListener("keyup",_=>{r.delete(_.code)}),document.addEventListener("visibilitychange",b),window.addEventListener("blur",b),document.addEventListener("pointerdown",()=>t(!0),{passive:!0});let S=_=>{let R=o.getBoundingClientRect(),A=_.clientX-R.left-R.width/2,P=_.clientY-R.top-R.height/2,I=Math.max(.29*R.width,Math.hypot(A,P));u=A/I,d=P/I,u*u+d*d<.005&&(u=d=0),o.style.setProperty("--x",(u*.29*R.width).toFixed(2)+"px"),o.style.setProperty("--z",(d*.29*R.width).toFixed(2)+"px")};o.addEventListener("pointerdown",_=>{l!==null||e()||(o.setPointerCapture(_.pointerId),l=_.pointerId,o.classList.add("moving"),S(_),_.preventDefault())}),o.addEventListener("pointermove",_=>{l===_.pointerId&&(S(_),t(!0))});for(let _ of["lostpointercapture","pointercancel","pointerup"])o.addEventListener(_,R=>{l===R.pointerId&&y()});a.addEventListener("pointerdown",_=>{c!==null||e()||document.pointerLockElement||(c=_.pointerId,h=_.clientX,f=_.clientY,a.setPointerCapture(_.pointerId),a.focus({preventScroll:!0}),document.body.classList.add("drag"),_.preventDefault())}),a.addEventListener("contextmenu",_=>_.preventDefault()),document.addEventListener("pointermove",_=>{if(!e()){if(document.pointerLockElement===a)n(_.movementX*.0023,_.movementY*.0021),t(!0);else if(c===_.pointerId){let A=_.pointerType==="touch"?3.1/me(innerWidth,525,1040):.0041;n((_.clientX-h)*A,(_.clientY-f)*A*.84),h=_.clientX,f=_.clientY,t(!0)}}});for(let _ of["lostpointercapture","pointercancel","pointerup"])a.addEventListener(_,R=>{R.pointerId===c&&(c=null,document.body.classList.remove("drag"))});return a.addEventListener("wheel",_=>{e()||_.ctrlKey||(_.preventDefault(),s(me(_.deltaY*(_.deltaMode?.06:.004),-.61,.61)),t(!0))},{passive:!1}),a.addEventListener("dblclick",_=>{if(!e()&&_.pointerType!=="touch"&&matchMedia("(pointer:fine)").matches&&a.requestPointerLock){let R=a.requestPointerLock();R?.catch&&R.catch(()=>{})}}),document.addEventListener("pointerlockchange",()=>{document.body.classList.toggle("locked",document.pointerLockElement===a),M()}),{reduce:matchMedia("(prefers-reduced-motion: reduce)").matches,get forward(){return me(v("KeyW")-v("KeyS")-d,-1,1)},get right(){return me(v("KeyD")-v("KeyA")+u,-1,1)},get power(){return Math.min(1,Math.hypot(this.forward,this.right))},get horizontal(){return v("ArrowRight")-v("ArrowLeft")},get vertical(){return v("ArrowDown")-v("ArrowUp")},get run(){return p||!!v("ShiftLeft")||!!v("ShiftRight")},get latch(){return p},sprint(){p=!p},any:w,clear:M,idle:b}}var EA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 11 7-7 7 7M12 4v16" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',gd=new Z;function T1(i,t){let e=document.createElement("button");e.type="button",e.className="sign",e.hidden=!0,e.innerHTML='<span class="pin">'+EA+'</span><span class="signcopy"><b></b><small></small></span>';let n=e.querySelector("svg"),s=e.querySelector("b"),r=e.querySelector("small"),o={el:e,arrow:n,title:s,length:r,id:"",left:0,top:0};return e.onclick=()=>t(o.id),jt("directions").append(e),o}function RA(i,t){let e=new oe,n=[],s=[];for(let c=0;c<22;c++){let h=[[-.185,-.097],[0,.052],[.185,-.097],[.185,-.005],[0,.151],[-.185,-.005]];for(let f of[0,5,4,4,1,0,1,4,3,3,2,1])n.push(...h[f],0),s.push(c)}let r=new Yt(n,3);r.setUsage(Qo),e.setAttribute("position",r),e.setAttribute("order",new Yt(s,1));let o=new $e({transparent:!0,depthWrite:!1,side:un,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,uniforms:{t:{value:0}},vertexShader:"attribute float order;varying float idx;void main(){idx=order;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:"varying float idx;uniform float t;void main(){float pulse=.5+.5*cos(t*3.9-idx*.95);gl_FragColor=vec4(mix(vec3(.124,.862,.738),vec3(.722,1.,.946),pulse),(.68+.28*pulse)*(1.-smoothstep(9.,22.,idx)));}"}),a=new Ie(e,o);a.frustumCulled=!1,a.renderOrder=6,a.visible=!1,i.add(a);function l(c,h){if(c.length<2){a.visible=!1;return}let f=0,u=1+h;for(let d=1;d<c.length&&f<22;d++){let p=c[d-1],v=c[d],m=be(p,v);if(m<1e-4)continue;let g=(v.x-p.x)/m,y=(v.z-p.z)/m;for(;u<m&&f<22;){let M=p.x+g*u,b=p.z+y*u,w=t(M,b)+.061;for(let S=0;S<12;S++){let x=12*f+S,_=n[x*3],R=n[x*3+1];r.setXYZ(x,M+g*R+y*_,w,b+y*R-g*_)}f++,u+=1.48}u-=m}a.visible=!!f,r.needsUpdate=!0,e.setDrawRange(0,12*f)}return{set:l,tick(c){o.uniforms.t.value=c}}}function E1(i){return"play.html?at="+encodeURIComponent(i.at||i.name)}function CA(i){let t=0;for(let e=1;e<i.length;e++)t+=be(i[e-1],i[e]);return t}function IA(i,t=5){let e=0;for(let n=1;n<i.length;n++)if(e+=be(i[n-1],i[n]),e>=t){let s=(e-t)/Math.max(.001,be(i[n-1],i[n]));return{x:i[n].x*(1-s)+i[n-1].x*s,z:i[n].z*(1-s)+i[n-1].z*s}}return i.at(-1)}function R1({scene:i,nav:t,walker:e,camera:n,onSelect:s,heightAt:r}){let o=e.p,a=[T1(0,s),T1(1,s)],l=RA(i,r),c=["yidan","lynn"].map(E=>t.poi.find(C=>C.id===E)),h=[...t.poi],f={x:1/0,z:1/0},u,d=[],p,v=0,m=t.poi.find(E=>E.id==="banyan"),g=-10,y=!1,M=[],b=[],w=null,S=null;function x(E){let C={yidan:"yhall",lynn:"lhall",yhall:"ybooks",ybooks:"ystudy",ystudy:"ywest",ywest:"yidan",lhall:"lpress",lpress:"lstudy",lstudy:"lynn"}[E?.id];return!C||!t.indoor?.length?null:t.indoor.find(D=>D.id===C)||t.poi.find(D=>D.id===C)}let _={x:1/0,z:1/0},R=E=>(o.x-E.x)**2+(o.z-E.z)**2;function A(E){_.x=o.x,_.z=o.z,h.sort((T,N)=>R(T)-R(N));let C=t.inside?.(o.x,o.z),D=C?t.indoor.filter(T=>T.library===C).sort((T,N)=>be(o,T)-be(o,N)):null,B=D?.[0]||h[0];B!==m&&((m.library||null)!==C||be(o,B)<be(o,m)*.92)&&(m=B);let F=be(o,m)<22?m.name:m.name+"附近";jt("district").textContent!==F&&(jt("district").textContent=F),w=be(o,B)<3.85?B:null;let H=be(o,t.start)<25;if(D){b=D.filter(N=>be(o,N)>2.3).slice(0,2);let T=c.find(N=>N.id===C);(b.length<2||be(o,T)<7)&&(b[1]=T)}else if(H)b=c;else if(E)b=h.filter(T=>R(T)>40).slice(0,2);else{let T=h.filter(J=>be(o,J)>6.3&&t.covers(J.x,J.z)).slice(0,6),N=t.routes(o.x,o.z,T),W=T.map((J,q)=>({t:J,w:CA(N[q])*(J.kind==="图书馆"?.865:1)})).filter(J=>J.w>0);W.sort((J,q)=>J.w-q.w),b=W.slice(0,2).map(J=>J.t)}}function P(E,C){let D=o.destination,B=be(f,o),F=u!==D||p!==o.automatic||y!==o.arrived;if(!(!F&&B<(D?.39:1.55)&&v>0)&&!(!F&&E-g<.107)){if(g=E,u=D,p=o.automatic,y=o.arrived,(F||!D||be(_,o)>=1.9||t.inside(o.x,o.z)!==(m.library||null))&&A(D),D&&o.arrived&&(w=D),f={x:o.x,z:o.z},d=[],M=[],D&&!o.arrived){if(o.automatic)M=[f,...o.path.slice(o.index)];else{let H=t.way(o.x,o.z,D);o.path=H.points,o.index=1,o.remaining=H.distance,M=H.points}l.set(M,1.48-(o.distance+.7)%1.48),M.length>1&&d.push({poi:D,next:IA(M),distance:o.remaining})}else if(l.set([],0),!D)for(let H of b){let T=t.way(o.x,o.z,H);T.points.length>1&&d.push({poi:H,next:T.next,distance:T.distance})}if(jt("route").hidden=!D||o.arrived,jt("arrived").hidden=!o.arrived,document.body.classList.toggle("navigating",!!D&&!o.arrived),S=x(D),D){let H=sh(o.remaining);jt("remaining").textContent!==H&&(jt("remaining").textContent=H)}D&&(F||C)&&(jt("enterHall").hidden=!S,jt("visit").hidden=!!S,S&&(jt("enterHall").textContent=D.library?S.library?"去"+S.name.replace(/一丹|琳恩/g,""):"出馆":"进馆看看"),jt("goal").textContent=D.name,jt("follow").textContent=o.automatic?"暂停跟随":"自动前往",jt("follow").dataset.playing=o.automatic?"1":"0",jt("arriveName").textContent=D.name,jt("visit").href=E1(D)),v++}}function I(E,C=!1){C&&(f.x=1/0,_.x=1/0,g=-10),P(E,C),l.tick(E);let D=innerWidth,B=innerHeight,F=D<690;for(let H=0;H<a.length;H++){let T=a[H],N=d[H];if(!N||u&&o.automatic){T.el.hidden=!0;continue}let{poi:W,next:J,distance:q}=N,G=Bn(ba(o,J)-o.yaw),L=G>0?-1:1,O=F?68:89,j=Math.abs(G)>1.35;gd.set(J.x,t.height(J.x,J.z)+1.03,J.z).project(n);let V=me(!j&&Number.isFinite(gd.x)?(.5+.5*gd.x)*D:D*.5+L*D,O,D-O),K=me(j?B*.53:(.5-.5*gd.y)*B-42,B*.325,B*.615),rt=D/2;j||(F?(K=me(K-55,B*.286,B*.396),Math.abs(V-rt)<D*.16&&(V=me(rt+(G>.08?-1:1)*D*.226,O,D-O))):Math.abs(rt-V)<D*.13&&(V=rt+(G>.16?-1:1)*D*.107,K=Math.min(B*.38,K))),H===1&&!a[0].el.hidden&&Math.abs(V-a[0].x)<(F?138:186)&&Math.abs(K-a[0].y)<69&&(K=a[0].y>B*.474?a[0].y-69:a[0].y+69),T.x=V,T.y=K;let Q=u?j?"转身沿路线走":"沿路线前行":W.name;(T.id!==W.id||T.title.textContent!==Q)&&(T.id=W.id,T.title.textContent=Q,T.el.dataset.id=T.id);let ut=sh(q);T.length.textContent!==ut&&(T.length.textContent=ut),T.el.classList.toggle("away",j),T.el.classList.toggle("left",j&&L<0),T.el.classList.toggle("right",j&&L>0),T.el.classList.toggle("current",!!u),T.label!==W.name+ut&&(T.label=W.name+ut,T.el.setAttribute("aria-label","前往"+W.name+"，"+ut)),T.el.hidden=!1,T.el.style.transform="translate3d("+Math.round(V)+"px,"+Math.round(K)+"px,0) translate(-50%,-50%)",T.arrow.style.transform="rotate("+(-G).toFixed(3)+"rad)"}u&&!o.arrived&&d.length&&(jt("turn").style.transform="rotate("+Bn(o.yaw-ba(o,d[0].next)).toFixed(3)+"rad)")}return{markers:I,get route(){return M},get near(){return b},get closest(){return m},get target(){return u},get indoorGoal(){return S},get entrance(){return E1(w||m)},get v(){return v}}}var vd=(i,t,e)=>({cx:i,cz:t,scale:e}),f0=i=>me(i,.26,7);function xd(i,t=!1){let e=new Path2D;for(let n=0;n<i.length;n+=2)n?e.lineTo(i[n]/4,i[n+1]/4):e.moveTo(i[n]/4,i[n+1]/4);return t&&e.closePath(),{q:e,x0:Math.min(...i.filter((n,s)=>s%2===0))/4,z0:Math.min(...i.filter((n,s)=>s%2===1))/4,x1:Math.max(...i.filter((n,s)=>s%2===0))/4,z1:Math.max(...i.filter((n,s)=>s%2===1))/4}}function C1(i){let t=xd(i[0],!0);for(let e of i.slice(1))t.q.addPath(xd(e,!0).q);return t}function PA(i){let t=i.getBoundingClientRect(),e=Math.min(devicePixelRatio,2),n=t.width,s=t.height;(i.width!==Math.round(n*e)||i.height!==Math.round(s*e))&&(i.width=Math.round(n*e),i.height=Math.round(s*e));let r=i.getContext("2d",{alpha:!1});return r.setTransform(e,0,0,e,0,0),{ctx:r,w:n,h:s}}function I1(i,t,e,n,s,r,o){let a=[...t.poi,...t.indoor],l=xd(i.campus,!0),c=i.roads.map(([q,G,L,O])=>({...xd(O),width:q/10,high:G,bridge:L})),h=i.water.map(C1),f=i.buildings.map(([,,...q])=>C1(q)),u=vd(e.x,e.z,1),d=[],p,v,m,g,y=-100,M=jt("atlas"),b=jt("mini"),w=jt("find"),S=jt("results"),x=new Map;function _(q,G,L=!1){let{ctx:O,w:j,h:V}=PA(q);if(j<2||V<2)return;let{cx:K,cz:rt,scale:Q}=G,ut=K-j/Q/2,xt=K+j/Q/2,nt=rt-V/Q/2,lt=rt+V/Q/2,Y=X=>X.x0>xt||X.x1<ut||X.z0>lt||X.z1<nt,st=X=>j/2+(X-K)*Q,it=X=>V/2+(X-rt)*Q;O.fillStyle=L?"#dee4df":"#24433f",O.fillRect(0,0,j,V),O.save(),O.translate(j/2,V/2),O.scale(Q,Q),O.translate(-K,-rt),O.fillStyle=L?"#bed5be":"#30584b",O.fill(l.q),O.fillStyle=L?"#82c5d2":"#2f777f";for(let X of h)Y(X)||O.fill(X.q,"evenodd");O.lineCap=O.lineJoin="round";for(let X of c)Y(X)||(X.bridge&&(O.lineWidth=X.width+1.9,O.strokeStyle=L?"#7d9995":"#304a4f",O.stroke(X.q)),O.lineWidth=Math.max(1/Q,X.width),O.strokeStyle=L?X.high?"#fcfcf8":"#e7ecd6":X.high?"#8eb8a0":"#648775",O.stroke(X.q));O.fillStyle=L?"#f4f2e8":"#bdc9b3",O.strokeStyle=L?"#aeb9ae":"#233f3c",O.lineWidth=.72/Q;for(let X of f)Y(X)||(O.fill(X.q,"evenodd"),O.stroke(X.q));let at=L&&p||n.route;if(at.length){O.beginPath(),O.moveTo(e.x,e.z);for(let X of at)O.lineTo(X.x,X.z);O.lineWidth=(L?6:4.5)/Q,O.strokeStyle=L?"#fff":"#163333",O.stroke(),O.lineWidth=(L?3.75:2.6)/Q,O.strokeStyle=L?"#006559":"#70f8d0",O.stroke()}O.restore(),L&&(d=[]);let ct=[],Rt=L?a.slice().sort((X,Ft)=>+(v===Ft)-+(v===X)||+(Ft.kind==="图书馆")-+(X.kind==="图书馆")||be(e,X)-be(e,Ft)):e.destination?[e.destination]:n.near;for(let X of Rt){let Ft=st(X.x),Ot=it(X.z);if(Ft<-10||Ot<-10||Ft>j+10||Ot>V+10)continue;let Qt=L?v===X:e.destination===X;if(O.beginPath(),O.arc(Ft,Ot,L?Qt?7:3.7:3.3,0,6.29),O.fillStyle=Qt||!L?"#fa692b":X.kind==="图书馆"?"#bc522e":"#066358",O.strokeStyle="white",O.lineWidth=L?1.65:1.2,O.fill(),O.stroke(),!L)continue;d.push({x:Ft,y:Ot,obj:X}),O.font=Qt?"bold 14px system-ui":"600 12px system-ui";let wt=O.measureText(X.name).width,Ut=Ft+wt+15;if(!Qt&&(Ft+8<0||Ut>j||Ot<11||Ot>V-11||ct.some(Mt=>Ut>Mt.x&&Ft<Mt.r&&Math.abs(Ot-Mt.y)<22)))continue;ct.push({x:Ft,r:Ut,y:Ot});let At=me(Ft+9,2,j-wt-4);O.textBaseline="middle",O.lineJoin="round",O.strokeStyle="#f7faf3",O.lineWidth=3.2,O.strokeText(X.name,At,Ot),O.fillStyle=Qt?"#ae370d":"#113d36",O.fillText(X.name,At,Ot),d.push({x:At-2,y:Ot,right:At+wt+1,obj:X})}let St=st(e.x),Ct=it(e.z);if(L||!e.destination){O.save(),O.translate(St,Ct),O.rotate(-e.yaw);let X=O.createRadialGradient(0,0,0,0,0,46);X.addColorStop(0,"rgba(0,243,205,.6)"),X.addColorStop(1,"rgba(0,243,205,0)"),O.fillStyle=X,O.beginPath(),O.moveTo(0,0),O.arc(0,0,46,-2.34,-.802),O.closePath(),O.fill(),O.restore()}O.save(),O.translate(St,Ct),O.rotate(-e.yaw),O.fillStyle="#ff6e32",O.strokeStyle="#fff",O.lineWidth=2.2,O.lineJoin="round",O.beginPath(),O.moveTo(0,-10.5),O.lineTo(7.3,7.5),O.lineTo(0,4.7),O.lineTo(-7.3,7.5),O.closePath(),O.stroke(),O.fill(),O.restore(),L||(O.font="bold 10px system-ui",O.textAlign="center",O.fillStyle="white",O.shadowColor="#123d2e",O.shadowBlur=3,O.fillText("N",j/2,13),O.shadowBlur=0)}function R(){jt("mapPanel").open&&_(M,u,!0)}function A(q,G=!1){!G&&q-y<.133||(y=q,!(!G&&m&&be(e,m)<.42&&Math.abs(m.yaw-e.yaw)<.025&&m.v===n.v)&&(_(b,vd(e.x,e.z,e.bike?.61:.83)),m={x:e.x,z:e.z,yaw:e.yaw,v:n.v}))}function P(q){let G=e.x,L=e.z,O=M.clientWidth,j=M.clientHeight,V=t.route(G,L,q),K=V.map(Y=>Y.x),rt=V.map(Y=>Y.z),Q=Math.min(G,...K,q.x),ut=Math.max(G,...K,q.x),xt=Math.min(L,...rt,q.z),nt=Math.max(L,...rt,q.z),lt=q.library&&Math.hypot(G-q.x,L-q.z)<60?36:110;return u=vd((Q+ut)/2,(xt+nt)/2,f0(Math.min(O/(lt+ut-Q),j/(lt*.73+nt-xt),q.library?7:2.45))),V}function I(q){v=q,jt("plot").disabled=jt("auto").disabled=!1,p=P(q),jt("mapName").textContent=q.name;let G=t.way(e.x,e.z,q).distance;jt("mapDistance").textContent=Number.isFinite(G)?G<1.2?"已在附近":"沿步道 "+sh(G):"正在加载步道…",!Number.isFinite(G)&&(!t.covers(q.x,q.z)||q.library)&&W(q).then(L=>{v!==q||!jt("mapPanel").open||(L&&t.route(e.x,e.z,q).length?I(q):jt("mapDistance").textContent="点路线重新加载")}),jt("mapFull").href="play.html?at="+encodeURIComponent(q.at||q.name);for(let[L,O]of x)O.classList.toggle("selected",L===q);R()}function E(q=!1){let G=w.value.trim().toLowerCase(),L=a.filter(V=>(V.id+" "+V.name+" "+V.at+" "+V.kind).toLowerCase().includes(G)),O=V=>G?V.name===G||V.id===G?-3:V.name.startsWith(G)&&V.kind==="图书馆"?-2:V.name.includes(G)?-1:0:0;L.sort((V,K)=>O(V)-O(K)||be(e,V)-be(e,K)),S.replaceChildren();let j=G?[]:n.near;for(let V of new Set([...j,...L])){let K=x.get(V);K||(K=document.createElement("button"),K.innerHTML="<span></span><small></small>",K.firstChild.textContent=V.name,K.type="button",K.onclick=()=>I(V),x.set(V,K)),K.classList.toggle("selected",V===v),K.lastChild.textContent=V.kind,S.append(K)}if(jt("plot").disabled=jt("auto").disabled=!L.length,L.length)q&&I(L[0]);else{let V=document.createElement("p");V.textContent="换一个地名或关键词试试",S.append(V)}}function C(){w.value="",o(),E(),I(e.destination||n.near[0]||t.poi[0]),S.scrollTop=0}function D(q,G=0,L=0){let O=u.scale;u.scale=f0(O*q),u.cx+=G*(1/O-1/u.scale),u.cz+=L*(1/O-1/u.scale),R()}M.addEventListener("wheel",q=>{q.preventDefault(),D(Math.exp(-.0028*q.deltaY),q.offsetX-M.clientWidth/2,q.offsetY-M.clientHeight/2)},{passive:!1});let B=new Map,F=0;function H(){F||(F=requestAnimationFrame(()=>{F=0,R()}))}function T(q){let[G,L]=B.values();if(!G){g=null;return}let O=M.getBoundingClientRect();g={...u,tap:q&&!L,x:G.x,y:G.y},L&&(g.span=Math.max(2,Math.hypot(L.x-G.x,L.y-G.y)),g.mx=O.left+O.width*.5,g.my=O.top+O.height*.5,g.wx=u.cx+((G.x+L.x)*.5-g.mx)/u.scale,g.wz=u.cz+((G.y+L.y)*.5-g.my)/u.scale)}M.addEventListener("pointerdown",q=>{B.size>=2||q.button!==0||(B.set(q.pointerId,{x:q.clientX,y:q.clientY}),M.setPointerCapture(q.pointerId),T(!0))}),M.addEventListener("pointermove",q=>{let G=B.get(q.pointerId);if(!G||!g)return;G.x=q.clientX,G.y=q.clientY;let[L,O]=B.values();if(O)u.scale=f0(g.scale*Math.hypot(L.x-O.x,L.y-O.y)/g.span),u.cx=g.wx-((L.x+O.x)*.5-g.mx)/u.scale,u.cz=g.wz-((L.y+O.y)*.5-g.my)/u.scale;else{if(g.tap&&Math.hypot(L.x-g.x,L.y-g.y)<6)return;g.tap=!1,u.cx=g.cx+(g.x-G.x)/u.scale,u.cz=g.cz+(g.y-G.y)/u.scale}u.cx=me(u.cx,-620,1100),u.cz=me(u.cz,-1340,640),H()});function N(q){if(B.delete(q.pointerId)){if(q.type==="pointerup"&&g?.tap&&Math.hypot(q.clientX-g.x,q.clientY-g.y)<6){let G=d.find(L=>L.right?Math.abs(L.y-q.offsetY)<10&&q.offsetX>=L.x&&q.offsetX<L.right:Math.hypot(q.offsetX-L.x,q.offsetY-L.y)<12);G&&I(G.obj)}T(!1)}}for(let q of["pointerup","pointercancel","lostpointercapture"])M.addEventListener(q,N);jt("closer").onclick=()=>D(1.52),jt("wider").onclick=()=>D(.658),jt("recenter").onclick=()=>{u=vd(e.x,e.z,1.55),R()},w.oninput=()=>E(!0),w.onkeydown=q=>{q.key==="Enter"&&!q.isComposing&&S.querySelector("button")&&(q.preventDefault(),w.blur())};async function W(q){return!(!t.covers(q.x,q.z)&&!await r()||q.library&&!await o())}async function J(q){let G=v;await W(G)&&G===v&&jt("mapPanel").open&&s(G,q)}return jt("plot").onclick=()=>J(!1),jt("auto").onclick=()=>J(!0),{open:C,layout:R,miniMap:A}}var P1=new URLSearchParams(location.search),ah=(i,t)=>{jt("stage").textContent=i,jt("bar").style.transform="scaleX("+t+")"},lh=!1;function p0(i){lh=!0;let t=typeof i=="string"?i:"这里的画面没有载入，请刷新后重试。";jt("veil").hidden=!1,jt("veil").classList.remove("out"),jt("recovery").hidden=!1,ah(t,1),console.error(i)}function d0(i,t="core"){return new Promise((e,n)=>{function s({data:a}){a.part===t&&(i.removeEventListener("message",s),i.removeEventListener("error",r),a.pathError?n(new Error(a.pathError)):e(t==="core"?Jy({data:a.navigation}):a.navigation))}let r=a=>n(new Error(a.message));i.addEventListener("message",s),i.addEventListener("error",r,{once:!0});let o=a=>i.postMessage({navigation:Xn("paths/"),part:t,seed:a},a?[a]:[]);t==="core"?ih("paths/surface.bin").then(o):o()})}var LA=matchMedia("(prefers-reduced-motion: reduce)").matches,L1=matchMedia("(pointer: coarse)").matches,DA=()=>{try{return localStorage.getItem("sustech.graphics")||"a"}catch{return"a"}};function D1(){return document.documentElement.dataset.preset==="1"?1:0}async function NA(){let i=jt("world"),t=DA();["a","0","1","2"].includes(t)||(t="a");let e=t==="a"?D1():+t,n=new Worker(Xn(es("decoder.js")),{name:"校园地块与步道"}),s=d0(n),r=Qy().catch(()=>null);ah("正在铺设校园步道",.18);let o=e!==0||innerWidth*innerHeight<56e4,a=i.getContext("webgl2",{alpha:!1,antialias:o,stencil:!1,powerPreference:e===2?"high-performance":"default"});if(!a)throw"当前浏览器无法显示 WebGL 2，可先打开校园导览。";let l=new Yc({canvas:i,context:a,alpha:!1,antialias:o}),c=new sr,h=new Oe(innerWidth<innerHeight?74:62,innerWidth/innerHeight,.046,633),f=1,u=!0,d=!0,p=!1,v=!1,m=!1,g=0,y=0,M=0,b=0,w=0,S=0,x=0,_=0,R=0,A=0,P=60,I=0,E=0,C=0,D=!1,B,F=()=>{u=!0,f=1,H()};function H(){let ot=innerWidth,yt=innerHeight||1,It=Math.min(devicePixelRatio,[1.32,1.47,1.8][e],Math.sqrt([85e4,168e4,365e4][e]/(ot*yt)));l.setPixelRatio(Math.max(.36,It*f)),l.setSize(ot,yt,!1),h.aspect=ot/yt,h.updateProjectionMatrix(),_=g,u=!1}function T(ot){jt("toast").textContent=ot,jt("toast").hidden=!1,clearTimeout(B),B=setTimeout(()=>jt("toast").hidden=!0,2070)}function N(ot=!1){ot&&(x>.35&&(w=0),S=0),!(document.hidden||v||!d||lh||!p)&&(b&&(clearTimeout(b),b=0),M||(M=requestAnimationFrame(pt)))}function W(){cancelAnimationFrame(M),M=0,clearTimeout(b),b=0,w=0}function J(ot){t=ot,e=ot==="a"?D1():+ot;try{localStorage.setItem("sustech.graphics",t)}catch{}F(),q()}function q(){for(let ot of document.querySelectorAll("[data-mode]"))ot.setAttribute("aria-pressed",String(ot.dataset.mode===t));jt("explain").textContent=t==="a"?"根据帧率调整分辨率和远景。当前为"+["轻量","标准","精细"][e]+"画质。":["缩短远景，减少下载和耗电。","平衡远景细节与流畅度。","保留更远的窗格、树冠与铺面细节。"][e]}let G=e1(c,l,e),L=n1(c),O={x:-187.14,y:23.4,z:83.52,yaw:-1.313},j=x1({scene:c,renderer:l,light:G,quality:e,origin:O,onError:p0,worker:n}),V=Gy({THREE:Ni,root:c,url:Xn("avatar/"),quality:e,groundAt:(ot,yt)=>eh(nt.scenePages,ot,Y.height(ot,yt),yt)}),K=Promise.all([L,j]).then(([ot,yt])=>ty({THREE:Ni,root:c,url:Xn("green/"),renderer:l,quality:e,height:ot,sun:wa,canopy:G.weather.banyan,bakedRoot:!0,ground:yt.ground,shade:yt.shade}));H();let rt=new Ie(new oe,G.material());c.add(rt);let Q=a.getExtension("KHR_parallel_shader_compile")?l.compileAsync(c,h):Promise.resolve(l.compile(c,h));rt.removeFromParent();let ut=0,xt=performance.now(),nt=await j;function lt(ot){lh||(nt.update(O,(ot-xt)/1e3,e,!0),nt.ready()||(ut=requestAnimationFrame(lt)))}lt(performance.now());let Y=await s,st=null,it=0;function at(){return Y.full?Promise.resolve(!0):st??(st=d0(n,"rest").then(ot=>(Y.expand(ot),st=null,!0)).catch(()=>(it=g+8,st=null,T("远处的步道暂时没加载成功，请稍后重试"),!1)))}let ct=null,Rt=0,St=!1;function Ct(){return St?Promise.resolve(!0):ct??(ct=d0(n,"halls").then(ot=>(Y.attachHalls(ot),St=!0,m&&U.markers(g,!0),!0)).catch(ot=>(ct=null,Rt=g+6,!1)))}let X=Px({THREE:Ni,root:c,nav:Y,renderer:l,light:G});ah("正在走进大榕树的树荫",.53);let[Ft,Ot,Qt]=await Promise.all([V,K,L,G.ready]);ah("正在确认附近的地标",.8),cancelAnimationFrame(ut);let wt={start:performance.now(),core:nt.stats()},Ut=w1(nt,T,jt("sound")),At=A1({button:gt,wake:N,paused:()=>!m||v,look:(ot,yt)=>Mt.orient(ot,yt),zoom:ot=>Mt.zoom(ot)}),Mt=S1(Y,nt,h,Ft,At,T),k=Mt.p,U=R1({scene:c,nav:Y,walker:Mt,camera:h,heightAt:(ot,yt)=>Y.inside(ot,yt)?Y.height(ot,yt):eh(nt.scenePages,ot,Y.height(ot,yt),yt),onSelect:ot=>{k.destination?.id===ot?Mt.resume():Mt.setGoal(ot),Pt()}}),et=await r,bt=et?I1(et,Y,k,U,(ot,yt)=>{Mt.setGoal(ot,yt),Lt(),Pt()},at,Ct):null,vt=[...document.querySelectorAll("[data-act]")];for(let ot of vt)ot.addEventListener("click",()=>{gt(ot.dataset.act),ot.blur()});for(let ot of document.querySelectorAll("[data-mode]"))ot.onclick=()=>J(ot.dataset.mode);function Pt(){let ot=(yt,It,Nt,Zt)=>{let dt=document.querySelector(".tools [data-act="+yt+"]");dt.setAttribute("aria-pressed",String(It)),dt.setAttribute("aria-label",Nt),dt.querySelector("span").textContent=Nt,dt.querySelector("use").setAttribute("href","#"+Zt)};ot("view",k.first,k.first?"第三人称":"第一人称",k.first?"person":"eye"),ot("ride",k.bike,k.bike?"下车":"骑车",k.bike?"person":"bike"),ot("sprint",At.latch,k.bike?"加速":At.latch?"慢走":"跑步","run"),U.markers(g,!0),bt?.miniMap(g,!0),N(!0)}function Lt(){let ot=document.querySelector("dialog[open]");ot&&ot.close(),v=!1,w=0,m&&i.focus({preventScroll:!0}),N(!0)}function _t(ot){if(v){Lt();return}At.idle(),W(),v=!0;let yt=jt(ot);L1&&ot==="mapPanel"&&(jt("atlas").autofocus=!0),yt.showModal(),ot==="mapPanel"?(bt.open(),L1&&jt("atlas").focus({preventScroll:!0})):(jt("detail").href=U.entrance,q())}for(let ot of[jt("mapPanel"),jt("info")])ot.oncancel=yt=>{yt.preventDefault(),Lt()},ot.onclick=yt=>{if(yt.target===ot){let It=ot.getBoundingClientRect();(yt.clientX<It.left||yt.clientX>It.right||yt.clientY<It.top||yt.clientY>It.bottom)&&Lt()}};function gt(ot){if(m){switch(ot){case"escape":if(v)Lt();else if(k.destination)Mt.cancel();else return;break;case"sound":Ut.toggle();return;case"view":Mt.toggleCamera();break;case"ride":Mt.cycle();break;case"sprint":At.sprint();break;case"map":if(!bt){T("校园地图未能加载，请刷新后重试");return}_t("mapPanel");return;case"help":_t("info");return;case"dismiss":Lt();return;case"home":Mt.home(),Lt();break;case"cancel":Mt.cancel();break;case"enter":case"follow":k.arrived&&U.indoorGoal?Mt.setGoal(U.indoorGoal,!0):k.arrived?Mt.cancel():k.destination?Mt.resume():Mt.setGoal(U.near[0],!0);break;case"full":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?document.documentElement.requestFullscreen().catch(()=>T("请使用浏览器的全屏功能")):T("当前浏览器使用系统全屏"),v&&Lt();break;default:return}Pt()}}function Dt(){Ut.pause(document.hidden),document.hidden?(At.clear(),W()):(w=0,N(!0))}window.addEventListener("resize",()=>{u=!0,bt?.layout(),bt?.miniMap(g,!0),N(!0)}),document.addEventListener("visibilitychange",Dt),window.addEventListener("pagehide",()=>{W(),Ut.pause(!0)}),window.addEventListener("pageshow",Dt),i.addEventListener("webglcontextlost",ot=>{ot.preventDefault(),d=!1,W(),T("显卡正在重新连接…")}),i.addEventListener("webglcontextrestored",()=>{d=!0,u=!0,N(!0)});function qt(ot){E+=ot,C++,!(E<1.2)&&(P=Math.round(C/E),I++,E=0,C=0,!(t!=="a"||g-_<1.7||I<2)&&(R=P<(e===0?27:36)?R+1:0,A=P>=53?A+1:0,R>=2?(R=A=0,f>.73?(f-=.125,u=!0):e>0&&(e--,f=.94,u=!0)):f<.998&&A>5&&(f=Math.min(1,f+.055),A=0,u=!0)))}function $(ot,yt){u&&H();let It=k.bike;Mt.update(ot,g),It!==k.bike&&Pt(),Ut.walk(k,g);let Nt=nt.update(k,g,e,!m),{x:Zt,y:dt,z:Gt,yaw:Bt}=k;if(!Y.full&&!st&&g>it&&!Y.covers(Zt,Gt,72)&&at(),!St&&g>Rt&&(Math.hypot(Zt+198,Gt+13)<58||Math.hypot(Zt+175,Gt-231)<58)&&Ct(),X.update(ot,{x:Zt,y:dt,z:Gt,time:g,camera:h}),Qt.follow(Zt,Gt),Ot.update(ot,{x:Zt,y:dt,z:Gt,yaw:Bt,time:g,quality:e,camera:h}),!!Nt){if(nt.relight(k,h,g),!m){jt("hud").hidden=!1,ah("大榕树",1);let Et=[...Y.poi,...Y.indoor].find(te=>te.id===P1.get("goal"));Et&&(!Et.library&&Y.covers(Et.x,Et.z)?Mt.setGoal(Et):Promise.all([Y.covers(Et.x,Et.z)||at(),!Et.library||Ct()]).then(te=>{te.every(Boolean)&&k.distance<.3&&!k.destination&&(Mt.setGoal(Et),Pt())})),Pt()}U.markers(g),bt?.miniMap(g),Ot.crop(h),nt.draw(h),Ot.restore(),y++,m||(Q.then(()=>{rt.geometry.dispose(),rt.material.dispose()}),m=!0,wt.frame=performance.now(),wt.stream=nt.stats(),performance.mark("banyan-ready"),document.body.dataset.ready="1",jt("veil").classList.add("out"),setTimeout(()=>{lh||(jt("veil").hidden=!0)},465),P1.get("panel")==="map"&&bt&&gt("map")),!D&&(k.distance>4||g>12)&&(D=!0,jt("tip").classList.add("hide"))}}function pt(ot){if(M=0,v||!d||document.hidden||lh)return;if(w&&ot-w<14.8){M=requestAnimationFrame(pt);return}let yt=w?Math.max(0,(ot-w)/1e3):.016;w=ot;let It=k.automatic||k.moving||At.any()||S<1.7;S+=yt,x=It?0:x+yt;let Nt=Math.min(yt,.105);g+=yt,It&&m&&yt<.35&&qt(yt);try{$(Nt,ot)}catch(Zt){p0(Zt);return}if(!v)if(It||!m||u||x<.34)M=requestAnimationFrame(pt);else{let Zt=LA?550:x<8?66:x<40?137:320;b=setTimeout(()=>{b=0,N(!1)},Math.max(1,Zt-8))}}p=!0,N(!0)}location.hash==="#paths"?location.replace("guide.html#paths"):NA().catch(p0);})();
