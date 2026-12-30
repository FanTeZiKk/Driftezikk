const fs=require('fs'),vm=require('vm'),assert=require('assert');let results=[];
function run(file, tests, size=[960,540],options={}){
 const code=fs.readFileSync(file,'utf8').split('<script>')[1].split('</script>')[0];new vm.Script(code);
 const source=fs.readFileSync(file,'utf8').split('<script>')[0]; const allIds=[...source.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(new Set(allIds).size,allIds.length);
 let seed=5;const storage=new Map(),els=new Map();let calls=0,strokes=0,frames=0;
 const noop=()=>{};class Path2D{moveTo(){}lineTo(){}closePath(){}}
 const classes=()=>{const set=new Set();return {add:(k)=>set.add(k),remove:(k)=>set.delete(k),toggle:(k,v)=>{if(v===undefined)v=!set.has(k);v?set.add(k):set.delete(k);return v},contains:k=>set.has(k)}}
 const el=()=>({children:[],querySelector(n){return n==='canvas'?canvas():el()},prepend(e){this.children.unshift(e)},style:{setProperty(){}},dataset:{},classList:classes(),listeners:{},appendChild(e){this.children.push(e)},removeChild(e){this.children.shift()},get firstElementChild(){return this.children[0]},addEventListener(k,f){(this.listeners[k]??=[]).push(f)},setAttribute(){},getBoundingClientRect:()=>({left:0,top:0,width:300,height:120}),click(){for(const f of this.listeners.click||[])f({target:this})},remove(){},setPointerCapture(){}});
 const ctx=()=>new Proxy({createLinearGradient(){return {addColorStop(){}}},createPattern(){return {}},createRadialGradient(){return {addColorStop(){}}},stroke(){calls++;strokes++}}, {get(t,k){return t[k]??(()=>{calls++})}});
 const draws=[];let currentProgram=null,currentBuffer=null;let blending=false,depth=true,depthWrite=true,clear=[0,0,0,1];
 function mockGL(){
  const gl={ARRAY_BUFFER:34962,STATIC_DRAW:35044,DYNAMIC_DRAW:35048,FLOAT:5126,TRIANGLES:4,DEPTH_BITS:3414,VERTEX_SHADER:35633,FRAGMENT_SHADER:35632,COMPILE_STATUS:35713,LINK_STATUS:35714,DEPTH_TEST:2929,BLEND:3042,CULL_FACE:2884,LEQUAL:515,COLOR_BUFFER_BIT:16384,DEPTH_BUFFER_BIT:256,SRC_ALPHA:770,ONE_MINUS_SRC_ALPHA:771,
  getParameter:()=>24,createShader:type=>({type}),shaderSource:(s,source)=>s.source=source,compileShader:noop,getShaderParameter:()=>true,deleteShader:noop,createProgram:()=>({shaders:[],uniforms:{},attrs:{}}),attachShader:(p,s)=>p.shaders.push(s.source),linkProgram:noop,getProgramParameter:()=>true,getUniformLocation:(p,n)=>({p,n}),getAttribLocation:(p,n)=>p.attrs[n]??(p.attrs[n]=Object.keys(p.attrs).length),createBuffer:()=>({}),bindBuffer:(target,b)=>currentBuffer=b,bufferData:(target,a)=>currentBuffer.data=a.slice(),bufferSubData:(target,offset,a)=>currentBuffer.data.set(a,offset/4),
  viewport:noop,useProgram:p=>currentProgram=p,enable:t=>{if(t===2929)depth=true;if(t===3042)blending=true},disable:t=>{if(t===2929)depth=false;if(t===3042)blending=false},depthFunc:noop,depthMask:v=>depthWrite=v,blendFunc:noop,clearColor:(...v)=>clear=v,clear:()=>{draws.length=0;},enableVertexAttribArray:noop,disableVertexAttribArray:noop,vertexAttribPointer:noop,
  drawArrays:(mode,start,n)=>{assert(currentBuffer.data.length>=(start+n)*(currentProgram.attrs.aXY==null?11:2));if(options.capture)draws.push({shaders:currentProgram.shaders,uniforms:JSON.parse(JSON.stringify(currentProgram.uniforms)),attrs:currentProgram.attrs,n,depth,depthWrite,blending,clear,data:Buffer.from(currentBuffer.data.buffer,start*(currentProgram.attrs.aXY==null?44:8),n*(currentProgram.attrs.aXY==null?44:8)).toString('base64')});},
  };for(const k of ['uniform1f','uniform2f','uniform3f','uniform4f'])gl[k]=(u,...v)=>u.p.uniforms[u.n]=v;return gl;
 }
 const canvas=()=>Object.assign(el(),{width:168,height:120,getContext(type){if(type==='webgl')return options.gpu?this.gl??=mockGL():null;return this.ctx??=ctx()}});
 const get=id=>{assert(allIds.includes(id),'missing DOM id '+id);if(!els.has(id))els.set(id,/canvas/i.test(id)?canvas():el());return els.get(id)};
 const trackCards=Array.from({length:4},()=>el());const liveryDots=Array.from({length:5},()=>el());for(const d of liveryDots)d.dataset={stars:0,livery:'blue'};
 const callbacks={};const params=()=>({value:0,setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}});
 const audioNode=()=>({gain:params(),frequency:params(),Q:params(),threshold:params(),ratio:params(),connect(){},disconnect(){},start(){},stop(){}});
 class AudioContext{constructor(){this.sampleRate=48000;this.state='suspended';this.currentTime=1;this.destination={}}createGain(){return audioNode()}createOscillator(){return audioNode()}createBiquadFilter(){return audioNode()}createDynamicsCompressor(){return audioNode()}createBuffer(n,len){return {getChannelData:()=>new Float32Array(len)}}createBufferSource(){return audioNode()}resume(){this.resumeCount=(this.resumeCount||0)+1;this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}close(){return Promise.resolve()}}
 const env={Path2D,console,assert,window:{DeviceOrientationEvent:function(){},screen:{orientation:{angle:0}},addEventListener(k,f){callbacks[k]=f},innerWidth:size[0],innerHeight:size[1],devicePixelRatio:3,AudioContext},navigator:{audioSession:{type:'auto'}},performance,document:{readyState:"loading",querySelectorAll:s=>s==='.track-card'?trackCards:s==='.livery-dot'?liveryDots:[],getElementById:get,createElement:n=>n==='canvas'?canvas():el(),addEventListener(){},querySelector:()=>el(),documentElement:el(),body:el()},Math:Object.assign(Object.create(Math),{random:()=>((seed=seed*16807%2147483647)/2147483647)}),requestAnimationFrame(){frames++},setTimeout(){},clearTimeout(){},localStorage:{getItem:k=>storage.get(k)??null,removeItem:k=>storage.delete(k),setItem:(k,v)=>storage.set(k,String(v))},resetCounts(){calls=strokes=0},counts(){return {calls,strokes}},callbacks,draws,report:v=>results.push(JSON.stringify(v)),saveCapture:(name)=>fs.writeFileSync(name,JSON.stringify(draws))};
 vm.runInNewContext(code.slice(0,code.lastIndexOf('})();'))+tests+code.slice(code.lastIndexOf('})();')),env,{filename:file});
}
const compare=`
init();fx.impact=false;
for(let i=0;i<8;i++){state.trackIdx=i;buildTrack(i);for(const w of WEATHER_LIST.slice(0,6)){
 prefs.weather=w;state.gameType='chrono';startRace();state.mode='race';
 for(let j=0;j<320;j++){keyState.gas=j<240;keyState.brake=j>=260;keyState.left=j>=50&&j<100;touchState.right=j>=80&&j<110;keyState.right=j>=130&&j<190;keyState.hb=j>=75&&j<90;keyState.boost=j>=190&&j<220;if(j===185)state.boost=.8;simulate(STEP);}
 report([car.x,car.y,car.angle,car.vx,car.vy,car.rpmVal,car.gear,state.totalDriftScore,state.boost,state.hits]);
}}
`;
const target=process.argv[2]||__dirname+'/../index.html';if(process.argv[3]){run(process.argv[3],compare);const before=results;results=[];run(target,compare);assert.deepEqual(results,before);console.log('48 trajectories identical to WebGL V2 (scenery collisions disabled)');}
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
run(target,extra,[390,844]);run(target,extra,[960,540]);
const permission=`
init();setDirectionMode('gyro');window.DeviceOrientationEvent.requestPermission=()=>Promise.resolve('denied');
activateGyro().then(()=>{assert.equal(gyroStatus,'denied');assert(!gyroRequested);assert(!$('steerZone').classList.contains('hidden'));window.DeviceOrientationEvent.requestPermission=()=>Promise.resolve('granted');return activateGyro();}).then(()=>{assert(gyroPermissionGranted);processOrientation({beta:10,gamma:0});assert(freshGyro());console.log('gyro denied then granted, fallback and reactivation OK');}).catch(e=>{console.error(e);throw e;});
`;
run(target,permission,[390,844]);

