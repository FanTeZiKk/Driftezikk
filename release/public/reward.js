// Rewarded placement: only after finish; reward once, after completion.
const RELEASE_CHANNEL='__DZ_CHANNEL__';
let rewardOffer=0,rewardBusy=false,rewardClaimed=false,rewardSdk=null,rewardPlaying=false;
const rewardButtons=['watch','btnReplay','btnNextTrack','btnHome','copyCodeBtn'];
function updateRewardOffer(message){
  const button=$('rewardAd'),status=$('rewardAdStatus');
  button.disabled=rewardBusy||rewardClaimed||rewardOffer<1||!rewardProvider();
  button.textContent=rewardClaimed?'Bonus récupéré':'Vidéo facultative · +'+rewardOffer+' 🪙';
  status.textContent=message||(button.disabled&&!rewardClaimed&&!rewardBusy?'Aucune publicité disponible actuellement.':'');
}
function rewardProvider(){
  if(RELEASE_CHANNEL==='crazygames')return rewardSdk&&rewardSdk.ad?{kind:'crazy',sdk:rewardSdk}:null;
  // No Google code or network request until approved publisher + real CMP
  // have been configured. A real integration sets this function after consent.
  if(typeof window.DZGoogleAdsAllowed==='function'&&window.DZGoogleAdsAllowed()===true&&typeof window.adBreak==='function')return {kind:'google'};
  return null;
}
function sdkGameplay(){
  if(!rewardSdk)return;
  const playing=state.mode==='race'&&!state.paused&&!document.hidden&&!rewardBusy;
  if(playing===rewardPlaying)return;
  rewardPlaying=playing;
  try{rewardSdk.game[playing?'gameplayStart':'gameplayStop']();}catch(_){}
}
function prepareReward(earned){
  rewardOffer=Math.min(100,Math.max(0,Math.floor(earned)));
  rewardClaimed=false;updateRewardOffer();
}
function requestReward(){
  if(state.mode!=='finish'||rewardBusy||rewardClaimed||rewardOffer<1)return;
  const provider=rewardProvider();if(!provider){updateRewardOffer();return;}
  rewardBusy=true;clearInputs();sdkGameplay();applyMasterVolume();
  const offer=rewardOffer,prior=Object.fromEntries(rewardButtons.map(id=>[id,$(id).disabled]));
  for(const id of rewardButtons)$(id).disabled=true;
  updateRewardOffer('Chargement de la vidéo…');
  let done=false,started=false,timer,googleViewed=false;
  const finish=(ok,message)=>{
    if(done)return;done=true;clearTimeout(timer);rewardBusy=false;lastTs=0;accumulator=0;
    for(const id of rewardButtons)$(id).disabled=prior[id];
    $('rewardConfirm').classList.add('hidden');
    if(ok&&started&&state.mode==='finish'&&!rewardClaimed){
      rewardClaimed=true;profile.coins+=offer;saveGarage();
      $('reward').textContent+=' · Bonus +'+offer+' 🪙';
      message='Bonus ajouté à ton garage !';
    }
    applyMasterVolume();sdkGameplay();updateRewardOffer(message||'Vidéo indisponible ou interrompue. Tes gains restent acquis.');
  };
  const start=()=>{if(done)return;started=true;clearTimeout(timer);timer=setTimeout(()=>finish(false),180000);updateRewardOffer('Vidéo en cours…');};
  timer=setTimeout(()=>finish(false),20000);
  try{
    if(provider.kind==='crazy'){
      const req=provider.sdk.ad.requestAd('rewarded',{adStarted:start,adFinished:()=>finish(true),adError:()=>finish(false)});
      if(req&&typeof req.catch==='function')req.catch(()=>finish(false));
    }else{
      window.adBreak({type:'reward',name:'finish_bonus',beforeAd:start,afterAd:()=>{},beforeReward:showAd=>{
        if(done)return;
        $('rewardConfirm').classList.remove('hidden');
        $('rewardAccept').onclick=()=>{if(done)return;$('rewardConfirm').classList.add('hidden');try{showAd();}catch(_){finish(false);}};
        $('rewardDecline').onclick=()=>finish(false,'Vidéo refusée. Tes gains restent acquis.');
        updateRewardOffer('Confirme pour regarder la vidéo et gagner '+offer+' 🪙.');
      },adViewed:()=>{googleViewed=true;},adDismissed:()=>finish(false),adBreakDone:()=>finish(googleViewed)});
    }
  }catch(_){finish(false);}
}
function setupReward(){
  $('rewardAd').onclick=requestReward;
  if(RELEASE_CHANNEL!=='crazygames')return;
  // Portal SDK exclusively in the CrazyGames distribution.
  const sdk=window.CrazyGames?.SDK;
  if(!sdk)return;
  Promise.resolve().then(()=>sdk.init()).then(()=>{
    rewardSdk=sdk;sdkGameplay();
    if(state.mode==='finish')updateRewardOffer();
  }).catch(()=>{});
}
