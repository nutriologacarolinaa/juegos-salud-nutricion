/* pinta.js — pincel de pixel art con luz. Todo se dibuja por codigo, sin archivos externos.
   Idea base: una forma + una luz + una rampa de color + trama de Bayer. */
(function(){
"use strict";
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>v/16-.47);
const bayer=(x,y)=>B4[(y&3)*4+(x&3)];
const hex=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const memo={}; const rampa=s=>memo[s]||(memo[s]=s.split(" ").map(h=>hex(h)));
function azar(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const h2=(x,y,s)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s|0,1274126177)|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
/* ruido suave; per = se repite cada `per` celdas en x (para fondos que dan la vuelta) */
function ruido(x,y,s,per){const xi=Math.floor(x),yi=Math.floor(y),f=x-xi,g=y-yi,u=f*f*(3-2*f),v=g*g*(3-2*g),w=n=>per?((n%per)+per)%per:n;
 const a=h2(w(xi),yi,s),b=h2(w(xi+1),yi,s),c=h2(w(xi),yi+1,s),d=h2(w(xi+1),yi+1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
class Pix{
 constructor(w,h){this.w=w|0;this.h=h|0;this.cv=document.createElement("canvas");this.cv.width=this.w;this.cv.height=this.h;this.c=this.cv.getContext("2d");this.im=this.c.createImageData(this.w,this.h);this.d=this.im.data}
 p(x,y,k,a){x|=0;y|=0;if(x<0||y<0||x>=this.w||y>=this.h)return;const i=(y*this.w+x)*4;this.d[i]=k[0];this.d[i+1]=k[1];this.d[i+2]=k[2];this.d[i+3]=a===undefined?255:a}
 hay(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h&&this.d[(y*this.w+x)*4+3]>0}
 listo(){this.c.putImageData(this.im,0,0);return this.cv}
 tono(x,y,r,l){const n=r.length;let i=Math.floor(l*n+bayer(x,y)*.8);this.p(x,y,r[i<0?0:i>=n?n-1:i])}
 cielo(r,y0,y1){for(let y=y0;y<y1;y++){const l=(y-y0)/(y1-y0);for(let x=0;x<this.w;x++){const n=r.length,i=Math.floor(l*n+bayer(x,y)*1.1);this.p(x,y,r[i<0?0:i>=n?n-1:i])}}return this}
 /* loma: fn(x)=altura; luz arriba, textura de hierba o tierra */
 loma(fn,r,o={}){const e=o.e||14,s=o.s||1,per=o.per;for(let x=0;x<this.w;x++){const y0=Math.round(fn(x)),pend=fn(x+1)-fn(x-1);for(let y=Math.max(0,y0);y<(o.hasta||this.h);y++){const d=(y-y0)/(o.fondo||60);
   let l=.92-d*.75-pend*.10+(ruido(x/e,y/(e*.6),s,per?per/e:0)-.5)*.5+(ruido(x/3,y/2,s+7,per?per/3:0)-.5)*.22;if(y-y0<2)l+=.25;this.tono(x,y,r,l)}
   if(o.pasto&&h2(x,3,s)>.45){const n=1+(h2(x,5,s)*o.pasto|0);for(let k=1;k<=n;k++)this.tono(x,y0-k,r,.95)}}return this}
 /* bolas: elipsoides con normal y luz. b={x,y,a,b,z,g(giro),r(rampa),l(brillo extra)} -> copas, nubes, piedras, personajes */
 bolas(L,o={}){const lx=o.lx===undefined?-.45:o.lx,ly=o.ly===undefined?-.68:o.ly,lz=.58,t=o.tex||0,s=o.s||1;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  const M=L.map(b=>{const m=Math.max(b.a,b.b);x0=Math.min(x0,b.x-m);x1=Math.max(x1,b.x+m);y0=Math.min(y0,b.y-m);y1=Math.max(y1,b.y+m);return{...b,c:Math.cos(b.g||0),n:Math.sin(b.g||0),R:typeof b.r==="string"?rampa(b.r):b.r,z:b.z||0,q:Math.min(b.a,b.b)}});
  for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){let mz=-1e9,K=null,nx,ny,nz;for(const b of M){const dx=x+.5-b.x,dy=y+.5-b.y,u=(dx*b.c+dy*b.n)/b.a,v=(-dx*b.n+dy*b.c)/b.b,d=u*u+v*v;if(d>1)continue;const w=Math.sqrt(1-d),z=b.z+w*b.q;if(z>mz){mz=z;K=b;const ux=u/b.a*b.q,vy=v/b.b*b.q;nx=ux*b.c-vy*b.n;ny=ux*b.n+vy*b.c;nz=w}}
   if(!K)continue;let l=(nx*lx+ny*ly+nz*lz)*.55+.42+(K.l||0);if(t)l+=(ruido(x/2.2,y/2.2,s)-.5)*t;this.tono(x,y,K.R,l)}
  return this}
 contorno(k,dentro){const w=this.w,h=this.h,A=new Uint8Array(w*h);for(let i=0;i<w*h;i++)A[i]=this.d[i*4+3]>0?1:0;const g=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&A[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=A[y*w+x],v=g(x-1,y)||g(x+1,y)||g(x,y-1)||g(x,y+1),f=g(x-1,y)&&g(x+1,y)&&g(x,y-1)&&g(x,y+1);if(!dentro&&!a&&v)this.p(x,y,k);if(dentro&&a&&!f)this.p(x,y,k)}return this}
 /* muro con material: madera, adobe, ladrillo, teja, piedra, tela */
 muro(x,y,w,h,r,m,o={}){const s=o.s||3;for(let j=0;j<h;j++)for(let i=0;i<w;i++){let l=.62-(j/h)*.18+(i/w<.5?.05:-.05),X=x+i,Y=y+j;
   if(m==="madera"){const t=o.v?i:j,u=o.v?j:i,e=o.e||8;l+=(ruido(u/9,Math.floor(t/e)*7+t/2.5,s)-.5)*.5;if(t%e===0)l-=.4;if(t%e===1)l+=.14}
   else if(m==="ladrillo"){const f=Math.floor(j/5),q=(i+(f&1?5:0))%10;l+=(h2(Math.floor((i+(f&1?5:0))/10),f,s)-.5)*.35;if(j%5===0||q===0)l-=.36}
   else if(m==="teja"){const f=Math.floor(j/6),q=((i+(f&1?4:0))%8)/8;l+=Math.sin(q*Math.PI)*.34-.12-(j%6===5?.4:0)+(h2(Math.floor((i+(f&1?4:0))/8),f,s)-.5)*.25}
   else if(m==="piedra"){const c=8,gx=(X+ruido(X/5,Y/5,s)*5)/c,gy=(Y+ruido(X/5,Y/5,s+4)*5)/c*1.3,k=(gx+(Math.floor(gy)&1)*.5);l+=(h2(Math.floor(k),Math.floor(gy),s)-.5)*.45;if(k-Math.floor(k)<.14||gy-Math.floor(gy)<.18)l-=.38}
   else if(m==="tela"){l+=Math.sin(i/(o.e||6))*.2}
   else l+=(ruido(X/11,Y/9,s)-.5)*.45+(ruido(X/3,Y/3,s+2)-.5)*.15;
   if(i===0||j===0)l+=.12;if(i===w-1||j===h-1)l-=.2;this.tono(X,Y,r,l)}return this}
 rect(x,y,w,h,k){k=typeof k==="string"?hex(k):k;for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,k);return this}
 linea(x0,y0,x1,y1,k){k=typeof k==="string"?hex(k):k;const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let i=0;i<=n;i++)this.p(Math.round(x0+(x1-x0)*i/(n||1)),Math.round(y0+(y1-y0)*i/(n||1)),k);return this}
 pega(cv,x,y){const q=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;for(let j=0;j<cv.height;j++)for(let i=0;i<cv.width;i++){const k=(j*cv.width+i)*4;if(q[k+3])this.p(x+i,y+j,[q[k],q[k+1],q[k+2]])}return this}
}
/* rampas (oscuro -> claro) */
const R={hoja:"#12352f #1b4d3b #2a6b41 #45893f #74a942 #aecb52 #e2e87a",hoja2:"#17324a #1d4b58 #27695f #3f8a62 #6fae66 #abd077",rosa:"#5a1f4e #8a2c66 #b83684 #d85c9c #f08cb8 #ffc4d6",tronco:"#2e1d2b #4b2e34 #6d4540 #93644c #b98a5e",
 pasto:"#1c4a3a #2a6540 #3f8145 #5f9d47 #8bba4f #bfd663",tierra:"#3a2234 #5a3540 #7d4d47 #a26c52 #c79266 #e6bd88",agua:"#123a5c #17547a #1f7496 #37a0b0 #6fcdc6 #c4f0dc",nube:"#8fb7d6 #b9d5e6 #dcebf0 #f6f6ee #fffdf4",
 piedra:"#2b2b45 #44465f #63677d #888c98 #b3b4b4 #dcd9cb",madera:"#3b2130 #5d3538 #84503f #ab734c #d09b63 #efc98d",adobe:"#7a3b3c #a85a47 #cf8156 #e8a86d #f6cd92 #fde8bd",azul:"#1d2b5c #2a4a8c #3a74b8 #5aa6dc #9ad4f0 #dcf4fa",
 morado:"#2b1b4a #462a72 #6a3f9c #966ac4 #c3a0e4 #ead6f8",rojo:"#4a1230 #7d1c3a #b52f3f #dd5148 #f58562 #ffc09a",oro:"#6b3a1e #a0601f #d0902a #efbe43 #fbe07a #fff6bf",blanco:"#8c93b0 #b7bfd2 #d9deE6 #f1f0ea #fffdf6",piel:"#6b3a34 #96573f #bd7a52 #dc9f70 #f0c496",
 nutria:"#3b2230 #5a3535 #7c4d3c #a06b4a #c18f63 #dfb98a",crema:"#a87b5c #cfa880 #e9cda4 #f7e6c6 #fff7e2",verde:"#14453c #1d6a4b #2f8f58 #58b468 #97d880 #d6f5a8",carbon:"#15131f #24212f #383446 #55506a #7d7896",cian:"#0f5468 #1a8294 #2fb3bd #6fe0dc #c8fbee"};
