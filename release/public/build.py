"""Generate isolated public and CrazyGames editions; no physics or rendering changes."""
from pathlib import Path
import argparse, re, json, shutil
p=argparse.ArgumentParser()
p.add_argument('--root',type=Path,default=Path('.'))
p.add_argument('--output',type=Path,required=True)
p.add_argument('--channel',choices=['web','crazygames'],default='web')
a=p.parse_args()
here=Path(__file__).resolve().parent
src=(a.root/'index.html').read_text()
def repl(old,new):
 global src
 assert src.count(old)==1, (old[:120],src.count(old))
 src=src.replace(old,new,1)
repl('<title>DRIFTEZIKK, le rallye de Louis</title>','<title>DRIFTEZIKK — Rallye &amp; Expéditions</title>\n<meta name="description" content="Pilote, dérape et explore 14 parcours dans DRIFTEZIKK, un jeu de rallye arcade gratuit.">')
src=re.sub(r'<meta name="driftezikk-version" content="[^"]+">','<meta name="driftezikk-version" content="2026-12-30-public-v1">',src)
repl('LE RALLYE DE LOUIS • ÉDITION EXPÉDITION','DRIFTEZIKK • BÊTA PUBLIQUE')
repl('id="openAccountBtn" type="button">Compte','id="openAccountBtn" type="button">Sauvegarde')
start=src.index('<div id="accountModal"');end=src.index('<!-- MODALE GARAGE -->',start)
src=src[:start]+'''<div id="accountModal" class="modal-backdrop hidden"><div class="modal-card panel account-modal"><div class="modal-head"><div class="modal-title">Sauvegarde locale</div><button class="btn btn-sm" id="closeAccountBtn">Fermer</button></div><p id="accountStatus">Les pièces, les records et les véhicules sont sauvegardés sur cet appareil. En effaçant les données du navigateur, tu perdras ta progression. La synchronisation publique n'est pas encore disponible.</p>'''+ ('<p><a class="dz-info-link" href="./infos.html">Confidentialité et installation</a></p>' if a.channel=='web' else '')+'</div></div>\n'+src[end:]
# The private account code isn't shipped. Replace it with identical guest storage.
start=src.index('  // La progression locale reste indépendante');end=src.index('  const sJSON =',start)
# sGet/sSet remain compatible with the guest save format.
src=src[:start]+'''  const localRead=k=>{try{return localStorage.getItem(k)}catch(_){return null}};
  const localWrite=(k,v)=>{try{localStorage.setItem(k,v);return true}catch(_){return false}};
  const sGet=k=>localRead('beta25:'+k)??localRead(k);
  let storageWarning=false,accountBusy=false;
  const sSet=(k,v)=>{const key='beta25:'+k,val=String(v);if(localRead(key)===val)return true;if(!localWrite(key,val)){storageWarning=true;return false;}return true;};
  function setupAccount(){
    $('openAccountBtn').onclick=()=>$('accountModal').classList.remove('hidden');
    $('closeAccountBtn').onclick=()=>$('accountModal').classList.add('hidden');
  }
'''+src[end:]
repl('PC : ZQSD / Flèches • Espace = FAM • Shift = BOOST • R = Restart • P/Esc = Pause • M = Son • Entrée = Jouer','PC : ZQSD / Flèches · Espace = frein à main · Shift = boost · P = pause'+(' · <a class="dz-info-link" href="./infos.html">À propos / Installer</a>' if a.channel=='web' else ''))
repl('</style>','.dz-info-link{color:#ffcb6b;text-decoration:underline;text-underline-offset:3px}.dz-ad-row{display:flex;flex-direction:column;align-items:center;gap:4px;padding:5px 0}.dz-ad-row button{min-height:36px;font-size:.82rem}.dz-ad-row button:disabled{opacity:.55}.dz-ad-row small{color:#cbd5e1;font-size:.75rem;text-align:center}.dz-ad-row .tools{justify-content:center}\n</style>')
repl('<div class="tools"><strong id="reward"></strong><button id="watch">▶ Replay</button></div>', '<div class="tools"><strong id="reward"></strong><button id="watch">▶ Replay</button></div><div class="dz-ad-row"><button class="btn btn-sm" id="rewardAd" type="button" disabled>Vidéo facultative</button><small id="rewardAdStatus" role="status"></small><div class="tools hidden" id="rewardConfirm"><button id="rewardAccept">Regarder</button><button id="rewardDecline">Non merci</button></div></div>')
repl('  function startRace() {',(here/'reward.js').read_text().replace('__DZ_CHANNEL__',a.channel)+'\n  function startRace() {\n    if(rewardBusy)return;')
repl("    profile.coins+=earned;saveGarage();","    profile.coins+=earned;saveGarage();prepareReward(earned);")
repl("  function showUI(mode) {","  function showUI(mode) {\n    sdkGameplay();")
repl("    state.paused = p;","    state.paused = p;sdkGameplay();")
repl("prefs.soundOn&&!state.paused?.76:0","prefs.soundOn&&!state.paused&&!rewardBusy?.76:0")
repl("    if(state.paused){requestAnimationFrame(loop);return;}","    if(state.paused||rewardBusy){requestAnimationFrame(loop);return;}")
repl("    if(state.mode==='film'){if(e.key==='Escape')exitFilm();return;}","    if(rewardBusy)return;\n    if(state.mode==='film'){if(e.key==='Escape')exitFilm();return;}")
repl("    setupAccount();","    setupAccount();setupReward();")
repl("  function watchRun(){","  function watchRun(){\n    if(rewardBusy)return;")
repl("else if (document.hidden) setPause(true); else showAudioStatus(); });","else if (document.hidden) setPause(true); else showAudioStatus();sdkGameplay(); });")
if a.channel=='crazygames':
 repl('<link rel="manifest" href="./manifest.webmanifest">','<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>')
 repl("if('serviceWorker' in navigator&&typeof location!=='undefined'&&location.protocol==='https:'){","if(false){")
 repl('Pour installer sur iPhone, ouvre dans Safari puis Partager → Sur l’écran d’accueil.','Jouable au clavier ou à l’écran tactile.')
if a.channel=="crazygames":
 from localize_en import localize
 src=localize(src)
a.output.mkdir(parents=True,exist_ok=True)
(a.output/'index.html').write_text(src)
shutil.copyfile(a.root/'icon.svg',a.output/'icon.svg')
if a.channel=='web':
 m=json.loads((a.root/'manifest.webmanifest').read_text());m.update(name='DRIFTEZIKK — Rallye & Expéditions',short_name='DRIFTEZIKK')
 (a.output/'manifest.webmanifest').write_text(json.dumps(m,ensure_ascii=False))
 sw=(a.root/'sw.js').read_text().replace("expedition-5","public-v1").replace("'icon.svg'","'icon.svg','infos.html'")
 (a.output/'sw.js').write_text(sw)
 shutil.copyfile(here/'infos.html',a.output/'infos.html')
