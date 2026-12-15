// Isolated visual simulation. No production controller, Chrome APIs, storage or provider I/O.
const $=id=>document.getElementById(id);
const providers=[['drive','connect','prepare-folder','Google Drive'],['dropbox','dropbox-connect','dropbox-prepare','Dropbox'],['onedrive','onedrive-connect','onedrive-prepare','OneDrive']];
let states={},minimal=false;
function tab(name){for(const t of document.querySelectorAll('[role=tab]')){let on=t.getAttribute('aria-controls')===name;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;$(t.getAttribute('aria-controls')).hidden=!on;}}
function render(){for(const [id,button,retry,name] of providers){const s=states[id]||'off',on=s==='on'||s==='folder';$(id+'-card').classList.toggle('disconnected',!on);$(id+'-state').classList.toggle('ready',on);$(id+'-state').textContent=on?'Connected':s==='loading'?'Connecting':'Not connected';$(button).textContent=on?'Log out':'Connect';$(button).disabled=s==='loading';$(retry).hidden=s!=='folder';if($(id+'-forget'))$(id+'-forget').hidden=s!=='expired';$(id+'-note').textContent=s==='folder'?'Cloud folder unavailable. Retry folder preparation.':s==='expired'?'Reconnect '+name+' to continue.':s==='loading'?'Connecting…':on?(id==='drive'?'My Drive/redown is ready.':'Example account · '+(id==='dropbox'?'Home':'Drive root')+' and /redown ready.'):(id==='drive'?'Connect to save files to Google Drive.':'Connect with your '+name+' account.');$(id+'-note').hidden=minimal&&s!=='folder'&&s!=='expired';}document.querySelector('.provider-tagline').hidden=minimal;document.querySelector('#local-card .subtle').hidden=minimal;$('loading').hidden=!Object.values(states).includes('loading');}
function preset(s){states={drive:'off',dropbox:'off',onedrive:'off'};if(s==='connected')Object.keys(states).forEach(k=>states[k]='on');if(s==='mixed')Object.assign(states,{drive:'on',dropbox:'expired',onedrive:'folder'});if(s==='loading')states.drive='loading';render();tab('providers');}
for(const [id,button,retry] of providers){$(button).onclick=()=>{states[id]=['on','folder'].includes(states[id])?'off':'on';render()};$(retry).onclick=()=>{states[id]='on';render()};if($(id+'-forget'))$(id+'-forget').onclick=()=>{states[id]='off';render()};}
for(const t of document.querySelectorAll('[role=tab]'))t.onclick=()=>tab(t.getAttribute('aria-controls'));
$('debug-mode').onchange=()=>{$('advanced-tools').hidden=$('recordings').hidden=!$('debug-mode').checked;};
$('version').textContent='0.1.15';$('assignments').textContent='Binding 1 · Alt+Q | Binding 2 · Unassigned';$('capture-keys').textContent=$('assignments').textContent;
for(const k of ['menu','screenshot']){$(k+'-redown').checked=true;$(k+'-status').textContent=k==='menu'?'Ready · Chrome acknowledged · Native redown · revision 8':'Ready · Alt+Q · Choices 6 · revision 0';const box=$(k+'-choices');const update=()=>box.querySelector('.selection-status').textContent=box.querySelectorAll('input:checked').length+' destinations selected';box.onchange=update;update();}
function history(){const a=$('activity');a.replaceChildren();$('empty').hidden=true;for(const d of ['Downloads/ReDown','My Drive/redown','Dropbox/redown','OneDrive root']){const li=document.createElement('li');li.textContent='Right-click save · complete';const t=document.createElement('time');t.textContent='Simulated example';const x=document.createElement('div');x.textContent=d+' · example.webp · complete';li.append(t,x);a.append(li);}tab('history');}
$('refresh').onclick=history;$('dismiss').onclick=()=>$('notice').hidden=true;
window.lab={preset,tab,history,minimal:v=>{minimal=v;render()},notify:(message,severity)=>{$('notice-text').textContent=message;$('notice').dataset.severity=severity;$('notice').hidden=false},dismiss:()=>$('notice').hidden=true};preset('disconnected');
// Modular fixture adapter. Each iframe owns its own state and override stylesheet.
const moduleId=new URLSearchParams(location.search).get('module');
const fixed=['providers','history','settings','screenshots'].includes(moduleId)?moduleId:null;
if(fixed){tab(fixed);for(const t of document.querySelectorAll('[role=tab]')){t.onclick=()=>tab(fixed);t.setAttribute('aria-disabled',String(t.getAttribute('aria-controls')!==fixed));} }
const oldTab=window.lab.tab;window.lab.tab=name=>oldTab(fixed||name);
const sampleOutputs=[['Downloads/ReDown','Browser complete · full source metadata'],['Drive folder','Drive complete · provider checksum'],['Dropbox/redown','Dropbox complete · provider checksum'],['OneDrive root','OneDrive complete · SHA-256 readback']];
function richHistory(state='complete'){const a=$('activity');a.replaceChildren();$('empty').hidden=state!=='empty';$('history-pages').hidden=state==='empty';$('history-prev').disabled=true;$('history-next').disabled=false;$('history-page').textContent='Page 1 of 2';if(state==='empty')return;for(let j=0;j<sampleOutputs.length;j++){let [dest,evidence]=sampleOutputs[j];const li=document.createElement('li');li.dataset.operationId='fixture-'+j;li.setAttribute('role','group');li.setAttribute('aria-label','Example operation '+j);const title=document.createElement('strong');title.textContent=(j%2?'Screenshot':'Right-click save')+' · '+state;const time=document.createElement('time');time.textContent='12/15/2026, 3:00:00 AM';const line=document.createElement('div');line.dataset.outputId='fixture-output-'+j;line.textContent=dest+' · example-'+(j+1)+'.webp · '+(state==='complete'?evidence:state);li.append(title,time,line);if(state==='complete'){const proof=document.createElement('details');const sum=document.createElement('summary');sum.textContent='Save evidence';const code=document.createElement('code');code.textContent='7518 bytes · Source SHA-256 '+('0123456789abcdef'.repeat(4));const identity=document.createElement('p');identity.setAttribute('role','group');identity.textContent='Output ID fixture-output-'+j;proof.append(sum,code,identity);li.append(proof);}a.append(li);}}
window.lab.history=richHistory;$('refresh').onclick=()=>richHistory('complete');
function configState(kind,state){const panel=document.querySelector('.manifest[data-kind='+kind+']');panel.querySelector('.draft').hidden=state!=='preview';panel.querySelector('.undo').hidden=state!=='undo';panel.querySelector('.preview-status').textContent='Ready to apply to revision 8.';$(kind+'-selected').textContent=state==='preview'?'example-manifest.json':'';if(kind==='screenshot'){$('toggle-rules').hidden=state!=='rules';$('routing-note').textContent=state==='rules'?'Screenshot Manifest in use · 2 active rules. Your choices are saved separately.':'';}}
const rateRoot=$('concurrency');for(const kind of ['screenshot','native']){const field=document.createElement('fieldset');field.id='rate-'+kind;field.className='rate';field.innerHTML='<legend>'+(kind==='native'?'Right Click +':'Screenshot')+'</legend><label>Policy <select><option>Default</option><option>Custom</option></select></label><label>Actions <input type="number" step="1" min="1"></label><label>In <input type="number" step="any" min="0"></label><label>Time unit <select><option>seconds</option><option>ms</option></select></label><p aria-live="polite"></p><button>Apply</button> <button>Reset</button><output></output>';rateRoot.append(field);const [mode,unit]=field.querySelectorAll('select'),inputs=field.querySelectorAll('input'),buttons=field.querySelectorAll('button'),note=field.querySelector('p'),out=field.querySelector('output');const update=()=>{const custom=mode.value==='Custom';[...inputs,unit].forEach(el=>el.disabled=!custom);note.textContent=(custom?'Custom. ':'Default. ')+(kind==='screenshot'?'One capture at a time. 550 ms pacing. Chrome ceiling 2/s.':'Menu selections share one budget. Local 24, Drive 12, Dropbox 12 and OneDrive 12 pending. Provider limits can reduce throughput.');};mode.onchange=update;buttons[0].onclick=()=>out.textContent=' Simulated saved';buttons[1].onclick=()=>{mode.value='Default';update();out.textContent=' Simulated reset'};update();}
window.lab.fixture=(name)=>{if(fixed==='providers'){preset(name);return;}if(fixed==='history'){richHistory(name);return;}if(fixed==='settings'){$('debug-mode').checked=name==='debug';$('debug-mode').onchange();configState('menu',name);return;}if(fixed==='screenshots')configState('screenshot',name);};
if(fixed==='history')richHistory();
let inspecting=false;let highlight=null;
const override=document.createElement('style');override.id='owner-css-override';document.head.append(override);
const inspectorStyle=document.createElement('style');inspectorStyle.textContent='[data-lab-highlight]{outline:3px dashed #315de4!important;outline-offset:2px!important}';document.head.append(inspectorStyle);
function anchor(el){if(!el||el===document.body||el===document.documentElement)return null;if(el.id)return '#'+CSS.escape(el.id);const parent=el.parentElement;if(!parent)return null;const base=anchor(parent);const same=[...parent.children].filter(n=>n.localName===el.localName);return (base?base+' > ':'')+el.localName+':nth-of-type('+(same.indexOf(el)+1)+')';}
function choose(el){if(highlight)highlight.removeAttribute('data-lab-highlight');highlight=el;el.setAttribute('data-lab-highlight','');return {selector:anchor(el),text:(el.innerText||el.getAttribute('aria-label')||el.localName).trim().slice(0,180),tag:el.localName,id:el.id||null};}
document.addEventListener('click',e=>{if(!inspecting)return;e.preventDefault();e.stopImmediatePropagation();const el=e.target.closest('button,input,label,h1,h2,h3,p,article,aside,fieldset,legend,span,li,details,summary,section,header,footer,div')||e.target;const a=choose(el);if(a.selector)parent.postMessage({type:'redown-lab-anchor',module:fixed,anchor:a},location.origin);},true);
window.lab.inspect=v=>{inspecting=v;if(!v&&highlight){highlight.removeAttribute('data-lab-highlight');highlight=null;}};
window.lab.css=value=>{override.textContent=value};
window.lab.highlight=sel=>{try{const el=document.querySelector(sel);if(el)choose(el);}catch{}};
window.lab.anchors=()=>[...document.querySelectorAll('.rail,.tabs,.foot,#'+fixed+',#'+fixed+' [id],#'+fixed+' article,#'+fixed+' fieldset,#'+fixed+' .manifest,#'+fixed+' h2,#'+fixed+' h3,#'+fixed+' .setting-card')].filter(el=>!el.closest('[hidden]')).map(el=>({selector:anchor(el),text:(el.innerText||el.getAttribute('aria-label')||el.localName).trim().replace(/\s+/g,' ').slice(0,80)})).filter(a=>a.selector);

