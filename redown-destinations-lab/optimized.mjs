// Isolated fixture adapter. Never connects to Chrome or cloud services.
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], listen=(s,e,f)=>$(s)?.addEventListener(e,f);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const connection={state:'CONNECTED',accounts:[{id:'fixture-account',name:'Demo account'}]};
const accountLabel=a=>a?.name??'Demo account';
const target=(bucketName,prefix='')=>({provider:'cloudflare',accountId:'fixture-account',connectionId:'cloudflare:fixture-account',bucketName,prefix});
const bucketTargets=['redown','development','archive'].map(x=>target(x));
const destinationPath=t=>t.bucketName+'/'+t.prefix;
const targetKey=t=>JSON.stringify([t.accountId,t.bucketName,t.prefix]);
const scopeKey=t=>JSON.stringify([t.accountId,t.bucketName]);
const ancestors=p=>p.split('/').filter(Boolean).map((_,i,a)=>a.slice(0,i+1).join('/')+'/');
const levelHidden=(d,p)=>d.visibilityMode==='hide-all'&&p!==d.target.prefix||d.visibilityMode!=='all'&&!!d.levels?.[p]?.hidden;
const names={},viewEpoch=0;let lastScreen='manager';
const initial=()=>({product:{revision:1,show:{simple:true,nested:true,depth:false,flat:true},placement:{},defaultTarget:target('redown')},configs:{simple:{destinations:[{id:'s1',target:target('redown'),label:'redown'},{id:'s2',target:target('redown','Study/'),label:'Study'},{id:'s3',target:target('development'),label:'Development'}]},nested:{destinations:[{id:'n1',target:target('redown','Research/2026/Images/'),label:'Images',levels:{'Research/':{label:'Research'},'Research/2026/':{label:'2026'}}}]},depth:{scopes:[{target:target('redown'),maxDepth:10}]}}});
let state=initial();
const refreshState=async()=>{};
function applyConfigChanges(base,changes){const next=structuredClone(base);for(const c of changes){const cfg=next.configs[c.mode];switch(c.type){case 'createDestination':cfg.destinations.push({id:crypto.randomUUID(),target:c.target,label:c.label??c.target.prefix.split('/').filter(Boolean).at(-1)??c.target.bucketName,levels:c.levels??{},visibilityMode:c.visibilityMode});break;case 'updateDestination':Object.assign(cfg.destinations.find(r=>r.id===c.id),Object.fromEntries(Object.entries(c).filter(([k])=>!['type','mode','id'].includes(k))));break;case 'deleteDestinationConfig':cfg.destinations=cfg.destinations.filter(r=>r.id!==c.id);break;case 'makeDefault':next.product.defaultTarget=c.target;break;case 'clearDefault':next.product.defaultTarget=null;break;case 'setShowInChrome':next.product.show=c.show;break;case 'setDepthDisplayBuckets':next.configs.depth.scopes=c.scopes;break;case 'setProviderPlacement':next.product.placement[c.provider]=c.placement;break;}}return next;}
const fixtureAttempts=new Set();async function change(changes,opts={}){if(fixtureAttempts.has(opts.idempotencyKey))changes=[];else if(opts.idempotencyKey)fixtureAttempts.add(opts.idempotencyKey);await new Promise(r=>setTimeout(r,220));if($('#scenario').value==='blocked'){if(changes.length)state=applyConfigChanges(state,changes);state.product.revision++;return {configuration:structuredClone(state),native:{state:'pending',code:'DEMO_UNAVAILABLE'},destinationReadiness:[]};}state=applyConfigChanges(state,changes);state.product.revision++;renderExplorer();return {configuration:structuredClone(state),native:{state:'completed'},destinationReadiness:[{state:'READY'}]};}
async function api(method,params){if(method==='listAuthorizedBuckets')return {state:'completed',data:{buckets:bucketTargets.map(t=>({name:t.bucketName})),cursor:''}};if(method==='previewNativeMenu')return {rows:['google-drive','dropbox','onedrive','cloudflare','local'].map(provider=>({origin:{provider}}))};throw Error('Unimplemented fixture API '+method);}
function dialog(title,body,footer=''){const d=$('#dialog'),wasOpen=d.open,focusId=d.contains(document.activeElement)?document.activeElement.id:null;const previousDetails=[...d.querySelectorAll('details[open][id]')].map(x=>x.id);d.dataset.screen=title==='Destinations'?'manager':title==='Organize Right-Click'?'organize':title==='Choose destination'?'picker':'editor';$('#dialog-content').innerHTML='<header class="dialog-head"><h2 id="dialog-title">'+esc(title)+'</h2><button id="close-dialog" aria-label="Close">×</button></header><div class="dialog-body">'+body+'</div>'+footer;$('#close-dialog').onclick=closeDialog;if(!d.open)d.showModal();else if(wasOpen){const previous=focusId&&document.getElementById(focusId);(previous&&!previous.disabled?previous:$('#close-dialog')).focus({preventScroll:true});}for(const id of previousDetails){const detail=document.getElementById(id);if(detail)detail.open=true;}}
function closeDialog(){if($('#dialog').open)$('#dialog').close();}
function show(){renderExplorer();}
function renderExplorer(){const root=$('#fixture-folders');root.innerHTML=['redown/','redown/Study/','redown/Research/2026/Images/','development/','archive/'].map((p,i)=>'<div class="fixture-row"><span>▰ '+esc(p)+'</span><button data-fixture-folder="'+i+'">+ Right Click</button></div>').join('');$$('[data-fixture-folder]').forEach(b=>b.onclick=()=>{const p=['redown/','redown/Study/','redown/Research/2026/Images/','development/','archive/'][Number(b.dataset.fixtureFolder)];const [bucket,...parts]=p.split('/');openPopup(target(bucket,parts.join('/')));});}
$('#manage').onclick=()=>manager();$('#reset').onclick=()=>{closeDialog();state=initial();fixtureAttempts.clear();renderExplorer();manager();};$('#finish').onchange=e=>document.documentElement.dataset.onyxFinish=e.target.value;$('#scenario').onchange=()=>{};renderExplorer();queueMicrotask(()=>{if(new URLSearchParams(location.search).get('screen')!=='explorer')manager();});

