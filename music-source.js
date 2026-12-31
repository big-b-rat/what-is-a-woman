'use strict';
// An original eight-bar funk loop, written in code: no samples and nothing to license.
// This is the source of funk.mp3. The site plays the mp3 and never loads this file.
(()=>{
const BPM=104,S16=60/BPM/4,STEPS=128,LOOP=STEPS*S16,SWING=.16;
const hz=n=>440*2**((n-69)/12);
// One character per sixteenth. E minor, with an A7 lift in bars 4 and 8.
const KICK ='x..x..x...x..x..',SNARE='....x..g.g..x..g',HAT='x.xxx.xox.xxx.xo';
const FILL ='....x..g.gx.xxxx';
// [step, midi note, length in sixteenths, accent]
const BASS_E=[[0,28,2,1],[3,40,1,.8],[4,28,1,.5],[6,38,1,.8],[7,40,1,.9],[10,28,1.5,.9],[12,31,1,.7],[13,33,1,.8],[14,34,1,.7],[15,35,1,.9]];
const BASS_A=[[0,33,2,1],[3,45,1,.8],[4,33,1,.5],[6,43,1,.8],[7,45,1,.9],[10,33,1.5,.9],[12,31,1,.8],[13,30,1,.7],[14,29,1,.7],[15,28,.8,.6]];
const CLAV=[2,5,7,8,11,14,15];
const HOOK=[ // plucked lead, answers in bars 3-4 and 7-8
 [32,76,2],[34,79,1],[35,81,1],[36,82,1],[37,81,1],[38,79,2],[40,76,3],[44,74,1],[45,76,3],
 [50,83,2],[52,81,1],[53,79,1],[54,81,2],[56,79,1],[57,76,1],[58,74,2],[60,73,3],
 [96,88,2],[98,86,1],[99,83,1],[100,86,2],[102,83,1],[103,81,1],[104,82,1],[105,81,1],[106,79,2],[108,76,3],
 [112,79,1],[113,81,1],[114,82,1],[115,83,3],[118,86,2],[120,83,1],[121,81,1],[122,79,1],[123,76,1],[124,74,1],[125,76,3]];

async function render(rate){
 const ac=new OfflineAudioContext(2,Math.ceil(LOOP*2*rate),rate);
 const glue=new DynamicsCompressorNode(ac,{threshold:-16,ratio:3,attack:.006,release:.14,knee:8});
 const out=new GainNode(ac,{gain:.62});glue.connect(out).connect(ac.destination);
 const bus=(gain,pan=0)=>{const g=new GainNode(ac,{gain});g.connect(new StereoPannerNode(ac,{pan})).connect(glue);return g};
 const drums=bus(.95),hats=bus(.3,.22),low=bus(.62),keys=bus(.2,-.38),lead=bus(.4,.18);
 const echo=new DelayNode(ac,{delayTime:S16*3}),back=new GainNode(ac,{gain:.28}),wet=new GainNode(ac,{gain:.2});
 lead.connect(echo);echo.connect(back).connect(echo);echo.connect(wet).connect(glue);
 let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/1073741823.5-1;
 const noise=ac.createBuffer(1,rate*.4,rate);noise.getChannelData(0).forEach((_,i,d)=>d[i]=rnd());
 const env=(to,t,peak,decay,attack=.002)=>{const g=new GainNode(ac,{gain:0});g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(peak,t+attack);g.gain.exponentialRampToValueAtTime(.0008,t+attack+decay);g.connect(to);return g};
 const osc=(to,type,f,t,len)=>{const o=new OscillatorNode(ac,{type,frequency:f});o.connect(to);o.start(t);o.stop(t+len);return o};
 const hiss=(to,t,len,type,f,Q=.7)=>{const s=new AudioBufferSourceNode(ac,{buffer:noise}),b=new BiquadFilterNode(ac,{type,frequency:f,Q});s.connect(b).connect(to);s.start(t);s.stop(t+len)};
 function kick(t){const o=osc(env(drums,t,1,.26),'sine',150,t,.3);o.frequency.exponentialRampToValueAtTime(47,t+.07);hiss(env(drums,t,.22,.012),t,.02,'lowpass',3000)}
 function snare(t,v){hiss(env(drums,t,.62*v,.15),t,.2,'bandpass',2100,.6);hiss(env(drums,t,.3*v,.07),t,.1,'highpass',5200);const o=osc(env(drums,t,.42*v,.09),'triangle',225,t,.12);o.frequency.exponentialRampToValueAtTime(165,t+.06)}
 function hat(t,open,v){hiss(env(hats,t,v,open?.19:.035),t,open?.24:.06,'highpass',7800,.9)}
 function bass(t,n,len,v){
  const e=env(low,t,v,.1+len*S16,.003),f=new BiquadFilterNode(ac,{type:'lowpass',Q:7,frequency:260});
  f.frequency.setValueAtTime(500+2300*v*v,t);f.frequency.exponentialRampToValueAtTime(240,t+.13);f.connect(e);
  osc(f,'sawtooth',hz(n),t,len*S16+.12);const sq=new GainNode(ac,{gain:.5});sq.connect(f);osc(sq,'square',hz(n)*1.003,t,len*S16+.12);
  osc(env(low,t,.5*v,.12+len*S16),'sine',hz(n<38?n:n-12),t,len*S16+.14)}
 function clav(t,notes,v,i){
  const e=env(keys,t,v,.085),wah=new BiquadFilterNode(ac,{type:'bandpass',Q:3.2,frequency:700});
  const top=1100+900*Math.sin(i*.55);wah.frequency.setValueAtTime(top*.6,t);wah.frequency.linearRampToValueAtTime(top*1.7,t+.05);wah.connect(e);
  notes.forEach(n=>osc(wah,'square',hz(n),t,.12))}
 // Plucked string: a decaying loop of noise, with a buzzing bridge like a film-score sitar.
 function pluck(t,n,len){
  const f=hz(n),N=Math.round(rate/f),D=Math.ceil(rate*(len*S16+.35)),b=ac.createBuffer(1,D,rate),d=b.getChannelData(0),q=new Float32Array(N).map(rnd);
  let last=0;for(let i=0;i<D;i++){const k=i%N,x=q[k];q[k]=.4985*(x+last);last=x;const y=x*2.6;d[i]=(y>.12?.12+(y-.12)*.45:y)*Math.min(1,(D-i)/(rate*.12))}
  const s=new AudioBufferSourceNode(ac,{buffer:b}),slide=s.playbackRate;
  const tune=f*(N+.5)/rate; // correct the string for its whole-sample length
  slide.setValueAtTime(.965*tune,t);slide.linearRampToValueAtTime(tune,t+.045);
  const p=new BiquadFilterNode(ac,{type:'peaking',frequency:2700,gain:7,Q:1.1});s.connect(p).connect(lead);s.start(t)}
 for(let pass=0;pass<2;pass++){
  const at=s=>pass*LOOP+s*S16+(s%2?SWING*S16:0);
  for(let s=0;s<STEPS;s++){
   const bar=s>>4,i=s%16,t=at(s),lift=bar%4===3;
   if(KICK[i]==='x')kick(t);
   const sn=(bar===7?FILL:SNARE)[i];if(sn!=='.')snare(t,sn==='g'?.22:1);
   if(HAT[i]!=='.')hat(t,HAT[i]==='o',i%4===0?.9:.55);
   if(bar>=0&&CLAV.includes(i))clav(t,lift?[61,67,69]:[62,67,71],i%4===2?1:.7,s);
  }
  for(let bar=0;bar<8;bar++)for(const [i,n,l,v] of bar%4===3?BASS_A:BASS_E)bass(at(bar*16+i),n,l,v);
  for(const [s,n,l] of HOOK)pluck(at(s),n-12,l);
 }
 return ac.startRendering()
}
window.music={render,LOOP};
})();
