import { CONSENT_COOKIE } from '@/config/meta';

export const GTM_ID = 'GTM-KSCWDFL3';

// <head> içinde ilk sırada çalışır. Çerez tercihi, GTM yüklenmeden önce Consent Mode'a yazılır.
export const GTM_SNIPPET = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
(function(d){
var c=/(?:^|; )${CONSENT_COOKIE}=granted(?:;|$)/.test(d.cookie)?'granted':'denied';
gtag('consent','default',{ad_storage:c,ad_user_data:c,ad_personalization:c,analytics_storage:c});
gtag('js',new Date());
var s=d.createElement('script');s.async=true;
s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';
d.head.appendChild(s);
})(document);`;