const fallback=`
init();assert(!$('playBtn').disabled);$('playBtn').click();assert.equal(state.mode,'countdown');
fx.camera='relief';renderWorld(1/60);assert(glFailed);assert.equal($('world3Canvas').style.display,'none');assert($('rendererStatus').textContent.includes('secours'));
for(let i=0;i<200;i++)simulate(STEP);assert.equal(state.mode,'race');assert(Number.isFinite(car.x));
console.log('Play -> countdown -> race with no GL, on simulated mobile size');
`;
run(target,fallback,[390,844]);run(target,fallback,[844,390]);
const scenes=`
init();assert(!$('playBtn').disabled);$('playBtn').click();
for(let i=0;i<9;i++){state.trackIdx=i;buildTrack(i);resetCarOnStart();cameraYaw=car.angle;for(const w of WEATHER_LIST.slice(0,6)){prefs.weather=w;assert(reliefGL(1/60));assert(gl3.worldN>1000);assert(gl3.worldN<500000);assert(gl3.world.data.every(Number.isFinite)&&gl3.props.data.every(Number.isFinite));assert(gl3.cv.style.display==='block');}}
console.log('9 tracks x 6 climates render; WebGL calls, finite mesh and vertex counts');
for(let i=0;i<models.length;i++){const m=mesh3();car3(m,models[i],LIVERIES.blue,{x:0,y:0,angle:0},1.2,.7,false,{});assert(m.a.every(Number.isFinite));assert(m.a.length>2000)}
console.log('all vehicle meshes finite');
`;
run(target,scenes,[844,390],{gpu:true});
const summit=`
init();selectTrack(CIME);startRace();state.mode='race';prefs.weather='nuit';prefs.quality='ultra';
const tr=currentTrack,S=tr.samples;
console.log('Route',tr.totalLen,tr.spatialLen/6.2,'m',Math.min(...S.map(q=>q.z)),Math.max(...S.map(q=>q.z)),tr.props.length,'props',tr.verge.length,'verge');
console.log('Bends',S.filter((s,i)=>i%20===0&&Math.abs(s.curv)>.5).map(s=>s.id));
console.log('Tunnels',S.filter((s,i)=>i%10===0&&s.tunnel).map(s=>s.id));
for(const [i,w] of [[0,'nuit'],[110,'nuit'],[325,'soir'],[606,'nuit'],[1000,'jour'],[1370,'nuit']]){
 const s=S[i];car.x=s.x;car.y=s.y;car.angle=s.angle+.38;car.sampleIdx=i;cameraYaw=s.angle;car.vx=120*Math.cos(s.angle);car.vy=120*Math.sin(s.angle);prefs.weather=w;
 assert(reliefGL(1/60));console.log(i,gl3.worldN,gl3.propsN);saveCapture('tmp/scene'+i+'-draws.json');
 if(i===110){
   prefs.quality='balanced';cameraYaw=s.angle;assert(reliefGL(STEP));saveCapture('tmp/sceneAuto-draws.json');
   prefs.quality='ultra';cameraYaw=s.angle;
 }
 if(i===1370){
   car.rear=.75;car.front=.86;car.lamp=1;car.right=.65;car.mud=.85;
   const o=tr.props.find(o=>o.q.id===1372&&o.kind!=='rail');
   hitObject(o,o.x,o.y,212);state.raceTime=.25;updateBody(STEP,{});assert(reliefGL(STEP));saveCapture('tmp/sceneCrash-draws.json');
   prefs.quality='eco';window.innerWidth=390;window.innerHeight=844;resize();car.rear=car.front=car.mud=car.right=car.lamp=0;
   assert(reliefGL(STEP));saveCapture('tmp/scenePortrait-draws.json');
 }
}
`;
if(process.env.DZ_CAPTURE){fs.mkdirSync('tmp',{recursive:true});}
if(process.env.DZ_CAPTURE)run(target,summit,[960,540],{gpu:true,capture:true});
const coverage=`
init();assert(fx.impact&&fx.damage==='visual');assert.equal(TRACK_DEFS.length,14);
for(let i=0;i<9;i++){
 state.trackIdx=i;buildTrack(i);startRace();state.mode='race';
 for(const q of currentTrack.samples){
  car.x=q.x;car.y=q.y;car.angle=q.angle;car.vx=q.tx*255;car.vy=q.ty*255;car.sampleIdx=q.id;
  resolveImpacts(STEP);
  assert(!currentTrack.broken.length&&!state.hits,'unexpected center contact '+i+' '+q.id);
 }
}
console.log('all nine centerlines clear of collisions');
selectTrack(CIME);startRace();state.mode='race';assert.equal(lapsFor(),1);
const tr=currentTrack,S=tr.samples;
assert(tr.spatialLen/PX_PER_METER>6400&&tr.spatialLen/PX_PER_METER<6600);
assert(Math.abs(Math.max(...S.map(q=>q.z))/PX_PER_METER-450)<.1);
assert(S.some(a=>a.bridge)&&S.some(a=>a.tunnel));
function poseAt(x,y,angle,speed,i){
 Object.assign(car,{x,y,angle,vx:speed*Math.cos(angle),vy:speed*Math.sin(angle),sampleIdx:i});
}
function approach(o,speed=260){
 const t=o.kind==='rail'?.5:0,x=o.x+o.dx*t,y=o.y+o.dy*t,q=o.q,d=o.side;
 poseAt(x-q.nx*20*d,y-q.ny*20*d,Math.atan2(q.ny*d,q.nx*d),speed,q.id);
}
assert(reliefGL(STEP));const world=gl3.world;
for(const kind of ['post','lamp','sign','rail']){
 resetCarOnStart();state.raceTime=1;
 const o=tr.props.find(o=>o.kind===kind&&!o.q.bridge&&!o.q.tunnel);
 approach(o);resolveImpacts(STEP);assert(o.down,kind);assert(car.front>0);assert(state.hits===1);
 assert(debris.length>0&&debris.length<=38);
 assert(reliefGL(STEP));assert.strictEqual(gl3.world,world);
 const r=gl3.propRanges.find(r=>r.o===o);
 assert(gl3.props.data.subarray(r.a,r.A).every(x=>x===0));assert(gl3.lamps.data.subarray(r.b,r.B).every(x=>x===0));
 restoreRoad(.5);assert(!o.down);assert(reliefGL(STEP));assert(gl3.props.data.subarray(r.a,r.A).some(x=>x!==0));
 if(kind!=='rail')assert(gl3.lamps.data.subarray(r.b,r.B).some(x=>x!==0));
 restoreRoad(1);assert(o.down);
}
console.log('posts, lamps, signs, rails, exact GPU buffer and light restoration OK');
startRace();state.mode='race';state.raceTime=.5;captureFrame();
const pole=tr.props.find(o=>o.kind==='lamp'&&!o.q.bridge);
approach(pole,400);state.raceTime=1;resolveImpacts(STEP);captureFrame();assert(car.front>.25&&car.lamp);
state.raceTime=1.5;finishRace();const wear=car.wear;watchRun();assert(!pole.down);assert.equal(car.wear,0);
filmTime=1.3;playFrame();assert(pole.down&&car.wear===wear);
filmTime=.2;playFrame();assert(!pole.down&&car.wear===0);exitFilm();assert(pole.down&&car.wear===wear);
startRace();state.mode='race';assert(!car.wear&&!pole.down&&!tr.broken.length&&!debris.length);
$('damageMode').onchange({target:{value:'off'}});assert.equal(sJSON('rendu',{}).damage,'off');
approach(pole);resolveImpacts(STEP);assert(pole.down&&!car.wear);
resetCarOnStart();fx.damage='visual';
for(const area of ['front','rear','left','right']){
 const x=car.x,y=car.y;
 car.angle=0;state.hitCooldown=0;
 hitObject({kind:'rock'},x+(area==='front'?29:area==='rear'?-29:0),y+(area==='left'?-12:area==='right'?12:0),355);
 assert(car[area]>.67,area);
}
assert(debris.some(p=>p.kind==='bumper'));updateBody(STEP,{});assert(particles.some(p=>p.engine));
for(let i=0;i<models.length;i++){const m=mesh3();car3(m,models[i],LIVERIES.blue,car,1,.6,false,{});assert(m.a.every(Number.isFinite))}
for(let i=0;i<150;i++)updateBody(STEP,{});
assert.equal(debris.length,0);
for(const kind of ['rock','tree']){
 resetCarOnStart();const o=[...tr.cells.values()].flat().find(o=>o.kind===kind&&!o.l2);
 const q=findClosestSample(o.x,o.y,-1).sample;
 poseAt(o.x-o.radius-19,o.y,0,240,q.id);
 resolveImpacts(STEP);assert(car.vx<0&&car.front>0,kind+' rebound');
}
function accel(q,mode,wear,reverse=false){
 resetCarOnStart();fx.damage=mode;car.wear=wear;
 poseAt(q.x,q.y,q.angle+(reverse?Math.PI:0),135,q.id);stepPhysics(STEP,{gas:true},false);return Math.hypot(car.vx,car.vy);
}
assert.equal(accel(S[0],'visual',.95),accel(S[0],'visual',0));
assert(accel(S[0],'mechanical',.95)<accel(S[0],'visual',.95));
assert(accel(S[450],'visual',0)<accel(S[450],'visual',0,true));
resetCarOnStart();const jump=S.find(q=>q.jump);poseAt(jump.x,jump.y,jump.angle,265,jump.id);
updateBody(STEP,{});assert(car.air>0);car.sampleIdx++;for(let n=0;n<90;n++)updateBody(STEP,{});assert.equal(car.air,0);
console.log('replay, repair, local damage, engine smoke, mechanical loss, slopes, landings, solid impacts OK');
for(const mode of ['pure','chrono','endless','free','gym']){
 state.gameType=mode;startRace();state.mode='race';prefs.weather='dynamique';fx.camera='classic';
 for(let i=0;i<100;i++){keyState.gas=i<60;keyState.brake=i>=60;simulate(STEP);}
 updateHud();renderWorld(STEP);assert.equal(state.mode,'race');
 setPause(true);assert(state.paused);setPause(false);assert(!state.paused);
 if(mode==='chrono'){
   for(const id of [434,920,1490,0]){
    const q=S[id];poseAt(q.x,q.y,q.angle,40,id);simulate(STEP);
   }
   assert.equal(state.mode,'finish');assert(recordBundle(CIME).time>0);
 }
 if(mode==='gym'){
   state.raceTime=91;checkGym();assert.equal(state.mode,'race');
   for(const o of tr.gates){car.x=o.x;car.y=o.y;checkGym();}
   assert(gate===8&&state.mode==='finish');
 }
}
fx.camera='relief';state.mode='title';selectTrack(0);assert.equal(state.trackIdx,0);selectTrack(4);assert.equal(state.trackIdx,4);
$('duelInput').value='DZ-9-4521-234';$('duelOkBtn').click();assert.equal(state.trackIdx,8);
console.log('five modes, stars, records, duel 9, mountain HUD and Canvas 2D OK');
`;
run(target,coverage,[390,844],{gpu:true});
if(process.env.DZ_BENCH){
 const bench=`
 init();prefs.weather='nuit';prefs.quality='balanced';
 const pct=(a,p)=>a.sort((x,y)=>x-y)[Math.floor(p*a.length)].toFixed(2);
 for(const i of TRACK_DEFS.length>8?[0,1,2,3,8]:[0,1,2,3]){
  state.trackIdx=i;const t=performance.now();buildTrack(i);startRace();state.mode='race';assert(reliefGL(STEP));
  const setup=performance.now()-t,frames=[],physics=[];
  for(let n=0;n<145;n++){
   const q=currentTrack.samples[(n+20)%currentTrack.samples.length];
   car.x=q.x;car.y=q.y;car.angle=q.angle;car.sampleIdx=q.id||n+20;car.vx=q.tx*205;car.vy=q.ty*205;cameraYaw=q.angle;
   let t=performance.now();stepPhysics(STEP,{gas:true},false);const ms=performance.now()-t;
   t=performance.now();assert(reliefGL(STEP));if(n>=25){frames.push(performance.now()-t);physics.push(ms);}
  }
  console.log(i,'setup',setup.toFixed(0),'ms / JS frame med,p95',pct(frames,.5),pct(frames,.95),'ms / physics med,p95',pct(physics,.5),pct(physics,.95));
 }
 `;
 if(process.argv[3])run(process.argv[3],bench,[844,390],{gpu:true});
 run(target,bench,[844,390],{gpu:true});
}
const fullLap=`
init();selectTrack(CIME);prefs.weather='dynamique';fx.damage='mechanical';startRace();state.mode='race';
let peak=0,lift=0,off=0;const roads=new Set(),climates=new Set();
for(let k=0;k<60*260&&state.mode==='race';k++){
 const S=currentTrack.samples,i=car.sampleIdx,v=Math.hypot(car.vx,car.vy),q=S[(i+5)%S.length];
 const delta=normAngle(Math.atan2(q.y-car.y,q.x-car.x)-car.angle);
 const steer=clamp(delta*2.35,-1,1);
 let bend=0;for(let j=0;j<=10;j++)bend=Math.max(bend,Math.abs(S[(i+j)%S.length].curv));
 const target=clamp(303-154*bend,137,300);
 state.raceTime+=STEP;
 metrics=stepPhysics(STEP,{steer,gas:v<target,brake:v>target+21,hb:false,boost:false},false);
 if(k%6===0&&state.mode==='race')captureFrame();
 peak=Math.max(peak,S[car.sampleIdx].z);lift=Math.max(lift,car.air);if(car.surface==='grass')off++;
 climates.add(weatherNow());roads.add(car.surface);
 if(k%60===0)assert(Number.isFinite(car.vx+car.vy+car.angle+car.x+car.y));
}
console.log('continuous lap',state.mode,state.raceTime.toFixed(2),car.sampleIdx,'hits',state.hits,'max altitude',Math.round(peak/6.2),'lift',lift.toFixed(1),off,'off-road frames',roads,climates.size);
assert.equal(state.mode,'finish');assert(lift>0&&peak>2780&&roads.has('gravel')&&roads.has('asphalt')&&climates.size===6);
`;
run(target,fullLap,[844,390],{gpu:true});
const turboTest=`
init();startRace();state.mode='race';
const press=ev=>{for(const f of $('btnBoost').listeners[ev])f({button:0,pointerId:6,preventDefault(){}})};
function tap(){press('pointerdown');press('pointerup');simulate(STEP);updateHud()}
tap();assert(!touchState.boost);state.boost=.8;touchState.gas=true;tap();assert(state.boostActive&&touchState.gas&&$('btnBoost').textContent==='STOP');
tap();assert(!state.boostActive);tap();touchState.brake=true;simulate(STEP);touchState.brake=false;simulate(STEP);assert(!state.boostActive&&!touchState.boost);
tap();setPause(true);setPause(false);simulate(STEP);assert(!state.boostActive);
state.boost=.19;tap();for(let i=0;i<35;i++)simulate(STEP);assert(!state.boostActive&&!touchState.boost);
state.boost=.6;simulate(STEP);assert(!state.boostActive);
fx.holdBoost=true;press('pointerdown');simulate(STEP);assert(state.boostActive);press('pointercancel');simulate(STEP);assert(!state.boostActive);
keyState.boost=true;simulate(STEP);assert(state.boostActive);keyState.boost=false;simulate(STEP);assert(!state.boostActive);
$('fullHud').checked=true;$('fullHud').onchange();assert(document.body.classList.contains('fullHud')&&sJSON('rendu',{}).fullHud);
console.log('HUD, tap to toggle, multitouch, brake, pause, depleted tank, hold, Shift OK');
`;
run(target,turboTest,[390,844],{gpu:true});run(target,turboTest,[844,390],{gpu:true});
const climbTest=`
init();selectTrack(CLIMB);const tr=currentTrack,S=tr.samples;
assert(tr.def.stage);assert(S.length===720);assert(Math.hypot(S[0].x-S.at(-1).x,S[0].y-S.at(-1).y)>5000);
assert(Math.abs(S.at(-1).z/PX_PER_METER-320)<.01);assert.equal(tr.stageGaps.length,3);assert.equal(tr.stageHazards.filter(x=>x.kind==='log').length,10);assert.equal(tr.stageHazards.filter(x=>x.kind==='crate').length,7);assert.equal(tr.rocks.filter(x=>x.stageObstacle&&!x.divider).length,19);assert.equal(S.filter(q=>q.jump).length,10);
assert.equal(arcSample(tr,tr.totalLen+100).x,S.at(-1).x);assert.equal(findClosestSample(S.at(-1).x,S.at(-1).y,0).idx,S.length-1);
startRace();state.mode='race';assert(state.gameType==='chrono');assert(reliefGL(STEP));updateHud();
function place(f){const q=S[Math.round(f*(S.length-1))];Object.assign(car,{x:q.x,y:q.y,angle:q.angle,vx:q.tx*40,vy:q.ty*40,sampleIdx:q.id});simulate(STEP);}
place(1);assert.equal(state.mode,'race','no finish shortcut');
place(.27);place(.51);place(.78);place(1);assert.equal(state.mode,'finish');assert(recordBundle(CLIMB).time>0);assert(profile.coins>=30);
const saved=profile.coins;changeAccount('test-user');assert.equal(profile.coins,0);changeAccount('');assert.equal(profile.coins,saved);
assert.equal($('wallet').textContent,'🪙 '+saved);
console.log('Open stage: geometry, finish, shortcuts, rocks, coins and local profile isolation OK');
`;
run(target,climbTest,[390,844],{gpu:true});

