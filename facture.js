/* =====================================================================
   VOYAGE FACILE — facture du client
   Une facture est créée automatiquement dès que le paiement est reçu.
   Le client la télécharge en PDF dans « Mes voyages » (application)
   ou sur sa page de suivi (site). Commun à l'application et au site.
   ===================================================================== */
(function(){
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
  const ICO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>';

  // Un bouton par facture (frais de réservation puis billet : deux paiements, deux factures).
  function boutons(d, t){
    const l = Array.isArray(d && d.factures) ? d.factures : [];
    return l.map(f => `<button class="btn btn-navy w100 vf-facture" type="button" style="margin-top:10px" data-facture="${esc(f.numero)}" data-fref="${esc(d.reference)}">${ICO} <span>${esc(t('Télécharger ma facture'))}</span> <small data-no-t style="opacity:.8;font-weight:500">${esc(f.numero)}</small></button>`).join('');
  }

  function brancher(racine, o){
    if (!racine) return;
    racine.querySelectorAll('[data-facture]').forEach(b => b.onclick = async () => {
      const qui = o.pour(b.dataset.fref);
      if (!qui) return;
      b.disabled = true;
      try {
        const j = await o.api('facture', { reference: qui.reference, telephone: qui.telephone, numero: b.dataset.facture });
        o.ouvrir(j.url); if (o.toast) o.toast(o.t('Ouverture de votre facture…'));
      } catch(e){ if (o.toast) o.toast(e.message); }
      finally { b.disabled = false; }
    });
  }

  window.FactureClient = { boutons, brancher };
})();
