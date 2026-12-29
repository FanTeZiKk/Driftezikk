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
  getParameter:()=>24,createShader:type=>({type}),shaderSource:(s,source)=>s.source=source,compileShader:noop,getShaderParameter:()=>true,deleteShader:noop,createProgram:()=>({shaders:[],uniforms:{},attrs:{}}),attachShader:(p,s)=>p.shaders.push(s.source),linkProgram:noop,getProgramParameter:()=>true,getUniformLocation:(p,n)=>({p,n}),getAttribLocation:(p,n)=>p.attrs[n]??(p.attrs[n]=Object.keys(p.attrs).length),createBuffer:()=>({}),bindBuffer:(target,b)=>currentBuffer=b,bufferData:(target,a)=>currentBuffer.data=a,
  viewport:noop,useProgram:p=>currentProgram=p,enable:t=>{if(t===2929)depth=true;if(t===3042)blending=true},disable:t=>{if(t===2929)depth=false;if(t===3042)blending=false},depthFunc:noop,depthMask:v=>depthWrite=v,blendFunc:noop,clearColor:(...v)=>clear=v,clear:()=>{draws.length=0;},enableVertexAttribArray:noop,disableVertexAttribArray:noop,vertexAttribPointer:noop,
  drawArrays:(mode,start,n)=>{assert(currentBuffer.data.length>=n*2);if(options.capture)draws.push({shaders:currentProgram.shaders,uniforms:JSON.parse(JSON.stringify(currentProgram.uniforms)),attrs:currentProgram.attrs,n,depth,depthWrite,blending,clear,data:Buffer.from(currentBuffer.data.buffer).toString('base64')});},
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
init();
for(let i=0;i<8;i++){state.trackIdx=i;buildTrack(i);for(const w of WEATHER_LIST.slice(0,6)){
 prefs.weather=w;state.gameType='chrono';startRace();state.mode='race';
 for(let j=0;j<320;j++){keyState.gas=j<240;keyState.brake=j>=260;keyState.left=j>=50&&j<100;touchState.right=j>=80&&j<110;keyState.right=j>=130&&j<190;keyState.hb=j>=75&&j<90;keyState.boost=j>=190&&j<220;if(j===185)state.boost=.8;simulate(STEP);}
 report([car.x,car.y,car.angle,car.vx,car.vy,car.rpmVal,car.gear,state.totalDriftScore,state.boost,state.hits]);
}}
`;
const target=process.argv[2]||__dirname+'/index.html';if(process.argv[3]){run(process.argv[3],compare);const before=results;results=[];run(target,compare);assert.deepEqual(results,before);console.log('48 trajectories identical to WebGL V1');}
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
for(let i=0;i<8;i++){state.trackIdx=i;buildTrack(i);resetCarOnStart();cameraYaw=car.angle;for(const w of WEATHER_LIST.slice(0,6)){prefs.weather=w;assert(reliefGL(1/60));assert(gl3.worldN>1000);assert(gl3.worldN<500000);assert(gl3.cv.style.display==='block');}}
console.log('8 tracks x 6 climates render; WebGL calls, finite mesh and vertex counts');
for(let i=0;i<6;i++){const m=mesh3();car3(m,models[i],LIVERIES.blue,{x:0,y:0,angle:0},1.2,.7,false,{});assert(m.a.every(Number.isFinite));assert(m.a.length>2000)}
console.log('six vehicle meshes finite');
`;
run(target,scenes,[844,390],{gpu:true});
if(process.env.DZ_CAPTURE){
 const capture=`
 init();state.trackIdx=1;buildTrack(1);startRace();state.mode='race';prefs.weather='nuit';prefs.quality='ultra';
 let s=currentTrack.samples[Math.floor(currentTrack.samples.length*.24)];car.x=s.x;car.y=s.y;car.angle=s.angle+.38;car.sampleIdx=Math.floor(currentTrack.samples.length*.24);cameraYaw=s.angle;car.vx=120*Math.cos(s.angle);car.vy=120*Math.sin(s.angle);assert(reliefGL(1/60));saveCapture('webgl-v2/night-draws.json');
 prefs.weather='jour';assert(reliefGL(1/60));saveCapture('webgl-v2/day-draws.json');
 `;
 run(target,capture,[960,540],{gpu:true,capture:true});
}
