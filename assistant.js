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
@media (max-width:380px){.ia-btns .ia-new span{display:none}}
.ld{position:fixed;inset:0;z-index:3000;display:flex;flex-direction:column;color:#fff;background:radial-gradient(120% 70% at 50% 28%,#1a3f72 0%,#0b2545 45%,#061a33 100%);overflow:hidden;padding:env(safe-area-inset-top,0px) 0 env(safe-area-inset-bottom,0px);font-family:inherit;-webkit-user-select:none;user-select:none}
.ld[hidden]{display:none!important}
html.ld-ouvert,html.ld-ouvert body{overflow:hidden}
.ld-top{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 16px 0}
.ld-live{display:inline-flex;align-items:center;gap:7px;font-size:13px;font-weight:700;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.14);padding:6px 12px;border-radius:999px;white-space:nowrap}
.ld-live i{width:8px;height:8px;border-radius:50%;background:#3ddc84;box-shadow:0 0 0 4px rgba(61,220,132,.18)}
.ld-fil{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13px;font-weight:600;color:#cfe0f5;background:none;border:0;padding:8px 4px;cursor:pointer}
.ld-orbe{position:relative;width:150px;height:150px;margin:30px auto 0;display:grid;place-items:center;flex:none}
.ld-orbe .c{position:absolute;inset:0;border-radius:50%;transition:all .4s}
.ld-orbe .c1{background:radial-gradient(circle,#f28c28 0%,rgba(242,140,40,0) 70%);opacity:.35;transform:scale(1.25)}
.ld-orbe .c2{border:2px solid rgba(242,140,40,.55);transform:scale(1.12)}
.ld-orbe .c3{border:2px solid rgba(242,140,40,.25);transform:scale(1.32)}
.ld-orbe .noyau{position:relative;width:108px;height:108px;border-radius:50%;background:#0b2545;border:3px solid #f28c28;display:grid;place-items:center;box-shadow:0 0 0 6px rgba(242,140,40,.18),0 14px 40px rgba(242,140,40,.45);transition:border-color .4s,box-shadow .4s}
.ld-orbe .noyau svg{margin:-2px 0 0 4px}
.ld[data-e=ecoute] .c2{animation:ldPouls 1.6s ease-in-out infinite}.ld[data-e=ecoute] .c3{animation:ldPouls 1.6s ease-in-out .4s infinite}
.ld[data-e=reflexion] .noyau{border-color:#8fb6ea;box-shadow:0 0 0 6px rgba(143,182,234,.16),0 14px 40px rgba(60,110,190,.55)}
.ld[data-e=reflexion] .c1{background:radial-gradient(circle,#5b8fd6 0%,transparent 70%)}
.ld[data-e=reflexion] .c2{border:3px dotted rgba(255,255,255,.55);animation:ldTour 2.4s linear infinite}
.ld[data-e=reflexion] .c3{border-color:rgba(255,255,255,.12)}
.ld[data-e=parole] .noyau{border-color:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.14),0 14px 40px rgba(255,255,255,.28)}
.ld[data-e=parole] .c1{background:radial-gradient(circle,#fff 0%,transparent 70%);opacity:.18}
.ld[data-e=parole] .c2{border-color:rgba(255,255,255,.5);animation:ldPouls 1.1s ease-in-out infinite}.ld[data-e=parole] .c3{border-color:rgba(255,255,255,.2)}
.ld[data-e=micoff] .noyau,.ld[data-e=pause] .noyau{border-color:rgba(255,255,255,.28);box-shadow:none;opacity:.75}
.ld[data-e=micoff] .c1,.ld[data-e=pause] .c1{opacity:0}.ld[data-e=micoff] .c2,.ld[data-e=micoff] .c3,.ld[data-e=pause] .c2,.ld[data-e=pause] .c3{border-color:rgba(255,255,255,.12)}
.ld-onde{display:flex;gap:4px;align-items:center;height:34px;justify-content:center;margin-top:20px;flex:none}
.ld-onde b{width:5px;height:8px;border-radius:3px;background:#f28c28;opacity:.4}
.ld[data-e=ecoute] .ld-onde b,.ld[data-e=parole] .ld-onde b{opacity:1;animation:ldBarre 1s ease-in-out infinite}
.ld[data-e=parole] .ld-onde b{background:#fff}
.ld-onde b:nth-child(2){animation-delay:-.7s}.ld-onde b:nth-child(3){animation-delay:-.2s}.ld-onde b:nth-child(4){animation-delay:-.9s}.ld-onde b:nth-child(5){animation-delay:-.4s}
.ld-onde b:nth-child(6){animation-delay:-.6s}.ld-onde b:nth-child(7){animation-delay:-.1s}.ld-onde b:nth-child(8){animation-delay:-.8s}.ld-onde b:nth-child(9){animation-delay:-.3s}.ld-onde b:nth-child(10){animation-delay:-.5s}
.ld-etat{text-align:center;font-size:21px;font-weight:800;margin-top:12px;flex:none}
.ld-aide{text-align:center;font-size:13.5px;color:#a9bfdb;margin:4px 24px 0;flex:none}
.ld-txt{flex:1;min-height:0;overflow:hidden;padding:16px 22px 4px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 16%);mask-image:linear-gradient(to bottom,transparent 0,#000 16%)}
.ld-moi{align-self:flex-end;max-width:85%;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.12);padding:9px 13px;border-radius:16px 16px 4px 16px;font-size:15.5px;color:#e6eefa;flex:none}
.ld-moi.encours{border-style:dashed;color:#fff}
.ld-moi.encours::after{content:"";display:inline-block;width:2px;height:17px;background:#f28c28;margin-left:3px;vertical-align:-3px;animation:ldCurseur 1s steps(1) infinite}
.ld-rep{font-size:19px;line-height:1.5;font-weight:600;color:#fff;flex:none;overflow-wrap:anywhere}
.ld-rep .av{display:none}
.ld-rep .mot{background:#f28c28;color:#0b2545;border-radius:5px;padding:0 3px;margin:0 -3px}
.ld-err{font-size:16px;color:#ffd0c4}
.ld-plus{display:flex;flex-direction:column;gap:10px;flex:none}
.ld-cartes{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.ld-carte{flex:0 0 78%;background:#fff;color:#0b2545;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.35}
.ld-carte>div{display:flex;justify-content:space-between;gap:8px;margin-bottom:3px}.ld-carte b{font-size:15px}.ld-carte .p{color:#c95a12;font-weight:800;font-size:14.5px;white-space:nowrap}
.ld-voir{align-self:flex-start;background:#f28c28;color:#0b2545;border:0;border-radius:999px;font:inherit;font-weight:800;padding:10px 18px;font-size:14px;cursor:pointer}
.ld-bas{display:flex;justify-content:center;gap:26px;padding:14px 0 22px;flex:none}
.ld-b{display:flex;flex-direction:column;align-items:center;gap:6px;font:inherit;font-size:12px;color:#cfe0f5;background:none;border:0;cursor:pointer;min-width:64px}
.ld-b em{font-style:normal}
.ld-b span{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.16);color:#fff}
.ld-b.off span{background:#d92d20;border-color:#d92d20}
.ld-b.fin span{background:#fff;color:#0b2545;border:0}
@keyframes ldPouls{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes ldTour{to{transform:scale(1.14) rotate(360deg)}}
@keyframes ldBarre{0%,100%{height:8px}50%{height:30px}}
@keyframes ldCurseur{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.ld *{animation-duration:2.5s!important}}
@media (max-height:640px){.ld-orbe{width:110px;height:110px;margin-top:16px}.ld-orbe .noyau{width:80px;height:80px}.ld-orbe .noyau svg{width:52px;height:52px}.ld-onde{margin-top:12px}}`;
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
        <span class="ia-ecoute-b"><button type="button" id="iaPlein" hidden>Plein écran</button><button type="button" id="iaCouper" hidden>Couper et parler</button><button type="button" id="iaFin">Terminer</button></span></div>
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

  /* ---------- Voix : « Discussion en direct » avec l'assistant ----------
     Un appui sur le micro ouvre un écran plein : l'assistant écoute (vos mots s'écrivent pendant que vous parlez),
     répond à voix haute en écrivant chaque mot au moment où il le dit, puis réécoute tout seul, sans toucher l'écran.
     Toucher l'écran pendant qu'il parle lui coupe la parole. Après une minute de silence, il se met en pause.
     Application : modules natifs (micro et voix du téléphone, avec les mots entendus et les mots prononcés).
     Site : fonctions vocales du navigateur quand elles existent. */
  let dernieresCartes = [];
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
    const $txt = host.querySelector('#iaEtatTxt'), $couper = host.querySelector('#iaCouper'), $fin = host.querySelector('#iaFin'), $plein = host.querySelector('#iaPlein');
    const SVG = (d, t = 24) => `<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const D_HP = '<path d="M11 5 6 9H2v6h4l5 4z"/>', D_ONDES = '<path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>', D_BARRE = '<path d="m22 9-6 6M16 9l6 6"/>';
    const D_MIC = '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>', D_MIC_OFF = D_MIC + '<path d="M3 3l18 18"/>';
    const ICONE_SON = on => SVG(D_HP + (on ? D_ONDES : D_BARRE), 18);
    const peutLire = !!(Lecture || syn);
    let direct = false, tour = 0, recoWeb = null, lecture = lire('vf_ia_voix', false) === true;
    let micOn = true, sonDirect = true, etatCourant = '', repris = false;

    /* ----- L'écran plein ----- */
    const $ld = document.createElement('div');
    $ld.className = 'ld'; $ld.hidden = true; $ld.setAttribute('role', 'dialog'); $ld.setAttribute('aria-modal', 'true'); $ld.setAttribute('aria-label', T('Discussion en direct'));
    $ld.innerHTML = `
      <div class="ld-top"><span class="ld-live"><i></i>${ech(T('Discussion en direct'))}</span>
        <button type="button" class="ld-fil" id="ldFil">${SVG('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>', 18)}${ech(T('Voir le fil'))}</button></div>
      <div class="ld-orbe" aria-hidden="true"><i class="c c1"></i><i class="c c3"></i><i class="c c2"></i>
        <div class="noyau"><svg width="70" height="70" viewBox="14 0 112 112"><path d="M56 100 C56 100 22 70 22 45 C22 26 37 11 56 11 C75 11 90 26 90 45 C90 70 56 100 56 100 Z" fill="#ffffff"/><path d="M56 100 C56 100 22 70 22 45 C22 26 37 11 56 11 Z" fill="#dfe8f3"/><path d="M40 46 L52 58 L73 35" fill="none" stroke="#0b2545" stroke-width="9.5" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(96 18) rotate(-40) scale(1.25)" d="M17 0 C17 -1.5 15.6 -2.5 13 -2.5 L4.6 -2.5 L-4.8 -15.5 L-8.8 -15.5 L-3.4 -2.5 L-10.4 -2.5 L-13.8 -7.6 L-16.4 -7.6 L-14.4 -2 L-15.4 0 L-14.4 2 L-16.4 7.6 L-13.8 7.6 L-10.4 2.5 L-3.4 2.5 L-8.8 15.5 L-4.8 15.5 L4.6 2.5 L13 2.5 C15.6 2.5 17 1.5 17 0 Z" fill="#f28c28"/></svg></div></div>
      <div class="ld-onde" aria-hidden="true">${'<b></b>'.repeat(10)}</div>
      <div class="ld-etat" id="ldEtat" role="status" aria-live="polite"></div>
      <div class="ld-aide" id="ldAide"></div>
      <div class="ld-txt" id="ldTxt"></div>
      <div class="ld-bas">
        <button type="button" class="ld-b" id="ldMic"><span></span><em></em></button>
        <button type="button" class="ld-b" id="ldSon"><span></span><em></em></button>
        <button type="button" class="ld-b fin" id="ldFin"><span>${SVG('<path d="M18 6 6 18M6 6l12 12"/>')}</span><em>${ech(T('Terminer'))}</em></button>
      </div>`;
    document.body.appendChild($ld);
    const $ldTxt = $ld.querySelector('#ldTxt'), $ldEtat = $ld.querySelector('#ldEtat'), $ldAide = $ld.querySelector('#ldAide');
    const $ldMic = $ld.querySelector('#ldMic'), $ldSon = $ld.querySelector('#ldSon');
    function majBoutons() {
      $ldMic.classList.toggle('off', !micOn); $ldMic.querySelector('span').innerHTML = SVG(micOn ? D_MIC : D_MIC_OFF);
      $ldMic.querySelector('em').textContent = T(micOn ? 'Micro' : 'Micro coupé'); $ldMic.setAttribute('aria-pressed', String(!micOn));
      const son = sonDirect && peutLire;
      $ldSon.classList.toggle('off', !son); $ldSon.querySelector('span').innerHTML = SVG(D_HP + (son ? D_ONDES : D_BARRE));
      $ldSon.querySelector('em').textContent = T(son ? 'Son' : 'Son coupé'); $ldSon.setAttribute('aria-pressed', String(!son)); $ldSon.hidden = !peutLire;
    }
    function ecranPlein(oui) {
      $ld.hidden = !oui; document.documentElement.classList.toggle('ld-ouvert', oui);
      if ($plein) $plein.hidden = oui || !direct;
    }
    // Un nouvel échange : l'écran ne garde que la question en cours et sa réponse.
    function nouvelleQuestion() { $ldTxt.innerHTML = ''; const d = document.createElement('div'); d.className = 'ld-moi encours'; $ldTxt.appendChild(d); return d; }

    /* ----- Préparer la réponse : mots affichés, et texte lu avec la place de chaque mot ----- */
    function preparer(t) {
      const lignes = String(t || '').replace(/\*\*/g, '').split('\n').map(l => l.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, '').trim()).filter(Boolean);
      const mots = []; let oral = '';
      lignes.forEach((l, li) => {
        const ws = l.split(/\s+/).filter(Boolean);
        ws.forEach((w, wi) => {
          let o = /^https?:\/\//i.test(w) ? '' : w.replace(/VF-([A-Z2-9]{6})/g, (_, r) => 'V F ' + r.split('').join(' '));
          if (o && wi === ws.length - 1 && li < lignes.length - 1 && !/[.!?:;,]$/.test(o)) o += '.';
          let debut = -1;
          if (o) { if (oral) oral += ' '; debut = oral.length; oral += o; }
          mots.push({ a: w, o: debut, nl: li > 0 && wi === 0 });
        });
      });
      return { mots, oral: oral.slice(0, 3500) };
    }
    // Texte de la conversation écrite lu à voix haute (bouton « Lire les réponses »).
    const pourOreille = t => preparer(t).oral;

    function taire() {
      try { if (Lecture) Lecture.stop().catch(() => {}); } catch (e) {}
      try { if (syn) syn.cancel(); } catch (e) {}
    }
    // Lit le texte ; « surMot » reçoit la position du mot en train d'être prononcé. La promesse finit avec la lecture (ou si on la coupe).
    let surMotCourant = null;
    if (Lecture && Lecture.addListener) { try { Promise.resolve(Lecture.addListener('onRangeStart', i => { if (surMotCourant && i) surMotCourant(i.start); })).catch(() => {}); } catch (e) {} }
    function prononcer(oral, surMot) {
      if (!oral || !peutLire) return Promise.resolve();
      taire(); surMotCourant = surMot || null;
      const fin = () => { surMotCourant = null; };
      try {
        if (Lecture) return Lecture.speak({ text: oral, lang: langue(), rate: 1 }).catch(() => {}).then(fin);
        return new Promise(ok => {
          const u = new SpeechSynthesisUtterance(oral); u.lang = langue();
          u.onboundary = e => { if (surMot && (!e.name || e.name === 'word')) surMot(e.charIndex); };
          u.onend = u.onerror = () => ok();
          syn.speak(u); setTimeout(ok, 180000);
        }).then(fin);
      } catch (e) { fin(); return Promise.resolve(); }
    }
    const dire = t => prononcer(pourOreille(t));

    /* ----- Écouter : renvoie la phrase entendue ('' si silence) ; « surPartiel » reçoit les mots pendant qu'on parle ----- */
    let surPartielCourant = null, finParole = null, autorise = false;
    if (Ecoute && Ecoute.addListener) {
      try { Promise.resolve(Ecoute.addListener('partialResults', d => { const m = d && d.matches && d.matches[0]; if (m && surPartielCourant) surPartielCourant(m); })).catch(() => {}); } catch (e) {}
      try { Promise.resolve(Ecoute.addListener('listeningState', d => { if (d && d.status === 'stopped' && finParole) finParole(); })).catch(() => {}); } catch (e) {}
    }
    function arreterEcoute() { try { if (Ecoute) Ecoute.stop().catch(() => {}); else if (recoWeb) recoWeb.stop(); } catch (e) {} }
    async function entendre(surPartiel, encore) {
      if (Ecoute) {
        if (!autorise) {
          const d = await Ecoute.available();
          if (!d || !d.available) throw new Error(T("La reconnaissance de la voix n'est pas disponible sur ce téléphone. Vérifiez que l'application Google est installée et à jour."));
          let p = await Ecoute.checkPermissions();
          if (p.speechRecognition !== 'granted') p = await Ecoute.requestPermissions();
          if (p.speechRecognition !== 'granted') throw new Error(T("Autorisez le micro pour parler à l'assistant (Réglages du téléphone → Applications → Voyage Facile → Autorisations)."));
          autorise = true;
        }
        let texte = '', change = 0;
        surPartielCourant = m => { if (m !== texte) { texte = m; change = Date.now(); if (surPartiel) surPartiel(m); } };
        try { await Ecoute.start({ language: langue(), maxResults: 1, partialResults: true, popup: false }); }
        catch (e) { surPartielCourant = null; return ''; }
        const debut = Date.now();
        await new Promise(ok => {
          let fini = false, iv = null;
          const finir = (ms = 0) => setTimeout(() => { if (!fini) { fini = true; clearInterval(iv); finParole = null; ok(); } }, ms);
          finParole = () => finir(1100);                   // fin de phrase : on laisse arriver le texte final
          iv = setInterval(async () => {
            if (!encore() || !micOn) { arreterEcoute(); return finir(); }
            if (change && Date.now() - change > 1700) { arreterEcoute(); return finir(900); }   // plus de nouveau mot : la question est finie
            if (Date.now() - debut > 30000) { arreterEcoute(); return finir(900); }
            let l = true; try { l = (await Ecoute.isListening()).listening; } catch (e) {}
            if (!l) finir(change ? 1100 : 200);              // silence ou fin de l'écoute du téléphone
          }, 400);
        });
        surPartielCourant = null;
        return texte;
      }
      return new Promise((ok, ko) => {
        const r = new EcouteWeb(); let final = '', provisoire = '', refus = '';
        r.lang = langue(); r.interimResults = true; r.maxAlternatives = 1;
        r.onresult = e => {
          let f = '', p = '';
          for (let i = 0; i < e.results.length; i++) { const x = e.results[i]; const t = (x && x[0] && x[0].transcript) || ''; if (x.isFinal === false) p += t; else f += t; }
          final = f; provisoire = p; if (surPartiel) surPartiel((f + ' ' + p).trim());
        };
        r.onerror = e => { refus = e.error; };
        r.onend = () => {
          recoWeb = null;
          if (refus === 'not-allowed' || refus === 'service-not-allowed') ko(new Error(T("Autorisez le micro dans votre navigateur pour parler à l'assistant.")));
          else if (refus === 'network') ko(new Error(T('Pas de connexion Internet. Vérifiez votre réseau.')));
          else ok((final || provisoire).trim());
        };
        recoWeb = r; r.start();
      });
    }

    /* ----- Parler : la réponse s'écrit mot à mot pendant qu'il la dit ----- */
    function cartesEcran(cartes) {
      const off = (cartes || []).find(c => c.type === 'offres' && c.offres && c.offres.length), conf = (cartes || []).find(c => c.type === 'confirmation');
      if (!off && !conf) return;
      const d = document.createElement('div'); d.className = 'ld-plus';
      if (off) {
        const l = [...off.offres].sort((a, b) => a.total_gnf - b.total_gnf);
        d.innerHTML = `<div class="ld-cartes">${l.slice(0, 3).map(o => `<div class="ld-carte"><div><b>${ech(o.aller.compagnie)}</b><span class="p">${window.Devise ? Devise.html(o.total_gnf) : fgnf(o.total_gnf)}</span></div>
          ${ech(hm(o.aller.depart_heure))} ${ech(o.aller.depart_aeroport)} → ${ech(hm(o.aller.arrivee_heure))} ${ech(o.aller.arrivee_aeroport)}${o.aller.escales ? ' · ' + ech(T('{n} escale(s)', { n: o.aller.escales })) : ''}</div>`).join('')}</div>
          <button type="button" class="ld-voir">${ech(T('Voir les {n} vols', { n: l.length }))}</button>`;
      } else d.innerHTML = `<button type="button" class="ld-voir">${ech(T('Voir et confirmer ma demande'))}</button>`;
      d.querySelector('.ld-voir').onclick = e => { e.stopPropagation(); ecranPlein(false); bas(); };
      $ldTxt.appendChild(d);
    }
    async function parler(texte, cartes) {
      const p = preparer(texte);
      const $rep = document.createElement('div'); $rep.className = 'ld-rep';
      $rep.innerHTML = p.mots.map(m => (m.nl ? '<br>' : '') + `<span class="av">${ech(m.a)}</span>`).join(' ');
      $ldTxt.appendChild($rep);
      const mots = [...$rep.querySelectorAll('span')];
      let cour = -1;
      const montrer = i => {
        i = Math.min(i, mots.length - 1); if (i <= cour) return;
        for (let k = Math.max(cour, 0); k < i; k++) mots[k].className = 'dit';
        mots[i].className = 'mot'; cour = i;
      };
      const tout = () => { mots.forEach(s => { s.className = 'dit'; }); };
      const place = pos => { let i = 0; for (let k = 0; k < p.mots.length; k++) if (p.mots[k].o >= 0 && p.mots[k].o <= pos) i = k; return i; };
      cartesEcran(cartes);
      if (!sonDirect || !peutLire || !p.oral) { tout(); await attendre(400); return; }
      // Le téléphone dit quel mot il prononce ; s'il ne le dit pas, on suit le rythme moyen de la voix.
      let signal = false; const debut = Date.now();
      const rythme = setInterval(() => { if (!signal && Date.now() - debut > 900) montrer(place((Date.now() - debut - 250) * 0.0145)); }, 120);
      await prononcer(p.oral, pos => { signal = true; montrer(place(pos)); });
      clearInterval(rythme); tout();
    }

    /* ----- États ----- */
    const ETATS = {
      ecoute: ['Je vous écoute…', "Parlez quand vous voulez, sans toucher l'écran."],
      reflexion: ['Je cherche la réponse…', 'Un instant.'],
      parole: ['Je vous réponds…', "Touchez l'écran pour me couper la parole."],
      micoff: ['Micro coupé', 'Touchez « Micro » pour reparler.'],
      pause: ['En pause', "Touchez l'écran pour reprendre la discussion."],
    };
    function etat(e) {
      etatCourant = e; $ld.dataset.e = e;
      $ldEtat.textContent = T(ETATS[e][0]); $ldAide.textContent = T(ETATS[e][1]);
      $etat.hidden = false; $etat.dataset.etat = e; $txt.textContent = T(ETATS[e][0]);
      $couper.hidden = e !== 'parole';
    }
    const attendreQue = cond => new Promise(ok => { const iv = setInterval(() => { if (cond()) { clearInterval(iv); ok(); } }, 150); });
    function terminer() {
      if (!direct) return;
      direct = false; tour++; arreterEcoute(); taire(); surPartielCourant = null;
      $mic.classList.remove('ecoute'); $etat.hidden = true; ecranPlein(false);
      $mic.setAttribute('aria-label', T("Parler à l'assistant"));
    }

    // Discussion en direct : écouter → répondre à voix haute (texte écrit en même temps) → réécouter.
    async function converser() {
      if (occupe) return;
      if (natif && !Ecoute) {   // ancienne application installée : le micro arrive avec la nouvelle version
        const d = bulle('sys', ech(T("Pour parler à l'assistant, installez la dernière version de l'application.")) + ` <button type="button" class="btn btn-or" style="margin-top:8px;min-height:40px">${T('Télécharger la nouvelle version')}</button>`);
        d.querySelector('button').onclick = () => ouvrirLien('https://amodgroup031-cloud.github.io/Voyage-facile-web/app/Voyage-Facile.apk');
        return;
      }
      direct = true; const moi = ++tour; const encore = () => direct && moi === tour;
      micOn = true; repris = false; $ldTxt.innerHTML = ''; majBoutons();
      taire(); $mic.classList.add('ecoute'); $mic.setAttribute('aria-label', T('Terminer la conversation'));
      etat('ecoute'); ecranPlein(true);
      let calme = Date.now();
      try {
        while (encore()) {
          if (!micOn) { etat('micoff'); await attendreQue(() => micOn || !encore()); if (!encore()) return; calme = Date.now(); }
          etat('ecoute');
          let $moi = null;
          const texte = String(await entendre(m => { if (!$moi) $moi = nouvelleQuestion(); $moi.textContent = m; }, encore) || '').trim();
          if (!encore()) return;
          if (!texte || !micOn) {
            if ($moi) $moi.remove();
            if (micOn && Date.now() - calme > (window.__vfCalme || 60000)) { etat('pause'); repris = false; await attendreQue(() => repris || !encore()); if (!encore()) return; calme = Date.now(); }
            continue;
          }
          if (!$moi) $moi = nouvelleQuestion();
          const question = texte.charAt(0).toUpperCase() + texte.slice(1);
          $moi.textContent = question; $moi.classList.remove('encours');
          etat('reflexion'); dernieresCartes = [];
          const reponse = await envoyer(question, true);
          if (!encore()) return;
          if (reponse == null) {    // pas de réponse (réseau…) : on le dit et on réécoute
            const e = document.createElement('div'); e.className = 'ld-rep ld-err'; e.textContent = T("Je n'ai pas pu répondre. Vérifiez votre connexion, puis reposez votre question.");
            $ldTxt.appendChild(e); await attendre(1800); calme = Date.now(); continue;
          }
          etat('parole');
          await parler(reponse, dernieresCartes);
          if (!encore()) return;
          calme = Date.now();
          await attendre(250);
        }
      } catch (e) { if (encore()) { terminer(); bulle('sys', ech(e.message)); } return; }
      if (encore()) terminer();
    }
    function majSon() { $son.classList.toggle('on', lecture); $son.setAttribute('aria-pressed', String(lecture)); $son.innerHTML = ICONE_SON(lecture); }

    // Toucher l'écran : coupe la parole pendant la réponse, relance après une pause.
    $ld.addEventListener('click', e => {
      if (e.target.closest('button')) return;
      if (etatCourant === 'parole') taire();
      else if (etatCourant === 'pause') repris = true;
    });
    $ldMic.onclick = () => { micOn = !micOn; if (!micOn) arreterEcoute(); majBoutons(); if (!micOn && etatCourant === 'ecoute') etat('micoff'); };
    $ldSon.onclick = () => { sonDirect = !sonDirect; if (!sonDirect) taire(); majBoutons(); };
    $ld.querySelector('#ldFin').onclick = terminer;
    $ld.querySelector('#ldFil').onclick = () => { ecranPlein(false); bas(); };
    if ($plein) $plein.onclick = () => ecranPlein(true);

    // Le micro s'affiche si l'appareil sait écouter ; dans une ancienne application, il invite à mettre à jour.
    if (Ecoute || EcouteWeb || natif) { $mic.hidden = false; $mic.onclick = () => (direct ? terminer() : converser()); }
    $fin.onclick = terminer;
    $couper.onclick = taire;          // coupe la lecture : la conversation repasse tout de suite à l'écoute
    if (peutLire) { majSon(); $son.onclick = () => { lecture = !lecture; ecrire('vf_ia_voix', lecture); majSon(); if (!lecture) taire(); }; }
    else $son.hidden = true;
    document.addEventListener('visibilitychange', () => { if (document.hidden) { terminer(); taire(); } });
    return { dire, taire, terminer, lecture: () => lecture && peutLire, enDirect: () => direct, pleinEcran: () => direct && !$ld.hidden };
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
      dernieresCartes = j.cartes || [];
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
  window.VFAssistant = { envoyer, fermerListe, nouvelle, enDirect: () => Voix.enDirect(), terminerDirect: () => Voix.terminer() };
})();
