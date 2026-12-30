const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(__dirname+'/reward.js','utf8');
function sandbox(channel){
 const elements=new Map(),timers=new Map(),profile={coins:10};
 let sequence=0,callback=null,saveCount=0,events=[],google=null;
 const sdk={ad:{requestAd(type,cb){assert.equal(type,'rewarded');callback=cb;}},game:{gameplayStart(){events.push('start')},gameplayStop(){events.push('stop')}}};
 const state={mode:'finish',paused:false};
 const ctx={state,profile,document:{hidden:false},window:{},sdk,clearInputs(){},applyMasterVolume(){},saveGarage(){saveCount++},lastTs:1,accumulator:1,setTimeout(fn){const id=++sequence;timers.set(id,fn);return id;},clearTimeout(id){timers.delete(id)},$:(id)=>{if(!elements.has(id))elements.set(id,{textContent:'',disabled:false,classList:{add(){},remove(){}}});return elements.get(id);},assert};
 vm.createContext(ctx);vm.runInContext(source.replace('__DZ_CHANNEL__',channel),ctx);
 const run=code=>vm.runInContext(code,ctx);
 return {ctx,run,get callback(){return callback},get saveCount(){return saveCount},events,profile,timers};
}
const web=sandbox('web');web.run('prepareReward(60);requestReward();assert.equal($("rewardAd").disabled,true)');assert.equal(web.profile.coins,10);
web.ctx.window.adBreak=()=>assert.fail('provider without approval');web.run('prepareReward(60);requestReward()');assert.equal(web.profile.coins,10);
let google;web.ctx.window.adBreak=cb=>google=cb;web.ctx.window.DZGoogleAdsAllowed=()=>true;
web.run('prepareReward(60);requestReward()');google.beforeReward(()=>{google.beforeAd();google.adViewed();google.adBreakDone();});web.run('$("rewardAccept").onclick()');assert.equal(web.profile.coins,70);google.adBreakDone();assert.equal(web.profile.coins,70);assert.equal(web.saveCount,1);
const cg=sandbox('crazygames');cg.run('rewardSdk=sdk;prepareReward(500);state.mode="race";sdkGameplay();requestReward()');assert.equal(cg.callback,null);assert.deepEqual(cg.events,['start']);
cg.run('state.mode="finish";sdkGameplay();requestReward();requestReward()');assert.deepEqual(cg.events,['start','stop']);assert.equal(cg.run('rewardBusy'),true);cg.callback.adStarted();cg.callback.adFinished();cg.callback.adFinished();assert.equal(cg.profile.coins,110);assert.equal(cg.saveCount,1);assert.equal(cg.run('rewardBusy'),false);assert.equal(cg.run('$("btnHome").disabled'),false);
cg.run('prepareReward(40);requestReward()');cg.callback.adError();assert.equal(cg.profile.coins,110);assert.equal(cg.run('rewardBusy'),false);
cg.run('prepareReward(40);requestReward()');cg.callback.adFinished();assert.equal(cg.profile.coins,110); // no started callback
cg.run('prepareReward(40);requestReward()');const old=cg.callback;[...cg.timers.values()][0]();old.adStarted();old.adFinished();assert.equal(cg.profile.coins,110);assert.equal(cg.run('rewardBusy'),false);
console.log('PASS: offline/unconfigured, consent gate, Google completion, CrazyGames lifecycle, no ad during race, cap, duplicate, error, timeout, non-started and restored controls');
