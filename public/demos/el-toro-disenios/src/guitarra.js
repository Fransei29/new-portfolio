/* Guitarra criolla sintetizada (cuerda pulsada, Karplus-Strong). Sin archivos de audio.
   GUITARRA.activar()               prende el sonido; llamarla SIEMPRE dentro de un click/tap
   GUITARRA.apagar() / .activa      apaga / estado
   GUITARRA.cuerda(n, traste, f)    n: 0 = sexta (grave) … 5 = primera (aguda); f: fuerza 0..1
   GUITARRA.rasguear(acorde, sube)  'Am' 'Dm' 'E7' 'G' 'C' 'F'; devuelve [{n, ms}] para animar cada cuerda
   Evento en window: 'guitarra' con detail.activa */
(function(raiz){
  const AL_AIRE=[82.41,110,146.83,196,246.94,329.63];
  const ACORDES={Am:[null,0,2,2,1,0],Dm:[null,null,0,2,3,1],E7:[0,2,0,1,0,0],G:[3,2,0,0,0,3],C:[null,3,2,0,1,0],F:[1,3,3,2,1,1]};
  const nota=(n,t)=>AL_AIRE[n]*Math.pow(2,(t||0)/12);
  function pulsar(frec,sr,seg){
    // el promedio de dos muestras suma 0.5 de retardo; el resto lo afina un pasatodo
    const total=sr/frec-.5,N=Math.floor(total-.1),fr=total-N,c=(1-fr)/(1+fr);
    const L=Math.floor(sr*seg),y=new Float32Array(L),d=new Float32Array(N);
    let lp=0,med=0;
    for(let i=0;i<N;i++){lp+=.38*((Math.random()*2-1)-lp);d[i]=lp}      // yema del dedo: ataque suave
    const p=Math.max(1,Math.floor(N*.18)),e=d.slice();                  // punto donde se pulsa
    for(let i=0;i<N;i++){d[i]=e[i]-.7*e[(i-p+N)%N];med+=d[i]}
    med/=N;let mx=0;for(let i=0;i<N;i++){d[i]-=med;mx=Math.max(mx,Math.abs(d[i]))}
    for(let i=0;i<N;i++)d[i]/=mx||1;
    const g=Math.pow(10,-3/(frec*seg*.95));
    let k=0,ant=0,xa=0,ya=0;
    for(let i=0;i<L;i++){
      const s=d[k];y[i]=s;
      const f=g*.5*(s+ant);ant=s;
      const a=c*f+xa-c*ya;xa=f;ya=a;
      d[k]=a;k=(k+1)%N;
    }
    const cola=Math.floor(sr*.08);for(let i=0;i<cola;i++)y[L-1-i]*=i/cola;
    return y;
  }
  let ctx=null,sal=null,activa=false;const cache={},sonando={};
  function preparar(){
    ctx=new (raiz.AudioContext||raiz.webkitAudioContext)();
    sal=ctx.createGain();sal.gain.value=.32;
    const f=(t,fr,q,g)=>{const b=ctx.createBiquadFilter();b.type=t;b.frequency.value=fr;b.Q.value=q;b.gain.value=g;return b};
    const cadena=[f('peaking',110,1.2,5),f('peaking',220,1.4,3),f('highshelf',3200,.7,-7),ctx.createDynamicsCompressor()];
    let a=sal;for(const b of cadena){a.connect(b);a=b}a.connect(ctx.destination);
  }
  const avisar=()=>raiz.dispatchEvent(new CustomEvent('guitarra',{detail:{activa}}));
  const G={
    ACORDES,nota,pulsar,
    get activa(){return activa},
    activar(){if(!ctx)preparar();ctx.resume();activa=true;avisar()},
    apagar(){activa=false;if(ctx)ctx.suspend();avisar()},
    cuerda(n,traste,f,en){
      if(!activa)return;
      const t=traste||0,id=n+':'+t;
      if(!cache[id]){const y=pulsar(nota(n,t),ctx.sampleRate,n<3?5:3.6),b=ctx.createBuffer(1,y.length,ctx.sampleRate);b.copyToChannel(y,0);cache[id]=b}
      const cu=ctx.currentTime+(en||0)/1000,s=ctx.createBufferSource(),g=ctx.createGain();
      s.buffer=cache[id];g.gain.value=f==null?.8:Math.max(.05,Math.min(1,f));
      s.connect(g);g.connect(sal);s.start(cu);
      const v=sonando[n];if(v)v.gain.setTargetAtTime(0,cu,.012);           // una nota por cuerda
      sonando[n]=g;
    },
    rasguear(ac,sube){
      const tr=ACORDES[ac]||ACORDES.Am,o=[];
      for(let n=0;n<6;n++)if(tr[n]!=null)o.push(n);
      if(sube)o.reverse();
      return o.map((n,i)=>{const ms=i*26;G.cuerda(n,tr[n],.62+.06*Math.random(),ms);return{n,ms}});
    }
  };
  raiz.GUITARRA=G;
})(typeof window!=='undefined'?window:globalThis);