// Extracted manager, editor, save binding and organize UI from pinned source.
const completedDestinationMessage=result=>result.destinationReadiness?.length&&result.destinationReadiness.every(item=>item.state==='READY')?'Saved · Ready for right-click':'Saved · Chrome menu acknowledged';
const saveButton='<button id="save" class="primary">Save</button>';
const saveFeedback='<p id="destination-save-status" class="muted" role="status" aria-live="polite">Ready</p>';
const destinationSetupDisclosure='<details><summary>Setup and Usage</summary><p>Save prepares or maintains the private Cloudflare Worker for the selected destinations and checks a small R2 verification file when needed. Worker and R2 usage may incur charges. Setup covers the selected bucket.</p></details>';
function showInChrome(display,attribute){
 return '<h3>Show in Chrome</h3><div class="show-mode-checkboxes">'+[['simple','Simple'],['nested','Narrow'],['depth','Depth']].map(([mode,label])=>
  `<label><input ${attribute}="${mode}" type="checkbox" ${display[mode]?'checked':''}> ${label}</label>`).join('')+'</div>';
}
function popupFooter(){return '<div class="dialog-foot fixed-actions">'+saveFeedback+'<button id="cancel">Cancel</button>'+saveButton+'</div>';}
function destinationDraft(session){
  return session.changes.length?applyConfigChanges(session.base,session.changes):session.base;
}
function bindDestinationSave(session,mode,readChanges,afterSave){
  listen('#save','click',async()=>{
    const button=$('#save'),feedback=$('#destination-save-status');
    const setFeedback=text=>{feedback.textContent=text||'Ready';feedback.hidden=false;};
    const controls=$$('#dialog button:not(:disabled), #dialog input:not(:disabled), #dialog select:not(:disabled)').filter(control=>control.id!=='close-dialog');
    let retryOnly=!!session.attempt?.persisted;
    controls.forEach(control=>control.disabled=true);
    try{
      const changes=session.attempt?.persisted?session.attempt.changes:structuredClone(readChanges());
      const serialized=JSON.stringify(changes);
      if(!session.attempt||session.attempt.serialized!==serialized){
        const display=changes.findLast(c=>c.type==='setShowInChrome')?.show;
        const modes=['simple','nested','depth'];
        const prepareModes=modes.filter(m=>(!changes.length&&m===mode)||display?.[m]&&!session.base.product.show[m]);
        session.attempt={serialized,changes,prepareModes,expectedRevision:session.base.product.revision,idempotencyKey:crypto.randomUUID()};
      }
      const attempt=session.attempt;
      setFeedback('Saving configuration, checking destination readiness and applying the Chrome menu…');
      const result=await change(attempt.changes,{...attempt,confirmed:true});
      if(!button.isConnected||!$('#dialog').open)return;
      if(result.native.state!=='completed'){
        attempt.persisted=attempt.changes.length>0;retryOnly=attempt.persisted;
        button.textContent='Retry Save';
        if(result.native.code==='CONFIGURATION_SUPERSEDED'){
          setFeedback('A newer configuration was saved. Reopen Destinations to review it.');
          return;
        }
        const blocked=result.destinationReadiness?.find(r=>r.state!=='READY');
        setFeedback(blocked
          ?'Configuration saved. '+blocked.target.bucketName+'/'+blocked.target.prefix+' is unavailable ('+(names[blocked.code]??blocked.code)+'). Use Retry Save after resolving the issue.'
          :'Configuration saved. Chrome menu application is incomplete ('+result.native.code+'). Use Retry Save.');
        return;
      }
      session.base=result.configuration;session.changes=[];session.attempt=null;
      await afterSave(result);
    }catch(error){
      button.textContent='Retry Save';
      setFeedback(error.code==='REVISION_CONFLICT'||error.code==='GENERATION_CONFLICT'
        ?'Configuration changed in another window. Reopen Destinations and review your edits.'
        :error.method==='reconcileNativeMenu'
          ?'Chrome menu application is incomplete ('+error.code+'). Use Retry Save.'
          :'Save could not be confirmed. '+(names[error.code]??error.message)+' Use Retry Save.');
    }finally{controls.forEach(control=>control.disabled=retryOnly&&control!==button&&!['back-manager','cancel'].includes(control.id));}
  });
}
function openPopup(t,existing=null,managerDraft=null){
  if(!t)return;const fromManager=!!managerDraft,configuration=fromManager?destinationDraft(managerDraft):state;
  const buckets=structuredClone(bucketTargets),captured=structuredClone(t),session=managerDraft??{base:configuration,changes:[]};let mode=existing?.mode??managerDraft?.preferredMode??'simple',drafts={},display=structuredClone(configuration.product.show),selectedLevels=new Set(),selectMode=false,lastLevel=0,depthScopes=structuredClone(configuration.configs.depth.scopes);
  const original=existing?configuration.configs[mode].destinations.find(d=>d.id===existing.id):null;
  const draft=m=>drafts[m]??=(m===existing?.mode?structuredClone(original):{target:captured,label:'',levels:{}});
  function render(){
    const d=draft(mode),paths=ancestors(captured.prefix);
    const body=`${fromManager?'<button id="back-manager">← Back to Destinations</button>':''}<div class="tabs">${['simple','nested','depth'].map(m=>`<button data-mode="${m}" class="${mode===m?'active':''}" ${existing&&m!==mode?'disabled':''}>${m==='nested'?'Narrow':m[0].toUpperCase()+m.slice(1)}</button>`).join('')}</div><div class="target">${esc(captured.bucketName+'/'+captured.prefix)}</div>${mode==='depth'?`<p class="muted">Display only discovered folders in explicitly enabled buckets.</p>${buckets.length?buckets.map((b,i)=>{const scope=depthScopes.find(s=>scopeKey(s.target)===scopeKey(b));return `<label><input data-bucket="${i}" type="checkbox" ${scope?'checked':''}> ${esc(b.bucketName)} <input data-depth="${i}" aria-label="Display depth for ${esc(b.bucketName)}" type="number" min="1" value="${scope?.maxDepth??10}"></label>`;}).join(''):'<p>Expand authorized accounts to load their buckets first.</p>'}`:`<label>Menu Title <input id="title" value="${esc(d.label??'')}" placeholder="${esc(captured.prefix.split('/').filter(Boolean).at(-1)??captured.bucketName)}"></label>${mode==='nested'?`<div class="between"><h2>Menu Titles</h2><button id="hierarchy-toggle">${d.visibilityMode==='hide-all'?'Show All':'Hide All'}</button>${d.visibilityMode&&d.visibilityMode!=='custom'?'<button id="custom-visibility">Restore custom visibility</button>':''}<button id="select-mode" aria-pressed="${selectMode}">Select Mode</button></div><div class="tabs"><button id="select-all">Select All</button><button id="clear-levels">Clear</button><span id="selection-count" class="muted">${selectedLevels.size} selected</span></div><div class="title-row muted"><span></span><span>Actual folder</span><span>Menu title</span></div>${paths.map((p,i)=>`<div class="title-row ${selectedLevels.has(p)?'selected':''} ${levelHidden(d,p)?'hidden-level':''}"><input data-level="${i}" aria-label="Select ${esc(p.split('/').at(-2))}" type="checkbox" ${selectedLevels.has(p)?'checked':''} ${!selectMode||p===captured.prefix?'disabled':''}><span title="${esc(p)}">${esc(p.split('/').at(-2))}</span><input data-alias="${i}" aria-label="Menu title for ${esc(p.split('/').at(-2))}" type="text" value="${esc(d.levels?.[p]?.label??'')}"></div>`).join('')}`:''}`}`;
    dialog(existing?'Edit destination':'+ Right Click',body+'<div id="level-action"></div><details id="editor-advanced"><summary>Advanced menu options</summary><div class="show-controls" id="show-controls"></div>'+destinationSetupDisclosure+'</details>',popupFooter());
    $('#show-controls').innerHTML=showInChrome(display,'data-show')+`<div class="show-mode-actions"><button id="all">All</button><button id="flat" title="Keep checked mode trees; use an unassigned saved Default as a direct choice." aria-pressed="${display.flat}">Flat</button></div>`;
    $$('[data-mode]').forEach(b=>b.onclick=()=>{mode=b.dataset.mode;selectedLevels.clear();render();});
    listen('#title','input',e=>{d.label=e.target.value;if(mode==='nested'&&paths.length){const last=paths.at(-1);d.levels??={};d.levels[last]={...d.levels[last]};if(d.label)d.levels[last].label=d.label;else delete d.levels[last].label;const input=$(`[data-alias="${paths.length-1}"]`);if(input)input.value=d.label;}});
    $$('[data-alias]').forEach(input=>input.oninput=()=>{const p=paths[Number(input.dataset.alias)];d.levels??={};d.levels[p]={...d.levels[p]};if(input.value)d.levels[p].label=input.value;else delete d.levels[p].label;if(p===paths.at(-1)){d.label=input.value;$('#title').value=input.value;}});
    listen('#hierarchy-toggle','click',()=>{d.visibilityMode=d.visibilityMode==='hide-all'?'all':'hide-all';render();});listen('#custom-visibility','click',()=>{d.visibilityMode='custom';render();});listen('#select-mode','click',()=>{selectMode=!selectMode;render();});listen('#select-all','click',()=>{selectMode=true;selectedLevels=new Set(paths.filter(p=>p!==captured.prefix));render();});listen('#clear-levels','click',()=>{selectedLevels.clear();render();});
    $$('[data-level]').forEach(input=>input.onclick=e=>{const i=Number(input.dataset.level);if(e.shiftKey){for(let j=Math.min(i,lastLevel);j<=Math.max(i,lastLevel);j++)selectedLevels.add(paths[j]);}else if(input.checked)selectedLevels.add(paths[i]);else selectedLevels.delete(paths[i]);lastLevel=i;render();});
    if(mode==='nested'&&selectedLevels.size){const hidden=[...selectedLevels].every(p=>levelHidden(d,p));$('#level-action').innerHTML=`<div class="show-controls"><button id="hide-levels" class="${hidden?'':'primary'}">${hidden?'Show':'Hide'} selected</button><span>${selectedLevels.size} selected</span></div>`;listen('#hide-levels','click',()=>{d.levels??={};d.visibilityMode='custom';for(const p of selectedLevels)if(p!==captured.prefix)d.levels[p]={...d.levels[p],hidden:!hidden};render();});}
    $$('[data-show]').forEach(input=>input.onchange=()=>{display[input.dataset.show]=input.checked;render();});listen('#all','click',()=>{display={simple:true,nested:true,depth:true,flat:false};render();});listen('#flat','click',()=>{display.flat=!display.flat;render();});
    const readDepth=()=>{
      depthScopes=[...depthScopes.filter(s=>!buckets.some(b=>scopeKey(b)===scopeKey(s.target))),...$$('[data-bucket]:checked').map(input=>{
        const i=Number(input.dataset.bucket),target=buckets[i],previous=depthScopes.find(s=>scopeKey(s.target)===scopeKey(target));
        return {...previous,target,maxDepth:$('[data-depth="'+i+'"]').valueAsNumber};
      })];
    };
    for(const input of $$('[data-bucket], [data-depth]'))input.oninput=()=>{
      readDepth();
      if(input.matches('[data-bucket]')&&input.checked&&!display.depth){
        display.depth=true;
        $('[data-show="depth"]').checked=true;
      }
    };
    const back=()=>fromManager?manager(existing?.mode??managerDraft.preferredMode??mode,0,managerDraft.attempt?.persisted?null:managerDraft):closeDialog();
    listen('#cancel','click',back);listen('#back-manager','click',back);
    bindDestinationSave(session,mode,()=>{
      const changes=[];
      for(const [m,rec] of Object.entries(drafts).filter(([m])=>m===mode))if(m!=='depth') {
        if(existing)changes.push({type:'updateDestination',mode:m,id:existing.id,label:rec.label??'',...(m==='nested'?{levels:rec.levels??{},...(rec.visibilityMode?{visibilityMode:rec.visibilityMode}:{})}:{})});
        else changes.push({type:'createDestination',mode:m,target:captured,...(rec.label?{label:rec.label}:{}),...(m==='nested'?{levels:rec.levels??{},...(rec.visibilityMode?{visibilityMode:rec.visibilityMode}:{})}:{})});
      }
      if(mode==='depth'){readDepth();if(depthScopes.some(s=>!Number.isSafeInteger(s.maxDepth)||s.maxDepth<1))throw Error('Enter a positive whole number for each selected bucket.');}
      if(mode==='depth')changes.push({type:'setDepthDisplayBuckets',scopes:depthScopes});
      changes.push({type:'setShowInChrome',show:display});
      return [...session.changes,...changes];
    },async result=>{
      if(fromManager)await manager(existing?.mode??mode,0,managerDraft,completedDestinationMessage(result));
      else closeDialog();
    });
  }render();
}
async function manager(filter='simple',page=0,session=null,message=''){
  const ticket=viewEpoch;
  if(!session){await refreshState();if(ticket!==viewEpoch)return;session={base:state,changes:[]};}
  const configuration=destinationDraft(session),product=configuration.product;
  const rows=configuration.configs[filter].destinations??configuration.configs[filter].scopes;
  const total=rows.length,items=rows.slice(page*20,page*20+20);
  const isDepth=filter==='depth';
  const rowLabel=d=>d.label??d.target.prefix.split('/').filter(Boolean).at(-1)??d.target.bucketName;
  const isDefault=d=>!!product.defaultTarget&&targetKey(d.target)===targetKey(product.defaultTarget);
  const pathLabel=t=>accountLabel(connection.accounts?.find(account=>account.id===t.accountId),connection.accounts)+' · '+destinationPath(t);
  const rowHtml=(d,i)=>`<div class="dest-row ${d.hidden?'hidden':''}">
    <div class="manager-row-name"><strong>${esc(rowLabel(d))}</strong><div class="muted" title="${esc(pathLabel(d.target))}">Cloudflare R2 · ${esc(pathLabel(d.target))}</div></div>
    <div class="controls">
      ${isDepth?'':`<button data-default="${i}" aria-pressed="${isDefault(d)}" ${isDefault(d)?'aria-label="Default destination: '+esc(rowLabel(d))+'"':''}>${isDefault(d)?'Default':'Make Default'}</button>`}
      ${isDepth?`<label>Maximum depth <input data-manager-depth="${i}" type="number" min="1" step="1" value="${d.maxDepth}" aria-label="Display depth for ${esc(d.target.bucketName)}"></label>`:
       `<button data-quick="${i}" aria-pressed="${!!d.quick}">${d.quick?'Quick ✓':'Quick Select'}</button><button class="manager-icon" data-edit="${i}" aria-label="Edit Menu Title" title="Edit Menu Title">✎</button>`}
      <button class="manager-icon" data-hide="${i}" aria-label="${isDepth?'Change visibility for '+esc(d.target.bucketName):'Change Visibility'}" aria-pressed="${!d.hidden}" title="Change visibility"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor"><path d="M1 10Q10 -2 19 10Q10 22 1 10Z"/><circle cx="10" cy="10" r="3"/>${d.hidden?'<path d="M2 2L18 18"/>':''}</svg></button>
      <button class="manager-icon" data-delete="${i}" aria-label="${isDepth?'Remove Depth bucket '+esc(d.target.bucketName):'Remove destination configuration'}" title="Remove destination"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor"><path d="M4 5h12M8 5V3h4v2M6 5l1 12h6l1-12M9 8v6m2-6v6"/></svg></button>
    </div></div>`;
  dialog('Destinations',`<div class="destinations-manager">
    <p class="manager-purpose muted">Choose where Chrome’s right-click menu saves files.</p>
    <div class="manager-mode-bar"><div class="tabs" role="group" aria-label="Destination mode">${[['simple','Simple'],['nested','Narrow'],['depth','Depth']].map(([mode,label])=>
     `<button data-manager-mode="${mode}" class="${mode===filter?'active':''}" aria-pressed="${mode===filter}">${label}</button>`).join('')}</div>
     <button id="organize" aria-label="Organize Right-Click">Organize</button></div><button id="add-destination" class="add-destination">+ Add Destination</button>
    <section class="manager-default"><h3>Default Destination</h3><p title="${esc(product.defaultTarget?destinationPath(product.defaultTarget):'')}">${product.defaultTarget?esc(destinationPath(product.defaultTarget)):'No default selected'}</p></section>
    <p class="muted">${connection?.state==='CONNECTED'?'Availability depends on the connected account.':'Reconnect to use saved destinations.'}</p>
    <div id="dest-list"${isDepth?' class="depth-destinations"':''}>${items.map(rowHtml).join('')||'<p class="muted manager-empty">No destinations in this mode.</p>'}</div>
    <div id="destination-delete-confirmation" class="card" role="group" aria-labelledby="destination-delete-title" hidden></div>
    ${isDepth?'<div id="manager-buckets"></div>':''}<button id="browse-destinations">Browse Cloudflare buckets</button>
    <details id="manager-advanced"><summary>Advanced menu options</summary><section class="show-controls manager-chrome">${showInChrome(product.show,'data-manager-show')}</section>${destinationSetupDisclosure}</details></div>`,
    `<div class="dialog-foot manager-footer">${saveFeedback}<nav aria-label="Destination pages"><button id="previous" ${!page?'disabled':''}>Previous</button><span>${total?`${page*20+1}–${Math.min(total,page*20+20)} of ${total}`:'0 destinations'}</span><button id="next" ${(page+1)*20>=total?'disabled':''}>Next</button></nav><button id="cancel-manager">Cancel</button>${saveButton}</div>`);
  const feedback=$('#destination-save-status');
  feedback.textContent=message||(session.changes.length?'Unsaved changes':'');feedback.hidden=false;if(!feedback.textContent)feedback.textContent='Ready';
  const stage=edit=>{
    session.attempt=null;
    if(edit.type==='setShowInChrome')session.changes=session.changes.filter(c=>c.type!==edit.type);
    session.changes.push(edit);feedback.textContent='Unsaved changes';feedback.hidden=false;};
  const rerender=async(nextPage=page)=>{const scroll=$('.dialog-body').scrollTop;await manager(filter,nextPage,session);$('.dialog-body').scrollTop=scroll;};
  const stageScopes=scopes=>{
    session.changes=session.changes.filter(c=>c.type!=='setDepthDisplayBuckets');
    stage({type:'setDepthDisplayBuckets',scopes});
  };
  const withDepthInputs=()=>{
    const inputs=$$('[data-manager-depth]');
    for(const input of inputs)if(!Number.isSafeInteger(input.valueAsNumber)||input.valueAsNumber<1){input.reportValidity();throw Error('Enter a positive whole number for each selected bucket.');}
    return rows.map((scope,i)=>{const input=$('[data-manager-depth="'+(i-page*20)+'"]');return input?{...scope,maxDepth:input.valueAsNumber}:scope;});
  };
  const captureDepth=()=>{
    if(!isDepth)return;
    const scopes=withDepthInputs();
    if(scopes.some((scope,i)=>scope.maxDepth!==rows[i].maxDepth))stageScopes(scopes);
  };
  const update=async(i,key)=>{
    const d=items[i];
    if(isDepth)stageScopes(withDepthInputs().map((s,n)=>n===page*20+i?{...s,hidden:!d.hidden}:s));
    else stage({type:'updateDestination',mode:filter,id:d.id,[key]:!d[key]});
    await rerender();
  };
  $$('[data-default]').forEach(b=>listen('[data-default="'+b.dataset.default+'"]','click',async()=>{
    const d=items[b.dataset.default];stage(isDefault(d)?{type:'clearDefault'}:{type:'makeDefault',target:d.target});await rerender();
  }));
  $$('[data-hide]').forEach(b=>listen('[data-hide="'+b.dataset.hide+'"]','click',()=>update(Number(b.dataset.hide),'hidden')));
  $$('[data-quick]').forEach(b=>listen('[data-quick="'+b.dataset.quick+'"]','click',()=>update(Number(b.dataset.quick),'quick')));
  $$('[data-edit]').forEach(b=>b.onclick=()=>{const d=items[b.dataset.edit];openPopup(d.target,{id:d.id,mode:filter},session);});
  const deletion=$('#destination-delete-confirmation');let deleteReturnButton=null;
  const cancelDeletion=()=>{deletion.hidden=true;$('#save').disabled=false;deleteReturnButton?.focus();};
  deletion.onkeydown=event=>{if(event.key==='Escape'){event.preventDefault();event.stopPropagation();cancelDeletion();}};
  $$('[data-delete]').forEach(button=>{
    const selected=items[Number(button.dataset.delete)],identity=isDepth?scopeKey(selected.target):selected.id;
    button.onclick=()=>{
      deleteReturnButton=button;deletion.innerHTML=`<h3 id="destination-delete-title">Remove ${esc(rowLabel(selected))}?</h3><p>Remove only this menu configuration when you Save. Cloud files and folders are kept.</p><p class="target">${esc(pathLabel(selected.target))}</p><button id="cancel-destination-delete">Cancel</button> <button id="confirm-destination-delete">Remove from draft</button>`;
      button.closest('.dest-row').append(deletion);deletion.hidden=false;$('#save').disabled=true;
      $('#cancel-destination-delete').onclick=cancelDeletion;
      $('#confirm-destination-delete').onclick=async event=>{
        const confirmButton=event.currentTarget;if(confirmButton.disabled)return;confirmButton.disabled=true;
        try{
          const current=destinationDraft(session).configs[filter],present=(current.destinations??current.scopes).some(row=>(isDepth?scopeKey(row.target):row.id)===identity);
          if(!present)throw Error('This destination is no longer in the draft. Reopen Destinations to review it.');
          if(isDepth)stageScopes(withDepthInputs().filter(scope=>scopeKey(scope.target)!==identity));
          else stage({type:'deleteDestinationConfig',mode:filter,id:identity});
          await rerender(Math.min(page,Math.max(0,Math.ceil((total-1)/20)-1)));
          $('#save').focus({preventScroll:true});
        }catch(error){feedback.textContent='Removal could not be staged. '+error.message;feedback.hidden=false;confirmButton.disabled=false;}
      };
      $('#cancel-destination-delete').focus();
    };
  });
  $$('[data-manager-show]').forEach(input=>input.onchange=()=>{
    stage({type:'setShowInChrome',show:{...product.show,...Object.fromEntries($$('[data-manager-show]').map(box=>[box.dataset.managerShow,box.checked]))}});
  });
  $$('[data-manager-mode]').forEach(b=>listen('[data-manager-mode="'+b.dataset.managerMode+'"]','click',()=>{captureDepth();return manager(b.dataset.managerMode,0,session);}));
  listen('#previous','click',()=>{captureDepth();return rerender(page-1);});
  listen('#next','click',()=>{captureDepth();return rerender(page+1);});
  listen('#organize','click',()=>{captureDepth();return organize(session,()=>manager(filter,page,session));});
  listen('#cancel-manager','click',()=>{if(!session.changes.length||confirm('Discard unsaved destination changes?'))closeDialog();});
  listen('#add-destination','click',()=>{captureDepth();session.preferredMode=filter;chooseFixtureDestination(session,filter,page);});
  listen('#browse-destinations','click',async()=>{if((session.changes.length||isDepth&&$$('[data-manager-depth]').some((input,i)=>input.valueAsNumber!==items[i].maxDepth))&&!confirm('Discard unsaved destination edits and browse Cloudflare buckets?'))return;closeDialog();await show('explorer');});
  bindDestinationSave(session,filter,()=>{captureDepth();return session.changes;},result=>manager(filter,page,session,completedDestinationMessage(result)));
  if(isDepth)void loadManagerBuckets();
  async function loadManagerBuckets(){
    const region=$('#manager-buckets');
    if(connection.state!=='CONNECTED')return;
    region.textContent='Loading available buckets…';
    const candidates=[];
    try{
      for(const account of connection.accounts){
        let cursor='';const seen=new Set();
        do{
          const result=await api('listAuthorizedBuckets',{accountId:account.id,...(cursor?{cursor}:{})},{quiet:true});
          if(result.state!=='completed')throw Error(result.code);
          for(const bucket of result.data.buckets)candidates.push({provider:'cloudflare',connectionId:'cloudflare:'+account.id,accountId:account.id,bucketName:bucket.name,prefix:''});
          cursor=result.data.cursor??'';
          if(cursor&&seen.has(cursor))throw Error('PAGINATION_STALLED');
          seen.add(cursor);
        }while(cursor);
      }
      if(!region.isConnected)return;
      const available=[...new Map(candidates.map(t=>[scopeKey(t),t])).values()].filter(t=>!rows.some(row=>scopeKey(row.target)===scopeKey(t)));
      region.innerHTML=available.length?`<label>Add Depth bucket <select id="manager-bucket-choice">${available.map((t,i)=>`<option value="${i}">${esc(available.some(other=>other.bucketName===t.bucketName&&other.accountId!==t.accountId)?t.bucketName+' · '+accountLabel(connection.accounts?.find(account=>account.id===t.accountId),connection.accounts):t.bucketName)}</option>`).join('')}</select></label> <button id="add-manager-bucket">Add</button>`:'';
      if($('#save').disabled||session.attempt?.persisted){region.replaceChildren();return;}
      listen('#add-manager-bucket','click',async()=>{
        const target=available[Number($('#manager-bucket-choice').value)];
        stageScopes([...withDepthInputs(),{target,maxDepth:10}]);
        if(!product.show.depth)stage({type:'setShowInChrome',show:{...product.show,depth:true}});
        await rerender(Math.floor(total/20));
      });
    }catch{region.textContent='Available buckets could not be loaded. Switch back to Depth to retry.';}
  }
}
async function organize(managerDraft,back=closeDialog){
  const spec=await api('previewNativeMenu'),providers=[...new Set(spec.rows.filter(r=>r.origin?.provider).map(r=>r.origin.provider))],placement={...destinationDraft(managerDraft).product.placement};
  dialog('Organize Right-Click',`<p class="muted">The four providers lead; Quick Select shortcuts follow and do not duplicate Cloudflare children.</p>${providers.map((p,i)=>`<div class="settings-row"><span>${esc(p==='cloudflare'?'Cloudflare':p)}</span><button data-placement="${i}">${placement[p]==='other'?'Under REDOWN':'Keep Direct'}</button></div>`).join('')||'<p>No configured providers yet.</p>'}<p id="layout-preview" class="muted"></p>`,`<div class="dialog-foot"><button id="cancel">Cancel</button><button id="save" class="primary">Done</button></div>`);
  const preview=()=>{$('#layout-preview').textContent='Providers → '+providers.filter(p=>placement[p]!=='other').join(', ')+(providers.some(p=>placement[p]==='other')?' → Other Clouds: '+providers.filter(p=>placement[p]==='other').join(', '):'');};preview();
  $$('[data-placement]').forEach(b=>b.onclick=()=>{const p=providers[b.dataset.placement];placement[p]=placement[p]==='other'?'direct':'other';b.textContent=placement[p]==='other'?'Under REDOWN':'Keep Direct';preview();});listen('#cancel','click',back);listen('#save','click',async()=>{
    managerDraft.attempt=null;
    managerDraft.changes.push(...providers.map(p=>({type:'setProviderPlacement',provider:p,placement:placement[p]??'direct'})));
    await back();
  });
}