// Visual editor: isolated styles and direct text nodes only. No markup replacement.
const visualProps=[["color","Text color"],["background-color","Background"],["border-color","Border color"],["border-width","Border width"],["border-style","Border style"],["border-radius","Corner radius"],["box-shadow","Box shadow"],["text-shadow","Text shadow"],["font-family","Font family"],["font-size","Font size"],["font-weight","Font weight"],["font-style","Font style"],["line-height","Line height"],["letter-spacing","Letter spacing"],["text-align","Text alignment"],["text-transform","Text case"],["padding","Padding"],["margin","Margin"],["gap","Gap"],["width","Width"],["height","Height"],["min-height","Minimum height"],["max-width","Maximum width"],["opacity","Opacity"],["align-items","Align items"],["justify-content","Justify content"],["display","Display"],["fill","SVG fill"],["stroke","SVG stroke"],["stroke-width","SVG stroke width"]].map(x=>x[0]);const visualSheet=document.createElement('style');visualSheet.id='owner-visual-edits';document.head.append(visualSheet);
let visualEdits={},visualFixture='',textOriginals=new Map(),visualApplying=false;
function directText(el){return [...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.data.trim().length>0)||(!el.children.length&&['P','SPAN','BUTTON','H1','H2','H3','SMALL','STRONG','OUTPUT','LEGEND','SUMMARY','OPTION','TIME','CODE','DIV'].includes(el.tagName)?[...el.childNodes].find(n=>n.nodeType===Node.TEXT_NODE):null);}
function restoreText(){for(const [n,v] of textOriginals){if(n.isConnected&&n.data===v.applied)n.data=v.original;}textOriginals.clear();}
function getEl(sel){try{return document.querySelector(sel)}catch{return null}}
function paintVisual(){if(visualApplying)return;visualApplying=true;try{const combined=new Map();for(const scope of ['*',visualFixture])for(const [sel,v] of Object.entries(visualEdits[scope]||{})){const prev=combined.get(sel)||{styles:{}};combined.set(sel,{...prev,...v,styles:{...prev.styles,...v.styles}});}const sheet=visualSheet.sheet;while(sheet.cssRules.length)sheet.deleteRule(0);for(const [sel,v] of combined){const el=getEl(sel);if(!el)continue;try{const rule=sheet.cssRules[sheet.insertRule(sel+' {}',sheet.cssRules.length)];for(const [p,x] of Object.entries(v.styles||{}))if(visualProps.includes(p)&&typeof x==='string'&&!/url\s*\(|[{};]/i.test(x)&&CSS.supports(p,x))rule.style.setProperty(p,x,'important');}catch{}if(typeof v.text==='string'){const n=directText(el);if(n){const old=textOriginals.get(n);if(!old||n.data!==old.applied)textOriginals.set(n,{original:n.data,applied:v.text});else old.applied=v.text;if(n.data!==v.text)n.data=v.text;}}}}finally{visualApplying=false;}}
window.lab.visual=(edits,fixture)=>{restoreText();visualEdits=edits||{};visualFixture=fixture;paintVisual();};
window.lab.visualInfo=sel=>{const el=getEl(sel);if(!el)return null;const n=directText(el),cs=getComputedStyle(el);return {editable:!!n,text:n?.data||'',computed:Object.fromEntries(visualProps.map(p=>[p,cs.getPropertyValue(p)]))};};
const originalFixture=window.lab.fixture;window.lab.fixture=name=>{restoreText();originalFixture(name);visualFixture=name;paintVisual();};
let scheduled=false;new MutationObserver(()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;paintVisual();});}).observe(document.querySelector('.shell'),{childList:true,subtree:true,characterData:true});


