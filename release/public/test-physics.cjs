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
const target=process.argv[2];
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
