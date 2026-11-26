/* Optional web push, no financial payloads or API secrets. */
let wpOSPromise;
window.walletProLoadOneSignal=function(){
 if(wpOSPromise)return wpOSPromise;
 wpOSPromise=new Promise((resolve,reject)=>{
  const timer=setTimeout(()=>reject(Error('OneSignal non raggiungibile. Riprova online.')),15000);
  const fail=e=>{clearTimeout(timer);reject(e)};
  window.OneSignalDeferred=window.OneSignalDeferred||[];
  window.OneSignalDeferred.push(async OS=>{try{await OS.init({appId:'c3c2efd9-1d3c-4806-aacc-8486e777c0c7',serviceWorkerPath:new URL('OneSignalSDKWorker.js',location.href).pathname,serviceWorkerParam:{scope:new URL('onesignal/',location.href).pathname},notifyButton:{enable:false},autoResubscribe:false,promptOptions:{slidedown:{prompts:[{type:'push',autoPrompt:false}]}}});clearTimeout(timer);resolve(OS);}catch(e){fail(e)}});
  const script=document.createElement('script');script.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';script.async=true;script.onerror=()=>fail(Error('SDK OneSignal non raggiungibile'));document.head.append(script);
 });return wpOSPromise;
};