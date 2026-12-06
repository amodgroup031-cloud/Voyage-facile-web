// Recherche sans date — VOYAGE FACILE (application et site : même fichier)
// Le client ne connaît pas encore sa date : il coche la case, et l'application montre le prix
// le plus bas de chaque jour pour les deux prochains mois. Il touche un jour pour voir les vols.
(function () {
  const ech = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const SEJOURS = [3, 7, 10, 14, 21, 30, 45, 60, 90];

  const STYLE = `
.fx-case{display:flex;align-items:center;gap:10px;min-height:46px;margin:0;font-weight:600;font-size:15px;color:inherit;text-transform:none;letter-spacing:0;cursor:pointer}
.fx-case input{width:22px;height:22px;flex:none}
.fx-sejour{margin-top:8px}
.fx-sejour[hidden]{display:none}
.fx-tete h2{font-size:18px;margin:0 0 4px}
.fx-note{font-size:13.5px;color:var(--muted,#5b6b80);margin:0}
.fx-mois{font-size:15px;font-weight:800;margin:16px 0 6px;text-transform:capitalize}
.fx-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px}
.fx-jour{display:flex;flex-direction:column;gap:2px;align-items:flex-start;min-height:64px;padding:8px 10px;border:1.5px solid var(--line,#d5e1ef);border-radius:12px;background:#fff;color:inherit;font:inherit;text-align:left;cursor:pointer;text-transform:none;letter-spacing:0;font-weight:400}
.fx-jour:focus-visible{outline:3px solid var(--or,#f28c28);outline-offset:2px}
.fx-jour .fx-d{font-size:13px;color:var(--muted,#5b6b80)}
.fx-jour .fx-p{font-size:14.5px;font-weight:800;line-height:1.2}
.fx-jour.fx-bas{border-color:#16a34a;background:#f0fdf4}
.fx-jour.fx-bas .fx-d::after{content:" ★";color:#16a34a}
.fx-legende{font-size:13px;color:#15803d;font-weight:700;margin:10px 0 0}`;

  function monter(boite, o) {
    const T = o.t || ((s, v) => String(s).replace(/\{(\w+)\}/g, (_, k) => (v && v[k] != null) ? v[k] : ''));
    if (!document.getElementById('fx-style')) { const st = document.createElement('style'); st.id = 'fx-style'; st.textContent = STYLE; document.head.appendChild(st); }
    boite.innerHTML = `<label class="fx-case"><input type="checkbox" id="fxSans"> <span>${ech(T('Je ne connais pas encore mes dates'))}</span></label>
      <div class="fx-sejour" id="fxSejourBox" hidden><label for="fxSejour">${ech(T('Durée du séjour'))}</label>
      <select id="fxSejour">${SEJOURS.map(n => `<option value="${n}"${n === 14 ? ' selected' : ''}>${ech(n === 30 ? T('1 mois') : n === 60 ? T('2 mois') : n === 90 ? T('3 mois') : T('{n} jours', { n }))}</option>`).join('')}</select></div>`;
    const $case = boite.querySelector('#fxSans'), $box = boite.querySelector('#fxSejourBox'), $sej = boite.querySelector('#fxSejour');
    const actif = () => $case.checked && !boite.hidden;
    function maj() { $box.hidden = !(actif() && o.allerRetour()); if (o.change) o.change(actif()); }
    $case.onchange = () => { o.resultats.innerHTML = ''; maj(); };

    const jourTxt = iso => { const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? iso : d.toLocaleDateString(o.loc || 'fr-FR', { weekday: 'short', day: 'numeric' }); };
    const moisTxt = iso => { const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? iso.slice(0, 7) : d.toLocaleDateString(o.loc || 'fr-FR', { month: 'long', year: 'numeric' }); };
    const jourLong = iso => { const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? iso : d.toLocaleDateString(o.loc || 'fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }); };

    function afficher(j, p) {
      const dates = j.dates || [];
      if (!dates.length) {
        o.resultats.innerHTML = `<div class="panel">${ech(j.message || T('Aucun prix trouvé pour les deux prochains mois. Essayez une autre destination ou demandez ce voyage à un conseiller.'))}
          <button class="btn btn-wa w100" style="margin-top:10px" type="button" id="fxAide">${ech(T('Demander à un conseiller'))}</button></div>`;
        o.resultats.querySelector('#fxAide').onclick = () => o.secours(T('Bonjour VOYAGE FACILE, je cherche le meilleur prix pour un vol {o} → {d} dans les deux prochains mois.', { o: p.origine, d: p.destination }));
        return;
      }
      // Les jours les moins chers : le prix le plus bas, et ceux à moins de 3 % au-dessus (5 au plus).
      const mini = Math.min(...dates.map(d => d.total_gnf));
      const bas = new Set(dates.filter(d => d.total_gnf <= mini * 1.03).sort((a, b) => a.total_gnf - b.total_gnf).slice(0, 5).map(d => d.date));
      const top = dates.find(d => d.total_gnf === mini);
      const parMois = {};
      dates.forEach(d => { (parMois[d.date.slice(0, 7)] = parMois[d.date.slice(0, 7)] || []).push(d); });
      const nb = j.passagers || 1;
      const sous = [j.sejour ? T('Aller-retour, {n} jours sur place', { n: j.sejour }) : T('Aller simple'),
        nb > 1 ? T('prix total pour {n} voyageurs', { n: nb }) : T('prix pour 1 voyageur')].join(' · ');
      o.resultats.innerHTML = `<div class="panel fx-tete"><h2>${ech(T('Prix les plus bas, jour par jour'))}</h2>
        <p class="fx-note">${ech(o.ville(p.origine))} → ${ech(o.ville(p.destination))} · ${ech(sous)}</p>
        <p class="fx-note">${ech(T('Prix « à partir de », à confirmer. Touchez un jour pour voir les vols.'))}</p>
        <button type="button" class="btn btn-or w100 fx-top" style="margin-top:12px" data-d="${ech(top.date)}" data-r="${ech(top.retour || '')}">${ech(T('Le moins cher : {j}', { j: jourLong(top.date) }))} · ${o.prix(top.total_gnf)}</button>
        ${Object.keys(parMois).sort().map(m => `<h3 class="fx-mois">${ech(moisTxt(m + '-01'))}</h3><div class="fx-grille">${parMois[m].map(d =>
          `<button type="button" class="fx-jour${bas.has(d.date) ? ' fx-bas' : ''}" data-d="${ech(d.date)}" data-r="${ech(d.retour || '')}" aria-label="${ech(jourLong(d.date))}${bas.has(d.date) ? ', ' + ech(T('parmi les moins chers')) : ''}">
            <span class="fx-d">${ech(jourTxt(d.date))}</span><span class="fx-p">${o.prix(d.total_gnf)}</span></button>`).join('')}</div>`).join('')}
        <p class="fx-legende">★ ${ech(T('Jours les moins chers'))}</p></div>`;
      o.resultats.querySelectorAll('.fx-jour, .fx-top').forEach(b => b.onclick = () => {
        $case.checked = false; maj();
        o.choisir(b.dataset.d, b.dataset.r || null);
      });
    }

    // Lance la recherche sans date. Renvoie un message d'erreur, ou null si tout va bien.
    async function rechercher(p) {
      o.resultats.innerHTML = '';
      const corps = { origine: p.origine, destination: p.destination, adultes: p.adultes, enfants: p.enfants, bebes: p.bebes || 0, classe: p.classe };
      if (o.allerRetour()) corps.sejour = +$sej.value;
      try { afficher(await o.api('recherche_dates', corps), p); return null; }
      catch (e) { return e.message || String(e); }
    }
    maj();
    return { actif, maj, rechercher, decocher: () => { $case.checked = false; maj(); } };
  }
  window.DatesFlex = { monter };
})();
