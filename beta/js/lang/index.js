// Várvédők – nyelvek listája, automatikus felismerés és angol tartalék
// Új nyelv: készíts egy js/lang/xx.js fájlt (I18N.xx={...}), és add hozzá a LANGS listához.
// Ha egy szöveg hiányzik egy nyelvből, az angol változat jelenik meg helyette.

// Kerek zászlók a nyelvválasztóhoz (egyszerű SVG, minden eszközön egyformán látszik)
const FLAG=(()=>{const h=(...c)=>c.map((x,i)=>`<rect y="${i*24/c.length}" width="24" height="${24/c.length+.5}" fill="${x}"/>`).join(''),v=(...c)=>c.map((x,i)=>`<rect x="${i*24/c.length}" width="${24/c.length+.5}" height="24" fill="${x}"/>`).join('');
 const F={en:'<rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#fff" stroke-width="5"/><path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" stroke-width="2"/><path d="M12 0v24M0 12h24" stroke="#fff" stroke-width="7"/><path d="M12 0v24M0 12h24" stroke="#c8102e" stroke-width="4"/>',
  hu:h('#cd2a3e','#fff','#436f4d'),de:h('#000','#dd0000','#ffce00'),es:h('#aa151b','#f1bf00','#f1bf00','#aa151b'),fr:v('#002395','#fff','#ed2939'),it:v('#009246','#fff','#ce2b37'),
  pt:'<rect width="24" height="24" fill="#009c3b"/><path d="M12 4L21 12L12 20L3 12z" fill="#ffdf00"/><circle cx="12" cy="12" r="4.2" fill="#002776"/>',nl:h('#ae1c28','#fff','#21468b'),pl:h('#fff','#dc143c'),
  tr:'<rect width="24" height="24" fill="#e30a17"/><circle cx="10" cy="12" r="5" fill="#fff"/><circle cx="11.3" cy="12" r="4" fill="#e30a17"/><path d="M15.5 12l3-1-1.8 2.6V10.4L18.5 13z" fill="#fff"/>',ru:h('#fff','#0039a6','#d52b1e'),
  ja:'<rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="5.5" fill="#bc002d"/>',ko:'<rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="5" fill="#cd2e3a"/><path d="M7 12a5 5 0 0 0 10 0a2.5 2.5 0 0 0-5 0a2.5 2.5 0 0 1-5 0z" fill="#0047a0"/>',
  zh:'<rect width="24" height="24" fill="#de2910"/><path d="M7 4l1 3h3l-2.5 2 1 3L7 10l-2.5 2 1-3L3 7h3z" fill="#ffde00"/>'};
 return c=>`<svg class="flag" viewBox="0 0 24 24"><clipPath id="fc${c}"><circle cx="12" cy="12" r="12"/></clipPath><g clip-path="url(#fc${c})">${F[c]||''}</g><circle cx="12" cy="12" r="11.3" fill="none" stroke="#0006" stroke-width="1.4"/></svg>`})();
const LANGS=[['en','English'],['hu','Magyar'],['de','Deutsch'],['es','Español'],['fr','Français'],['it','Italiano'],['pt','Português'],['nl','Nederlands'],['pl','Polski'],['tr','Türkçe'],['ru','Русский'],['ja','日本語'],['ko','한국어'],['zh','简体中文']];
const LANG_TAG={zh:'zh-Hans',pt:'pt-BR'};
function detectLang(){const list=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
 for(const t of list){const c=String(t).toLowerCase().slice(0,2);if(I18N[c]&&LANGS.some(l=>l[0]===c))return c}return 'en'}
const _packs={};
function deepMerge(base,over){const out={...base};for(const k in over){const v=over[k];out[k]=v&&typeof v==='object'&&!Array.isArray(v)&&base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k])?deepMerge(base[k],v):v}return out}
function langPack(c){if(!I18N[c])c='en';return _packs[c]||(_packs[c]=c==='en'?I18N.en:deepMerge(I18N.en,I18N[c]))}
