/* Audio sintetis (Web Audio API) tanpa file audio. */
window.AUDIO=(()=>{let c,g,mg,muted=false,mt,hum,duckF=1;
const ctx=()=>{if(!c){c=new(window.AudioContext||window.webkitAudioContext)();g=c.createGain();g.connect(c.destination);mg=c.createGain();mg.gain.value=.05;mg.connect(g)}if(c.state==='suspended')c.resume();return c};
const tone=(f,d=.15,t='sine',v=.12,at=0,dest)=>{try{const x=ctx(),o=x.createOscillator(),e=x.createGain(),s=x.currentTime+at;o.type=t;o.frequency.value=f;e.gain.setValueAtTime(0,s);e.gain.linearRampToValueAtTime(v,s+.01);e.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(e);e.connect(dest||g);o.start(s);o.stop(s+d+.05)}catch(e){}};
const noise=(d=.5)=>{try{const x=ctx(),b=x.createBuffer(1,x.sampleRate*d,x.sampleRate),a=b.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1;const s=x.createBufferSource(),f=x.createBiquadFilter(),e=x.createGain();s.buffer=b;f.type='bandpass';f.frequency.setValueAtTime(300,x.currentTime);f.frequency.exponentialRampToValueAtTime(2500,x.currentTime+d);e.gain.setValueAtTime(.06,x.currentTime);e.gain.exponentialRampToValueAtTime(.001,x.currentTime+d);s.connect(f);f.connect(e);e.connect(g);s.start()}catch(e){}};
const S={click:()=>tone(660,.08,'triangle',.1),pop:()=>tone(880,.1,'sine',.1),tick:()=>tone(330,.07,'triangle',.12),flip:()=>{tone(500,.1,'triangle',.08);tone(750,.1,'triangle',.08,.06)},step:()=>{tone(180,.06,'square',.04);tone(200,.06,'square',.04,.14)},whoosh:()=>noise(.45),stamp:()=>{tone(520,.1,'triangle',.12);tone(780,.25,'sine',.12,.08)},start:()=>{tone(523,.15,'sine',.12);tone(784,.3,'sine',.12,.1)},end:()=>tone(440,1.2,'sine',.1),chime:()=>[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,.9,'sine',.08,i*.12))};
const N=[261.6,329.6,392,440,392,329.6,293.7,349.2];
return{sfx:n=>{if(!muted&&S[n])S[n]()},muted:()=>muted,
toggle(){muted=!muted;if(g)g.gain.value=muted?0:1;return muted},
music(){if(mt)return;ctx();let i=0;const p=()=>{if(muted)return;tone(N[i%8],1.6,'sine',.7,0,mg);if(i%4==0)tone(N[i%8]/2,3,'triangle',.5,0,mg);i++};p();mt=setInterval(p,1500)},
fade(){if(mg){mg.gain.linearRampToValueAtTime(0,c.currentTime+2)}clearInterval(mt);mt=0;setTimeout(()=>{if(mg)mg.gain.value=.05},2500)},
duck(f){if(mg)mg.gain.value=.05*f},
hum(on){try{if(on){const x=ctx();hum=x.createOscillator();const e=x.createGain();hum.frequency.value=90;e.gain.value=.012;hum.connect(e);e.connect(g);hum.start()}else if(hum){hum.stop();hum=null}}catch(e){}},
resume(){if(c)ctx()}}})();
document.addEventListener('pointerdown',()=>window.AUDIO.resume(),{once:true});
