// Optional, unranked community server. Run one instance behind HTTPS.
import http from 'node:http';
import fs from 'node:fs';
import {randomUUID} from 'node:crypto';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
const db=process.env.DZ_DB||'./runs.json';
const runs=fs.existsSync(db)?JSON.parse(fs.readFileSync(db,'utf8')):{};
const cars=new Map(),limits=new Map();
const files={'/':'index.html','/index.html':'index.html','/icon.svg':'icon.svg','/sw.js':'sw.js','/manifest.webmanifest':'manifest.webmanifest'};
setInterval(()=>{
 const now=Date.now();
 for(const [id,p] of cars)if(now-p.t>3000)cars.delete(id);
 for(const [ip,p] of limits)if(now-p.t>60000)limits.delete(ip);
},1500).unref();
const num=(v,n)=>Number.isFinite(v)&&Math.abs(v)<n;
const frame=f=>Array.isArray(f)&&f.length===4&&num(f[0],3600)&&num(f[1],50000)&&num(f[2],50000)&&num(f[3],5000);
http.createServer(async(req,res)=>{
 res.setHeader('X-Content-Type-Options','nosniff');
 res.setHeader('Cache-Control','no-store');
 const send=(status,o)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(o))};
 try{
  const path=req.url.split('?')[0];
  if(req.method==='GET'&&Object.hasOwn(files,path)&&fs.existsSync(files[path])){
    const file=files[path];res.setHeader('Content-Type',file.endsWith('.html')?'text/html; charset=utf-8':file.endsWith('.svg')?'image/svg+xml':file.endsWith('.js')?'text/javascript':'application/manifest+json');
    fs.createReadStream(file).pipe(res);return;
  }
  if(path!=='/api/dz'||req.method!=='POST'||req.headers['content-type']!=='application/json')return send(404,{});
  if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)return send(403,{});
  const ip=req.socket.remoteAddress,now=Date.now();
  let q=limits.get(ip);
  if(!q||now-q.t>10000){q={t:now,n:0,w:0};limits.set(ip,q)}
  if(++q.n>480)return send(429,{});
  let bytes=0,parts=[];
  for await(const part of req){if((bytes+=part.length)>320000)return send(413,{});parts.push(part)}
  const {op,id,pose,track,frames}=JSON.parse(Buffer.concat(parts).toString());
  if(!Number.isInteger(track)||track<0||track>13)return send(400,{});
  const list=runs[track]||[];
  if(op==='join')return send(200,{id:randomUUID(),times:list.map(x=>x.t),ghost:list[0]?.g||[]});
  if(op==='live'&&typeof id==='string'&&/^[a-f0-9-]{36}$/.test(id)&&frame(pose)){
    if(cars.size>=32&&!cars.has(id))return send(429,{});
    cars.set(id,{pose,t:now,track});
    return send(200,{cars:[...cars].filter(([key,v])=>key!==id&&v.track===track&&now-v.t<1700).slice(0,7).map(([key,v])=>[key,v.pose])});
  }
  if(op==='finish'&&++q.w<=2&&Array.isArray(frames)&&frames.length>=30&&frames.length<=4800&&frames.every((f,k)=>frame(f)&&(k?f[0]>frames[k-1][0]:f[0]===0))){
    const t=frames.at(-1)[0];if(t<8||t>600)return send(400,{});
    const next=[...list,{t,g:frames}].sort((a,b)=>a.t-b.t).slice(0,5);
    const data={...runs,[track]:next};fs.writeFileSync(db+'.tmp',JSON.stringify(data));fs.renameSync(db+'.tmp',db);runs[track]=next;
    return send(200,{times:next.map(x=>x.t)});
  }
  send(400,{});
 }catch{send(400,{})}
}).listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1');
