// Várvédők – nyelvek listája, automatikus felismerés és angol tartalék
// Új nyelv: készíts egy js/lang/xx.js fájlt (I18N.xx={...}), és add hozzá a LANGS listához.
// Ha egy szöveg hiányzik egy nyelvből, az angol változat jelenik meg helyette.
const LANGS=[['en','English'],['hu','Magyar'],['de','Deutsch'],['es','Español'],['fr','Français'],['it','Italiano'],['pt','Português'],['nl','Nederlands'],['pl','Polski'],['tr','Türkçe'],['ru','Русский'],['ja','日本語'],['ko','한국어'],['zh','简体中文']];
const LANG_TAG={zh:'zh-Hans',pt:'pt-BR'};
function detectLang(){const list=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||'en']);
 for(const t of list){const c=String(t).toLowerCase().slice(0,2);if(I18N[c]&&LANGS.some(l=>l[0]===c))return c}return 'en'}
const _packs={};
function deepMerge(base,over){const out={...base};for(const k in over){const v=over[k];out[k]=v&&typeof v==='object'&&!Array.isArray(v)&&base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k])?deepMerge(base[k],v):v}return out}
function langPack(c){if(!I18N[c])c='en';return _packs[c]||(_packs[c]=c==='en'?I18N.en:deepMerge(I18N.en,I18N[c]))}