// Ani-Lab only: optional header appearance proposal. The original header and
// baseline shelf.css remain unchanged when the proposal is not selected.
const headerArt=document.querySelector('.brand-art'),headerRail=document.querySelector('.rail');
const originalHeaderSrc=headerArt.dataset.baselineSrc,originalHeaderAlt=headerArt.getAttribute('alt');
// No baseline image source is assigned until the parent explicitly selects it.
// Keep the slot occupied, but reveal only the currently selected decoded asset.
let artRevision=0,requestedArt=null;
function waitForHeaderArt(){if(requestedArt===null)return;artRevision++;requestedArt=null;headerArt.style.visibility='hidden';headerArt.removeAttribute('src');}
async function showHeaderArt(src){if(!src||requestedArt===src)return;const revision=++artRevision;requestedArt=src;headerArt.style.visibility='hidden';headerArt.src=src;try{await headerArt.decode();if(revision===artRevision&&requestedArt===src)headerArt.style.visibility='';}catch(error){if(revision===artRevision){requestedArt=null;headerArt.removeAttribute('src');console.warn('Selected header artwork could not decode',error);}}}
const originalSubtitle=headerRail.querySelector('small');
const comingSoon=document.querySelector('#providers .coming');
const providerMarks=[['drive-card','google-drive'],['dropbox-card','dropbox'],['onedrive-card','onedrive']].map(([id,name])=>{const box=$(id).querySelector('.logo'),original=box.querySelector('svg'),logo=document.createElement('img');logo.src='provider-logos/'+name+'.svg';logo.alt='';logo.className='lab-provider-mark';logo.hidden=true;box.append(logo);return {box,original,logo};});
const localIconBox=$('local-card').querySelector('.local-art'),localIconFallback=localIconBox.querySelector('svg'),localIcon=new Image();
localIcon.alt='';localIcon.className='lab-local-mark';localIcon.hidden=true;
let localIconReady=false,localIconEnabled=false;
function paintLocalIcon(){localIconFallback.toggleAttribute('hidden',localIconEnabled&&localIconReady);localIcon.hidden=!(localIconEnabled&&localIconReady);}
localIcon.onload=()=>{localIconReady=localIcon.naturalWidth>0;paintLocalIcon();};
localIcon.onerror=()=>{localIconReady=false;paintLocalIcon();};
localIconBox.append(localIcon);
localIcon.src=new URL('theme-icons/local.png',location.href).href;
function paintProviderMarks(enabled){for(const {box,original,logo} of providerMarks){original.toggleAttribute('hidden',enabled);logo.hidden=!enabled;box.classList.toggle('lab-brand-logo',enabled);}localIconEnabled=enabled;paintLocalIcon();if(comingSoon)comingSoon.hidden=enabled;}
const splitSubtitle=document.createElement('small');splitSubtitle.id='lab-provider-subtitle';splitSubtitle.hidden=true;
const cloudSubtitle=document.createElement('span');cloudSubtitle.id='lab-cloud-subtitle';
const localSubtitle=document.createElement('span');localSubtitle.id='lab-local-subtitle';
splitSubtitle.append(cloudSubtitle,localSubtitle);originalSubtitle.after(splitSubtitle);
const headerThemeStyle=document.createElement('style');headerThemeStyle.id='lab-header-theme-style';document.head.append(headerThemeStyle);
headerThemeStyle.textContent=`
@font-face { font-family:"Schoolbell"; src:url("fonts/Schoolbell-Regular.ttf") format("truetype"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Finger Paint"; src:url("fonts/FingerPaint-Regular.ttf") format("truetype"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Just Me Again Down Here"; src:url("fonts/JustMeAgainDownHere.ttf") format("truetype"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Mansalva"; src:url("fonts/Mansalva-Regular.ttf") format("truetype"); font-weight:400; font-style:normal; font-display:swap; }
@font-face { font-family:"Reenie Beanie"; src:url("fonts/ReenieBeanie.ttf") format("truetype"); font-weight:400; font-style:normal; font-display:swap; }
html[data-cluddy-header] .rail { position:relative; gap:8px; padding-right:10px; }
html[data-cluddy-header] .rail h1 { font-family:"Finger Paint",cursive; font-weight:400; font-size:1.8rem; letter-spacing:0; line-height:1.1; }
html[data-cluddy-header][data-provider-description-font=handwritten] #providers .provider .subtle { font-family:"Reenie Beanie",cursive; font-size:1.25rem; font-weight:400; line-height:1.1; letter-spacing:0; }
html[data-cluddy-header][data-provider-description-font=just-me-again] #providers .provider .subtle { font-family:"Just Me Again Down Here",cursive; font-size:1.25rem; font-weight:400; line-height:1.15; letter-spacing:0; }
html[data-cluddy-header][data-provider-description-font=schoolbell] #providers .provider .subtle { font-family:"Schoolbell",cursive; font-size:1.05rem; font-weight:400; line-height:1.3; letter-spacing:0; }
html[data-cluddy-header][data-provider-description-font=finger-paint] #providers .provider .subtle { font-family:"Finger Paint",cursive; font-size:0.9rem; font-weight:400; line-height:1.4; letter-spacing:0; }
#lab-provider-font-card { margin-bottom:12px; }
#lab-provider-font-card select { width:100%; min-width:0; font:inherit; color:var(--ink); background:var(--paper); border:1.5px solid; border-radius:6px; padding:7px; }
#lab-provider-font-card label { display:grid; gap:6px; margin-top:8px; cursor:pointer; }
#lab-provider-font-card input { accent-color:var(--ink); width:18px; height:18px; flex:none; }
html[data-cluddy-header] .rail > div { flex:1; min-width:0; }
html[data-cluddy-header] .rail small { font-size:.56rem; overflow-wrap:anywhere; }
#lab-provider-subtitle span { display:block; line-height:1.45; letter-spacing:.07em; }
#lab-cloud-subtitle { color:#315188; }
#lab-local-subtitle { color:#916014; margin-top:2px; }
html[data-cluddy-theme=night] #lab-cloud-subtitle { color:#aec8ff; }
html[data-cluddy-theme=night] #lab-local-subtitle { color:#f6cf72; }
html[data-cluddy-header] .brand-art { width:64px; height:64px; object-fit:contain; object-position:center; flex:0 0 64px; }
.lab-brand-logo { background:#fff; color:#202329; }
.lab-provider-mark { width:78%; height:78%; object-fit:contain; }
.lab-local-mark { width:100%; height:100%; object-fit:contain; display:block; }
.lab-local-mark[hidden],.local-art svg[hidden] { display:none!important; }
html[data-cluddy-header] #local-card { margin-bottom:0; }
#lab-theme-toggle { margin-left:auto; flex:none; align-self:flex-start; display:grid; place-items:center; width:34px; height:34px; padding:5px; border-radius:9px; }
#lab-theme-toggle svg { width:20px; height:20px; fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
#lab-theme-toggle img { display:block; width:28px; height:28px; object-fit:contain; pointer-events:none; }
#lab-theme-toggle { padding:2px; }
html[data-cluddy-header] .loading { top:87px; z-index:3; }
html[data-cluddy-theme=night] { color-scheme:dark; --ink:#e6eafa; --paper:#202632; --blue:#384b75; --quiet:#b6c0d5; }
html[data-cluddy-theme=night] body { background:#141821 radial-gradient(#8795c622 .65px,transparent .65px) 0 0/12px 12px; }
html[data-cluddy-theme=night] .shell { border-color:#9caad2; box-shadow:6px 6px 0 #090c14; }
html[data-cluddy-theme=night] button { box-shadow:2px 2px 0 #0e1420; }
html[data-cluddy-theme=night] .provider { box-shadow:3px 3px 0 #0c1019; }
html[data-cluddy-theme=night] .drive { background:#243e37; }
html[data-cluddy-theme=night] .drive.disconnected { background:#28354d; }
html[data-cluddy-theme=night] .drive.disconnected .action { background:#35476a; }
html[data-cluddy-theme=night] .local { background:#473b2a; }
html[data-cluddy-theme=night] .state.ready { color:#a3e7be; }
html[data-cluddy-theme=night] .tabs [aria-selected=true] { background:#495c88; box-shadow:2px 2px #0e1420; }
html[data-cluddy-theme=night] .coming,html[data-cluddy-theme=night] .foot { background:#282e3b; color:#c6d0e2; border-color:#8794b3; }
html[data-cluddy-theme=night] .loading { background:#473b2a; }
html[data-cluddy-theme=night] .drive-icon svg { stroke:#aec8ff; }
/* Readable night-mode surfaces in the other three independent modules. */
html[data-cluddy-theme=night] #t-history[aria-selected=true] { background:#654f2d; }
html[data-cluddy-theme=night] #t-settings[aria-selected=true] { background:#2c5648; }
html[data-cluddy-theme=night] #t-screenshots[aria-selected=true] { background:#67443b; }
html[data-cluddy-theme=night] .destinations,
html[data-cluddy-theme=night] .manifest[data-kind=screenshot] { background:#28354d; }
html[data-cluddy-theme=night] .manifest[data-kind=menu] { background:#243e37; }
html[data-cluddy-theme=night] #screenshot-choices { background:#493630; }
html[data-cluddy-theme=night] .shortcuts { background:#473b2a; }
html[data-cluddy-theme=night] .debug-card,html[data-cluddy-theme=night] .advanced { background:#282e3b; }
html[data-cluddy-theme=night] .choice { background:#202632; border-color:#62728e; }
html[data-cluddy-theme=night] .choice:has(input:checked) { background:#344153; border-color:var(--ink); }
html[data-cluddy-theme=night] .setting-button small { background:#374357; }
html[data-cluddy-theme=night] .notice { background:#243e37; }
html[data-cluddy-theme=night] .notice[data-severity=error] { background:#603a38; }
html[data-cluddy-theme=night] .notice[data-severity=warning] { background:#584627; }
html[data-cluddy-theme=night] .notice[data-severity=info] { background:#34466b; }
html[data-cluddy-theme=night] .rate input,html[data-cluddy-theme=night] .rate select,
html[data-cluddy-theme=night] #recordings input:not([type=radio]),html[data-cluddy-theme=night] #recordings select { color:#e6eafa; background:#202632; }
html[data-cluddy-theme=night] #recordings input::placeholder,html[data-cluddy-theme=night] .rate input::placeholder { color:#aec8ff; }
`;
const themeButton=document.createElement('button');themeButton.type='button';themeButton.id='lab-theme-toggle';themeButton.hidden=true;
headerRail.append(themeButton);
const sun='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/></svg>';
const moon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.7 15.3A9 9 0 0 1 8.7 3.3 9 9 0 1 0 20.7 15.3Z"/><path d="M18 3v4m-2-2h4"/></svg>';
let headerConfig=null;
let themeIconGeneration=0;
function paintThemeIcon(night){
 const generation=++themeIconGeneration;
 const filename=night?'sun.png':'moon.png';
 // Retain the original functional icon until the owner PNG loads.
 themeButton.innerHTML=night?sun:moon;
 const img=new Image();img.alt='';img.setAttribute('aria-hidden','true');
 img.onload=()=>{if(generation===themeIconGeneration&&img.naturalWidth>0)themeButton.replaceChildren(img);};
 img.onerror=()=>{/* Keep SVG fallback; uploaded files are optional. */};
 img.src=new URL('theme-icons/'+filename,location.href).href;
}
const providerFontCard=document.createElement('article');providerFontCard.id='lab-provider-font-card';providerFontCard.className='setting-card';providerFontCard.hidden=true;
providerFontCard.innerHTML='<h3>Provider card typography</h3><label>Description font<select id="lab-provider-font-toggle"><option value="standard">Standard</option><option value="handwritten">Reenie Beanie</option><option value="just-me-again">Just Me Again Down Here</option><option value="schoolbell">Schoolbell</option><option value="finger-paint">Finger Paint</option></select></label><p class="subtle" id="lab-provider-font-status"></p>';
$('settings').querySelector('.settings-stack').prepend(providerFontCard);
const fontToggle=$('lab-provider-font-toggle'),fontStatus=$('lab-provider-font-status');
window.lab.providerTypography=value=>{const available=!!value?.available;providerFontCard.hidden=fixed!=='settings'||!headerConfig; fontToggle.disabled=!available;fontToggle.value=available&&['standard','handwritten','just-me-again','schoolbell','finger-paint'].includes(value.font)?value.font:'schoolbell';fontStatus.textContent=available?'Changes the active Providers design only.':'Select the Cluddy Providers alternative to edit this font.';};
fontToggle.onchange=()=>parent.postMessage({type:'redown-lab-provider-typography',module:fixed,font:fontToggle.value},location.origin);