const rr=n=>rampa(R[n]||n);
/* copa de arbol / arbusto */
function arbol(w,h,s,ra,tro){const z=azar(s),p=new Pix(w,h),L=[],cx=w/2,cy=h*.36,n=10+(w/6|0);if(tro!==0){for(let y=h*.45|0;y<h;y++){const a=2+w*.045+Math.max(0,(y-h*.88))*.6;for(let x=-a;x<=a;x++)p.tono(cx+x+Math.sin(y/9+s)*1.5,y,rr("tronco"),.55-x/a*.35+(ruido(x*1.3,y/5,s)-.5)*.5)}}
 for(let i=0;i<n;i++){const a=z()*6.28,d=Math.sqrt(z());L.push({x:cx+Math.cos(a)*d*w*.33,y:cy+Math.sin(a)*d*h*.24,a:w*(.13+z()*.09),b:h*(.10+z()*.07),z:-Math.sin(a)*d*3+z()*5,r:rr(ra||"hoja")})}L.push({x:cx,y:cy,a:w*.28,b:h*.22,z:0,r:rr(ra||"hoja")});p.bolas(L,{tex:.75,s});return p.contorno(hex("#1a2233")).listo()}
function mata(w,h,s,ra){const z=azar(s),p=new Pix(w,h),L=[];for(let i=0;i<7+w/8;i++)L.push({x:w*(.16+z()*.68),y:h*(.45+z()*.35),a:w*.15+z()*3,b:h*.28,z:z()*5,r:rr(ra||"hoja")});return p.bolas(L,{tex:.7,s}).contorno(hex("#1a2233")).listo()}
function nube(w,h,s,ra){const z=azar(s),p=new Pix(w,h),L=[];for(let i=0;i<8;i++){const u=.15+.7*i/7;L.push({x:w*u,y:h*(.68-Math.sin(u*3.14)*.22*z()),a:w*.15,b:h*(.18+z()*.2),z:z()*4,r:rr(ra||"nube")})}return p.bolas(L,{tex:.12,s,ly:-.8}).listo()}
function roca(w,h,s,ra){const z=azar(s),p=new Pix(w,h),L=[{x:w*.5,y:h*.62,a:w*.46,b:h*.42,r:rr(ra||"piedra")},{x:w*(.3+z()*.4),y:h*.4,a:w*.28,b:h*.32,z:3,r:rr(ra||"piedra")}];p.bolas(L,{tex:.45,s});return p.contorno(hex("#1c1a2e")).listo()}
/* casa del pueblo */
function casa(w,h,s,ra,techo,o={}){const p=new Pix(w+10,h),t=h*.3|0;p.muro(5,t,w,h-t,rr(ra||"adobe"),"adobe",{s});p.muro(1,t-(h*.17|0),w+8,h*.2|0,rr(techo||"rojo"),"teja",{s});
 const pw=w*.24|0,ph=h*.36|0,px=5+(w*(o.p||.2)|0);p.muro(px,h-ph,pw,ph,rr(o.puerta||"azul"),"madera",{s,v:1,e:5});p.p(px+pw-3,h-ph/2|0,hex("#ffe28a"));
 const vx=5+(w*(o.v||.6)|0),vy=h*.45|0,vw=w*.24|0,vh=h*.2|0;p.rect(vx-2,vy-2,vw+4,vh+4,"#5d3538");for(let j=0;j<vh;j++)for(let i=0;i<vw;i++)p.tono(vx+i,vy+j,rr("oro"),.95-j/vh*.35);p.rect(vx+(vw/2|0),vy,1,vh,"#5d3538");p.rect(vx,vy+(vh/2|0),vw,1,"#5d3538");
 const z=azar(s);for(let i=0;i<vw+4;i+=3)p.bolas([{x:vx-1+i,y:vy+vh+3,a:2.4,b:2.4,r:rr(i%2?"rosa":"hoja")}]);return p.contorno(hex("#2a1a2c")).listo()}
