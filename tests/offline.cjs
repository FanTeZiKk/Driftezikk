const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const root='https://example.test/Driftezikk/cimes/', files=new Map(), listeners={};
const cache={addAll:async list=>{for(const r of list)files.set(r.url,fs.readFileSync(__dirname+'/../'+r.url.slice(root.length),'utf8'))},match:k=>files.get(k)};
const env={URL,Request,self:{registration:{scope:root},clients:{claim(){}},skipWaiting(){},addEventListener:(k,fn)=>listeners[k]=fn},caches:{open:()=>cache,keys:()=>['other-project'],delete:()=>assert.fail()},fetch(){throw Error('offline')}};
vm.runInNewContext(fs.readFileSync(__dirname+'/../sw.js','utf8'),env);
(async()=>{
for(const e of ['install','activate'])await new Promise(resolve=>listeners[e]({waitUntil:resolve}));
for(const f of ['','index.html?beta=1','icon.svg','manifest.webmanifest']){
 const r=await new Promise(resolve=>listeners.fetch({request:new Request(root+f),respondWith:resolve}));
 assert(r.includes(f==='icon.svg'?'<svg':f==='manifest.webmanifest'?'standalone':'DRIFTEZIKK'));
}
listeners.fetch({request:new Request(root+'../index.html'),respondWith:()=>assert.fail()});
console.log('offline simulation OK, main outside scope');
})();
