const fs=require('fs'),vm=require('vm'),assert=require('assert');let results=[];
function run(file, tests, size=[960,540]){
 const code=fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0];new vm.Script(code);
 const source=fs.readFileSync(file,'utf8').split('<script>')[0]; const allIds=[...source.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(allIds).size,allIds.length);
 let seed=5;const storage=new Map(),els=new Map();let calls=0,strokes=0,frames=0;
 const noop=()=>{};class Path2D{moveTo(){}lineTo(){}closePath(){}}
 const classes=()=>{const set=new Set();return {add:(k)=>set.add(k),remove:(k)=>set.delete(k),toggle:(k,v)=>{if(v===undefined)v=!set.has(k);v?set.add(k):set.delete(k);return v},contains:k=>set.has(k)}}
 const el=()=>({children:[],querySelector(n){return n==='canvas'?canvas():el()},prepend(e){this.children.unshift(e)},style:{setProperty(){}},dataset:{},classList:classes(),listeners:{},appendChild(e){this.children.push(e)},removeChild(e){this.children.shift()},get firstElementChild(){return this.children[0]},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},setAttribute(){},getBoundingClientRect:()=>({left:0,top:0,width:300,height:120}),click(){for(const f of this.listeners.click||[])f({target:this})},remove(){},setPointerCapture(){}});
 const ctx=()=>new Proxy({createLinearGradient(){return {addColorStop(){}}},createPattern(){return {}},createRadialGradient(){return {addColorStop(){}}},stroke(){calls++;strokes++}}, {get(t,k){return t[k]??(()=>{calls++})}});
 const canvas=()=>Object.assign(el(),{width:168,height:120,getContext(){return this.ctx??=ctx()}});
 const get=id=>{assert(allIds.includes(id),'missing DOM id '+id);if(!els.has(id))els.set(id,/canvas/i.test(id)?canvas():el());return els.get(id)};
 const trackCards=Array.from({length:4},()=>el());const liveryDots=Array.from({length:5},()=>el());for(const d of liveryDots)d.dataset={stars:0,livery:'blue'};
 const callbacks={};const params=()=>({value:0,setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}});
 const audioNode=()=>({gain:params(),frequency:params(),Q:params(),threshold:params(),ratio:params(),connect(){},disconnect(){},start(){},stop(){}});
 class AudioContext{constructor(){this.sampleRate=48000;this.state='suspended';this.currentTime=1;this.destination={}}createGain(){return audioNode()}createOscillator(){return audioNode()}createBiquadFilter(){return audioNode()}createDynamicsCompressor(){return audioNode()}createBuffer(n,len){return {getChannelData:()=>new Float32Array(len)}}createBufferSource(){return audioNode()}resume(){this.resumeCount=(this.resumeCount||0)+1;this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}close(){return Promise.resolve()}}
 const env={Path2D,console,assert,window:{DeviceOrientationEvent:function(){},screen:{orientation:{angle:0}},addEventListener(k,f){callbacks[k]=f},innerWidth:size[0],innerHeight:size[1],devicePixelRatio:3,AudioContext},navigator:{audioSession:{type:'auto'}},performance,document:{readyState:"loading",querySelectorAll:s=>s==='.track-card'?trackCards:s==='.livery-dot'?liveryDots:[],getElementById:get,createElement:n=>n==='canvas'?canvas():el(),addEventListener(){},querySelector:()=>el(),documentElement:el(),body:el()},Math:Object.assign(Object.create(Math),{random:()=>((seed=seed*16807%2147483647)/2147483647)}),requestAnimationFrame(){frames++},setTimeout(){},clearTimeout(){},localStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k),setItem:(k,v)=>storage.set(k,String(v))},resetCounts(){calls=strokes=0},counts(){return {calls,strokes}},callbacks,report:v=>results.push(JSON.stringify(v))};
 vm.runInNewContext(code.slice(0,code.lastIndexOf('})();'))+tests+code.slice(code.lastIndexOf('})();')),env,{filename:file});
}
const compare=`
init();
for(let i=0;i<4;i++){state.trackIdx=i;buildTrack(i);for(const w of WEATHER_LIST.slice(0,3)){
 prefs.weather=w;state.gameType='chrono';startRace();state.mode='race';
 for(let j=0;j<320;j++){keyState.gas=j<240;keyState.brake=j>=260;keyState.left=j>=50&&j<100;touchState.right=j>=80&&j<110;keyState.right=j>=130&&j<190;keyState.hb=j>=75&&j<90;keyState.boost=j>=190&&j<220;if(j===185)state.boost=.8;simulate(STEP);}
 report([car.x,car.y,car.angle,car.vx,car.vy,car.rpmVal,car.gear,state.totalDriftScore,state.boost,state.hits]);
}}
`;
run('index.html',compare);const before=results;results=[];run('beta/index.html',compare);assert.deepEqual(results,before);console.log('12 identical classic trajectories (including simultaneous opposite keyboard/touch input)');
const extra=`
init();startRace();state.mode='race';
function fire(id,k,x,y,p=1){for(const f of $(id).listeners[k]||[])f({pointerId:p,clientX:x,clientY:y,preventDefault(){},target:$(id)});}
setDirectionMode('classic');assert.equal(sGet('driftezikk_ctrlmode'),'classic');fire('steerZone','pointerdown',30,50);assert(touchState.left);fire('steerZone','pointercancel',30,50);assert(!touchState.left);
setDirectionMode('analog');assert(!$('analogZone').classList.contains('hidden'));assert($('steerZone').classList.contains('hidden'));
fire('analogZone','pointerdown',150,50);fire('analogZone','pointermove',198,50);assert(analogSteer>0&&analogSteer<1);const partial=analogSteer;fire('btnGas','pointerdown',20,20,2);simulate(STEP);assert(activeControls.gas&&activeControls.steer===partial);assert(car.steer>0&&car.steer<1);fire('analogZone','pointermove',30,50);assert(analogSteer<-.9);fire('analogZone','pointercancel',30,50);assert(analogSteer===0&&touchState.gas);fire('btnGas','pointerup',20,20,2);
setDirectionMode('wheel');assert(!$('wheelZone').classList.contains('hidden'));fire('wheelZone','pointerdown',150,5);fire('wheelZone','pointermove',210,60);assert(wheelSteer>0&&wheelSteer<1);fire('wheelZone','pointermove',150,115);assert(wheelSteer>.9);fire('wheelZone','lostpointercapture',150,115);assert(wheelSteer===0);
fire('wheelZone','pointerdown',150,5);fire('wheelZone','pointermove',90,60);assert(wheelSteer<0);setPause(true);assert(wheelSteer===0);setPause(false);
setDirectionMode('gyro');assert(!$('steerZone').classList.contains('hidden'));assert(!$('gyroSettings').classList.contains('hidden'));
activateGyro();assert(gyroRequested&&gyroPermissionGranted);processOrientation({beta:30,gamma:0});assert(freshGyro());assert($('steerZone').classList.contains('hidden'));for(let j=0;j<15;j++)processOrientation({beta:30,gamma:20});assert(gyroValue>.3);activateGyro();assert.equal(gyroValue,0);
prefs.gyroInvert=true;for(let j=0;j<15;j++)processOrientation({beta:30,gamma:45});assert(gyroValue<0);
window.screen.orientation.angle=90;processOrientation({beta:0,gamma:10});assert.equal(gyroValue,0);for(let j=0;j<15;j++)processOrientation({beta:35,gamma:10});assert(gyroValue<0);
window.screen.orientation.angle=270;processOrientation({beta:0,gamma:10});assert.equal(gyroValue,0);for(let j=0;j<15;j++)processOrientation({beta:35,gamma:10});assert(gyroValue>0);
gyroLastAt=-Infinity;refreshGyroState();assert(!$('steerZone').classList.contains('hidden'));assert(gyroValue===0);assert(directionalInput()===undefined);
setDirectionMode('onefinger');assert(!$('oneFingerZone').classList.contains('hidden'));assert($('btnGas').classList.contains('hidden'));setDirectionMode('classic');assert(!$('btnGas').classList.contains('hidden'));assert.equal(sGet('driftezikk_ctrlmode'),'classic');
console.log('wheel analog gyro normal/inverted landscape, cancellation, fallback, settings and legacy OK');
`;
run('beta/index.html',extra,[390,844]);run('beta/index.html',extra,[960,540]);
const permission=`
init();setDirectionMode('gyro');window.DeviceOrientationEvent.requestPermission=()=>Promise.resolve('denied');
activateGyro().then(()=>{assert.equal(gyroStatus,'denied');assert(!gyroRequested);assert(!$('steerZone').classList.contains('hidden'));window.DeviceOrientationEvent.requestPermission=()=>Promise.resolve('granted');return activateGyro();}).then(()=>{assert(gyroPermissionGranted);processOrientation({beta:10,gamma:0});assert(freshGyro());console.log('gyro denied then granted, fallback and reactivation OK');}).catch(e=>{console.error(e);throw e;});
`;
run('beta/index.html',permission,[390,844]);
run('beta/index.html',`
init();assert.equal(totalStars(),0);pick=4;$('equip').onclick();assert.equal(profile.id,0);
for(let i=0;i<8;i++){
 state.trackIdx=i;buildTrack(i);assert.equal(currentTrack.gates.length,8);
 for(const type of Object.keys(modes)){
  state.gameType=type;startRace();for(let j=0;j<320;j++)simulate(STEP);
  assert.equal(state.mode,'race');keyState.gas=true;
  for(let j=0;j<120;j++)simulate(STEP);
  updateHud();renderWorld(.016);
  if(type==='gym'){
   for(const g of currentTrack.gates){car.x=g.x;car.y=g.y;checkGym();}
   assert.equal(state.mode,'finish');assert.equal(gate,8);
  }else if(type==='free'||type==='endless'){
    setPause(true);$('btnEndlessEnd').click();
  }else{
    for(let n=0;n<2;n++)for(const ix of [130,240,350,2]){
      const p=currentTrack.samples[ix];Object.assign(car,{x:p.x,y:p.y,sampleIdx:ix,vx:0,vy:0});simulate(STEP);
    }
  }
  assert.equal(state.mode,'finish');const balance=profile.coins;const final=car.x;
  watchRun();assert.equal(state.mode,'film');simulate(STEP);renderWorld(.016);
  filmTime=state.raceTime;simulate(STEP);assert(filmPaused);exitFilm();assert.equal(car.x,final);assert.equal(balance,profile.coins);
 }
 for(const weather of WEATHER_LIST){
   prefs.weather=weather;for(const camera of ['classic','relief']){fx.camera=camera;renderWorld(.016);}
 }
}
assert(totalStars()>=12);
const stats=new Set();
for(pick=0;pick<6;pick++){
 $('equip').onclick();assert.equal(profile.id,pick);
 assert.equal(engOsc1.type,vehicle().wave);startRace();state.mode='race';keyState.gas=true;
 for(let j=0;j<80;j++){keyState.right=j>40;simulate(STEP)}
 stats.add(car.x);updateAudio(car.rpm,100,10,car.surface,true);renderWorld(.016);
}
assert.equal(stats.size,6);pick=profile.id;const money=profile.coins;
$('mods').children.at(-5).onclick();assert(mod('or'));assert.equal(profile.coins,money-65);
$('mods').children.at(-5).onclick();assert(!mod('or'));assert.equal(profile.coins,money-65);
state.gameType='gym';startRace();state.mode='race';state.raceTime=90;simulate(STEP);assert.equal(state.mode,'finish');
state.gameType='free';startRace();state.mode='race';for(let i=0;i<15000;i++){state.raceTime+=.1;captureFrame()}assert(frames.length<7200);
console.log('8 tracks x 5 modes / replay / 7 weather x 2 cameras / garage / 6 physics & audio / timeout / bounded frames OK');
`,[390,844]);
;(function offlineTests(){
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root='https://example.test/Driftezikk/beta/', files=new Map(), listeners={};
const cache={addAll:async list=>{for(const r of list)files.set(r.url,fs.readFileSync('beta/'+r.url.slice(root.length),'utf8'))},match:k=>files.get(k)};
const env={URL,Request,self:{registration:{scope:root},clients:{claim(){}},skipWaiting(){},addEventListener:(k,fn)=>listeners[k]=fn},caches:{open:()=>cache,keys:()=>['other-project'],delete:()=>assert.fail()},fetch(){throw Error('offline')}};
vm.runInNewContext(fs.readFileSync('beta/sw.js','utf8'),env);
(async()=>{
for(const e of ['install','activate'])await new Promise(resolve=>listeners[e]({waitUntil:resolve}));
for(const f of ['','index.html?beta=1','icon.svg','manifest.webmanifest']){
 const r=await new Promise(resolve=>listeners.fetch({request:new Request(root+f),respondWith:resolve}));
 assert(r.includes(f==='icon.svg'?'<svg':f==='manifest.webmanifest'?'standalone':'DRIFTEZIKK'));
}
listeners.fetch({request:new Request(root+'../index.html'),respondWith:()=>assert.fail()});
console.log('offline simulation OK, main outside scope');
})();
})();