function chooseFixtureDestination(session,mode,page){
 const choices=[target('redown'),target('redown','Study/'),target('redown','Research/2026/Images/'),target('development'),target('archive')];
 const visible=mode==='depth'?choices.filter(t=>!t.prefix):choices;
 dialog('Choose destination','<p class="muted">Choose an existing Cloudflare location. Fixture data only.</p><label>Account<input value="Demo account" readonly></label><label>Location<select id="fixture-location">'+visible.map((t,i)=>'<option value="'+i+'">'+esc(destinationPath(t))+'</option>').join('')+'</select></label><div class="target" id="picker-preview">'+esc(destinationPath(visible[0]))+'</div><p class="muted">No cloud folders or resources will be created by this lab.</p>','<div class="dialog-foot fixed-actions"><p role="status">Choose a location</p><button id="cancel">Back</button><button class="primary" id="choose-location">Continue</button></div>');
 $('#fixture-location').onchange=()=>$('#picker-preview').textContent=destinationPath(visible[Number($('#fixture-location').value)]);
 $('#cancel').onclick=()=>manager(mode,page,session);
 $('#choose-location').onclick=()=>openPopup(visible[Number($('#fixture-location').value)],null,session);
}

const annotate=()=>{const d=$('#dialog');for(const row of d.querySelectorAll('.dest-row')){const label=row.querySelector('.manager-row-name strong')?.textContent??'';row.dataset.label=label;for(const [sel,name] of [['[data-default]','Default'],['[data-quick]','Quick'],['[data-edit]','Edit'],['[data-hide]','Visibility'],['[data-delete]','Remove']]){const el=row.querySelector(sel);if(el){el.dataset.action=name.toLowerCase();el.setAttribute('aria-label',name+' '+label);}}}};
new MutationObserver(annotate).observe($('#dialog-content'),{childList:true,subtree:true});
