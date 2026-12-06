/* VOYAGE FACILE — Multi-trajet : plusieurs villes avant de rentrer (jusqu'à 5 trajets).
   Module partagé par l'application et le site (fichier identique des deux côtés).
   Le client remplit un trajet par ligne, puis choisit un vol pour chaque trajet. Le total est la somme des vols choisis.
   MultiTrajet.monter(boite, o) :
     o.api(action, data)           appel au serveur
     o.t(texte, vars)              traduction
     o.autocomplete(input, liste)  liste des villes (celle de l'écran des vols)
     o.resoudre(input)             donne le code d'aéroport de la ville tapée
     o.resultats                   élément où afficher les vols trouvés
     o.voyageurs()                 { adultes, enfants, bebes, classe }
     o.prix(gnf)                   prix en HTML dans la monnaie du client
     o.ville(code)                 nom de la ville (facultatif)
     o.loc                         langue des dates (fr-FR, en-GB…)
     o.choisi(offre, params, rech) le client a choisi ses vols : suite = écran « Vos informations »
     o.secours(message)            bouton « Demander à un conseiller » (WhatsApp) */
(function () {
  'use strict';
  const MAX = 5;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const CSS = `
.mt-ligne{border:1.5px solid var(--line,#d5e1ef);border-radius:14px;padding:10px 12px 12px;margin-bottom:10px;background:#fff}
.mt-tete{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}
.mt-tete b{font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:var(--navy,#0b2545)}
.mt-suppr{background:none;border:0;color:#b42318;font:inherit;font-size:13px;padding:4px 0;cursor:pointer}
.mt-ligne .ac{position:relative;margin-bottom:8px}
.mt-ajout{width:100%;margin-bottom:6px}
.mt-note{font-size:12.5px;margin:2px 0 10px}
.mt-sec{margin-top:16px}
.mt-sec h3{margin:0 0 2px;font-size:16px;color:var(--navy,#0b2545)}
.mt-vol{position:relative;display:block;width:100%;text-align:left;font:inherit;-webkit-appearance:none;appearance:none;border:1.5px solid var(--line,#d5e1ef);border-radius:14px;padding:10px 12px;margin-top:8px;background:#fff;cursor:pointer;text-transform:none;letter-spacing:0;font-weight:400;color:inherit}
.mt-vol.mt-on{border-color:var(--navy,#0b2545);background:var(--sky,#eaf2fb)}
.mt-vol:disabled{opacity:.5}
.mt-h{display:flex;width:100%;align-items:center;gap:8px;font-size:15px}
.mt-h b{font-size:17px;color:var(--navy,#0b2545)}
.mt-h .mt-trait{flex:1;border-top:1.5px dashed #b9c9dc;text-align:center;font-size:11.5px;color:var(--muted,#5b6b80);line-height:0}
.mt-h .mt-trait span{background:inherit;position:relative;top:-9px;padding:0 4px}
.mt-bas{display:flex;width:100%;text-align:left;justify-content:space-between;align-items:center;gap:8px;margin-top:6px;font-size:13px}
.mt-bas .mt-px{font-weight:700;color:var(--navy,#0b2545);font-size:15px;white-space:nowrap}
.mt-plus{width:100%;margin-top:8px}
.mt-total{position:sticky;bottom:8px;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--navy,#0b2545);color:#fff;border-radius:16px;padding:12px 14px;margin-top:16px;box-shadow:0 6px 18px rgba(11,37,69,.25)}
.mt-total small{display:block;opacity:.8;font-size:12px}
.mt-total b{font-size:18px}
.mt-total .btn{flex:0 0 auto}
.mt-err{margin-top:8px}`;
  function style() { if (document.getElementById('mt-css')) return; const s = document.createElement('style'); s.id = 'mt-css'; s.textContent = CSS; document.head.appendChild(s); }

  function monter(boite, o) {
    style();
    const t = o.t || ((x, v) => String(x).replace(/\{(\w+)\}/g, (_, k) => (v && v[k] != null ? v[k] : '')));
    const loc = o.loc || 'fr-FR';
    const ville = c => (o.ville ? o.ville(c) : c) || c;
    const jour = iso => { const d = new Date(String(iso).slice(0, 10) + 'T12:00:00'); return isNaN(d) ? iso : d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }); };
    const heure = iso => String(iso || '').slice(11, 16);
    const duree = m => m ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : '';
    const auj = new Date().toISOString().slice(0, 10);
    let n = 0, uid = 0, RECH = null, CHOIX = [], VOIR = [];

    boite.innerHTML = `<div class="mt-lignes"></div>
      <button type="button" class="btn btn-ghost mt-ajout">+ ${esc(t('Ajouter un trajet'))}</button>
      <p class="muted mt-note">${esc(t('Jusqu\'à {n} trajets. Vous choisissez ensuite un vol pour chaque trajet.', { n: MAX }))}</p>`;
    const lignes = boite.querySelector('.mt-lignes'), bAjout = boite.querySelector('.mt-ajout');

    function numeroter() {
      const l = [...lignes.children]; n = l.length;
      l.forEach((el, k) => { el.querySelector('.mt-tete b').textContent = t('Trajet {n}', { n: k + 1 }); el.querySelector('.mt-suppr').hidden = n <= 2; });
      bAjout.hidden = n >= MAX;
    }
    function ajouter() {
      if (lignes.children.length >= MAX) return;
      const id = ++uid, prec = lignes.lastElementChild;
      const el = document.createElement('div'); el.className = 'mt-ligne';
      el.innerHTML = `<div class="mt-tete"><b></b><button type="button" class="mt-suppr">${esc(t('Retirer'))}</button></div>
        <div class="ac"><label for="mtf${id}">${esc(t('Départ'))}</label><input id="mtf${id}" data-mt="de" autocomplete="off" placeholder="${esc(t('Ville ou aéroport'))}"><ul hidden></ul></div>
        <div class="ac"><label for="mtt${id}">${esc(t('Destination'))}</label><input id="mtt${id}" data-mt="vers" autocomplete="off" placeholder="${esc(t('Ville ou aéroport'))}"><ul hidden></ul></div>
        <div><label for="mtd${id}">${esc(t('Date'))}</label><input id="mtd${id}" data-mt="date" type="date" min="${auj}"></div>`;
      lignes.appendChild(el);
      const de = el.querySelector('[data-mt=de]'), vers = el.querySelector('[data-mt=vers]'), date = el.querySelector('[data-mt=date]');
      if (o.autocomplete) { o.autocomplete(de, de.nextElementSibling); o.autocomplete(vers, vers.nextElementSibling); }
      // Le trajet suivant repart de la ville d'arrivée, à partir de la même date
      if (prec) { const pv = prec.querySelector('[data-mt=vers]'), pd = prec.querySelector('[data-mt=date]'); if (pv.value) { de.value = pv.value; de.dataset.code = pv.dataset.code || ''; } if (pd.value) date.min = pd.value; }
      vers.addEventListener('change', () => setTimeout(() => { const s = el.nextElementSibling; if (!s) return; const d2 = s.querySelector('[data-mt=de]'); if (!d2.value && vers.value) { d2.value = vers.value; d2.dataset.code = vers.dataset.code || ''; } }, 350));
      date.addEventListener('change', () => { let s = el.nextElementSibling; while (s) { const d2 = s.querySelector('[data-mt=date]'); d2.min = date.value || auj; if (d2.value && d2.value < d2.min) d2.value = ''; s = s.nextElementSibling; } });
      el.querySelector('.mt-suppr').onclick = () => { el.remove(); numeroter(); };
      numeroter();
    }
    bAjout.onclick = ajouter;
    ajouter(); ajouter();

    // Lit le formulaire. Renvoie { trajets } ou { erreur }.
    async function lire() {
      const trajets = [];
      for (const [k, el] of [...lignes.children].entries()) {
        const de = el.querySelector('[data-mt=de]'), vers = el.querySelector('[data-mt=vers]'), date = el.querySelector('[data-mt=date]').value;
        const a = o.resoudre ? await o.resoudre(de) : de.dataset.code, b = o.resoudre ? await o.resoudre(vers) : vers.dataset.code;
        const N = { n: k + 1 };
        if (!a) return { erreur: t('Trajet {n} : indiquez la ville de départ (vérifiez l\'orthographe).', N) };
        if (!b) return { erreur: t('Trajet {n} : indiquez la destination (vérifiez l\'orthographe).', N) };
        if (a === b) return { erreur: t('Trajet {n} : le départ et la destination sont identiques.', N) };
        if (!date) return { erreur: t('Trajet {n} : choisissez la date.', N) };
        if (k && date < trajets[k - 1].date) return { erreur: t('Trajet {n} : la date doit être après celle du trajet précédent.', N) };
        trajets.push({ origine: a, destination: b, date });
      }
      return { trajets };
    }

    const texteDemande = (trajets, v) => t('Bonjour VOYAGE FACILE, je cherche un voyage en plusieurs trajets : {l}. {n}. Pouvez-vous m\'aider ?',
      { l: trajets.map(x => `${ville(x.origine)} (${x.origine}) → ${ville(x.destination)} (${x.destination}) ${t('le {d}', { d: jour(x.date) })}`).join(' ; '),
        n: (v.adultes + v.enfants + (v.bebes || 0)) > 1 ? t('{n} passagers', { n: v.adultes + v.enfants + (v.bebes || 0) }) : t('1 passager') });

    function echec(message, trajets, v) {
      o.resultats.innerHTML = `<div class="panel"><b>${esc(t('La recherche n\'a pas abouti'))}</b><p class="muted">${esc(message)}</p>
        <button class="btn btn-wa w100" type="button" id="mtWa">${esc(t('Demander ce voyage à un conseiller'))}</button>
        <p class="muted petit">${esc(t('Votre conseiller cherche les vols pour vous et vous répond sur WhatsApp.'))}</p></div>`;
      o.resultats.querySelector('#mtWa').onclick = () => o.secours && o.secours(texteDemande(trajets, v));
    }

    // Lance la recherche. Renvoie un message d'erreur de saisie (à afficher sous le bouton) ou null.
    async function rechercher() {
      const f = await lire();
      if (f.erreur) return f.erreur;
      const v = o.voyageurs();
      o.resultats.innerHTML = ''; RECH = null;
      try {
        const j = await o.api('recherche_multi', { trajets: f.trajets, adultes: v.adultes, enfants: v.enfants, bebes: v.bebes || 0, classe: v.classe });
        if (!j.recherche_id || !j.trajets || !j.trajets.length) { echec(j.message || t('Aucun vol trouvé.'), f.trajets, v); return null; }
        RECH = { ...j, voyageurs: v };
        CHOIX = j.trajets.map(x => premierPossible(x.offres, null));
        for (let k = 1; k < CHOIX.length; k++) CHOIX[k] = premierPossible(j.trajets[k].offres, vol(k - 1));   // vols qui s'enchaînent
        VOIR = j.trajets.map(() => 4);
        afficher();
        setTimeout(() => o.resultats.scrollIntoView({ behavior: 'smooth' }), 50);
      } catch (e) { echec(e.message, f.trajets, v); }
      return null;
    }

    const vol = k => RECH.trajets[k].offres.find(x => x.i === CHOIX[k]);
    // Un vol convient s'il part après l'arrivée du vol précédent (même aéroport)
    const convient = (x, avant) => !avant || avant.aller.arrivee_aeroport !== x.aller.depart_aeroport || x.aller.depart_heure > avant.aller.arrivee_heure;
    function premierPossible(offres, avant) { const l = [...offres].sort((a, b) => a.total_gnf - b.total_gnf); return (l.find(x => convient(x, avant)) || l[0]).i; }

    function carte(x, k, coche, bloque) {
      const a = x.aller, plus = a.arrivee_heure.slice(0, 10) !== a.depart_heure.slice(0, 10) ? ' <span class="muted">+1</span>' : '';
      const esca = a.escales ? `${t('{n} escale(s)', { n: a.escales })} · ${a.escales_aeroports.map(ville).join(', ')}` : t('Direct');
      const bag = x.bagages && x.bagages.soute != null ? (x.bagages.soute ? t('{n} en soute', { n: x.bagages.soute }) : t('pas de bagage en soute')) : '';
      return `<button type="button" class="mt-vol${coche ? ' mt-on' : ''}" data-k="${k}" data-i="${x.i}" role="radio" aria-checked="${coche ? 'true' : 'false'}"${bloque ? ' disabled' : ''}>
        <span class="mt-h"><b>${esc(heure(a.depart_heure))}</b><span class="muted">${esc(a.depart_aeroport)}</span><span class="mt-trait"><span>${esc(duree(a.duree_min))}</span></span><span class="muted">${esc(a.arrivee_aeroport)}</span><b>${esc(heure(a.arrivee_heure))}${plus}</b></span>
        <span class="mt-bas"><span class="muted">${esc(a.compagnie)} · ${esc(esca)}${bag ? ' · ' + esc(bag) : ''}${bloque ? '<br>' + esc(t('Part avant l\'arrivée du trajet précédent')) : ''}</span><span class="mt-px">${o.prix(x.total_gnf)}</span></span></button>`;
    }

    // Zone qui défile autour des résultats : l'écran de l'application (#main) ou la page entière sur le site.
    function defilant() {
      for (let el = o.resultats.parentElement; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
        const oy = getComputedStyle(el).overflowY;
        if ((oy === 'auto' || oy === 'scroll') && el.scrollHeight > el.clientHeight) return el;
      }
      return document.scrollingElement || document.documentElement;
    }
    // Redessine la liste sans faire sauter l'écran : on garde la hauteur pendant le redessin et on remet la position exacte.
    function surPlace(dessiner) {
      const zones = [...new Set([defilant(), document.scrollingElement || document.documentElement, document.body])], hauts = zones.map(z => z.scrollTop);
      o.resultats.style.minHeight = o.resultats.offsetHeight + 'px';
      dessiner();
      o.resultats.style.minHeight = '';
      const remettre = () => zones.forEach((z, k) => { if (z.scrollTop !== hauts[k]) z.scrollTop = hauts[k]; });
      remettre(); requestAnimationFrame(remettre); setTimeout(remettre, 60); setTimeout(remettre, 300);   // le navigateur peut déplacer la page en cochant la case : on la remet en place
    }

    function afficher() {
      const v = RECH.voyageurs, nb = v.adultes + v.enfants + (v.bebes || 0);
      let h = `<p class="muted">${esc(t('Choisissez un vol pour chaque trajet. Prix pour {n} passager(s), confirmé par votre conseiller avant paiement.', { n: nb }))}</p>`;
      RECH.trajets.forEach((tr, k) => {
        const avant = k ? vol(k - 1) : null;
        const l = [...tr.offres].sort((a, b) => a.total_gnf - b.total_gnf);
        let vus = l.slice(0, VOIR[k]); const choisi = l.find(x => x.i === CHOIX[k]);
        if (choisi && !vus.includes(choisi)) vus = [...vus, choisi];
        h += `<section class="mt-sec" data-k="${k}"><h3>${esc(t('Trajet {n}', { n: k + 1 }))} · ${esc(ville(tr.origine))} → ${esc(ville(tr.destination))}</h3>
          <div class="muted">${esc(jour(tr.date))} · ${esc(l.length > 1 ? t('{n} vols', { n: l.length }) : t('1 vol'))}</div>
          ${vus.map(x => carte(x, k, x.i === CHOIX[k], !convient(x, avant))).join('')}
          ${l.length > vus.length ? `<button type="button" class="btn btn-ghost mt-plus" data-plus="${k}">${esc(t('Voir plus de vols'))}</button>` : ''}</section>`;
      });
      const total = RECH.trajets.reduce((s, _, k) => s + vol(k).total_gnf, 0);
      const pb = RECH.trajets.findIndex((_, k) => k && !convient(vol(k), vol(k - 1)));
      h += `${pb > 0 ? `<div class="err mt-err">${esc(t('Trajet {n} : ce vol part avant l\'arrivée du trajet précédent. Choisissez un vol plus tard ou changez la date.', { n: pb + 1 }))}</div>` : ''}
        <div class="mt-total"><div><small>${esc(t('Total des {n} trajets', { n: RECH.trajets.length }))}</small><b>${o.prix(total)}</b></div>
        <button type="button" class="btn btn-or" id="mtSuite"${pb > 0 ? ' disabled' : ''}>${esc(t('Continuer'))}</button></div>`;
      o.resultats.innerHTML = h;
      o.resultats.querySelectorAll('.mt-vol').forEach(b => b.onclick = () => { if (b.disabled) return; CHOIX[+b.dataset.k] = +b.dataset.i; if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); surPlace(afficher); });
      o.resultats.querySelectorAll('[data-plus]').forEach(b => b.onclick = () => { VOIR[+b.dataset.plus] += 8; surPlace(afficher); });
      o.resultats.querySelector('#mtSuite').onclick = terminer;
    }

    function terminer() {
      const vols = RECH.trajets.map((_, k) => vol(k)), v = RECH.voyageurs;
      const chaine = RECH.trajets.map((x, k) => k === 0 ? `${x.origine} → ${x.destination}` : x.origine === RECH.trajets[k - 1].destination ? ` → ${x.destination}` : ` · ${x.origine} → ${x.destination}`).join('');
      const offre = { i: 0, multi: true, choix: [...CHOIX], chaine, aller: vols[0].aller, retour: null,
        trajets: vols.map(x => ({ ...x.aller, total_gnf: x.total_gnf, bagages: x.bagages || null })),
        total_gnf: vols.reduce((s, x) => s + x.total_gnf, 0), bagages: null, classe: vols[0].classe };
      const params = { multi: true, trajets: RECH.trajets.map(x => ({ origine: x.origine, destination: x.destination, date: x.date })),
        origine: RECH.trajets[0].origine, destination: RECH.trajets[RECH.trajets.length - 1].destination, date_aller: RECH.trajets[0].date, date_retour: null,
        adultes: v.adultes, enfants: v.enfants, bebes: v.bebes || 0, classe: v.classe };
      o.choisi(offre, params, { recherche_id: RECH.recherche_id, offres: [offre], options: RECH.options, valable_min: RECH.valable_min });
    }

    return { rechercher, afficher: () => { if (RECH) afficher(); }, vider: () => { RECH = null; } };
  }

  // Les trajets d'une offre, pour l'affichage : tous les trajets d'un multi-trajet, sinon aller et retour.
  const trajets = o => !o ? [] : o.multi && Array.isArray(o.trajets) ? o.trajets : [o.aller, o.retour].filter(Boolean);

  window.MultiTrajet = { monter, trajets, MAX };
})();