run(target,`
init();prefs.weather='jour';for(let n=CLIMB;n<TRACK_DEFS.length;n++){selectTrack(n);startRace();state.mode='race';
let peak=0,lift=0;const roads=new Set();
for(let k=0;k<60*200&&state.mode==='race';k++){
 const S=currentTrack.samples,i=car.sampleIdx,v=Math.hypot(car.vx,car.vy),q=S[Math.min(i+8,S.length-1)];
 let lane=0;const g=currentTrack.stageGaps.find(g=>i>=g.start-11&&i<=g.end+3);
 if(!g){const hazards=currentTrack.stageHazards.filter(o=>o.q.id-i>=-2&&o.q.id-i<12).sort((a,b)=>a.q.id-b.q.id);const o=hazards[0];if(o&&o.kind!=='gate')lane=-o.side*32;}

 if(q.split)lane=-q.riskSide*40;
 const x=q.x+lane*q.nx,y=q.y+lane*q.ny;
 const delta=normAngle(Math.atan2(y-car.y,x-car.x)-car.angle);
 const steer=clamp(delta*2.35,-1,1);
 let bend=0;for(let j=0;j<=10;j++)bend=Math.max(bend,Math.abs(S[Math.min(i+j,S.length-1)].curv));
 const target=clamp(265-170*bend,145,260);
 state.raceTime+=STEP;metrics=stepPhysics(STEP,{steer,gas:v<target,brake:v>target+21,hb:false,boost:false},false);
 peak=Math.max(peak,S[car.sampleIdx].z);lift=Math.max(lift,car.air);roads.add(car.surface);
}
console.log('continuous ascent',n,state.mode,state.raceTime.toFixed(2),car.sampleIdx,'hits',state.hits,'max altitude',Math.round(peak/6.2),'lift',lift.toFixed(1),roads);
assert.equal(state.mode,'finish');assert(lift>0);}

`,[844,390],{gpu:true});


