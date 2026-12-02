import { analytics } from "@/content/site";

/**
 * Inline <head> script, ported from the live site. Sets Google consent mode
 * to "denied" by default and only loads gtag.js after the visitor opts in.
 * The `pfm_consent` cookie format (v1:a{0|1}m{0|1}) is unchanged, so choices
 * made on the old site carry over.
 */
export const consentBootstrap = `(function(){
document.documentElement.classList.add('js');
var c=${JSON.stringify({ ga4: analytics.ga4, ads: analytics.ads })};
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',functionality_storage:'granted',security_storage:'granted'});
gtag('set','ads_data_redaction',true);
gtag('js',new Date());
gtag('config',c.ga4);
gtag('config',c.ads);
var loaded=false;
window.pfmApplyConsent=function(a,m){
 gtag('consent','update',{analytics_storage:a?'granted':'denied',ad_storage:m?'granted':'denied',ad_user_data:m?'granted':'denied',ad_personalization:m?'granted':'denied'});
 if((a||m)&&!loaded){loaded=true;var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(c.ga4);document.head.appendChild(s);}
};
var v=(document.cookie.match(/(?:^|; )pfm_consent=v1:a([01])m([01])/)||[]);
window.pfmConsentKnown=!!v.length;
if(v.length){window.pfmApplyConsent(v[1]==='1',v[2]==='1');}
})();`;
