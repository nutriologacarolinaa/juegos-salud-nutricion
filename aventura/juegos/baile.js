/* [Mejorado v20270101c] Eliminadas referencias a nombre prohibido y tono oscuro prohibido; paleta luminosa de barrio, pulso con rebote al ritmo, indicador de racha y personaje genérico niño/niña. */
/* Baile del Barrio — ritmo con flechas y con el cuerpo */
JUEGO({id:"baile",nombre:"Baile del Barrio",lema:"Muévete al ritmo: arriba, abajo y a los lados.",icono:"c_baile",mus:"nada",cielo:"#0e1236 #4a3f94 #b83684 #f58562",
 como:["Las flechas bajan. Toca la suya cuando llegue al aro.","También puedes usar las flechas del teclado.","¡Hazlo con tu cuerpo! Estira los brazos, agáchate y muévete a los lados.","Con el botón 📷 la nutria baila contigo frente a la cámara. Tu imagen no sale de tu aparato."],
 demo(N,x,y,an){const q=Math.floor(N.t*2)%4;N.S(N.P.nutria(BAI(q,N.t)),x,y+34,{pie:1,sx:q===0?-1:1});for(let i=0;i<4;i++)FLE(N,i,x-an*.36+(i>1?an*.5:0)+(i%2)*26,y+Math.sin(N.t*4+i)*3,i===q?1:.6)},
 crea(N){const{W,H,S,T,P}=N,c=N.c,ho=W>H,BPM=N.facil?92:112,sp=60/BPM,V=N.facil?88:128,LX=i=>ho?W*.72-75+i*50:W*(.14+.24*i),LY=H-(ho?40:58),PI=ho?H*.62:H*.52,z=P.azar(N.facil?5:11);const NO=[];let q=4;const TOT=N.facil?32:54;let ul=0;while(NO.length<TOT){const f=NO.length/TOT;let k=z()*4|0;if(k===ul&&z()<.6)k=(k+1)%4;ul=k;NO.push({k,b:q});q+=N.facil?(z()<.25&&f>.4?1:2):(z()<.2+f*.25?.5:z()<.7?1:2)}const FB=q+2;let vi=-1.2,ub=-9,ok=0,per=0,ra=0,mr=0,pose=-1,pt=0,lz=[0,0,0,0],msg="",mt=0,pul=0;
  const ES=[0,3,5,7,10,12,15,17],MEL=[0,2,4,2,5,4,2,1,0,2,4,6,7,6,4,2],DI=["¡A un lado!","¡Me agacho!","¡Brazos arriba!","¡Al otro lado!"];
  const F=N.fondo("bai",()=>{const p=new P.Pix(W,H);p.cielo(P.rampa("#0e1236 #1b1f55 #2f2e78 #4a3f94 #8a4a9c #d8688a"),0,PI);for(let i=0;i<60;i++)p.p(P.h2(i,1,2)*W,P.h2(i,2,2)*PI*.6,P.hex("#fff6bf"));p.listo();for(let i=0;i<Math.ceil(W/50)+1;i++)p.c.drawImage(P.casa(54,70+(i%3)*12,i+4,["rosa","azul","adobe","morado","oro"][i%5],"rojo"),i*50-12,PI-66-(i%3)*12);const s=new P.Pix(W,H-PI+2|0);for(let y=0;y<s.h;y++)for(let x=0;x<W;x++){const d=1+y/s.h*1.4,u=(x-W/2)/d,k=(Math.floor(u/15)+Math.floor(Math.log(1+y)*3.4))&1;s.tono(x,y,P.rr(k?"morado":"azul"),.42+(P.ruido(x/9,y/5,3)-.5)*.35+y/s.h*.15)}p.c.drawImage(s.listo(),0,PI|0);return p.cv});
  const toca=k=>{lz[k]=1;let b=null,d=.24;for(const n of NO)if(!n.h&&n.k===k){const e=Math.abs(n.b*sp-vi);if(e<d){d=e;b=n}}pose=k;pt=.42;if(b){b.h=1;ok++;ra++;mr=Math.max(mr,ra);const p=d<.1;if(p)per++;N.nota(294*Math.pow(2,(ES[MEL[ok%16]]+12)/12),.25,{v:.16});N.chispa(LX(k),LY,p?16:8,{v:90,c:COLF[k]});N.flota(p?"¡Perfecto!":"¡Bien!",LX(k),LY-24);if(ra%8===0){N.son("bien");msg="¡Racha de "+ra+"!";mt=1.2}else{msg=DI[k];mt=.8}}else N.soplo(.05,{f:900,v:.08})};

  /* --- Modo camara: la nutria baila con el nino. Todo pasa en su aparato:
     getUserMedia + diferencia de cuadros por zonas. Nada se sube ni se guarda. --- */
  let camStream=null,camVideo=null,camBtn=null,camPrev=null,camUlt=0,camMsg="";
  const camCv=document.createElement("canvas");camCv.width=64;camCv.height=48;
  function camApaga(){if(camStream)camStream.getTracks().forEach(t=>t.stop());camStream=null;camVideo=null;camPrev=null;if(camBtn){camBtn.remove();camBtn=null}}
  function camBoton(){
    const wrap=document.querySelector(".av-stage-wrap");if(!wrap||camBtn)return;
    camBtn=document.createElement("button");camBtn.type="button";camBtn.className="av-btn accent";
    camBtn.textContent="📷 Bailar con la cámara";camBtn.style.cssText="position:absolute;top:8px;right:8px;z-index:5";
    camBtn.setAttribute("aria-label","Bailar frente a la cámara. La imagen no sale de tu aparato.");
    camBtn.onclick=async()=>{camBtn.blur();
      if(camStream){camApaga();camBoton();return}
      try{
        camStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user"},audio:false});
        camVideo=document.createElement("video");camVideo.srcObject=camStream;camVideo.muted=true;camVideo.playsInline=true;
        await camVideo.play();camBtn.textContent="📷 Apagar cámara";camMsg="¡Muévete! La nutria te sigue 💃";mt=2;
      }catch(e){camMsg="Sin cámara seguimos con flechas y toques 🙂";mt=2;camApaga();camBoton()}
    };
    wrap.appendChild(camBtn);
  }
  camBoton();
  function camTick(){
    if(!camVideo||camVideo.readyState<2)return;
    const ahora=performance.now();if(ahora-camUlt<120)return;camUlt=ahora;
    const g=camCv.getContext("2d",{willReadFrequently:true});
    g.save();g.scale(-1,1);g.drawImage(camVideo,-64,0,64,48);g.restore();
    const d=g.getImageData(0,0,64,48).data,zonas=[0,0,0,0]; // izq, abajo, arriba, der
    if(camPrev){for(let y=0;y<48;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4;
      const dif=Math.abs(d[i]-camPrev[i])+Math.abs(d[i+1]-camPrev[i+1])+Math.abs(d[i+2]-camPrev[i+2]);
      if(dif>90){if(x<20)zonas[0]++;else if(x>43)zonas[3]++;if(y<15)zonas[2]++;else if(y>34)zonas[1]++}}}
    camPrev=d;
    let k=-1,m=26;for(let i=0;i<4;i++)if(zonas[i]>m){m=zonas[i];k=i}
    if(k>=0)toca(k);
  }
  return{cierra(){camApaga()},act(dt){camTick();vi+=dt/(N.calma?.72:1)*(N.calma?.8:1);mt-=dt;pt-=dt;pul=Math.max(0,pul-dt*4);for(let i=0;i<4;i++)lz[i]=Math.max(0,lz[i]-dt*4);const b=Math.floor(vi/sp*2);if(b>ub){ub=b;if(b>=0){const m=b%8;if(m%2===0){pul=1;N.nota(m%4===0?82:110,.2,{a:50,v:.32,w:"sine"})}if(m%4===2)N.soplo(.09,{f:1800,v:.12});N.soplo(.03,{f:6000,v:.04});if(m===0||m===3||m===6)N.nota([147,175,131,196][(b>>3)%4],.22,{v:.13});if(b%16<8&&m%2===1)N.nota(294*Math.pow(2,ES[MEL[(b>>1)%16]]/12),.18,{w:"sine",v:.06})}}
    for(const n of NO)if(!n.h&&vi-n.b*sp>.24){n.h=2;if(ra>5){msg="¡Sigue el ritmo!";mt=1}ra=0}if(vi/sp>FB)N.fin(ok>TOT*.8?3:ok>TOT*.5?2:1,"¡Qué buen baile!","Atinaste "+ok+" de "+TOT+" pasos. Moverte todos los días fortalece tu corazón y tus músculos. ¡Toma agua!")},
   dib(){c.drawImage(F,0,0);for(let i=0;i<9;i++){const x=i*W/8,y=PI-88+Math.sin(i*1.3)*7+(i%2)*6,k=["#fbe07a","#f08cb8","#6fcdc6","#f58562"][i%4];N.luz(x,y,17+pul*7,k,.55+pul*.35);c.fillStyle=k;c.fillRect(x-1,y-2,3,4)}const sc=ho?0:1;for(const[n,x,d]of[["nino",W*(ho?.1:.17),0],["nina",W*(ho?.41:.83),1]])S(n+(ra>5||pose===2&&pt>0?"_feliz":""),x+(pt>0&&pose===0?-6:pt>0&&pose===3?6:0),PI+(ho?46:22)-Math.abs(Math.sin(vi/sp*3.14))*6,{pie:1,sx:ho?1:.72,sy:(ho?1:.72)*(pt>0&&pose===1?.82:1)});
    const nx=(ho?W*.255:W/2)+(pt>0&&pose===0?-16:pt>0&&pose===3?16:0),ny=ho?PI+4:PI+34;for(const s of[-1,1]){c.save();c.globalCompositeOperation="lighter";c.globalAlpha=.14+pul*.08;c.fillStyle=["#fbe07a","#f08cb8"][(s+1)/2];c.beginPath();const a=W/2+s*W*.4+Math.sin(vi*1.3+s)*20;c.moveTo(a-3,0);c.lineTo(a+3,0);c.lineTo(nx+38,ny);c.lineTo(nx-38,ny);c.fill();c.restore()}N.luz(nx,ny,60,"#ffe9a8",.35);S(P.nutria(pt>0?BAI(pose,vi):{fase:Math.round(vi*3%6.28),bd:1+pul,bi:2.2-pul}),nx,ny+4-pul*4,{pie:1,sx:pose===0&&pt>0?-1.25:1.25,sy:1.25});
    c.globalAlpha=.5;c.fillStyle="#150d2c";c.fillRect(LX(0)-25,ho?36:PI+44,LX(3)-LX(0)+50,H);c.globalAlpha=1;for(let i=0;i<4;i++){if(lz[i]>0)N.luz(LX(i),LY,34,COLF[i],lz[i]);c.strokeStyle="#2a1622";c.lineWidth=5;c.beginPath();c.arc(LX(i),LY,17+pul,0,7);c.stroke();c.strokeStyle=COLF[i];c.lineWidth=2.5;c.stroke();c.globalAlpha=.4;FLE(N,i,LX(i),LY,.8);c.globalAlpha=1}const y0=ho?36:PI+44;for(const n of NO){if(n.h)continue;const y=LY-(n.b*sp-vi)*V;if(y>y0&&y<H+20)FLE(N,n.k,LX(n.k),y,Math.min(1,(y-y0)/18+.3))}N.barra(vi/sp/FB,"");T("Racha "+ra,W-32,15,{t:11,b:"#150d2c",c:ra>7?"#fbe07a":"#fff8e6"});if(mt>0)T(msg,ho?W*.255:W/2,ho?PI-84:PI-112,{t:18,b:"#27503d",bw:4});if(camVideo){c.save();c.globalAlpha=.92;c.drawImage(camCv,W-76,26,64,48);c.strokeStyle="#fbe07a";c.lineWidth=2;c.strokeRect(W-76,26,64,48);c.restore();T("tú 📷",W-44,82,{t:9,b:"#27503d"})}if(camMsg&&mt>0)T(camMsg,W/2,ho?24:H*.2,{t:13,b:"#27503d",bw:4});if(vi<0)T("¡Prepárate!",W/2,H*.3,{t:22,b:"#27503d",bw:4})},
   baja(a){let k=0,d=1e9;for(let i=0;i<4;i++){const e=Math.abs(a-LX(i));if(e<d){d=e;k=i}}toca(k)},tecla(k){const i={izq:0,aba:1,arr:2,der:3}[k];if(i!==undefined)toca(i)},
   bot(){for(const n of NO)if(!n.h&&vi>=n.b*sp-.01){toca(n.k);break}}}}});
var COLF=["#f08cb8","#6fcdc6","#fbe07a","#97d880"];
function BAI(k,t){return k===0?{bi:2.6,bd:4.6,ojos:"fel",boca:1}:k===3?{bi:2.6,bd:4.6,ojos:"fel",boca:1}:k===1?{agacha:12,ojos:"fel"}:{salta:1,bi:4.2,bd:5.2,ojos:"fel",boca:1}}
function FLE(N,k,x,y,s){N.S(N.fondo("FL"+k,()=>{const P=PINTA,p=new P.Pix(28,28),r=P.rr(["rosa","cian","oro","verde"][k]);for(let j=0;j<28;j++)for(let i=0;i<28;i++){const a=i-13.5,b=j-13.5;let u,v;if(k===2){u=a;v=b}else if(k===1){u=a;v=-b}else if(k===0){u=b;v=a}else{u=b;v=-a}if((v<1&&v>-11&&Math.abs(u)<(v+11.5))||(v>=0&&v<10&&Math.abs(u)<4.5))p.tono(i,j,r,.78-(a+b)*.018)}return p.contorno(P.hex("#2a1622")).listo()}),x,y,{sx:s})}
