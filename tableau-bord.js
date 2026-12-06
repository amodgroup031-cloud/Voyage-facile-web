/* =====================================================================
   VOYAGE FACILE — Tableau de bord de l'agence (application et site)
   Calculé à partir des demandes et des factures déjà lues par l'Espace agence :
   demandes du jour, billets vendus, argent encaissé, taux de vente,
   encaissements des 30 derniers jours, destinations les plus demandées.
   ===================================================================== */
(function () {
  const ech = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const z = n => String(n).padStart(2, '0');
  const jourLocal = d => `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
  const jourDe = iso => { const d = new Date(iso || ''); return isNaN(d) ? '' : jourLocal(d); };
  const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  const MOIS_LONG = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  if (!document.getElementById('vf-tb-style')) {
    const st = document.createElement('style'); st.id = 'vf-tb-style';
    st.textContent = `
.tb{display:flex;flex-direction:column;gap:14px}
.tb-k{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
@media (min-width:640px){.tb-k{grid-template-columns:repeat(4,minmax(0,1fr))}}
.tb-c{background:#fff;border:1px solid #e3eaf3;border-radius:14px;padding:12px 13px;box-shadow:0 4px 12px rgba(11,37,69,.04)}
.tb-c small{display:block;color:#556170;font-size:12.5px;font-weight:700}
.tb-c b{display:block;font-size:22px;color:#0b2545;margin-top:3px;line-height:1.2;overflow-wrap:anywhere}
.tb-c b.m{font-size:17px}
.tb-c em{display:block;font-style:normal;font-size:12px;font-weight:800;margin-top:3px}
.tb-c em.p{color:#1f8a5b}.tb-c em.n{color:#b42318}.tb-c em.o{color:#c95a12}
.tb-b{background:#fff;border:1px solid #e3eaf3;border-radius:16px;padding:14px}
.tb-b h3{font-size:16px;color:#0b2545;margin:0 0 2px}
.tb-b p.s{color:#556170;font-size:13px;margin:0}
.tb-g{display:flex;align-items:flex-end;gap:3px;height:120px;margin-top:12px}
.tb-g i{flex:1;min-width:0;background:#cfdcec;border-radius:4px 4px 0 0;min-height:3px;position:relative}
.tb-g i.h{background:#f28c28}
.tb-g i.v{background:#0b2545}
.tb-ax{display:flex;justify-content:space-between;font-size:11.5px;color:#556170;margin-top:5px}
.tb-d{display:grid;grid-template-columns:minmax(80px,30%) 1fr auto;align-items:center;gap:10px;margin:9px 0;font-size:14px;color:#0b2545;font-weight:700}
.tb-d .bar{height:10px;border-radius:5px;background:#eef2f7;overflow:hidden}.tb-d .bar i{display:block;height:100%;background:#0b2545;border-radius:5px}
.tb-d span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tb-v{color:#556170;font-size:14px;margin:8px 0 0}
.tb-l{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-top:1px solid #eef2f7;font-size:14px;color:#1b2430}
.tb-l:first-of-type{border-top:0}.tb-l b{color:#0b2545}`;
    document.head.appendChild(st);
  }

  // Code d'arrivée d'un trajet : « CKY → DXB (aller simple) » → DXB ; multi-trajet : la première ville visitée
  const destination = d => { if (d.type === 'hotel') return null; const m = String(d.trajet || '').match(/→\s*([A-Z]{3})/); return m ? m[1] : null; };
  const vendu = d => d.paiement_statut === 'recu' || d.statut === 'billet_envoye';

  // o : { demandes, factures, ville(code), gnf(n), maintenant? }
  function calculer(o) {
    const maint = o.maintenant ? new Date(o.maintenant) : new Date();
    const auj = jourLocal(maint), mois = auj.slice(0, 7);
    const dm = new Date(maint.getFullYear(), maint.getMonth() - 1, 1), moisAvant = `${dm.getFullYear()}-${z(dm.getMonth() + 1)}`;
    const D = (o.demandes || []).filter(d => !d.supprime_le);
    const F = o.factures || [];
    const aujourdhui = D.filter(d => jourDe(d.cree) === auj);
    const aTraiter = D.filter(d => d.statut === 'nouvelle' || d.paiement_statut === 'declare').length;
    const billets = m => D.filter(d => d.statut === 'billet_envoye' && (d.type || 'billet') !== 'hotel' && jourDe(d.maj).slice(0, 7) === m).length;
    const enc = m => F.filter(f => jourDe(f.paye_le).slice(0, 7) === m).reduce((s, f) => s + (Number(f.montant_gnf) || 0), 0);
    // Taux de vente : demandes des 30 derniers jours qui ont été payées
    const il30 = new Date(maint); il30.setDate(il30.getDate() - 29); const debut30 = jourLocal(il30);
    const rec = D.filter(d => jourDe(d.cree) >= debut30);
    const taux = rec.length ? Math.round(100 * rec.filter(vendu).length / rec.length) : null;
    // Encaissements par jour sur 30 jours
    const jours = [];
    for (let k = 29; k >= 0; k--) { const x = new Date(maint); x.setDate(x.getDate() - k); jours.push(jourLocal(x)); }
    const parJour = jours.map(j => { const l = F.filter(f => jourDe(f.paye_le) === j); return { j, n: l.length, gnf: l.reduce((s, f) => s + (Number(f.montant_gnf) || 0), 0) }; });
    // Destinations demandées sur 90 jours
    const il90 = new Date(maint); il90.setDate(il90.getDate() - 89); const debut90 = jourLocal(il90);
    const comptes = {};
    D.filter(d => jourDe(d.cree) >= debut90).forEach(d => { const c = destination(d); if (c) comptes[c] = (comptes[c] || 0) + 1; });
    const top = Object.entries(comptes).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 5);
    return { auj, mois, moisAvant, aujourdhui: aujourdhui.length, aTraiter, billets: billets(mois), billetsAvant: billets(moisAvant),
      encaisse: enc(mois), encaisseAvant: enc(moisAvant), taux, nbRecentes: rec.length, parJour, top,
      enAttente: D.filter(d => d.paiement_statut === 'declare').length };
  }

  function html(o) {
    const s = calculer(o), gnf = o.gnf || (n => Math.round(n).toLocaleString('fr-FR').replace(/[  ]/g, ' ') + ' GNF');
    const ville = o.ville || (c => c);
    const m = new Date(o.maintenant || Date.now());
    const nomMois = MOIS_LONG[m.getMonth()];
    const ecart = (a, b, unite) => { const e = a - b; if (!b && !a) return ''; return e === 0 ? `<em>Comme le mois dernier</em>` : `<em class="${e > 0 ? 'p' : 'n'}">${e > 0 ? '+' : '−'}${unite ? unite(Math.abs(e)) : Math.abs(e)} vs mois dernier</em>`; };
    const max = Math.max(1, ...s.parJour.map(x => x.gnf));
    const jj = iso => { const d = new Date(iso + 'T12:00:00'); return `${d.getDate()} ${MOIS[d.getMonth()]}`; };
    const total30 = s.parJour.reduce((t, x) => t + x.gnf, 0), nb30 = s.parJour.reduce((t, x) => t + x.n, 0);
    const maxTop = s.top.length ? s.top[0][1] : 1;
    return `<div class="tb">
      <div class="tb-k">
        <div class="tb-c"><small>Demandes aujourd'hui</small><b>${s.aujourdhui}</b>${s.aTraiter ? `<em class="o">${s.aTraiter} à traiter</em>` : '<em class="p">Tout est traité</em>'}</div>
        <div class="tb-c"><small>Billets envoyés (${nomMois})</small><b>${s.billets}</b>${ecart(s.billets, s.billetsAvant)}</div>
        <div class="tb-c"><small>Encaissé (${nomMois})</small><b class="m">${ech(gnf(s.encaisse))}</b>${ecart(s.encaisse, s.encaisseAvant, gnf)}</div>
        <div class="tb-c"><small>Demandes → ventes (30 j)</small><b>${s.taux == null ? '—' : s.taux + ' %'}</b><em>${s.nbRecentes} demande${s.nbRecentes > 1 ? 's' : ''}</em></div>
      </div>
      <div class="tb-b"><h3>Encaissements des 30 derniers jours</h3><p class="s">${ech(gnf(total30))} · ${nb30} paiement${nb30 > 1 ? 's' : ''}</p>
        <div class="tb-g" role="img" aria-label="Encaissements par jour sur 30 jours">${s.parJour.map((x, k) => `<i class="${k === 29 ? 'h' : x.gnf ? 'v' : ''}" style="height:${x.gnf ? Math.max(8, Math.round(118 * x.gnf / max)) : 3}px" title="${ech(jj(x.j))} : ${ech(gnf(x.gnf))}${x.n ? ` (${x.n})` : ''}"></i>`).join('')}</div>
        <div class="tb-ax"><span>${ech(jj(s.parJour[0].j))}</span><span>Aujourd'hui</span></div></div>
      <div class="tb-b"><h3>Destinations les plus demandées</h3><p class="s">Sur les 90 derniers jours</p>
        ${s.top.length ? s.top.map(([c, n]) => `<div class="tb-d"><span>${ech(ville(c))}</span><span class="bar"><i style="width:${Math.round(100 * n / maxTop)}%"></i></span><span>${n}</span></div>`).join('')
          : '<p class="tb-v">Pas encore de demande de vol sur cette période.</p>'}</div>
      ${s.enAttente ? `<div class="tb-b"><h3>💰 Paiements à vérifier</h3><p class="s">${s.enAttente} client${s.enAttente > 1 ? 's ont' : ' a'} déclaré un paiement : vérifiez-le dans « Paiements à vérifier ».</p></div>` : ''}
    </div>`;
  }
  window.TableauBord = { calculer, html };
})();
