/* =====================================================================
   VOYAGE FACILE — Compte client par e-mail (application et site)
   Le client tape son e-mail, reçoit un code à 6 chiffres, le tape : il est connecté.
   Ses voyages, billets et factures le suivent sur tous ses téléphones et sur le site.
   Gardé sur l'appareil : vf_compte = { email, jeton } (jeton signé par le serveur, valable 1 an).
   ===================================================================== */
(function () {
  const CLE = 'vf_compte';
  const ech = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lire = () => { try { const v = JSON.parse(localStorage.getItem(CLE) || 'null'); return v && v.jeton && v.email ? v : null; } catch (e) { return null; } };
  const ecrire = v => { try { v ? localStorage.setItem(CLE, JSON.stringify(v)) : localStorage.removeItem(CLE); } catch (e) {} };
  const emailOk = e => /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[a-z]{2,}$/i.test(String(e || '').trim());

  if (!document.getElementById('vf-compte-style')) {
    const st = document.createElement('style'); st.id = 'vf-compte-style';
    st.textContent = `
.cpt{background:#fff;border:1px solid #e3eaf3;border-radius:16px;padding:14px;margin-bottom:12px;box-shadow:0 4px 14px rgba(11,37,69,.05);color:#1b2430}
.cpt h3{font-size:16.5px;color:#0b2545;margin:0 0 4px}
.cpt p{margin:0;color:#556170;font-size:14px;line-height:1.45}
.cpt .cpt-l{display:block;font-size:12.5px;font-weight:800;letter-spacing:.04em;color:#556170;margin:12px 0 6px;text-transform:uppercase}
.cpt input[type=email]{width:100%;border:1.5px solid #dde5ee;border-radius:12px;padding:12px 14px;font:inherit;font-size:16px;background:#fff;color:#1b2430}
.cpt .cpt-b{display:flex;align-items:center;justify-content:center;width:100%;border:0;border-radius:14px;padding:13px;font:inherit;font-weight:800;font-size:15.5px;margin-top:12px;cursor:pointer;background:#f28c28;color:#0b2545}
.cpt .cpt-b:disabled{opacity:.55;cursor:default}
.cpt .cpt-lien{background:none;border:0;padding:6px 0;font:inherit;font-weight:700;font-size:14px;color:#0b2545;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.cpt .cpt-lien:disabled{color:#9aa6b4;text-decoration:none;cursor:default}
.cpt .cpt-err{margin-top:10px;background:#fdecea;color:#912018;border-radius:10px;padding:9px 11px;font-size:14px}
.cpt .cpt-ok{margin-top:10px;background:#e6f5ee;color:#1f6b46;border-radius:10px;padding:9px 11px;font-size:14px}
.cpt-mini{display:flex;align-items:center;gap:12px}
.cpt-mini .cpt-ic{width:44px;height:44px;border-radius:50%;background:#eef4fb;color:#0b2545;display:grid;place-items:center;flex:none}
.cpt-mini .cpt-av{width:44px;height:44px;border-radius:50%;background:#0b2545;color:#fff;display:grid;place-items:center;flex:none;font-weight:800;font-size:18px;text-transform:uppercase}
.cpt-mini .cpt-t{flex:1;min-width:0}.cpt-mini .cpt-t b{display:block;color:#0b2545;font-size:15px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cpt-mini .cpt-t span{display:block;color:#556170;font-size:13px}
.cpt-mini .cpt-go{background:#0b2545;color:#fff;border:0;border-radius:999px;padding:9px 14px;font:inherit;font-weight:800;font-size:13.5px;cursor:pointer;flex:none}
.cpt-code{position:relative;display:flex;gap:8px;margin:14px 0 4px}
.cpt-code i{flex:1;max-width:52px;height:56px;border:1.5px solid #dde5ee;border-radius:12px;display:grid;place-items:center;font-style:normal;font-size:24px;font-weight:800;color:#0b2545;background:#fff}
.cpt-code i.on{border:2px solid #f28c28}
.cpt-code input{position:absolute;inset:0;width:100%;height:100%;opacity:0;font-size:16px;letter-spacing:40px;border:0;background:transparent;color:transparent;caret-color:transparent}
.cpt-pied{display:flex;flex-wrap:wrap;gap:4px 16px;align-items:center;margin-top:8px;font-size:13.5px;color:#556170}`;
    document.head.appendChild(st);
  }

  const ICO_USER = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>';

  // o : { api, t, toast, appareil: () => [{reference, telephone}], connecte(reponse), deconnecte(), resume: () => 'n voyages · m factures', ouvert? }
  function monter(el, o) {
    const T = o.t || (s => s);
    let etape = 'mini', email = '', attente = 0, minuteur = null, message = null;
    function rendre() {
      const c = lire();
      clearInterval(minuteur);
      if (c) {
        el.innerHTML = `<div class="cpt"><div class="cpt-mini"><span class="cpt-av" aria-hidden="true">${ech(c.email.charAt(0))}</span>
          <span class="cpt-t"><b data-no-t>${ech(c.email)}</b><span>${ech(o.resume ? o.resume() : T('Compte relié'))}</span></span>
          <button type="button" class="cpt-lien" data-cpt="sortir">${ech(T('Se déconnecter'))}</button></div></div>`;
      } else if (etape === 'mini') {
        el.innerHTML = `<div class="cpt"><div class="cpt-mini"><span class="cpt-ic">${ICO_USER}</span>
          <span class="cpt-t"><b>${ech(T('Connectez-vous avec votre e-mail'))}</b><span>${ech(T('Vos voyages et factures sur tous vos téléphones'))}</span></span>
          <button type="button" class="cpt-go" data-cpt="ouvrir">${ech(T('Se connecter'))}</button></div></div>`;
      } else if (etape === 'email') {
        el.innerHTML = `<form class="cpt" data-cpt="f-email" novalidate><h3>${ech(T('Connectez-vous avec votre e-mail'))}</h3>
          <p>${ech(T('Retrouvez tout votre historique : voyages, billets et factures, sur tous vos téléphones et sur le site.'))}</p>
          <label class="cpt-l" for="cptEmail">${ech(T('Votre adresse e-mail'))}</label>
          <input id="cptEmail" type="email" inputmode="email" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="nom@exemple.com" value="${ech(email)}">
          <button type="submit" class="cpt-b" data-cpt="envoyer">${ech(T('Recevoir mon code'))}</button>
          <p style="margin-top:10px;font-size:12.5px">${ech(T('Pas de mot de passe à retenir : nous vous envoyons un code à 6 chiffres par e-mail.'))}</p>
          ${message ? `<div class="cpt-err" role="alert">${ech(message)}</div>` : ''}
          <div class="cpt-pied"><button type="button" class="cpt-lien" data-cpt="fermer">${ech(T('Plus tard'))}</button></div></form>`;
        const i = el.querySelector('#cptEmail'); if (i && !email) setTimeout(() => { try { i.focus(); } catch (e) {} }, 50);
      } else {
        el.innerHTML = `<form class="cpt" data-cpt="f-code" novalidate><h3>${ech(T('Entrez le code reçu'))}</h3>
          <p>${T('Envoyé à {e} par VOYAGE FACILE. Regardez aussi dans les « Spams ».', { e: `<b data-no-t style="color:#0b2545">${ech(email)}</b>` })}</p>
          <div class="cpt-code">${'<i></i>'.repeat(6)}<input id="cptCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="[0-9]*" aria-label="${ech(T('Code à 6 chiffres'))}"></div>
          <button type="submit" class="cpt-b" data-cpt="verifier" disabled>${ech(T('Me connecter'))}</button>
          ${message ? `<div class="${message.ok ? 'cpt-ok' : 'cpt-err'}" role="alert">${ech(message.texte || message)}</div>` : ''}
          <div class="cpt-pied"><span>${ech(T('Code valable 10 minutes'))}</span><button type="button" class="cpt-lien" data-cpt="renvoyer"${attente > 0 ? ' disabled' : ''}>${ech(attente > 0 ? T('Renvoyer le code ({s} s)', { s: attente }) : T('Renvoyer le code'))}</button>
          <button type="button" class="cpt-lien" data-cpt="changer">${ech(T("Changer d'e-mail"))}</button></div></form>`;
        const i = el.querySelector('#cptCode'), cases = [...el.querySelectorAll('.cpt-code i')], b = el.querySelector('[data-cpt="verifier"]');
        const maj = () => { const v = i.value.replace(/\D/g, '').slice(0, 6); if (v !== i.value) i.value = v; cases.forEach((c, k) => { c.textContent = v[k] || ''; c.classList.toggle('on', k === Math.min(v.length, 5) && document.activeElement === i); }); b.disabled = v.length !== 6; };
        i.addEventListener('input', () => { maj(); if (i.value.length === 6) el.querySelector('form').requestSubmit(); });
        i.addEventListener('focus', maj); i.addEventListener('blur', maj);
        setTimeout(() => { try { i.focus(); } catch (e) {} maj(); }, 50);
        if (attente > 0) minuteur = setInterval(() => { attente--; const r = el.querySelector('[data-cpt="renvoyer"]'); if (!r) return clearInterval(minuteur);
          if (attente <= 0) { clearInterval(minuteur); r.disabled = false; r.textContent = T('Renvoyer le code'); } else r.textContent = T('Renvoyer le code ({s} s)', { s: attente }); }, 1000);
      }
    }
    async function envoyerCode(btn) {
      message = null;
      if (!emailOk(email)) { message = T('Adresse e-mail invalide.'); etape = 'email'; rendre(); return; }
      if (btn) { btn.disabled = true; btn.textContent = T('Envoi…'); }
      try {
        const j = await o.api('compte_code', { email: email.trim() });
        if (j.envoye) { etape = 'code'; attente = 30; message = null; }
        else { message = j.raison === 'non_configure' ? T('La connexion par e-mail sera disponible très bientôt. En attendant, vos voyages restent dans « Mes voyages » sur ce téléphone.') : T("Le code n'a pas pu partir. Vérifiez l'adresse e-mail et réessayez dans un instant."); if (etape !== 'code') etape = 'email'; }
      } catch (e) { message = e.message; if (etape !== 'code') etape = 'email'; }
      rendre();
    }
    async function verifier(btn) {
      const code = (el.querySelector('#cptCode') || {}).value || '';
      if (!/^\d{6}$/.test(code)) return;
      btn.disabled = true; btn.textContent = T('Connexion…');
      try {
        const j = await o.api('compte_verif', { email: email.trim(), code, demandes: o.appareil ? o.appareil() : [] });
        ecrire({ email: j.email, jeton: j.jeton });
        etape = 'mini'; message = null;
        if (o.connecte) await o.connecte(j);
        if (o.toast) o.toast(T('Vous êtes connecté'));
      } catch (e) { message = e.message; }
      rendre();
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-cpt]'); if (!b || b.tagName === 'FORM') return;
      const a = b.dataset.cpt;
      if (a === 'ouvrir') { etape = 'email'; message = null; rendre(); }
      else if (a === 'fermer') { etape = 'mini'; message = null; rendre(); }
      else if (a === 'changer') { etape = 'email'; message = null; rendre(); }
      else if (a === 'renvoyer') envoyerCode(null);
      else if (a === 'sortir') { ecrire(null); etape = 'mini'; if (o.deconnecte) o.deconnecte(); rendre(); if (o.toast) o.toast(T('Vous êtes déconnecté')); }
    });
    el.addEventListener('submit', e => {
      e.preventDefault();
      const f = e.target;
      if (f.dataset.cpt === 'f-email') { email = (f.querySelector('#cptEmail').value || '').trim(); envoyerCode(f.querySelector('[data-cpt="envoyer"]')); }
      else if (f.dataset.cpt === 'f-code') verifier(f.querySelector('[data-cpt="verifier"]'));
    });
    if (o.ouvert && !lire()) etape = 'email';
    rendre();
    return { rendre, ouvrir: () => { if (!lire()) { etape = 'email'; rendre(); } } };
  }

  // Liste des réservations du compte (null si pas connecté). Connexion expirée : le compte est oublié sur l'appareil.
  async function synchroniser(api) {
    const c = lire(); if (!c) return null;
    try { return await api('compte', { jeton: c.jeton }); }
    catch (e) { if (e.status === 401) ecrire(null); throw e; }
  }
  window.CompteClient = { monter, synchroniser, jeton: () => (lire() || {}).jeton || null, email: () => (lire() || {}).email || null, connecte: () => !!lire(), oublier: () => ecrire(null) };
})();