function papel(w,s){const p=new Pix(w,18),C=["rosa","oro","verde","azul","morado","rojo"];for(let i=0;i<w;i++){const y=2+Math.sin(i/w*3.14)*4|0;p.p(i,y,hex("#fff4d8"))}for(let k=0;k*14<w-10;k++){const x=k*14+2,y=3+Math.sin((x+5)/w*3.14)*4|0,r=rr(C[(k+(s||0))%6]);for(let j=0;j<11;j++)for(let i=0;i<11;i++){if(j===10&&i%3===1)continue;if((i===3||i===7)&&(j===3||j===7)||(i===5&&(j===4||j===6))||(j===5&&(i===2||i===8)))continue;p.p(x+i,y+j,r[4-(j>7?1:0)])}}return p.listo()}
/* NUTRIA: muñeco por elipsoides; cada postura se calcula y se guarda */
const guard={};
function nutria(o){const k=JSON.stringify(o);if(guard[k])return guard[k];const f=o.fase||0,co=o.corre||0,W=60,H=64,p=new Pix(W,H),x=28,ag=o.agacha||0,y=30+ag*.6+(co?Math.abs(Math.sin(f))*-2:0),N=rr("nutria"),C=rr("crema"),s=co?Math.sin(f)*co:0,L=[];
 const pie=(px,d)=>{const u=co?Math.sin(f+d):0,v=co?Math.max(0,Math.cos(f+d)):0;L.push({x:px+u*7*co,y:55-v*6*co-(o.salta?3:0),a:5.2,b:3.2,z:d?4:7,r:N});L.push({x:px+u*3.5*co,y:50+ag*.2-v*3*co,a:4,b:5,z:d?2:5,r:N})};
 const cola=o.cola||0;for(let i=0;i<6;i++)L.push({x:x-9-i*3.1,y:48-i*(1.1+cola)+Math.sin(f*.7+i*.7)*1.4,a:5-i*.55,b:4.2-i*.45,z:-6,r:N});
 pie(x-5,3.14);pie(x+5,0);
 L.push({x,y:y+13+ag*.2,a:10.5,b:12-ag*.5,z:3,r:N});L.push({x:x+2,y:y+15+ag*.2,a:7,b:9-ag*.4,z:9,r:C});
 const br=(sx,a,z)=>{let ax=x+sx*8,ay=y+8;for(let i=1;i<=4;i++)L.push({x:ax+Math.cos(a)*i*2.7,y:ay+Math.sin(a)*i*2.7,a:3.1,b:3.1,z,r:N})};
 br(-1,o.bi===undefined?2.2-s*.8:o.bi,2);br(1,o.bd===undefined?.95+s*.8:o.bd,13);
 const hx=x+3+(o.mira||0),hy=y-6+ag*.35;L.push({x:hx-9,y:hy-6,a:3.4,b:3.4,z:4,r:N},{x:hx+7,y:hy-6.5,a:3.2,b:3.2,z:4,r:N},{x:hx,y:hy,a:12.5,b:10.5,z:9,r:N},{x:hx+3,y:hy+4,a:7.6,b:5.4,z:16,r:C});
 /* gorro verde y bufanda rosa */
 const G=rr("verde"),B=rr("rosa");L.push({x:hx-1,y:hy-8,a:10,b:5.6,z:14,r:G},{x:hx-3,y:hy-13,a:3.2,b:3.2,z:16,r:rr("blanco")});for(let i=-3;i<=3;i++)L.push({x:x+2+i*2.6,y:y+5.5-Math.abs(i)*.4,a:2.8,b:2.4,z:14,r:B});L.push({x:x-7-s*2,y:y+9+Math.sin(f)*1.2,a:2.4,b:4.4,g:.5,z:12,r:B});
 p.bolas(L,{tex:.22,s:5});const oj=hex("#2a1622"),bl=hex("#ffffff"),e=o.ojos||"ab",X=Math.round(hx),Y=Math.round(hy);
 for(const d of[-2,7]){if(e==="ab"){p.rect(X+d-1,Y-2,3,4,oj);p.p(X+d-1,Y-2,bl);p.p(X+d,Y-2,bl);p.p(X+d-1,Y-1,bl);p.p(X+d+1,Y+1,hex("#7c4d3c"))}else if(e==="fel"){p.p(X+d-1,Y+1,oj);p.p(X+d,Y,oj);p.p(X+d+1,Y,oj);p.p(X+d+2,Y+1,oj)}else p.rect(X+d-1,Y+1,3,1,oj)}
 p.rect(X+3,Y+2,3,2,oj);p.p(X+3,Y+2,hex("#8a5a5a"));if(o.boca){p.rect(X+3,Y+6,3,2,hex("#b3364a"))}else{p.p(X+3,Y+6,oj);p.p(X+4,Y+6,oj);p.p(X+5,Y+5,oj)}p.p(X-4,Y+4,hex("#e88a86"));p.p(X-3,Y+4,hex("#e88a86"));p.p(X+10,Y+4,hex("#e88a86"));
 return guard[k]=p.contorno(hex("#2a1622")).listo()}
