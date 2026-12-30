const enc=new TextEncoder(),hex=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
const random=()=>hex(crypto.getRandomValues(new Uint8Array(32)));
const hash=async s=>hex(await crypto.subtle.digest('SHA-256',enc.encode(s)));
async function verifier(password,salt){
 const key=await crypto.subtle.importKey('raw',enc.encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(salt),iterations:100000},key,256));
}
function equal(a,b){let d=a.length^b.length;for(let i=0;i<Math.min(a.length,b.length);i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
const json=(body,status=200,extra={})=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...extra}});
const fail=(error,status)=>json({error},status);
const cookie=(token,max)=>'__Host-dz_session='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+max;
function cleanData(d){
 if(!d||typeof d!=='object'||Array.isArray(d))throw new Error('Données invalides');
 const out={};
 for(const [k,v] of Object.entries(d)){
  if(typeof v!=='string'||v.length>3000)throw new Error('Données invalides');
  if(k==='atelier'){
   const a=JSON.parse(v),allowed=['or','decal','wing','neon','violet'],colors=['blue','red','yellow','black','zikk'];
   if(!a||!Number.isSafeInteger(a.coins)||a.coins<0||a.coins>1e9)throw new Error('Solde invalide');
   out[k]=JSON.stringify({coins:a.coins,id:Number.isInteger(a.id)&&a.id>=0&&a.id<8?a.id:0,paint:colors.includes(a.paint)?a.paint:'blue',owned:allowed.filter(x=>a.owned?.includes?.(x)),mods:allowed.filter(x=>a.mods?.includes?.(x)&&a.owned?.includes?.(x))});
  }else if(/^speciale_(stars|best|bestmeta|best_drift)_(?:[0-9]|1[0-3])$/.test(k)){
   if(k.includes('bestmeta')){const a=JSON.parse(v);if(!a||!Number.isFinite(a.d)||!Number.isFinite(a.drift)||a.drift<0)throw new Error('Record invalide');out[k]=JSON.stringify({d:a.d,drift:a.drift});}
   else{const x=Number(v);if(!Number.isFinite(x)||x<0||x>1e9||(k.includes('stars')&&(!Number.isInteger(x)||x>7)))throw new Error('Record invalide');out[k]=String(x);}
  }
 }
 return out;
}
export async function account(req,env){
 const owner=req.headers.get('oai-authenticated-user-id'),db=env.DB;
 if(!owner)return fail('Connecte-toi au site privé.',401);
 if(!db)return fail('Base indisponible.',503);
 const url=new URL(req.url),path=url.pathname.split('/').pop(),now=Math.floor(Date.now()/1000);
 const prepare=(sql,...args)=>db.prepare(sql).bind(...args);
 const raw=req.headers.get('cookie')?.match(/(?:^|;\s*)__Host-dz_session=([a-f0-9]{64})(?:;|$)/)?.[1];
 const token=raw?await hash(raw):null;
 const session=token?await prepare('SELECT a.name,a.data,a.rev FROM dz_sessions s JOIN dz_accounts a ON a.owner=s.owner AND a.name=s.name WHERE s.token=? AND s.owner=? AND s.expires>?',token,owner,now).first():null;
 const view=a=>({name:a.name,data:JSON.parse(a.data),rev:a.rev});
 if(req.method==='GET'&&path==='session')return json(session?view(session):{name:null});
 if(req.method!=='POST'||req.headers.get('origin')!==url.origin||!req.headers.get('content-type')?.startsWith('application/json'))return fail('Requête refusée.',403);
 let body;try{const input=await req.text();if(input.length>40000)return fail('Données trop grandes.',413);body=JSON.parse(input);if(!body||typeof body!=='object')throw 0;}catch(_){return fail('Requête invalide.',400);}
 if(path==='register'||path==='login'){
  const name=body.name,password=body.password;
  if(typeof name!=='string'||!/^[a-z0-9_-]{3,24}$/.test(name)||typeof password!=='string'||password.length<8||password.length>128)return fail('Identifiants invalides.',400);
  const limit=await prepare('INSERT INTO dz_limits(owner,window_start,attempts) VALUES(?,?,1) ON CONFLICT(owner) DO UPDATE SET attempts=CASE WHEN window_start<? THEN 1 ELSE attempts+1 END,window_start=CASE WHEN window_start<? THEN excluded.window_start ELSE window_start END RETURNING attempts',owner,now,now-300,now-300).first();
  if(limit.attempts>12)return fail('Trop de tentatives. Réessaie dans cinq minutes.',429);
  let a=await prepare('SELECT * FROM dz_accounts WHERE owner=? AND name=?',owner,name).first();
  if(path==='register'){
   if(a)return fail('Pseudo indisponible.',409);
   let data;try{data=JSON.stringify(cleanData(body.data||{}));}catch(_){return fail('Progression invalide.',400);}
   const salt=random(),v=await verifier(password,salt);
   const result=await prepare('INSERT OR IGNORE INTO dz_accounts(owner,name,salt,verifier,data,rev) VALUES(?,?,?,?,?,0)',owner,name,salt,v,data).run();
   if(!result.meta.changes)return fail('Pseudo indisponible.',409);
   a={name,data,rev:0};
  }else{
   const v=await verifier(password,a?.salt||'invalid-salt');
   if(!a||!equal(v,a.verifier))return fail('Pseudo ou mot de passe incorrect.',401);
  }
  const fresh=random(),expires=30*86400;
  await prepare('DELETE FROM dz_sessions WHERE owner=? AND expires<=?',owner,now).run();
  if(token)await prepare('DELETE FROM dz_sessions WHERE token=? AND owner=?',token,owner).run();
  await prepare('INSERT INTO dz_sessions(token,owner,name,expires) VALUES(?,?,?,?)',await hash(fresh),owner,name,now+expires).run();
  return json(view(a),200,{'Set-Cookie':cookie(fresh,expires)});
 }
 if(path==='logout'){
  if(token)await prepare('DELETE FROM dz_sessions WHERE token=? AND owner=?',token,owner).run();
  return json({ok:true},200,{'Set-Cookie':cookie('',0)});
 }
 if(!session)return fail('Session expirée.',401);
 if(path==='save'){
  if(!Number.isSafeInteger(body.rev)||body.rev<0)return fail('Version invalide.',400);
  let data;try{data=JSON.stringify(cleanData(body.data));}catch(_){return fail('Progression invalide.',400);}
  const result=await prepare('UPDATE dz_accounts SET data=?,rev=rev+1 WHERE owner=? AND name=? AND rev=?',data,owner,session.name,body.rev).run();
  if(!result.meta.changes)return fail('Deux progressions différentes.',409);
  return json({rev:body.rev+1});
 }
 return fail('Route inconnue.',404);
}
