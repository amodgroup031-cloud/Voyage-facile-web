/* =====================================================================
   VOYAGE FACILE — écran de l'assistant (application et site)
   L'assistant répond grâce à la fonction serveur "vf-ia".
   Les prix affichés viennent du serveur ; la demande n'est envoyée
   qu'après le bouton « Confirmer et envoyer » du client.
   ===================================================================== */
(function () {
  const CFG = window.VF_CONFIG;
  const host = document.getElementById('assistant');
  if (!host || !CFG) return;
  const URL_IA = CFG.SUPABASE_URL + '/functions/v1/vf-ia';
  const IC = (n, t) => (window.ico ? window.ico(n, t) : '');
  const URL_API = CFG.SUPABASE_URL + '/functions/v1/vf-api';
  const ech = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const T = (s, v) => window.L ? L.t(s, v) : (v ? s.replace(/\{(\w+)\}/g, (_, k) => v[k] != null ? v[k] : '') : s);
  const LOC = (window.L && L.loc) || 'fr-FR';
  const ORIG = (window.Pays && Pays.aeroport()) || null;
  const fgnf = n => Math.round(n).toLocaleString(LOC).replace(/[  ]/g, ' ') + ' GNF';
  const ouvrirLien = url => (window.ouvrir ? window.ouvrir(url) : window.open(url, '_blank'));
  const lire = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const ecrire = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  // Suggestions adaptées à la ville du client
  function suggestions(){
    const en = window.L && L.code === 'en';
    const dubai = en ? 'Dubai' : 'Dubaï';
    // Ville du client inconnue : suggestions valables partout dans le monde
    if (!ORIG) return [T('Je veux un billet pour {d}', { d: 'Paris' }), T('Un vol pour {d} le mois prochain', { d: dubai }),
      T('Faut-il un visa pour {d} ?', { d: dubai }), T('Où en est ma demande ?'), T('Je cherche un hôtel à {v}', { v: 'Istanbul' })];
    const o = ORIG.ville, code = ORIG.code;
    const loin = code === 'CDG' ? 'Dakar' : 'Paris';
    const proche = code === 'DSS' ? 'Abidjan' : code === 'DXB' ? 'Istanbul' : window.Pays && Pays.afrique ? 'Dakar' : dubai;
    return [T('Je veux un billet {o} – {d}', { o, d: loin }), T('Un vol direct pour {d} la semaine prochaine', { d: proche }),
      T('Faut-il un visa pour {d} ?', { d: code === 'DXB' ? 'Istanbul' : dubai }), T('Où en est ma demande ?'), T('Je cherche un hôtel à {v}', { v: code === 'DXB' ? 'Istanbul' : dubai })];
  }
  // Discussions gardées sur l'appareil : « Nouvelle discussion » n'efface rien,
  // les anciennes se rouvrent depuis « Mes discussions ».
  // vf_ia_discussions = [{ id, titre, cree, maj, hist:[{role, content, cartes?}], etat }]
  const MAX_DISC = 30;
  let DISC = lire('vf_ia_discussions', []);
  if (!Array.isArray(DISC)) DISC = [];
  // Ancienne version : une seule discussion (vf_ia_hist) → première discussion de la liste
  const ancien = lire('vf_ia_hist', null);
  if (Array.isArray(ancien) && ancien.length && !DISC.length) {
    DISC.push({ id: 'd' + Date.now().toString(36), titre: titreDe(ancien), cree: new Date().toISOString(), maj: new Date().toISOString(), hist: ancien, etat: lire('vf_ia_etat', {}) });
    ecrire('vf_ia_discussions', DISC);
  }
  try { localStorage.removeItem('vf_ia_hist'); localStorage.removeItem('vf_ia_etat'); } catch (e) {}
  let COURANTE = lire('vf_ia_courante', null);
  const disc = DISC.find(d => d.id === COURANTE);
  let HIST = disc ? disc.hist : [];       // [{role, content, cartes?}]
  let ETAT = disc ? (disc.etat || {}) : {};
  if (!disc) COURANTE = null;
  let occupe = false;
  function titreDe(h){
    const m = (h || []).find(x => x.role === 'user');
    const t = m ? String(m.content).replace(/\s+/g, ' ').trim() : '';
    return t.length > 60 ? t.slice(0, 57) + '…' : t;
  }

  if (!document.getElementById('ia-hist-css')) {
    const st = document.createElement('style'); st.id = 'ia-hist-css';
    st.textContent = `.ia{position:relative}
.ia-btns{margin-left:auto;display:flex;gap:6px}
.ia-btns .ia-new{margin-left:0;display:inline-flex;align-items:center;gap:4px;min-height:36px}
.ia-liste{position:absolute;left:0;right:0;top:59px;bottom:0;background:#f6f8fb;z-index:5;overflow-y:auto;padding:12px 14px}
.ia-liste-tete{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.ia-liste-tete b{font-size:17px;color:var(--navy,#0b2545)}
.ia-liste-nouv{width:100%;min-height:46px;border-radius:12px;border:1.5px dashed #c9d6e6;background:#fff;color:var(--navy,#0b2545);font:inherit;font-weight:700;margin-bottom:10px;cursor:pointer}
.ia-disc{display:flex;align-items:stretch;background:#fff;border:1px solid var(--line,#dde5ee);border-radius:12px;margin-bottom:8px;overflow:hidden}
.ia-disc.active{border-color:#f28c28;box-shadow:inset 3px 0 0 #f28c28}
.ia-disc-o{flex:1;text-align:left;background:none;border:0;padding:10px 12px;font:inherit;cursor:pointer;min-height:56px}
.ia-disc-o b{display:block;color:var(--navy,#0b2545);font-size:14.5px;line-height:1.3}
.ia-disc-o span{display:block;color:#64748b;font-size:12.5px;margin-top:2px}
.ia-disc-x{background:none;border:0;border-left:1px solid var(--line,#dde5ee);color:#b42318;width:48px;cursor:pointer;display:grid;place-items:center}
.ia-liste-vide{color:#64748b;text-align:center;padding:24px 8px}
.ia-mic,.ia-son{flex:none;width:46px;min-height:46px;border-radius:12px;border:1.5px solid var(--line,#dde5ee);background:#fff;color:var(--navy,#0b2545);display:grid;place-items:center;cursor:pointer;padding:0}
.ia-mic[hidden],.ia-son[hidden]{display:none}
.ia-son{width:36px;min-height:36px;border-radius:999px;border-width:1px}
.ia-son.on{background:var(--navy,#0b2545);color:#fff;border-color:var(--navy,#0b2545)}
.ia-mic.ecoute{background:#d92d20;border-color:#d92d20;color:#fff;animation:iaPouls 1.2s ease-in-out infinite}
.ia-ecoute{display:flex;align-items:center;gap:8px;padding:8px 12px;font-size:14.5px;font-weight:700;color:#b42318;background:#fff;border-top:1px solid var(--line,#dde5ee)}
.ia-ecoute[hidden],.ia-ecoute button[hidden]{display:none}
.ia-ecoute[data-etat="reflexion"]{color:#64748b}.ia-ecoute[data-etat="parole"]{color:var(--navy,#0b2545)}
.ia-ecoute-b{margin-left:auto;display:flex;gap:6px;flex:none}
.ia-ecoute button{min-height:38px;border-radius:999px;border:1.5px solid var(--line,#dde5ee);background:#fff;color:var(--navy,#0b2545);font:inherit;font-size:13.5px;font-weight:700;padding:0 12px;cursor:pointer}
.ia-ecoute #iaFin{background:#d92d20;border-color:#d92d20;color:#fff}
@keyframes iaPouls{0%,100%{box-shadow:0 0 0 0 rgba(217,45,32,.45)}50%{box-shadow:0 0 0 9px rgba(217,45,32,0)}}
@media (prefers-reduced-motion:reduce){.ia-mic.ecoute{animation:none}}
@media (max-width:380px){.ia-btns .ia-new span{display:none}}`;
    document.head.appendChild(st);
  }
  host.innerHTML = `
    <div class="ia">
      <div class="ia-head"><div class="ia-av"><svg width="26" height="26" viewBox="14 0 112 112" aria-hidden="true"><path d="M56 100 C56 100 22 70 22 45 C22 26 37 11 56 11 C75 11 90 26 90 45 C90 70 56 100 56 100 Z" fill="#fff"/><path d="M40 46 L52 58 L73 35" fill="none" stroke="#0b2545" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div><b>Assistant VOYAGE FACILE</b><span>● Disponible 24 h/24</span></div>
        <div class="ia-btns"><button type="button" class="ia-son" id="iaSon" aria-pressed="false" aria-label="Lire les réponses à voix haute" title="Lire les réponses à voix haute"></button>
        <button type="button" class="ia-new" id="iaListe" aria-label="Mes discussions">${IC('message-circle', 16) || '☰'} <span>Mes discussions</span></button>
        <button type="button" class="ia-new" id="iaNew" aria-label="Nouvelle discussion">＋ <span>Nouvelle</span></button></div></div>
      <div class="ia-liste" id="iaListePanneau" hidden></div>
      <div class="ia-msgs" id="iaMsgs" aria-live="polite"></div>
      <div class="ia-chips" id="iaChips">${suggestions().map(t => `<button type="button">${ech(t)}</button>`).join('')}</div>
      <div class="ia-ecoute" id="iaEcoute" hidden><span id="iaEtatTxt" role="status" aria-live="polite"></span>
        <span class="ia-ecoute-b"><button type="button" id="iaCouper" hidden>Couper et parler</button><button type="button" id="iaFin">Terminer</button></span></div>
      <form class="ia-compose" id="iaForm"><label for="iaIn" class="sr">Votre message</label>
        <button type="button" class="ia-mic" id="iaMic" aria-label="Parler à l'assistant" title="Parler à l'assistant" hidden><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4"/></svg></button>
        <textarea id="iaIn" rows="1" placeholder="Écrivez votre message…"></textarea>
        <button class="btn btn-or" type="submit" id="iaSend">Envoyer</button></form>
    </div>`;
  const $m = host.querySelector('#iaMsgs');

  function md(t) {
    let s = ech(t).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const out = []; let liste = false;
    for (const l of s.split('\n')) {
      const m = l.match(/^\s*(?:[-•*]|\d+[.)])\s+(.*)/);
      if (m) { if (!liste) { out.push('<ul>'); liste = true; } out.push('<li>' + m[1] + '</li>'); }
      else { if (liste) { out.push('</ul>'); liste = false; } out.push(l ? l + '<br>' : '<br>'); }
    }
    if (liste) out.push('</ul>');
    return out.join('').replace(/(<br>)+$/, '');
  }
  const bas = () => { $m.scrollTop = $m.scrollHeight; };
  function bulle(cls, html) { const d = document.createElement('div'); d.className = 'ia-m ' + cls; d.innerHTML = html; $m.appendChild(d); bas(); return d; }

  const hm = iso => (iso || '').slice(11, 16);
  const jr = iso => { const d = new Date((iso || '').slice(0, 10) + 'T12:00:00'); return isNaN(d) ? '' : d.toLocaleDateString(LOC, { weekday: 'short', day: 'numeric', month: 'short' }); };
  const dur = m => m ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : '';
  const ligne = (t, titre) => !t ? '' : `<div class="ia-leg"><span class="muted">${ech(T(titre))} · ${ech(jr(t.depart_heure))}</span><br><b>${ech(hm(t.depart_heure))}</b> ${ech(t.depart_aeroport)} → <b>${ech(hm(t.arrivee_heure))}</b> ${ech(t.arrivee_aeroport)} <span class="muted">· ${ech(dur(t.duree_min))} · ${t.escales ? ech(T('{n} escale(s)', { n: t.escales })) : T('direct')}</span></div>`;

  function carteOffres(c) {
    const d = document.createElement('div'); d.className = 'ia-card';
    let offres = [...c.offres].sort((a, b) => a.total_gnf - b.total_gnf);
    if (c.direct) { const dir = offres.filter(o => o.aller.escales === 0 && (!o.retour || o.retour.escales === 0)); if (dir.length) offres = dir; }
    const visibles = offres.slice(0, 5);
    d.innerHTML = `<h4>${IC('plane',18)} ${T('{n} vol(s) trouvé(s) · {p} passager(s)', { n: offres.length, p: c.passagers })}</h4>` + visibles.map(o => `
      <div class="ia-offer"><div class="muted">${ech(o.aller.compagnie)} ${window.Transit ? Transit.badge(o) : ''}</div>${ligne(o.aller, 'Aller')}${ligne(o.retour, 'Retour')}
        <div class="ia-row"><b>${window.Devise ? Devise.html(o.total_gnf) : fgnf(o.total_gnf)}</b><button type="button" class="btn btn-or" data-i="${o.i}" data-c="${ech(o.aller.compagnie)}" data-h="${ech(hm(o.aller.depart_heure))}">Choisir ce vol</button></div></div>`).join('') +
      (offres.length > visibles.length ? `<p class="muted">${T('{n} autre(s) vol(s) : demandez-moi « plus rapide », « direct » ou une compagnie précise.', { n: offres.length - visibles.length })}</p>` : '') +
      `<p class="muted">${T('Prix total, confirmé par votre conseiller avant paiement.')}</p>`;
    d.querySelectorAll('[data-i]').forEach(b => b.onclick = () => envoyer(T('Je choisis le vol n°{i} ({c}, départ {h}).', { i: b.dataset.i, c: b.dataset.c, h: b.dataset.h })));
    $m.appendChild(d); bas();
  }

  function carteConfirmation(c, idx) {
    const d = document.createElement('div'); d.className = 'ia-card';
    const fait = c.envoye;
    d.innerHTML = `<h4>${IC('file-check-2',18)} Vérifiez votre demande</h4>${ligne(c.offre.aller, 'Aller')}${ligne(c.offre.retour, 'Retour')}
      <div class="muted" style="margin-top:6px">${ech(c.offre.aller.compagnie)}</div>
      ${window.Transit && !fait ? Transit.bloc(c.offre, { vide: false }) : ''}
      <div style="margin:6px 0"><b>Passager(s) :</b> ${c.passagers.map(p => ech(T({ m:'M. ', f:'Mme ', mlle:'Mlle ' }[p.civilite] || '') + p.prenom + ' ' + p.nom)).join(', ')}</div>
      <div><b>WhatsApp :</b> ${ech(c.telephone)}</div>
      <div class="ia-row" style="margin-top:8px"><span>Total</span><b style="text-align:right">${window.Devise ? Devise.html(c.offre.total_gnf) : fgnf(c.offre.total_gnf)}</b></div>
      ${fait ? `<div class="ok" style="margin-top:10px">${IC('circle-check',18)} Demande envoyée · Référence <b>${ech(c.reference)}</b></div>`
             : `<button type="button" class="btn btn-or w100" style="margin-top:10px">Confirmer et envoyer</button>
                <p class="muted" style="margin-top:6px">Un conseiller vérifie le prix avec la compagnie et vous contacte sur WhatsApp avant tout paiement.</p>`}`;
    const b = d.querySelector('button');
    if (b) b.onclick = async () => {
      b.disabled = true; b.textContent = T('Envoi…');
      try {
        const r = await fetch(URL_API, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + CFG.SUPABASE_ANON_KEY },
          body: JSON.stringify({ action: 'demande', recherche_id: c.recherche_id, offre: c.offre_index, passagers: c.passagers, telephone: c.telephone, email: c.email, message: c.message, accord: true, devise: window.Devise ? Devise.code() : 'GNF', langue: window.L ? L.code : 'fr', passeport: window.Transit ? Transit.passeport() : null }) });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(j.erreur || T("L'envoi n'a pas abouti. Réessayez."));
        c.envoye = true; c.reference = j.reference;
        // Le voyage apparaît aussi dans « Mes voyages » (application)
        const v = lire('vf_voyages', []);
        v.unshift({ reference: j.reference, telephone: c.telephone, trajet: c.trajet.replace(/ \(.*\)$/, ''), aller: c.offre.aller, retour: c.offre.retour,
          passagers: c.passagers.map(p => p.prenom + ' ' + p.nom), total: j.total_gnf, cree: new Date().toISOString(), statut: 'nouvelle' });
        ecrire('vf_voyages', v.slice(0, 50));
        // Sur le site : la demande apparaît aussi sur la page « Suivre et payer ma demande »
        const w = lire('vf_web_demandes', []).filter(x => x.reference !== j.reference); w.unshift({ reference: j.reference, telephone: c.telephone }); ecrire('vf_web_demandes', w.slice(0, 20));
        const app = !!document.getElementById('v-voyages');
        const note = app ? T("Votre demande {r} est envoyée. Un conseiller vérifie avec la compagnie et vous écrit sur WhatsApp. Vous pouvez suivre l'avancement dans « Mes voyages ».", { r: j.reference })
          : T("Votre demande {r} est envoyée. Un conseiller vérifie avec la compagnie et vous écrit sur WhatsApp. Suivez l'avancement et payez sur la page « Suivre et payer ma demande » (suivi.html).", { r: j.reference });
        HIST.push({ role: 'assistant', content: note });
        sauver(); d.replaceWith(carteConfirmationNode(c)); bulle('bot', md(note));
      } catch (e) { b.disabled = false; b.textContent = T('Confirmer et envoyer'); bulle('sys', ech(e.message)); }
    };
    return d;
  }
  const carteConfirmationNode = c => carteConfirmation(c);

  function afficherCartes(cartes) {
    for (const c of cartes || []) {
      if (c.type === 'offres') carteOffres(c);
      if (c.type === 'confirmation') { $m.appendChild(carteConfirmation(c)); bas(); }
    }
  }
  // Enregistre la discussion en cours dans la liste (créée au premier message)
  function sauver() {
    if (!HIST.length) {   // discussion redevenue vide (message non parti) : on la retire de la liste
      if (COURANTE) { DISC = DISC.filter(x => x.id !== COURANTE); ecrire('vf_ia_discussions', DISC); COURANTE = null; ecrire('vf_ia_courante', null); }
      return;
    }
    const maintenant = new Date().toISOString();
    let d = DISC.find(x => x.id === COURANTE);
    if (!d) { COURANTE = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); d = { id: COURANTE, cree: maintenant }; DISC.unshift(d); ecrire('vf_ia_courante', COURANTE); }
    Object.assign(d, { titre: titreDe(HIST), maj: maintenant, hist: HIST.slice(-40), etat: ETAT });
    DISC.sort((a, b) => String(b.maj).localeCompare(String(a.maj)));
    DISC = DISC.slice(0, MAX_DISC);
    ecrire('vf_ia_discussions', DISC);
  }
  function nouvelle() {
    Voix.terminer(); Voix.taire();
    HIST = []; ETAT = {}; COURANTE = null; ecrire('vf_ia_courante', null);
    host.querySelector('#iaChips').style.display = ''; fermerListe(); reafficher();
  }
  function ouvrirDiscussion(id) {
    const d = DISC.find(x => x.id === id); if (!d) return;
    COURANTE = id; HIST = d.hist || []; ETAT = d.etat || {}; ecrire('vf_ia_courante', id);
    fermerListe(); reafficher();
  }
  const quand = iso => {
    const t = new Date(iso); if (isNaN(t)) return '';
    const auj = new Date(); auj.setHours(0, 0, 0, 0);
    const j = Math.round((auj - new Date(t.getFullYear(), t.getMonth(), t.getDate())) / 864e5);
    if (j <= 0) return T("Aujourd'hui") + ' · ' + t.toLocaleTimeString(LOC, { hour: '2-digit', minute: '2-digit' });
    if (j === 1) return T('Hier');
    return t.toLocaleDateString(LOC, { day: 'numeric', month: 'short', year: t.getFullYear() === auj.getFullYear() ? undefined : 'numeric' });
  };
  // Liste « Mes discussions »
  function afficherListe() {
    const p = host.querySelector('#iaListePanneau');
    p.innerHTML = `<div class="ia-liste-tete"><b>${T('Mes discussions')}</b><button type="button" class="ia-new" data-l="fermer">${T('Fermer')}</button></div>
      <button type="button" class="ia-liste-nouv" data-l="nouvelle">＋ ${T('Nouvelle discussion')}</button>
      ${DISC.length ? DISC.map(d => `<div class="ia-disc${d.id === COURANTE ? ' active' : ''}" data-id="${ech(d.id)}">
          <button type="button" class="ia-disc-o" data-l="ouvrir"><b>${ech(d.titre || T('Discussion'))}</b><span>${ech(quand(d.maj))} · ${ech(T((d.hist || []).length > 1 ? '{n} messages' : '{n} message', { n: (d.hist || []).length }))}</span></button>
          <button type="button" class="ia-disc-x" data-l="suppr" aria-label="${ech(T('Supprimer'))}">${window.Corbeille ? Corbeille.ICO.poubelle : '✕'}</button></div>`).join('')
        : `<p class="ia-liste-vide">${T('Aucune discussion pour l\'instant. Vos discussions apparaîtront ici.')}</p>`}`;
    p.hidden = false;
    p.querySelectorAll('[data-l]').forEach(b => b.onclick = async () => {
      const a = b.dataset.l, id = b.closest('[data-id]') && b.closest('[data-id]').dataset.id;
      if (a === 'fermer') return fermerListe();
      if (a === 'nouvelle') return nouvelle();
      if (a === 'ouvrir') return ouvrirDiscussion(id);
      if (a === 'suppr') {
        const d = DISC.find(x => x.id === id); if (!d) return;
        const ok = window.Corbeille ? await Corbeille.confirmer({ danger: true, titre: T('Supprimer cette discussion ?'), texte: d.titre || '', oui: T('Supprimer') })
          : window.confirm(T('Supprimer cette discussion ?'));
        if (!ok) return;
        DISC = DISC.filter(x => x.id !== id); ecrire('vf_ia_discussions', DISC);
        if (id === COURANTE) { HIST = []; ETAT = {}; COURANTE = null; ecrire('vf_ia_courante', null); reafficher(); }
        afficherListe();
      }
    });
  }
  function fermerListe() { const p = host.querySelector('#iaListePanneau'); if (!p || p.hidden) return false; p.hidden = true; return true; }

  /* ---------- Voix : conversation en direct avec l'assistant ----------
     Un appui sur le micro ouvre la conversation : l'assistant écoute, répond à voix haute,
     puis écoute de nouveau, jusqu'à « Terminer ».
     Application : modules natifs (micro et synthèse vocale du téléphone).
     Site : fonctions vocales du navigateur quand elles existent. */
  const Voix = (function () {
    const cap = window.Capacitor;
    const natif = !!(cap && cap.isNativePlatform && cap.isNativePlatform());
    const module = n => (natif && cap.isPluginAvailable && cap.isPluginAvailable(n) && cap.Plugins) ? cap.Plugins[n] : null;
    const Ecoute = module('SpeechRecognition'), Lecture = module('TextToSpeech');
    const EcouteWeb = natif ? null : (window.SpeechRecognition || window.webkitSpeechRecognition);
    const syn = natif ? null : window.speechSynthesis;
    const langue = () => (window.L && L.code === 'en') ? 'en-US' : 'fr-FR';
    const attendre = ms => new Promise(r => setTimeout(r, ms));
    const $mic = host.querySelector('#iaMic'), $son = host.querySelector('#iaSon'), $etat = host.querySelector('#iaEcoute');
    const $txt = host.querySelector('#iaEtatTxt'), $couper = host.querySelector('#iaCouper'), $fin = host.querySelector('#iaFin');
    const ICONE_SON = on => `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z"/>${on ? '<path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>' : '<path d="m22 9-6 6M16 9l6 6"/>'}</svg>`;
    const peutLire = !!(Lecture || syn);
    let direct = false, tour = 0, recoWeb = null, lecture = lire('vf_ia_voix', false) === true;

    // Texte dit à voix haute : sans mise en forme, sans liens, pas trop long.
    function pourOreille(t) {
      return String(t || '').replace(/\*\*/g, '').replace(/^\s*(?:[-•*]|\d+[.)])\s+/gm, '').replace(/https?:\/\/\S+/g, '')
        .replace(/VF-([A-Z2-9]{6})/g, (_, r) => 'V F ' + r.split('').join(' ')).replace(/\s*\n+\s*/g, '. ').replace(/\.\s*\./g, '.').replace(/\s+/g, ' ').trim().slice(0, 1200);
    }
    function taire() {
      try { if (Lecture) Lecture.stop().catch(() => {}); } catch (e) {}
      try { if (syn) syn.cancel(); } catch (e) {}
    }
    // Lit le texte ; la promesse se termine quand la lecture est finie (ou coupée).
    function dire(t) {
      t = pourOreille(t); if (!t || !peutLire) return Promise.resolve();
      taire();
      try {
        if (Lecture) return Lecture.speak({ text: t, lang: langue(), rate: 1 }).catch(() => {});
        return new Promise(fini => {
          const u = new SpeechSynthesisUtterance(t); u.lang = langue(); u.onend = u.onerror = () => fini();
          syn.speak(u); setTimeout(fini, 120000);
        });
      } catch (e) { return Promise.resolve(); }
    }
    function arreterEcoute() { try { if (Ecoute) Ecoute.stop().catch(() => {}); else if (recoWeb) recoWeb.stop(); } catch (e) {} }

    // Une écoute : renvoie la phrase entendue, ou '' en cas de silence. Lève une erreur si le micro est refusé.
    async function entendre() {
      if (Ecoute) {
        const d = await Ecoute.available();
        if (!d || !d.available) throw new Error(T("La reconnaissance de la voix n'est pas disponible sur ce téléphone. Vérifiez que l'application Google est installée et à jour."));
        let p = await Ecoute.checkPermissions();
        if (p.speechRecognition !== 'granted') p = await Ecoute.requestPermissions();
        if (p.speechRecognition !== 'granted') throw new Error(T("Autorisez le micro pour parler à l'assistant (Réglages du téléphone → Applications → Voyage Facile → Autorisations)."));
        try { const r = await Ecoute.start({ language: langue(), maxResults: 1, partialResults: false, popup: false }); return (r && r.matches && r.matches[0]) || ''; }
        catch (e) { return ''; }
      }
      return new Promise((ok, ko) => {
        const r = new EcouteWeb(); let texte = '', refus = '';
        r.lang = langue(); r.interimResults = false; r.maxAlternatives = 1;
        r.onresult = e => { texte = (e.results[0] && e.results[0][0] && e.results[0][0].transcript) || ''; };
        r.onerror = e => { refus = e.error; };
        r.onend = () => {
          recoWeb = null;
          if (refus === 'not-allowed' || refus === 'service-not-allowed') ko(new Error(T("Autorisez le micro dans votre navigateur pour parler à l'assistant.")));
          else if (refus === 'network') ko(new Error(T('Pas de connexion Internet. Vérifiez votre réseau.')));
          else ok(texte);
        };
        recoWeb = r; r.start();
      });
    }

    const TEXTES = { ecoute: 'Je vous écoute…', reflexion: 'Je cherche la réponse…', parole: 'Je vous réponds…' };
    function etat(e) {
      $etat.hidden = false; $etat.dataset.etat = e; $txt.textContent = T(TEXTES[e]);
      $couper.hidden = e !== 'parole';
    }
    function terminer() {
      if (!direct) return;
      direct = false; tour++; arreterEcoute(); taire();
      $mic.classList.remove('ecoute'); $etat.hidden = true;
      $mic.setAttribute('aria-label', T("Parler à l'assistant"));
    }
    // Conversation en direct : écouter → répondre à voix haute → écouter de nouveau.
    async function converser() {
      if (occupe) return;
      if (natif && !Ecoute) {   // ancienne application installée : le micro arrive avec la nouvelle version
        const d = bulle('sys', ech(T("Pour parler à l'assistant, installez la dernière version de l'application.")) + ` <button type="button" class="btn btn-or" style="margin-top:8px;min-height:40px">${T('Télécharger la nouvelle version')}</button>`);
        d.querySelector('button').onclick = () => ouvrirLien('https://amodgroup031-cloud.github.io/Voyage-facile-web/app/Voyage-Facile.apk');
        return;
      }
      direct = true; const moi = ++tour; const encore = () => direct && moi === tour;
      let silences = 0;
      taire(); $mic.classList.add('ecoute'); $mic.setAttribute('aria-label', T('Terminer la conversation'));
      try {
        while (encore()) {
          etat('ecoute');
          const texte = String(await entendre() || '').trim();
          if (!encore()) return;
          if (!texte) { if (++silences >= 2) break; continue; }   // deux silences de suite : on s'arrête
          silences = 0;
          etat('reflexion');
          const reponse = await envoyer(texte.charAt(0).toUpperCase() + texte.slice(1), true);
          if (!encore()) return;
          if (reponse == null) break;                             // l'erreur est déjà affichée
          etat('parole');
          await dire(reponse);
          if (!encore()) return;
          await attendre(250);
        }
      } catch (e) { if (encore()) bulle('sys', ech(e.message)); }
      if (encore()) terminer();
    }
    function majSon() { $son.classList.toggle('on', lecture); $son.setAttribute('aria-pressed', String(lecture)); $son.innerHTML = ICONE_SON(lecture); }

    // Le micro s'affiche si l'appareil sait écouter ; dans une ancienne application, il invite à mettre à jour.
    if (Ecoute || EcouteWeb || natif) { $mic.hidden = false; $mic.onclick = () => (direct ? terminer() : converser()); }
    $fin.onclick = terminer;
    $couper.onclick = taire;          // coupe la lecture : la conversation repasse tout de suite à l'écoute
    if (peutLire) { majSon(); $son.onclick = () => { lecture = !lecture; ecrire('vf_ia_voix', lecture); majSon(); if (!lecture) taire(); }; }
    else $son.hidden = true;
    document.addEventListener('visibilitychange', () => { if (document.hidden) { terminer(); taire(); } });
    return { dire, taire, terminer, lecture: () => lecture && peutLire, enDirect: () => direct };
  })();

  function accueil() {
    bulle('bot', md(T("Bonjour et bienvenue chez **VOYAGE FACILE**.\nJe trouve votre vol au meilleur prix, je prépare votre réservation, je suis vos demandes et je réponds à vos questions de voyage (visa, bagages, escales, conseils), à toute heure.\nÉcrivez, ou touchez le micro pour discuter de vive voix. Où souhaitez-vous partir ?")));
  }
  function reafficher() {
    $m.innerHTML = '';
    if (!HIST.length) { accueil(); return; }
    host.querySelector('#iaChips').style.display = 'none';
    for (const h of HIST) { bulle(h.role === 'user' ? 'me' : 'bot', md(h.content)); afficherCartes(h.cartes); }
  }

  async function envoyer(texte, vocal) {
    texte = String(texte || '').trim(); if (!texte || occupe) return null;
    Voix.taire();
    occupe = true; host.querySelector('#iaSend').disabled = true; host.querySelector('#iaChips').style.display = 'none';
    bulle('me', ech(texte));
    HIST.push({ role: 'user', content: texte }); sauver();
    const attente = bulle('bot', '<span class="ia-typing"><i></i><i></i><i></i></span>');
    try {
      const r = await fetch(URL_IA, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: CFG.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + CFG.SUPABASE_ANON_KEY },
        body: JSON.stringify({ messages: HIST.map(h => ({ role: h.role, content: h.content })), etat: ETAT, devise: window.Devise ? Devise.code() : 'GNF', langue: window.L ? L.code : 'fr', origine: ORIG }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.erreur || T("L'assistant ne répond pas. Réessayez."));
      attente.innerHTML = md(j.texte);
      ETAT = j.etat || {};
      HIST.push({ role: 'assistant', content: j.texte, cartes: j.cartes && j.cartes.length ? j.cartes : undefined });
      sauver(); afficherCartes(j.cartes);
      if (!vocal && Voix.lecture()) Voix.dire(j.texte);
      return j.texte;
    } catch (e) {
      attente.remove(); HIST.pop(); sauver();
      const d = bulle('sys', ech(e.message.includes('Failed to fetch') ? T('Pas de connexion Internet. Vérifiez votre réseau.') : e.message) + ` <button type="button" class="btn btn-wa" style="margin-top:8px;min-height:40px">${T('Écrire sur WhatsApp')}</button>`);
      d.querySelector('button').onclick = () => ouvrirLien('https://wa.me/' + CFG.AGENCE_WHATSAPP + '?text=' + encodeURIComponent(texte));
      return null;
    } finally { occupe = false; host.querySelector('#iaSend').disabled = false; }
  }

  host.querySelector('#iaForm').addEventListener('submit', e => { e.preventDefault(); const i = host.querySelector('#iaIn'); const v = i.value; i.value = ''; envoyer(v); });
  host.querySelector('#iaIn').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); host.querySelector('#iaForm').requestSubmit(); } });
  host.querySelectorAll('#iaChips button').forEach(b => b.onclick = () => envoyer(b.textContent));
  host.querySelector('#iaNew').onclick = nouvelle;
  host.querySelector('#iaListe').onclick = () => { const p = host.querySelector('#iaListePanneau'); if (!p.hidden) fermerListe(); else afficherListe(); };
  reafficher();
  window.VFAssistant = { envoyer, fermerListe, nouvelle };
})();