run(target,`
init();selectTrack(CLIMB);const tr=currentTrack,S=tr.samples;startRace();state.mode='race';
for(const g of tr.stageGaps){
 const q=S[g.start];Object.assign(car,{x:q.x,y:q.y,angle:q.angle,vx:q.tx*40,vy:q.ty*40,sampleIdx:q.id,stageFlight:null,stageFall:0,air:0,vz:0});
 const t=state.raceTime,hits=state.hits;
 for(let k=0;k<120;k++){stepPhysics(STEP,{},false);if(car.sampleIdx<g.start-5)break;}
 assert(car.sampleIdx<g.start-5);assert.equal(state.raceTime,t+4);assert.equal(state.hits,hits+1);assert.equal(car.air,0);
 const a=S[g.start-3];Object.assign(car,{x:a.x,y:a.y,angle:a.angle,vx:a.tx*225,vy:a.ty*225,sampleIdx:a.id,stageLastJump:-1,stageFlight:null,stageFall:0,air:0,vz:0,jumpCd:0});
 const h=state.hits;let crossed=false;
 for(let k=0;k<120;k++){const a=S[Math.min(car.sampleIdx+6,S.length-1)];stepPhysics(STEP,{gas:true,steer:clamp(normAngle(Math.atan2(a.y-car.y,a.x-car.x)-car.angle)*2,-1,1)},false);if(car.sampleIdx>g.end+2&&!car.stageFlight){crossed=true;break;}}
 assert(crossed,'gap not crossed');assert.equal(state.hits,h);
}
const log=tr.stageHazards.find(o=>o.kind==='log'),q=log.q;
Object.assign(car,{x:(log.x+log.X)/2-q.tx*19,y:(log.y+log.Y)/2-q.ty*19,angle:q.angle,vx:q.tx*150,vy:q.ty*150,sampleIdx:q.id,air:0,vz:0});
state.hitCooldown=0;const h=state.hits;stageLogStep(STEP);assert(state.hits>h);
const crate=tr.props.find(o=>o.kind==='crate');hitObject(crate,crate.x,crate.y,160);assert(crate.down);assert(reliefGL(STEP));resetDamage();assert(!crate.down);
fx.camera='classic';renderWorld(STEP);drawMinimap();
console.log('3 ravines: fail/recovery +4 s, crossing, log collision, destructible crates, 2D and WebGL OK');
`,[390,844],{gpu:true});
run(target,`
init();selectTrack(CLIMB);const tr=currentTrack,S=tr.samples;startRace();state.mode='race';
assert.equal(models.length,8);assert(models[6].offroad&&models[7].offroad);
assert.equal(S.filter(q=>q.woodBridge).length,22);assert.equal(S.filter(q=>q.ford).length,20);assert(S.filter(q=>q.forest).length>30);assert.equal(tr.stageRolls.length,4);
function pose(q,v){Object.assign(car,{x:q.x,y:q.y,angle:q.angle,vx:q.tx*v,vy:q.ty*v,sampleIdx:q.id,stageFlight:null,stageFall:0,stageJump:null,stageLastJump:-1,air:0,vz:0,jumpCd:0,gear:'3'});state.hitCooldown=0;}
const q=S[35];function bump(){
 pose(S[34],220);car.surface='asphalt';let steps=0,peak=0;
 for(let k=0;k<150;k++){const a=S[Math.min(car.sampleIdx+1,S.length-1)];car.x+=a.tx*220*STEP;car.y+=a.ty*220*STEP;car.sampleIdx=findClosestSample(car.x,car.y,car.sampleIdx).idx;car.vx=a.tx*220;car.vy=a.ty*220;updateBody(STEP,{});
 if(car.stageFlight){steps++;peak=Math.max(peak,car.air);}else if(steps||car.sampleIdx>39)break;}
 return {steps,peak};
}
const {steps,peak}=bump();assert(steps>=32&&steps<=70&&peak>5&&peak<20);assert.equal(state.stageJumpCoins,5);
bump();assert.equal(state.stageJumpCoins,5,'reward cannot be repeated');
const roll=tr.stageRolls[0];pose(roll.q,180);state.raceTime=3;roll.startedAt=2;const rock=stageRockPose(roll,3);car.x=rock.x;car.y=rock.y;const hits=state.hits;stageRockStep();assert(roll.hit&&state.hits===hits+1);assert(!tr.broken.includes(roll));
assert(reliefGL(STEP));assert(gl3.world.data.every(Number.isFinite));
for(const id of [205,355,272]){pose(S[id],200);assert(reliefGL(STEP));assert(gl3.world.data.every(Number.isFinite));}
state.mode='title';pick=6;showModel();assert($('equip').disabled);for(let i=0;i<3;i++)sSet('speciale_stars_'+i,'7');starsCache=null;
showModel();assert(!$('equip').disabled);$('equip').onclick();assert.equal(profile.id,6);
pick=7;showModel();$('equip').onclick();assert.equal(profile.id,7);
changeAccount('test-user');assert.equal(profile.id,0);changeAccount('');assert.equal(profile.id,7);
console.log('Expedition 3: 2 bridges, 2 fords, forest, rolling collision, 8 vehicles, short bump '+(steps/60).toFixed(2)+' s, reward once, saved offroad car OK');
`,[390,844],{gpu:true});
run(target,`
init();prefs.weather='jour';
for(let n=CLIMB;n<TRACK_DEFS.length;n++){
 selectTrack(n);startRace();state.mode='race';const tr=currentTrack,S=tr.samples;
 assert(S.some(q=>q.mud)&&S.some(q=>q.split)&&S.some(q=>q.tunnel)&&S.some(q=>q.ford));
 for(const i of [89,205,229,316,355]){
  const q=S[i];Object.assign(car,{x:q.x,y:q.y,angle:q.angle,vx:q.tx*220,vy:q.ty*220,sampleIdx:i,air:0,vz:0});
  stageSuspension(STEP,q);assert(car.susp.every(Number.isFinite));
  assert(reliefGL(STEP));assert(gl3.world.data.every(Number.isFinite)&&gl3.cars.data.every(Number.isFinite));
 }
 console.log('expedition map',n,tr.def.name,Math.round(tr.totalLen/6.2),'m',Math.round(S.at(-1).z/6.2),'m climb');
}
selectTrack(CLIMB);startRace();state.mode='race';const tr=currentTrack,S=tr.samples;
function pose(q,v,lat=0){Object.assign(car,{x:q.x+q.nx*lat,y:q.y+q.ny*lat,angle:q.angle,vx:q.tx*v,vy:q.ty*v,sampleIdx:q.id,air:0,vz:0,stageStuck:0,waterCd:0,bridgeCd:0});}
const water=S[355];pose(water,120,33);const v=car.vx*water.nx+car.vy*water.ny;stageTerrainStep(STEP,water,120,33);assert(car.vx*water.nx+car.vy*water.ny>v);
pose(water,0,48);car.stageStuck=2;const before=state.raceTime;assert(stageTerrainStep(STEP,water,0,48));assert.equal(state.raceTime,before+4);
const bridge=S[205];pose(bridge,190,30);state.raceTime=10;stageTerrainStep(STEP,bridge,190,30);assert.equal(tr.stagePlanks.get(205).brokenAt,10);assert.notEqual(bridgeWave(bridge,0,20),bridgeWave(bridge,1,20));
const log=tr.stageLogs[0];pose(log.q,160);car.x=(log.x+log.X)/2-log.q.tx*12;car.y=(log.y+log.Y)/2-log.q.ty*12;const x=log.x,y=log.y;stageLogStep(STEP);assert(Math.hypot(x-log.x,y-log.y)>0);
pose(S[34],220);car.surface='asphalt';car.stageLastJump=-1;car.jumpCd=0;car.stageFlight=null;let highest=0,steps=0;
for(let k=0;k<150;k++){const a=S[Math.min(car.sampleIdx+1,S.length-1)];car.x+=a.tx*220*STEP;car.y+=a.ty*220*STEP;car.sampleIdx=findClosestSample(car.x,car.y,car.sampleIdx).idx;car.vx=a.tx*220;car.vy=a.ty*220;updateBody(STEP,{});if(car.stageFlight){steps++;highest=Math.max(highest,car.air);}else if(steps||car.sampleIdx>39)break;}assert(steps>=32&&steps<=70&&highest>5);
let maxPitch=0;stageCam=null;for(let j=29;j<=41;j++){pose(S[j],220);assert(reliefGL(STEP));const pitch=stageCam.pitch;pose(S[j+1],220);assert(reliefGL(STEP));maxPitch=Math.max(maxPitch,Math.abs(stageCam.pitch-pitch));}assert(maxPitch<.04);
resetDamage();assert.equal(tr.stagePlanks.get(205).brokenAt,Infinity);assert.equal(log.x,log.ox);
console.log('expedition 4: animated water/current/recovery, destructible moving bridge, movable log, independent travel, float '+(steps/60).toFixed(2)+' s, camera max pitch step '+maxPitch.toFixed(4));
`,[844,390],{gpu:true});

