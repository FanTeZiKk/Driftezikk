import {readFileSync,writeFileSync,mkdirSync,rmSync,copyFileSync} from 'node:fs';
const assets=Object.fromEntries(['index.html','sw.js','manifest.webmanifest','icon.svg'].map(f=>['/'+f,readFileSync(f,'utf8')]));
const account=readFileSync('server/account.mjs','utf8');
rmSync('dist',{recursive:true,force:true});mkdirSync('dist/server',{recursive:true});mkdirSync('dist/.openai',{recursive:true});
copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
writeFileSync('dist/server/index.js',account+'\nconst assets='+JSON.stringify(assets)+';\n'+`
export default {async fetch(req,env){const u=new URL(req.url);
 if(u.pathname.startsWith('/api/account/')){try{return await account(req,env)}catch(e){console.error('Account service unavailable',e?.name);return json({error:'Service indisponible.'},503);}}
 const path=u.pathname==='/'?'/index.html':u.pathname;
 if(!Object.hasOwn(assets,path))return new Response('Not found',{status:404});
 const mime=path.endsWith('.html')?'text/html; charset=utf-8':path.endsWith('.js')?'application/javascript':path.endsWith('.svg')?'image/svg+xml':'application/manifest+json';
 return new Response(assets[path],{headers:{'Content-Type':mime,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
}};
`);
