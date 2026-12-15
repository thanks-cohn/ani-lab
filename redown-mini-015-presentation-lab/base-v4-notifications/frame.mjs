import {renderMiniSuccess} from './mini-success.mjs';
import {mountCloudy} from './loading-visuals/cloudy.mjs';
import {notifications} from './catalog.mjs';
import {createAttentionPresentation} from './attention-notification.mjs';
import {renderFirstCloud} from './first-cloud-notification.mjs';
import {createOhCloudPresentation} from './oh-cloud-notification.mjs';
import {createProviderHelloPresentation} from './provider-hello-notification.mjs';
import {createWelcomeHomePresentation} from './welcome-home-notification.mjs';
import {renderWelcome} from './welcome-notification.mjs';
import {renderStorageFull} from './storage-full-notification.mjs';
import {renderSavePreview} from './save-preview.mjs';
const params=new URLSearchParams(location.search),d=notifications.find(n=>n.id===params.get('event'));
const status=document.getElementById('lab-state'),action=document.getElementById('action-feedback'),footer=document.getElementById('footer-notice'),at=document.getElementById('action-feedback-text'),ft=document.getElementById('footer-notice-text');
const err=()=>{status.textContent='Historical renderer or artwork unavailable. See source reference.';};
const dismiss=()=>{action.hidden=footer.hidden=true;status.textContent='Dismissed. Replay in workshop.';};
footer.querySelector('button').onclick=dismiss;
const replace=params.get('asset');
const editing=params.has('edit');
function substitute(){
 const requested=replace&&/^redown-cluddy-outline-lab\/(originals|outlines)\/[^/]+\.(png|webp|jpe?g)$/i.test(replace);
 const url=requested?new URL('../../'+replace.split('/').map(encodeURIComponent).join('/'),location.href).href:null;
 const roots=[document,...Array.from(document.querySelectorAll('*')).map(x=>x.shadowRoot).filter(Boolean)];
 const basename=s=>{try{return decodeURIComponent(new URL(s,location.href).pathname.split('/').pop())}catch{return ''}};
 let found=0;
 for(const root of roots)for(const img of root.querySelectorAll('img,svg image')){
 const current=img.getAttribute('src')||img.getAttribute('href')||img.getAttributeNS('http://www.w3.org/1999/xlink','href')||'';
 if(!d.asset||basename(current)!==d.asset)continue;
 img.setAttribute('data-lab-mascot','');found++;
 if(!url)continue;
 if(img.localName==='image'){img.setAttribute('href',url);if(img.hasAttributeNS('http://www.w3.org/1999/xlink','href'))img.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href',url);}
 else{img.src=url;img.classList.add('is-loaded');}
 }
 if(!found&&url){
 let surface=null;
 for(const r of roots.slice(1)){surface=r.querySelector('.notice,.screen')||[...r.children].find(x=>!['style','link'].includes(x.localName));if(surface)break}
 surface??=Array.from(document.querySelectorAll('.notice,#true-remote-welcome,[data-notification-sample],#action-feedback,#footer-notice')).find(x=>!x.hidden&&x.getBoundingClientRect().width>1);
 if(surface&&surface.namespaceURI==='http://www.w3.org/1999/xhtml'){const img=document.createElement('img');img.dataset.labMascot='';img.alt='Cluddy artwork';img.src=url;img.style.cssText='display:block;position:absolute;left:10px;top:10px;width:80px;height:80px;object-fit:contain;z-index:2;';surface.append(img);found++;}
 }
 if(!found&&url)status.textContent='Candidate artwork could not be placed in this renderer.';
}
async function show(){if(!d)throw Error('Unknown historical notification');let painted=true;switch(d.family){
case 'mini-success':renderMiniSuccess({provider:d.provider,editing,onDismiss:()=>{status.textContent='Dismissed. Replay in workshop.';}});break;
case 'plain':{const surface=d.footer?footer:action,text=d.footer?ft:at;surface.hidden=false;text.textContent=d.message;surface.classList.toggle('notice-error',!!d.error);surface.classList.toggle('explorer-mini-toast',!!d.explorer);break;}
case 'loader':{const visual=mountCloudy(document.body,{floating:true,immediate:true,label:'Preparing Worker',announce:true});visual.element.dataset.preparing='';visual.setReducedMotion(editing);visual.setPaused(false);break;}
case 'welcome':renderWelcome({preview:true,onFailure:err});break;
case 'storage':renderStorageFull({preview:true});break;
case 'success':painted=!!renderSavePreview({provider:d.provider,size:'large',position:'center',style:d.style});break;
case 'first':painted=!!renderFirstCloud({provider:d.provider,preview:true,onFailure:err});break;
case 'home':footer.hidden=false;painted=createWelcomeHomePresentation(document).paint(footer,ft,'Welcome Home!',err);break;
case 'hello':footer.hidden=false;painted=createProviderHelloPresentation(document).paint(footer,ft,d.provider,err);break;
case 'reconnect':footer.hidden=false;painted=createOhCloudPresentation(document).paint(footer,ft,()=>{status.textContent='Reconnect clicked — simulation only.';},{provider:d.provider,sad:!!d.sad,onFailure:err});break;
case 'attention':case 'still-open':case 'capture':{const presenter=createAttentionPresentation(document);const still=d.family==='still-open',capture=d.family==='capture';const surface=still?footer:action,text=still?ft:at;surface.hidden=false;const notice=capture?{capture:true,text:d.provider==='local'?'Saving screenshot to Local…':'Screenshot captured. Uploading to 1 folder…',preview:true}:{authorization:{provider:d.provider,code:still?'AUTH_CONNECTING':'AUTH_CANCELLED'},text:still?'Chrome still owns the previous sign-in window. Close the previous sign-in window, then press Connect again.':'Authorization was cancelled or declined. Approve this provider, then retry the save.',preview:true};painted=false;for(let attempt=0;attempt<50&&!painted;attempt++){painted=presenter.paint(surface,text,notice,dismiss,err);if(!painted)await new Promise(r=>setTimeout(r,100));}break;}
case 'true-remote':{const dialog=document.createElement('dialog');dialog.id='true-remote-welcome';dialog.setAttribute('aria-labelledby','true-remote-welcome-title');dialog.innerHTML='<div class="dialog-head"><h2 id="true-remote-welcome-title"><span class="true-remote-title">Welcome</span> <span class="true-remote-subtitle">to True Remote.</span></h2><button type="button" aria-label="Close">×</button></div><div class="dialog-body"><img class="true-remote-mascot" src="icons/true-remote-mascot.png" width="1536" height="1024" alt=""><p>Right-click a file on a webpage and choose Cloudflare to save it directly to your cloud.</p></div><div class="dialog-foot"><button type="button">Skip</button><button type="button" class="primary">Start Saving</button></div>';document.body.append(dialog);dialog.setAttribute('open','');for(const b of dialog.querySelectorAll('button'))b.onclick=()=>{dialog.remove();status.textContent='Dismissed — simulation only.';};break;}
default:throw Error('Unsupported renderer');}
if(!painted){err();return;}if(editing){const roots=[document,...Array.from(document.querySelectorAll('*')).map(x=>x.shadowRoot).filter(Boolean)];for(const r of roots){const style=document.createElement('style');style.textContent='*{animation:none!important;transition:none!important}';(r===document?document.head:r).append(style);}}status.textContent=d.family==='mini-success'?'Mini ReDown proposal · no real operation':replace?'Candidate artwork · historical rendering rules':'Base V4 sample · no real operation';substitute();document.documentElement.dataset.labReady='true';}
show().catch(e=>{status.textContent='Preview failed: '+e.message;});
