export const baseV4="fd22de6fd0573eeca6cdcff5d2dfd4112d146cc4";
export const notifications=[
  {
    "id": "welcome",
    "title": "Welcome!",
    "family": "welcome",
    "asset": "welcome-mascot.png",
    "source": "extension/welcome-notification.mjs"
  },
  {
    "id": "welcome-home",
    "title": "Welcome Home!",
    "family": "home",
    "asset": "welcome-home-cluddy.png",
    "source": "extension/welcome-home-notification.mjs"
  },
  {
    "id": "attention-google",
    "title": "Authorize to Save! · Google Drive",
    "family": "attention",
    "asset": "cluddy-attention.png",
    "source": "extension/attention-notification.mjs",
    "provider": "google"
  },
  {
    "id": "attention-dropbox",
    "title": "Authorize to Save! · Dropbox",
    "family": "attention",
    "asset": "cluddy-attention.png",
    "source": "extension/attention-notification.mjs",
    "provider": "dropbox"
  },
  {
    "id": "attention-onedrive",
    "title": "Authorize to Save! · OneDrive",
    "family": "attention",
    "asset": "cluddy-attention.png",
    "source": "extension/attention-notification.mjs",
    "provider": "onedrive"
  },
  {
    "id": "attention-cloudflare",
    "title": "Authorize to Save! · Cloudflare R2",
    "family": "attention",
    "asset": "cluddy-attention.png",
    "source": "extension/attention-notification.mjs",
    "provider": "cloudflare"
  },
  {
    "id": "still-open-google",
    "title": "Still Open! · Google Drive",
    "family": "still-open",
    "asset": "cluddy-still-open.png",
    "source": "extension/attention-notification.mjs",
    "provider": "google"
  },
  {
    "id": "still-open-dropbox",
    "title": "Still Open! · Dropbox",
    "family": "still-open",
    "asset": "cluddy-still-open.png",
    "source": "extension/attention-notification.mjs",
    "provider": "dropbox"
  },
  {
    "id": "still-open-onedrive",
    "title": "Still Open! · OneDrive",
    "family": "still-open",
    "asset": "cluddy-still-open.png",
    "source": "extension/attention-notification.mjs",
    "provider": "onedrive"
  },
  {
    "id": "screenshot-cloud",
    "title": "Screenshot Captured · Cloud",
    "family": "capture",
    "asset": "cluddy-screenshot.png",
    "source": "extension/attention-notification.mjs",
    "provider": "google"
  },
  {
    "id": "screenshot-local",
    "title": "Screenshot Captured · Local",
    "family": "capture",
    "asset": "cluddy-screenshot.png",
    "source": "extension/attention-notification.mjs",
    "provider": "local"
  },
  {
    "id": "first-cloud",
    "title": "Your First Cloud!",
    "family": "first",
    "asset": "cluddy-first-cloud.png",
    "source": "extension/first-cloud-notification.mjs",
    "provider": "google"
  },
  {
    "id": "connection-lost",
    "title": "What in Cloudnation?!",
    "family": "reconnect",
    "asset": "cloud-mascot-connection-lost.png",
    "source": "extension/oh-cloud-notification.mjs",
    "provider": "cloudflare"
  },
  {
    "id": "where-did-you-go",
    "title": "Where did you go?",
    "family": "reconnect",
    "asset": "cluddy-where-did-you-go.png",
    "source": "extension/oh-cloud-notification.mjs",
    "provider": "cloudflare",
    "sad": true
  },
  {
    "id": "disconnected-google",
    "title": "Google Drive · Disconnected",
    "family": "reconnect",
    "asset": "google-drive-disconnected.png",
    "source": "extension/oh-cloud-notification.mjs",
    "provider": "google"
  },
  {
    "id": "disconnected-dropbox",
    "title": "Dropbox · Disconnected",
    "family": "reconnect",
    "asset": "dropbox-disconnected.png",
    "source": "extension/oh-cloud-notification.mjs",
    "provider": "dropbox"
  },
  {
    "id": "disconnected-onedrive",
    "title": "OneDrive · Disconnected",
    "family": "reconnect",
    "asset": "onedrive-drift-mascot.webp",
    "source": "extension/oh-cloud-notification.mjs",
    "provider": "onedrive"
  },
  {
    "id": "hello-google",
    "title": "Good to Go! · Google Drive",
    "family": "hello",
    "asset": "google-hello.webp",
    "source": "extension/provider-hello-notification.mjs",
    "provider": "google"
  },
  {
    "id": "hello-dropbox",
    "title": "Good to Go! · Dropbox",
    "family": "hello",
    "asset": "dropbox-hello.webp",
    "source": "extension/provider-hello-notification.mjs",
    "provider": "dropbox"
  },
  {
    "id": "hello-onedrive",
    "title": "Good to Go! · OneDrive",
    "family": "hello",
    "asset": "onedrive-hello.webp",
    "source": "extension/provider-hello-notification.mjs",
    "provider": "onedrive"
  },
  {
    "id": "storage-full",
    "title": "Storage Full!",
    "family": "storage",
    "asset": "storage-full.png",
    "source": "extension/storage-full-notification.mjs"
  },
  {
    "id": "success-cloud",
    "title": "Success! · Cloud Celebration",
    "family": "success",
    "asset": "success-cloud-mascot.png",
    "source": "extension/console-save-notice.js",
    "provider": "google",
    "style": "cloud"
  },
  {
    "id": "success-classic",
    "title": "Success! · Classic R (non-Cluddy reference)",
    "family": "success",
    "asset": "redown-console-r.png",
    "source": "extension/console-save-notice.js",
    "provider": "google",
    "style": "classic",
    "reference": true
  },
  {
    "id": "upload-expression",
    "title": "That's ALOT! · Files uploaded!",
    "family": "success",
    "asset": "wow.png",
    "source": "extension/console-save-notice.js",
    "provider": "google",
    "style": "upload"
  },
  {
    "id": "true-remote",
    "title": "Welcome to True Remote · related dialog",
    "family": "true-remote",
    "asset": "true-remote-mascot.png",
    "source": "extension/app.mjs",
    "reference": true
  }
];