/* antojos: comida ocasional, con carita (no hay comida mala) */
const cara=(p,x,y,s)=>{const o=hex("#2a1622"),q=Math.max(1,Math.round(s));p.rect(x-3*s-q/2|0,y|0,q,q+(s>1?1:0),o);p.rect(x+3*s-q/2|0,y|0,q,q+(s>1?1:0),o);for(let i=-1;i<=1;i++)p.rect(x+i*s-q/2|0,(y+2.6*s-(i?s*.6:0))|0,q,q,o)};
const ANT={
 refresco(p,s){const r=rr("rojo");for(let y=6;y<34*s;y++)for(let x=-9*s;x<9*s;x++)if(y>5*s)p.tono(14*s+x,y,y<9*s||y>31*s?rr("piedra"):y>17*s&&y<20*s?rr("blanco"):r,.55-x/(9*s)*.38+(x<-4*s&&x>-6*s?.3:0));p.linea(15*s,8*s,20*s,1,"#ffffff");cara(p,14*s,23*s,s)},
 jugo(p,s){p.muro(4*s,8*s,20*s,26*s,rr("oro"),"",{s:2});p.muro(4*s,8*s,20*s,5*s,rr("verde"),"",{s:2});p.linea(18*s,8*s,22*s,1,"#ffffff");p.linea(19*s,8*s,23*s,1,"#e8557a");cara(p,14*s,22*s,s)},
 dona(p,s){const L=[];for(let i=0;i<18;i++){const a=i/18*6.28;L.push({x:17*s+Math.cos(a)*9*s,y:19*s+Math.sin(a)*8*s,a:6*s,b:6*s,r:rr("madera")});L.push({x:17*s+Math.cos(a)*9*s,y:17.5*s+Math.sin(a)*7.5*s,a:5.2*s,b:5*s,z:2*s,r:rr("rosa")})}p.bolas(L);const z=azar(4),c=["#fff6bf","#6fe0dc","#97d880"];for(let i=0;i<22;i++){const a=z()*6.28;p.rect(17*s+Math.cos(a)*9*s|0,16*s+Math.sin(a)*8*s|0,Math.ceil(s),1,c[i%3])}cara(p,17*s,24*s,s)},
 papas(p,s){for(let i=0;i<7;i++)p.muro((5+i*3)*s,(3+(i*5%7))*s,2.6*s|0,16*s,rr("oro"),"",{s:i});p.muro(4*s,15*s,22*s,19*s,rr("rojo"),"tela",{e:5*s});cara(p,15*s,22*s,s)},
 paleta(p,s){p.rect(14*s,20*s,2*s,14*s,"#fffdf6");const r=rr("rosa");p.bolas([{x:15*s,y:12*s,a:11*s,b:11*s,r}]);for(let a=0;a<16;a+=.05){const d=a*.65*s;p.rect(15*s+Math.cos(a)*d|0,12*s+Math.sin(a)*d|0,Math.ceil(s*.7),Math.ceil(s*.7),"#fff1f4")}cara(p,15*s,11*s,s)},
 galleta(p,s){p.bolas([{x:17*s,y:18*s,a:15*s,b:14*s,r:rr("madera"),l:.12}],{tex:.4});const z=azar(8);for(let i=0;i<9;i++){const a=z()*6.28,d=5+z()*7;p.bolas([{x:17*s+Math.cos(a)*d*s,y:18*s+Math.sin(a)*d*s,a:2*s,b:1.7*s,r:rr("tronco")}])}cara(p,17*s,17*s,s)},
 helado(p,s){for(let y=0;y<17*s;y++)for(let x=-7*s+y*.4;x<7*s-y*.4;x++)p.tono(14*s+x,18*s+y,rr("madera"),.75-(((x+y)|0)%(5*s|0)===0||((x-y+200)|0)%(5*s|0)===0?.35:0));p.bolas([{x:14*s,y:12*s,a:10*s,b:9*s,z:3,r:rr("rosa")},{x:8*s,y:18*s,a:3.4*s,b:3*s,r:rr("rosa")},{x:15*s,y:19*s,a:4*s,b:3.4*s,r:rr("rosa")},{x:20*s,y:17*s,a:3*s,b:3*s,r:rr("rosa")}],{tex:.15});cara(p,14*s,11*s,s)},
 palomitas(p,s){const z=azar(3),L=[];for(let i=0;i<20;i++)L.push({x:(5+z()*20)*s,y:(6+z()*9)*s,a:3.4*s,b:3.2*s,z:z()*4,r:rr("crema"),l:.15});p.bolas(L,{tex:.3});for(let y=0;y<20*s;y++)for(let x=-11*s+y*.13;x<11*s-y*.13;x++)p.tono(15*s+x,14*s+y,Math.floor((x+60*s)/(4*s))%2?rr("rojo"):rr("blanco"),.7-x/(30*s));cara(p,15*s,22*s,s)}
};
function antojo(n,s){const p=new Pix(36*s+2,36*s+2);ANT[n](p,s);return p.contorno(hex("#34202c")).listo()}
const luzM={};function halo(r,col){r=Math.max(4,r|0);const k=r+col;if(luzM[k])return luzM[k];const p=new Pix(r*2,r*2),c=hex(col);for(let y=0;y<r*2;y++)for(let x=0;x<r*2;x++){const d=Math.hypot(x-r+.5,y-r+.5)/r;if(d>=1)continue;const n=5,v=Math.max(0,Math.min(n,Math.floor((1-d)*(1-d)*n*1.25+bayer(x,y)*.9+.3)))/n;p.p(x,y,c,v*255)}return luzM[k]=p.listo()}
window.PINTA={Pix,R,rr,hex,rampa,azar,ruido,h2,bayer,arbol,mata,nube,roca,casa,papel,nutria,antojo,halo,ANT};
})();
