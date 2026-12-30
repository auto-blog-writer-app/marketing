export type ConsentState = "unknown" | "accepted" | "declined";

/** Versioned first-party preference. It holds only "accepted" or "declined". */
export const CONSENT_STORAGE_KEY = "abw-consent-v1";

/**
 * Runs inline before anything else. It denies all four consent fields for
 * everyone and restores the remembered banner state before first paint. It never
 * loads a vendor script; lib/googleTags.ts does that after acceptance.
 */
export const consentBootstrapScript = `(function(){
window.dataLayer=window.dataLayer||[];
window.gtag=function(){window.dataLayer.push(arguments);};
window.gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
var c='unknown';
try{var v=window.localStorage.getItem('${CONSENT_STORAGE_KEY}');if(v==='accepted'||v==='declined'){c=v;}}catch(e){}
document.documentElement.dataset.consent=c;
})();`;
