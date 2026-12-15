// New lab-only proposal, derived from the Mini 0.1.15 Shelf palette.
// No extension events, provider requests, or save operations are performed.
export function renderMiniSuccess({provider='',editing=false,onDismiss=()=>{}}={}){
 const labels={google:'Google Drive',dropbox:'Dropbox',onedrive:'OneDrive',cloudflare:'Cloudflare R2',local:'Local'};
 const card=document.createElement('section');
 card.className='notice mini-success';card.setAttribute('role','status');
 const style=document.createElement('style');style.textContent=
 '.mini-success{position:relative;box-sizing:border-box;width:min(360px,calc(100% - 32px));margin:100px auto 24px;padding:0;color:#202329;background:#fffdf6;border:2px solid #202329;border-radius:12px;box-shadow:5px 5px 0 #202329;font:14px/1.45 system-ui,sans-serif;isolation:isolate;overflow:visible;text-align:left}'+
 '.mini-success *{box-sizing:border-box}.mini-success .mini-header{display:flex;align-items:center;gap:7px;background:#e1f1e3;padding:8px 12px;border-bottom:2px solid #202329;border-radius:10px 10px 0 0;color:#145839}'+
 '.mini-success .mini-check{display:grid;place-items:center;width:22px;height:22px;flex:none;border:1.5px solid #202329;border-radius:5px;background:#fffdf6;font-size:15px;font-weight:900;line-height:1;box-shadow:1px 1px 0 #202329}'+
 '.mini-success .mini-kicker{font-size:10px;font-weight:900;letter-spacing:.085em;text-transform:uppercase;flex:1}'+
 '.mini-success .mini-close{display:grid;place-items:center;width:24px;height:24px;padding:0;margin:0;flex:none;border:1.5px solid #202329;border-radius:5px;background:#fffdf6;color:#202329;box-shadow:1px 1px 0 #202329;font:800 17px/1 system-ui;cursor:pointer}'+
 '.mini-success .mini-body{position:relative;display:flex;align-items:center;gap:12px;padding:13px 12px 15px 114px;min-height:118px;background:transparent}'+
 '.mini-success .mini-art{position:absolute;left:12px;top:calc(50% - 45px);display:block;width:90px;height:90px;max-width:none;max-height:none;object-fit:contain;margin:0;z-index:2;touch-action:none}'+
 '.mini-success .mini-copy{min-width:0;flex:1}.mini-success h2{font:900 27px/1.05 system-ui,sans-serif;letter-spacing:-.055em;margin:0 0 5px;color:#202329}'+
 '.mini-success p{font:600 13px/1.4 system-ui,sans-serif;margin:0;color:#4d525e;overflow-wrap:anywhere}'+
 '.mini-success .mini-provider{display:inline-block;margin-top:8px;padding:2px 7px;background:#c9d7ff;color:#202329;border:1px solid #202329;border-radius:4px;font-size:11px;font-weight:800;box-shadow:1px 1px 0 #202329}'+
 '.mini-success .mini-provider[hidden]{display:none!important}.mini-success .mini-close:focus-visible{outline:3px solid #315de4;outline-offset:2px}'+
 '@keyframes mini-success-enter{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}'+
 '@keyframes mini-success-art{0%{transform:translateY(5px) scale(.88)}60%{transform:translateY(-4px) scale(1.03)}100%{transform:none}}'+
 '.mini-success[data-replay]{animation:mini-success-enter 220ms ease-out both}.mini-success[data-replay] .mini-art{animation:mini-success-art 360ms ease-out both}@media(prefers-reduced-motion:reduce){.mini-success,.mini-success *{animation:none!important}}';
 document.head.append(style);
 card.innerHTML='<div class="mini-header"><span class="mini-check" aria-hidden="true">✓</span><span class="mini-kicker">Save complete</span><button type="button" class="mini-close" aria-label="Dismiss success preview">×</button></div><div class="mini-body"><img class="mini-art" alt="Cluddy celebrating"><div class="mini-copy"><h2>Saved!</h2><p>File saved successfully.</p><span class="mini-provider" hidden></span></div></div>';
 card.querySelector('.mini-art').src=new URL('./icons/success-cloud-mascot.png',import.meta.url).href;
 const tag=card.querySelector('.mini-provider');tag.textContent=labels[provider]||'';tag.hidden=!Object.hasOwn(labels,provider);
 card.querySelector('.mini-close').onclick=()=>{if(!editing){card.remove();onDismiss();}};
 if(!editing)card.dataset.replay='';
 document.body.append(card);return card;
}