const names={google:'Google Drive',dropbox:'Dropbox',onedrive:'OneDrive',cloudflare:'Cloudflare R2',local:'Local'};
for(const provider of ['dropbox','onedrive','cloudflare','local'])for(const [style,asset] of [['classic','redown-console-r.png'],['cloud','success-cloud-mascot.png'],['upload','wow.png']])notifications.push({id:'success-'+style+'-'+provider,title:'Success · '+names[provider]+' · '+style,family:'success',asset,source:'extension/console-save-notice.js',provider,style});
for(const provider of ['dropbox','onedrive','cloudflare'])notifications.push({id:'first-cloud-'+provider,title:'Your First Cloud!',family:'first',asset:'cluddy-first-cloud.png',source:'extension/first-cloud-notification.mjs',provider});
const plain=(id,title,message,source,kind,error=false,footer=false)=>({id,title,message,source,kind,error,footer,family:'plain',reference:true});
notifications.push(plain('configuration-saved','Configuration saved','Settings saved.','extension/shelf-notifications.mjs','configuration-saved',false,true),plain('shelf-diagnostic-info','Shelf diagnostic · info','Saving remotely…','extension/app.mjs','shelf-diagnostic'),plain('shelf-diagnostic-error','Shelf diagnostic · error','Provider save did not complete.','extension/app.mjs','shelf-diagnostic',true),{id:'preparing-worker',title:'Preparing Worker',family:'loader',source:'extension/preparation-notice.mjs',kind:'preparing-worker',reference:true},plain('initialization-paused','Initialization paused','Initialization paused.','src/aesthetic/visual-feedback.mjs','initialization-paused'),plain('screenshot-complete','Screenshot saved','Screenshot saved.','extension/shelf-notifications.mjs','screenshot-captured'));
for(const [op,messages] of Object.entries({copy:['Copying…','Copied!','Image clipboard unavailable.'],paste:['Pasting…','Pasted!','Paste was not completed.'],move:['Moving files…','Moved!','Move was not completed.'],rename:['Renaming…','Renamed!','Rename was not completed.'],delete:['Deleting…','Deleted!','Delete was not completed.'],mkdir:['Creating folder…','Created!','Folder creation was not completed.']}))for(const [i,message] of messages.entries())notifications.push({...plain('explorer-'+op+'-'+i,'Explorer · '+op+' · '+['pending','success','error'][i],message,'extension/explorer-operation-feedback.mjs','shelf-diagnostic',i===2),explorer:true});

/* New design proposal, not a historical Base V4 renderer. */
const miniSuccess={id:'success-mini',title:'Success · Mini ReDown (new style)',family:'mini-success',asset:'success-cloud-mascot.png',source:'lab: Mini 0.1.15 shelf.css palette',origin:'mini-design-proposal',style:'mini'};
notifications.push(miniSuccess,...Object.keys(names).map(provider=>({...miniSuccess,id:'success-mini-'+provider,provider})));
