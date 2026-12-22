/* global document, window, location, URLSearchParams, Image, setTimeout */
'use strict';

// The original tab keeps the fragment. No room data goes to the store,
// an installation callback, cookies or local storage.
const game = 'https://www.nitrome.com/html5-games/mutiny/';
const ids = ['ngfgbdgalioffkfcdgpbfgkpaoganhje', 'igjaabgfhfjdkbjlgmkikjdanfcnicag'];
const supported =
  'am ar bg bn ca cs da de el en es et fa fi fil fr gu he hi hr hu id it ja kn ko lt lv ml mr ms nl no pl ro ru sk sl sr sv sw ta te th tr uk vi'.split(
    ' ',
  );
const rtlLanguages = ['ar', 'fa', 'he'];
const inviteParam = 'mutiny-invite';
const invitePattern =
  /^MUTINY-(\d{1,5}(?:\.\d{1,5}){0,3})-[ACDEFHJKMNPRTUVWXY2-9]{4}-[ACDEFHJKMNPRTUVWXY2-9]{5}$/;
const maxUrlLength = 2048;
const maxVersionPart = 65535;
const extensionCheckMs = 1000;

const statusLine = document.getElementById('status');
const invite = document.getElementById('invite');
const codeField = document.getElementById('code');
let check = 0;
let messages = {};
function showStatus(text) {
  statusLine.textContent = messages[text] || text;
}

// Only select a bundled, same-origin language file. Never put the invitation
// fragment, browser-provided locale or any user data into a request URL.
function inviteLocale(languages) {
  for (const language of languages) {
    const tag = language.toLowerCase().replaceAll('_', '-');
    const base = tag.split('-')[0];
    if (base === 'zh') {
      return /-(hant|hk|tw|mo)\b/.test(tag) ? 'zh_TW' : 'zh_CN';
    }
    if (base === 'pt') {
      return tag === 'pt-br' ? 'pt_BR' : 'pt_PT';
    }
    if (base === 'es' && tag !== 'es' && tag !== 'es-es') {
      return 'es_419';
    }
    if (base === 'nb' || base === 'nn') {
      return 'no';
    }
    if (base === 'iw') {
      return 'he';
    }
    if (supported.includes(base)) {
      return base;
    }
  }
  return 'en';
}

function localizeInvite(locale, catalog) {
  messages = catalog;
  document.documentElement.lang = locale.replace('_', '-');
  document.documentElement.dir = rtlLanguages.includes(locale) ? 'rtl' : 'ltr';
  const walker = document.createTreeWalker(document.documentElement, 4);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const text = node.nodeValue.trim();
    if (Object.hasOwn(catalog, text)) {
      node.nodeValue = node.nodeValue.replace(text, () => catalog[text]);
    }
  }
  for (const el of document.querySelectorAll('[alt],[aria-label]')) {
    for (const key of ['alt', 'aria-label']) {
      const text = el.getAttribute(key);
      if (text && Object.hasOwn(catalog, text)) {
        el.setAttribute(key, catalog[text]);
      }
    }
  }
  const example = document.querySelector('figure a');
  const image = example.querySelector('img');
  const path = image.getAttribute('src').startsWith('../')
    ? `../store-assets/localized/${locale}/04.png`
    : `locales/${locale}.png`;
  example.href = path;
  image.src = path;
}

const locale = inviteLocale(window.navigator?.languages ?? []);
if (locale !== 'en') {
  // The icon check and redirect can proceed without waiting for translations.
  import(`./locales/${locale}.mjs`)
    .then((module) => localizeInvite(locale, module.default))
    .catch(() => {
      /* Keep the original English page available offline. */
    });
}

function planInvitation(hash, hrefLength) {
  const codes = new URLSearchParams(hash.slice(1)).getAll(inviteParam);
  if (!codes.length) {
    return { kind: 'landing' };
  }
  const code = codes[0]?.toUpperCase();
  const match = invitePattern.exec(code);
  if (
    codes.length !== 1 ||
    !match ||
    hrefLength > maxUrlLength ||
    match[1].split('.').some((part) => Number(part) > maxVersionPart || String(Number(part)) !== part)
  ) {
    return { kind: 'invalid' };
  }
  return { kind: 'valid', code, version: match[1], target: `${game}#${inviteParam}=${code}` };
}

const inspect = () => {
  const current = ++check;
  const { hash, href } = location;
  const plan = planInvitation(hash, href.length);
  const isCurrent = () => current === check && location.hash === hash && location.href === href;
  const landing = plan.kind === 'landing';
  document.getElementById('product').hidden = !landing;
  document.getElementById('room').hidden = landing;
  codeField.value = '';
  document.getElementById('continue').removeAttribute('href');
  document.getElementById('version').textContent = '';
  invite.hidden = true;
  if (landing) {
    statusLine.textContent = '';
    return;
  }
  if (plan.kind === 'invalid') {
    showStatus('This invitation is incomplete. Ask your friend for a new link.');
    return;
  }

  showStatus('Checking for Netplay for Mutiny…');
  const { target, code, version } = plan;
  codeField.value = code;
  document.getElementById('version').textContent = version;
  document.getElementById('continue').href = target;
  let fallbackShown = false;
  function fallback() {
    if (!isCurrent() || fallbackShown) {
      return;
    }
    fallbackShown = true;
    showStatus('You need the Netplay for Mutiny extension in Chrome or Edge to join this room.');
    invite.hidden = false;
  }
  // Only the extension's tiny public icon is readable by this origin.
  // Recheck when the user returns from the store, including after a fresh install.
  let failures = 0;
  for (const id of ids) {
    const icon = new Image();
    icon.onload = () => {
      if (!isCurrent()) {
        return;
      }
      ++check;
      location.replace(target);
    };
    icon.onerror = () => {
      if (++failures === ids.length) {
        fallback();
      }
    };
    icon.src = `chrome-extension://${id}/icons/icon-16.png`;
  }
  setTimeout(fallback, extensionCheckMs);
};

document.getElementById('install').addEventListener('click', () => {
  showStatus('After installing, return to this tab to open your game.');
});
codeField.addEventListener('click', () => codeField.select());
window.addEventListener('hashchange', inspect);
window.addEventListener('focus', inspect);
window.addEventListener('pageshow', inspect);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    inspect();
  }
});
inspect();