run(target,`
init();prefs.weather='jour';let failures=0,success=0;
function pose(q,v){Object.assign(car,{x:q.x,y:q.y,angle:q.angle,vx:q.tx*v,vy:q.ty*v,sampleIdx:q.id,stageFlight:null,stageJump:null,stageLastJump:-1,stageFall:0,jumpCd:0,air:0,vz:0,airPitch:0,gear:'3'});state.hitCooldown=0;}
for(let n=CLIMB;n<TRACK_DEFS.length;n++){
 selectTrack(n);startRace();state.mode='race';const S=currentTrack.samples;
 const heights=[],durations=[];
 function move(v){const a=S[Math.min(car.sampleIdx+1,S.length-1)];car.vx=a.tx*v;car.vy=a.ty*v;car.x+=car.vx*STEP;car.y+=car.vy*STEP;car.sampleIdx=findClosestSample(car.x,car.y,car.sampleIdx).idx;return updateBody(STEP,{});}
 for(const speed of [65,160,220,300]){
  pose(S[34],speed);let lift=0,steps=0;
  for(let k=0;k<200;k++){const prev=car.stageFlight?{z:car.stageFlight.z,vz:car.stageFlight.vz}:null;move(speed);
   if(car.stageFlight){steps++;lift=Math.max(lift,car.air);if(prev){assert(Math.abs(car.stageFlight.z-prev.z-prev.vz*STEP+.5*STAGE_GRAVITY*STEP*STEP)<1e-8);}}
   else if(steps||car.sampleIdx>39)break;}
  heights.push(lift);durations.push(steps/60);
 }
 assert.equal(heights[0],0);assert(heights[1]>0&&heights[2]>heights[1]&&heights[3]>heights[2]);assert(durations[3]>durations[2]&&durations[2]>durations[1]);
 console.log('speed/height',n,heights.map(v=>v.toFixed(2)),durations.map(v=>v.toFixed(2)));
 for(const g of currentTrack.stageGaps)for(const speed of [40,225]){
  pose(S[g.start-1],speed);let fell=false,landed=false,max=0;
  for(let k=0;k<240;k++){const fail=move(speed);if(car.stageFlight)max=Math.max(max,car.air);if(fail){fell=true;break;}if(car.sampleIdx>g.end+3&&!car.stageFlight){landed=true;break;}}
  if(speed===40){assert(fell&&!landed);failures++;}else{assert(landed&&!fell&&max>3);success++;}
 }
 for(const i of [0,S.length-1]){
  const q=S[i],sign=i===0?-1:1;pose(q,0);assert(reliefGL(STEP));assert(gl3.world.data.every(Number.isFinite));
  // Apron mesh has paved vertices extending beyond the start/finish.
  const a=gl3.world.data;let paved=0;
  for(let k=0;k<a.length;k+=11){const x=a[k]-q.x,y=a[k+1]-q.y,d=(x*q.tx+y*q.ty)*sign,l=x*q.nx+y*q.ny;if(d>STAGE_PAD-2&&d<STAGE_PAD+2&&Math.abs(l)<=currentTrack.def.roadWidth/2+1&&a[k+10]===1&&Math.abs(a[k+2]-(q.z+d*sign*q.grade+.2))<.1)paved++;}
  assert(paved>=2,'missing solid apron '+n+' '+i);
 }
}
for(const model of models)for(const pitch of [-.42,-.07,0,.07,.42])for(const steer of [-1,0,1])for(const side of [-1,1])for(const axle of [-model.l*.65,model.l*.64])for(const compression of [0,9]){
 const R=model.offroad?7.2:6.15,hub=side*(model.w-1.8),yaw=axle>0?steer*.23:0,n=20,pose={susp:[compression,compression,compression,compression],bodyHeave:compression?-2:1,bodyRoll:compression?.13:.04,airPitch:pitch,kick:compression?1.05:0};
 const travel=wheelDisplacement(model,pose,axle,side,hub,yaw,.64,n);
 for(let i=0;i<n;i++)for(const ax of [-2.12,2.12]){const a=.64+i*6.2831853/n,cs=Math.cos(a)*R,u=hub+ax*Math.cos(yaw)+cs*Math.sin(yaw),v=axle+cs*Math.cos(yaw)-ax*Math.sin(yaw),z=R+Math.sin(a)*R+travel;
 assert(z<=wheelEnvelope(model,v)[1]+chassisBounce(pose,u,v)-.24,'wheel exceeds arch '+[model.l,pitch,steer,side,axle,compression]);}
}
console.log('V5: all '+failures+' slow gaps fell, all '+success+' fast gaps landed, 10 solid aprons and 8 car wheel clearance validated');
`,[844,390],{gpu:true});
