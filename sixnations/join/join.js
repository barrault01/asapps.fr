'use strict';
const byId = id => document.getElementById(id);
const lang = navigator.language.split('-')[0];
const words = {
  en: ['Who knows rugby best?', 'Join your friends, predict each match and climb the standings.', 'Copy code', 'Open Six Nations', 'New here? Save your code before installing. Then choose Leagues → Join a league.', 'Code copied', 'This invitation is incomplete. Ask your friend for a new link.', 'Select the code to copy it.'],
  fr: ['Qui connaît le mieux le rugby ?', 'Rejoignez vos amis, pronostiquez chaque rencontre et grimpez au classement.', 'Copier le code', 'Ouvrir Six Nations', 'Première visite ? Gardez ce code avant d’installer l’app. Ensuite, choisissez Ligues → Rejoindre une ligue.', 'Code copié', 'Invitation incomplète. Demandez un nouveau lien à votre ami.', 'Sélectionnez le code pour le copier.'],
  it: ['Chi conosce meglio il rugby?', 'Sfida gli amici, fai i pronostici e scala la classifica.', 'Copia codice', 'Apri Six Nations', 'Salva il codice prima di installare l’app. Poi scegli Leghe → Unisciti a una lega.', 'Codice copiato', 'Invito incompleto. Chiedi un nuovo link.', 'Seleziona il codice per copiarlo.']
};
const labels = Object.hasOwn(words, lang) ? words[lang] : words.en;
document.documentElement.lang = labels === words.en ? 'en' : lang;
document.documentElement.dataset.theme = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
const query = [...new URLSearchParams(location.search)];
const code = query.length === 1 && query[0][0] === 'code' ? query[0][1].toUpperCase() : '';
const valid = /^(R27-|NC26-|RWC27-)?[A-Z0-9]{8}$/.test(code) && !location.hash;
byId('headline').textContent = labels[0];
byId('help').textContent = labels[valid ? 1 : 6];
byId('install').hidden = !valid;
if (valid) {
  byId('ticket').hidden = false;
  byId('code').textContent = code;
  byId('copy').textContent = labels[2];
  byId('open').textContent = labels[3];
  byId('open').href = 'sixnations://league/join?code=' + code;
  byId('install').textContent = labels[4];
  byId('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(code);
      byId('copy').textContent = labels[5];
    } catch { byId('copy').textContent = labels[7]; }
  };
}
if (/iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) byId('play').hidden = true;
if (/Android/.test(navigator.userAgent)) byId('apple').hidden = true;
