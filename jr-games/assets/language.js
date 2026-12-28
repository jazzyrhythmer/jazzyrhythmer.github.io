(() => {
'use strict';
const copy={"en-US": {"name": "English (US)", "auto": "Automatic", "language": "Language"}, "ko": {"name": "한국어", "auto": "자동 선택", "language": "언어"}, "ja": {"name": "日本語", "auto": "自動選択", "language": "言語"}, "zh-Hans": {"name": "简体中文", "auto": "自动选择", "language": "语言"}, "zh-Hant": {"name": "繁體中文", "auto": "自動選擇", "language": "語言"}, "fr": {"name": "Français", "auto": "Automatique", "language": "Langue"}, "de": {"name": "Deutsch", "auto": "Automatisch", "language": "Sprache"}, "es": {"name": "Español", "auto": "Automático", "language": "Idioma"}, "it": {"name": "Italiano", "auto": "Automatico", "language": "Lingua"}, "pt-BR": {"name": "Português (Brasil)", "auto": "Automático", "language": "Idioma"}, "pt-PT": {"name": "Português (Portugal)", "auto": "Automático", "language": "Idioma"}, "ru": {"name": "Русский", "auto": "Автоматически", "language": "Язык"}, "ar": {"name": "العربية", "auto": "تلقائي", "language": "اللغة"}, "tr": {"name": "Türkçe", "auto": "Otomatik", "language": "Dil"}, "id": {"name": "Bahasa Indonesia", "auto": "Otomatis", "language": "Bahasa"}, "hi": {"name": "हिन्दी", "auto": "स्वचालित", "language": "भाषा"}, "vi": {"name": "Tiếng Việt", "auto": "Tự động", "language": "Ngôn ngữ"}, "th": {"name": "ไทย", "auto": "อัตโนมัติ", "language": "ภาษา"}, "en-GB": {"name": "English (UK)", "auto": "Automatic", "language": "Language"}, "en-AU": {"name": "English (Australia)", "auto": "Automatic", "language": "Language"}};
function resolve(input){
 const l=String(input||'').trim().replaceAll('_','-').toLowerCase();
 const tag=Object.keys(copy).find(k=>k.toLowerCase()===l);
 if(tag)return tag;
 const base=l.split('-')[0];
 if(base==='zh'||base==='yue')return /-hans\b/.test(l)?'zh-Hans':(/-(hant|tw|hk|mo)\b/.test(l)||base==='yue'?'zh-Hant':'zh-Hans');
 if(base==='en')return /-gb\b/.test(l)?'en-GB':/-au\b/.test(l)?'en-AU':'en-US';
 if(base==='pt')return /-pt\b/.test(l)?'pt-PT':'pt-BR';
 if(base==='in')return 'id';
 return Object.hasOwn(copy,base)?base:'en-US'
}
function automaticLocale(){
 return resolve(navigator.languages?.[0]||navigator.language||'en-US')
}

const base = new URL('locales/', document.currentScript.src);
const key = 'jr.music.language';
const legacy = 'jr_games_lang_explicit';
const picker = document.createElement('select');
picker.add(new Option('Automatic', 'auto'));
for (const [tag, locale] of Object.entries(copy)) picker.add(new Option(locale.name, tag));
document.querySelector('[data-game-language]').append(picker);

// Keep source and last output separate. Store lookups and filters can replace
// text after page load. Translated strings are never interpreted as markup.
const original = new WeakMap();
let messages = {};
window.jrGameText = text => Object.hasOwn(messages, text) ? messages[text] : text;
function translate(node, attr) {
  const value = attr ? node.getAttribute(attr) : node.nodeValue;
  if (!value?.trim()) return;
  const record = original.get(node) || {};
  const prior = record[attr];
  const source = prior?.output === value ? prior.source : value;
  const lookup = source.trim().replace(/\s+/g, ' ');
  const output = Object.hasOwn(messages, lookup)
    ? source.replace(/\S[\s\S]*\S|\S/, () => messages[lookup]) : source;
  record[attr] = {source, output};
  original.set(node, record);
  if (output === value) return;
  if (attr) node.setAttribute(attr, output);
  else node.nodeValue = output;
}
const attrs = ['aria-label','alt','title','placeholder'];
// Keep the original URL for English and as a fallback if a localized file
// is unavailable. Cards and quick previews can be created after a language change.
const shots = new WeakMap();
function localizeShot(img) {
  let shot = shots.get(img);
  if (!shot) {
    const original = new URL(img.dataset.imgEn || img.src, document.baseURI);
    const name = original.pathname.split('/').pop()
      .replace(/[-_](en|ko)\.jpg$/, '.jpg').replace(/\.jpg$/, '');
    if (!/^(mp-(arena|box|rush|bubble|story|ward|friends)|tap-(hub|modes|friend-(bo|mora|tum)))$/.test(name)) return;
    shot = {name, original:original.href};
    shots.set(img, shot);
    img.addEventListener('error', () => {
      if (img.src !== shot.original) img.src = shot.original;
    });
  }
  const tag = document.documentElement.lang;
  const shared = tag === 'en-US' || (tag.startsWith('en-') && shot.name.startsWith('tap-'));
  const target = shared ? shot.original : new URL('../screens/' + tag + '/' + shot.name + '.webp', base).href;
  if (img.src !== target) img.src = target;
}
function visit(node) {
  if (node.nodeType === Node.TEXT_NODE) return translate(node);
  if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style,svg,[data-game-language]')) return;
  if (node.tagName === 'IMG') localizeShot(node);
  if (node.tagName === 'A') forwardLocale(node);
  for (const name of attrs) if (node.hasAttribute(name)) translate(node, name);
  for (const child of node.childNodes) visit(child);
}
const observer = new MutationObserver(records => {
  for (const record of records) {
    if (record.type === 'childList') record.addedNodes.forEach(visit);
    else if (record.type === 'attributes') translate(record.target, record.attributeName);
    else translate(record.target);
  }
});
let request = 0;
async function apply(choice) {
  const serial = ++request;
  let tag = choice === 'auto' ? automaticLocale() : resolve(choice);
  let table = {};
  if (Object.hasOwn(copy, tag)) {
    try {
      const response = await fetch(new URL(tag + '.json?v=2', base));
      if (!response.ok) throw Error(response.status);
      table = await response.json();
    } catch (error) {
      console.warn('JR Games locale unavailable', tag, error);
      tag = choice = 'en-US';
    }
  }
  if (serial !== request) return;
  observer.disconnect();
  messages = table;
  const root = document.documentElement;
  root.lang = tag;
  root.dir = tag === 'ar' ? 'rtl' : 'ltr';
  picker.options[0].text = copy[tag].auto;
  picker.setAttribute('aria-label',copy[tag].language);
  picker.value = choice === 'auto' ? choice : tag;
  window.dispatchEvent(new Event('jr-games-locale'));
  visit(document.body);
  visit(document.querySelector('title'));
  translate(document.querySelector('meta[name="description"]'), 'content');
  observer.observe(document.body, {childList:true, subtree:true, characterData:true, attributes:true, attributeFilter:attrs});
}
// Carry shared language URLs through the catalog without changing a visitor's
// stored preference when they open a link sent by another player.
function forwardLocale(link) {
  const choice = new URL(location.href).searchParams.get('lang');
  if (!choice || !link.matches('a[href]') || link.getAttribute('href').startsWith('#')) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || !/^\/(jr-games|games)\//.test(url.pathname)) return;
  url.searchParams.set('lang', choice === 'auto' ? choice : resolve(choice));
  link.href = url.href;
}
function initial() {
  let saved;
  try { saved = localStorage.getItem(key) || localStorage.getItem(legacy); } catch {}
  return new URL(location.href).searchParams.get('lang') || saved || 'en-US';
}
picker.addEventListener('change', () => {
  const choice = picker.value;
  try {
    if (choice === 'auto') localStorage.removeItem(key);
    else localStorage.setItem(key, choice);
    if (choice === 'auto') localStorage.setItem(legacy, choice);
    else localStorage.removeItem(legacy);
  } catch {}
  const url = new URL(location.href);
  url.searchParams.set('lang',choice);
  history.replaceState(history.state,'',url);
  apply(choice);
});
window.addEventListener('languagechange', () => { if (picker.value === 'auto') apply('auto'); });
window.addEventListener('pageshow', event => { if (event.persisted) apply(initial()); });
apply(initial());
})();