// The outline generator crops to the foreground matte; recreate that matte for
// the color original, then frame both in a common square without editing assets.
const headerPairPaths=['../redown-cluddy-outline-lab/originals/success-cloud-mascot.png','../redown-cluddy-outline-lab/outlines/success-cloud-mascot.png'];
let normalizedPair=null,normalizing=null,normalizationFailed=false;
const loadHeaderImage=async src=>{const image=new Image();image.src=src;await image.decode();return image;};
function colorForeground(image){const scale=Math.min(1,384/Math.max(image.naturalWidth,image.naturalHeight)),w=Math.max(1,Math.round(image.naturalWidth*scale)),h=Math.max(1,Math.round(image.naturalHeight*scale));const c=document.createElement('canvas');c.width=w;c.height=h;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0,w,h);const im=ctx.getImageData(0,0,w,h),d=im.data,fg=new Uint8Array(w*h);let clear=0;for(let i=0;i<fg.length;i++){fg[i]=d[i*4+3]>28?1:0;if(!fg[i])clear++;}if(clear<fg.length*.01){const corners=[0,w-1,(h-1)*w,w*h-1],bg=[0,1,2].map(k=>corners.reduce((sum,i)=>sum+d[i*4+k],0)/4),seen=new Uint8Array(fg.length),q=[];function add(i){if(seen[i])return;seen[i]=1;if(bg.reduce((sum,v,k)=>sum+(d[i*4+k]-v)**2,0)<52**2){fg[i]=0;q.push(i);}}for(let x=0;x<w;x++){add(x);add((h-1)*w+x);}for(let y=0;y<h;y++){add(y*w);add(y*w+w-1);}for(let j=0;j<q.length;j++){const i=q[j],x=i%w,y=Math.floor(i/w);if(x)add(i-1);if(x<w-1)add(i+1);if(y)add(i-w);if(y<h-1)add(i+w);}}let left=w,top=h,right=-1,bottom=-1;for(let i=0;i<fg.length;i++){if(!fg[i]){d[i*4+3]=0;continue;}const x=i%w,y=Math.floor(i/w);left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}if(right<left||bottom<top)throw Error('Empty mascot foreground');ctx.putImageData(im,0,0);return {image:c,x:left,y:top,w:right-left+1,h:bottom-top+1};}
function outlineForeground(image){const c=document.createElement('canvas');c.width=image.naturalWidth;c.height=image.naturalHeight;const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);const d=ctx.getImageData(0,0,c.width,c.height).data;let left=c.width,top=c.height,right=-1,bottom=-1;for(let i=0;i<c.width*c.height;i++){if(d[i*4+3]<=28)continue;const x=i%c.width,y=Math.floor(i/c.width);left=Math.min(left,x);top=Math.min(top,y);right=Math.max(right,x);bottom=Math.max(bottom,y);}if(right<left||bottom<top)throw Error('Empty outline foreground');return {image:c,x:left,y:top,w:right-left+1,h:bottom-top+1};}
function normalizeHeaderPair(){if(normalizing)return normalizing;normalizing=Promise.all(headerPairPaths.map(loadHeaderImage)).then(([day,night])=>{const color=colorForeground(day),outline=outlineForeground(night),scale=224/Math.max(color.w,color.h),w=Math.round(color.w*scale),h=Math.round(color.h*scale),x=Math.round((256-w)/2),y=Math.round((256-h)/2);function frame(src){const c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(src.image,src.x,src.y,src.w,src.h,x,y,w,h);return c.toDataURL('image/png');}normalizedPair=[frame(color),frame(outline)];if(headerConfig)paintHeader();}).catch(error=>{normalizationFailed=true;console.warn('Cluddy header normalization failed',error);if(headerConfig)paintHeader();});return normalizing;}
function paintHeader(){const enabled=!!fixed&&headerConfig?.artwork==='originals/success-cloud-mascot.png'&&headerConfig?.outline==='outlines/success-cloud-mascot.png';const night=enabled&&headerConfig.theme==='night';paintProviderMarks(enabled&&fixed==='providers');providerFontCard.hidden=fixed!=='settings'||!enabled;if(enabled)document.documentElement.dataset.providerDescriptionFont=['standard','handwritten','just-me-again','schoolbell','finger-paint'].includes(headerConfig.providerDescriptionFont)?headerConfig.providerDescriptionFont:'schoolbell';else delete document.documentElement.dataset.providerDescriptionFont;if(!enabled){delete document.documentElement.dataset.cluddyHeader;delete document.documentElement.dataset.cluddyTheme;void showHeaderArt(originalHeaderSrc);headerArt.setAttribute('alt',originalHeaderAlt||'');themeButton.hidden=true;originalSubtitle.hidden=false;splitSubtitle.hidden=true;return;}originalSubtitle.hidden=true;splitSubtitle.hidden=false;cloudSubtitle.textContent=headerConfig.cloudSubtitle||'GOOGLE + DROPBOX + ONEDRIVE';localSubtitle.textContent=headerConfig.localSubtitle||'+ LOCAL';document.documentElement.dataset.cluddyHeader='';document.documentElement.dataset.cluddyTheme=night?'night':'day';if(normalizedPair)void showHeaderArt(normalizedPair[night?1:0]);else if(normalizationFailed)void showHeaderArt(headerPairPaths[night?1:0]);else{waitForHeaderArt();void normalizeHeaderPair();}headerArt.alt='Cluddy';themeButton.hidden=false;paintThemeIcon(night);themeButton.setAttribute('aria-label',night?'Switch to day theme':'Switch to night theme');themeButton.title=night?'Day theme':'Night theme';themeButton.setAttribute('aria-pressed',String(night));}
window.lab.headerAppearance=value=>{headerConfig=value?{...value}:null;paintHeader();};
// A directly opened standalone shelf has no workshop parent to select a variant.
if(parent===window)paintHeader();
themeButton.onclick=()=>{if(!headerConfig)return;headerConfig.theme=headerConfig.theme==='night'?'day':'night';paintHeader();parent.postMessage({type:'redown-lab-header-theme',module:fixed,theme:headerConfig.theme},location.origin);};
const oldAnchors=window.lab.anchors;window.lab.anchors=()=>[...oldAnchors(),{selector:'#lab-footer-credit',text:'Footer credit'},{selector:'#version',text:'Footer version'},...(themeButton.hidden?[]:[{selector:'.brand-art',text:'Cluddy header artwork'},{selector:'#lab-theme-toggle',text:'Day / night theme toggle'},{selector:'#lab-cloud-subtitle',text:'Cloud providers subtitle'},{selector:'#lab-local-subtitle',text:'Local subtitle'}])];
