import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {account} from '../server/account.mjs';
const sqlite=new DatabaseSync(':memory:');sqlite.exec(readFileSync(new URL('../drizzle/0000_accounts.sql',import.meta.url),'utf8'));
const env={DB:{prepare(sql){return {bind(...args){const s=sqlite.prepare(sql);return {first:async()=>s.get(...args),run:async()=>({meta:s.run(...args)})}}}}}};
const site='https://game.example',data={atelier:JSON.stringify({coins:50,id:0,owned:[],mods:[],paint:'blue'})};
async function call(path,body,cookie='',owner='owner',origin=site){
 const req=new Request(site+'/api/account/'+path,{method:body===undefined?'GET':'POST',headers:{'oai-authenticated-user-id':owner,origin,'content-type':'application/json',cookie},body:body===undefined?undefined:JSON.stringify(body)});
 const r=await account(req,env);return {status:r.status,body:await r.json(),cookie:r.headers.get('set-cookie')?.split(';')[0],header:r.headers.get('set-cookie')};
}
let r=await call('register',{name:'louis',password:'test-password',data});assert.equal(r.status,200);assert(r.header.includes('HttpOnly'));const c=r.cookie;
assert.equal((await call('session',undefined,c)).body.name,'louis');
assert.equal((await call('session',undefined,c,'other')).body.name,null);
assert.equal((await call('login',{name:'louis',password:'incorrect'})).status,401);
assert.equal((await call('save',{rev:0,data},c,'owner','https://foreign.example')).status,403);
data.speciale_stars_13='7';data.speciale_best_10='62.5';
data.atelier=JSON.stringify({...JSON.parse(data.atelier),coins:75,id:7});
assert.equal((await call('save',{rev:0,data},c)).body.rev,1);
assert.equal((await call('save',{rev:0,data},c)).status,409);
r=await call('login',{name:'louis',password:'test-password'});assert.equal(r.status,200);assert.equal(JSON.parse(r.body.data.atelier).coins,75);assert.equal(JSON.parse(r.body.data.atelier).id,7);assert.equal(r.body.data.speciale_stars_13,'7');assert.equal(r.body.data.speciale_best_10,'62.5');
assert.equal((await call('logout',{},r.cookie)).status,200);assert.equal((await call('session',undefined,r.cookie)).body.name,null);
assert.notEqual(sqlite.prepare('SELECT verifier FROM dz_accounts').get().verifier,'test-password');
for(let i=0;i<15;i++)r=await call('login',{name:'louis',password:'incorrect'});assert.equal(r.status,429);
console.log('Account create/login, encrypted verifier, device sync, conflict, logout, CSRF, isolation and rate limit OK');
