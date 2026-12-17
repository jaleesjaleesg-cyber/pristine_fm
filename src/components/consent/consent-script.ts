import { analytics } from "@/content/site";

/**
 * Inline <head> script using Google Consent Mode v2 (Advanced).
 * Sets ad/analytics storage to "denied" by default with ads_data_redaction and
 * url_passthrough enabled so ZERO analytics or advertising cookies are stored
 * prior to opt-in, while Google Ads/GA4 receive cookieless measurement pings
 * for tag health and conversion modelling.
 * The `pfm_consent` cookie format (v1:a{0|1}m{0|1}) is unchanged.
 */
export const consentBootstrap = `(function(){
document.documentElement.classList.add('js');
var c=${JSON.stringify({ ga4: analytics.ga4, ads: analytics.ads })};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',true);
window.pfmApplyConsent=function(a,m){
 gtag('consent','update',{analytics_storage:a?'granted':'denied',ad_storage:m?'granted':'denied',ad_user_data:m?'granted':'denied',ad_personalization:m?'granted':'denied'});
};
var v=(document.cookie.match(/(?:^|; )pfm_consent=v1:a([01])m([01])/)||[]);
window.pfmConsentKnown=!!v.length;
if(v.length){window.pfmApplyConsent(v[1]==='1',v[2]==='1');}
gtag('js',new Date());
gtag('config',c.ads);
gtag('config',c.ga4);
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(c.ads);document.head.appendChild(s);
})();`;
