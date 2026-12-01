/* =====================================================================
   VOYAGE FACILE — messages WhatsApp envoyés au client par l'agence
   Courts et professionnels : les villes en clair, le prix total et un
   lien personnel. Le client touche le lien et arrive directement sur
   sa page de paiement (ou de billet), sans rien taper.
   Commun à l'Espace agence de l'application et du site.
   ===================================================================== */
(function(){
  const C = window.VF_CONFIG || {};
  const SITE = C.SITE || 'https://amodgroup031-cloud.github.io/Voyage-facile-web';
  const API = C.SUPABASE_URL + '/functions/v1/vf-api';
  const gnf = n => Math.round(n || 0).toLocaleString('fr-FR').replace(/[  ]/g, ' ') + ' GNF';
  const ville = c => (window.Pays && Pays.ville) ? Pays.ville(c) : c;
  const jour = iso => {
    const d = new Date(String(iso || '').slice(0, 10) + 'T12:00:00'); if (isNaN(d)) return '';
    const t = d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
    return d.getDate() === 1 ? t.replace(/^1 /, '1er ') : t;
  };

  // Lien personnel du client (signé par le serveur), gardé en mémoire pour chaque demande.
  const enCours = {}, connus = {};
  function lien(d){
    if (connus[d.id]) return Promise.resolve(connus[d.id]);
    if (!enCours[d.id]) enCours[d.id] = fetch(API, { method: 'POST',
        headers: { 'Content-Type': 'application/json', 'apikey': C.SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + C.SUPABASE_ANON_KEY },
        body: JSON.stringify({ action: 'lien_client', reference: d.id, telephone: d.telephone }) })
      .then(r => r.json().then(j => (r.ok && j.url) ? j.url : null)).catch(() => null)
      .then(u => { delete enCours[d.id]; if (u) connus[d.id] = u; return u; });
    return enCours[d.id];
  }
  // Facture créée automatiquement au paiement : numéro et page (pour le message), ou PDF à ouvrir.
  const factures = {};
  const appelFacture = (d, sansPdf) => fetch(API, { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': C.SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + C.SUPABASE_ANON_KEY },
      body: JSON.stringify({ action: 'facture', reference: d.id, telephone: d.telephone, sans_pdf: !!sansPdf }) })
    .then(r => r.json().then(j => (r.ok && j.numero) ? j : null)).catch(() => null);
  function facture(d){
    const cle = d.id + '|' + (d.paiement_maj || '');
    if (factures[cle]) return Promise.resolve(factures[cle]);
    return appelFacture(d, true).then(f => { if (f) factures[cle] = f; return f; });
  }
  const facturePdf = d => appelFacture(d, false);
  // « Envoyer la facture » : le serveur envoie l'e-mail au client (PDF joint) et dit ce qui s'est passé.
  const envoyerFacture = d => fetch(API, { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'apikey': C.SUPABASE_ANON_KEY, 'Authorization': 'Bearer ' + C.SUPABASE_ANON_KEY },
      body: JSON.stringify({ action: 'envoyer_facture', reference: d.id, telephone: d.telephone }) })
    .then(r => r.json().then(j => (r.ok && j.numero) ? j : null)).catch(() => null);
  // Phrase simple pour l'agence : ce qui est parti par e-mail, et ce qu'il reste à faire.
  function etatEnvoi(f){
    if (!f) return { ok: false, texte: 'Facture indisponible pour le moment. Vérifiez votre connexion puis réessayez.' };
    const wa = ' WhatsApp s\'ouvre : touchez la flèche d\'envoi.';
    if (f.email === 'envoye') return { ok: true, texte: `E-mail envoyé à ${f.adresse} avec la facture ${f.numero} en pièce jointe.` + wa };
    if (f.email === 'sans_adresse') return { ok: true, texte: 'Ce client n\'a pas donné d\'adresse e-mail : la facture part par WhatsApp.' + wa };
    if (f.email === 'non_configure') return { ok: true, texte: 'L\'envoi par e-mail n\'est pas encore activé (mot de passe d\'application Gmail à enregistrer).' + wa };
    if (f.raison === 'identifiants') return { ok: true, texte: 'Gmail a refusé le mot de passe d\'application : l\'e-mail n\'est pas parti.' + wa };
    if (f.raison === 'adresse') return { ok: true, texte: `L'adresse ${f.adresse || 'du client'} a été refusée : l'e-mail n'est pas parti.` + wa };
    return { ok: true, texte: 'L\'e-mail n\'est pas parti (le service d\'e-mail ne répond pas). Réessayez plus tard.' + wa };
  }
  const ligneFacture = f => (f && f.numero && f.page) ? `\nVotre facture ${f.numero} : ${f.page}` : '';
  // Lien déjà connu, sinon la page de suivi (le client y tape alors son numéro).
  const lienConnu = d => connus[d.id] || `${SITE}/suivi.html?ref=${encodeURIComponent(d.id)}`;

  // Hôtel : nom, ville et dates du séjour (« Hôtel Lumière, Paris — du 10 mars au 13 mars (3 nuits) »)
  function sejour(d){
    const o = d.offre || {}, s = o.sejour || {};
    const nom = o.hotel ? (/^h[oô]tel/i.test(o.hotel.nom || '') ? o.hotel.nom : 'Hôtel ' + o.hotel.nom) + (o.hotel.ville ? ', ' + o.hotel.ville : '') : `Hôtel à ${o.lieu || ''}`;
    return `${nom} — du ${jour(s.arrivee)} au ${jour(s.depart)} (${s.nuits} nuit${s.nuits > 1 ? 's' : ''})`;
  }
  function voyage(d){
    if (d.type === 'hotel') return sejour(d);
    const o = d.offre || {}, a = o.aller, r = o.retour;
    if (!a) return `Votre vol ${d.trajet || ''}`.trim();
    if (o.multi && Array.isArray(o.trajets) && o.trajets.length) {   // multi-trajet : toutes les villes, du premier au dernier départ
      const villes = o.trajets.map((x, k) => (k === 0 ? ville(x.depart_aeroport) + ' → ' : x.depart_aeroport === o.trajets[k - 1].arrivee_aeroport ? ' → ' : ' · ' + ville(x.depart_aeroport) + ' → ') + ville(x.arrivee_aeroport)).join('');
      return `Votre voyage ${villes} (${jour(a.depart_heure)} – ${jour(o.trajets[o.trajets.length - 1].depart_heure)})`;
    }
    const t = `${ville(a.depart_aeroport)} → ${ville(a.arrivee_aeroport)}`;
    return r ? `Votre vol aller-retour ${t} (${jour(a.depart_heure)} – ${jour(r.depart_heure)})` : `Votre vol ${t} du ${jour(a.depart_heure)}`;
  }
  const nb = d => (Array.isArray(d.passagers) ? d.passagers.length : 1);

  const dateLimite = iso => { const t = new Date(iso); return isNaN(t) ? '' : t.toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }); };
  function prix(d, montant, url){
    if (d.type === 'hotel') return `Bonjour, ici VOYAGE FACILE 🏨\nBonne nouvelle : votre chambre est disponible.\n${voyage(d)}\nPrix total : ${gnf(montant)}\n` +
      `Pour payer et réserver votre chambre : ${url || lienConnu(d)}\nRéférence : ${d.id}`;
    if (d.type === 'visa') return `Bonjour, ici VOYAGE FACILE ✈️\nRéservation pour votre visa — ${voyage(d)}.\n` +
      `Frais de réservation : ${gnf(montant)} (déduits du billet si vous l'achetez chez nous)\nPour payer : ${url || lienConnu(d)}\nRéférence : ${d.id}`;
    if (d.type === 'blocage') return `Bonjour, ici VOYAGE FACILE ✈️\nBloquer le prix — ${voyage(d)}.\n` +
      `Frais : ${gnf(montant)} (déduits du billet)\nPour payer : ${url || lienConnu(d)}\nRéférence : ${d.id}`;
    const deja = d.frais_payes_gnf ? `Frais de réservation déjà payés : ${gnf(d.frais_payes_gnf)} (déduits)\nReste à payer : ${gnf(montant)}\n`
      : `Prix total${nb(d) > 1 ? ` (${nb(d)} passagers)` : ''} : ${gnf(montant)}\n`;
    return `Bonjour, ici VOYAGE FACILE ✈️\n${voyage(d)} est confirmé.\n` + deja +
      `Pour payer : ${url || lienConnu(d)}\nRéférence : ${d.id}`;
  }
  function recu(d, fac){
    if (d.type === 'hotel') return `Bonjour, ici VOYAGE FACILE 🏨\nPaiement bien reçu : ${gnf(d.paiement_montant_gnf || d.prix_final_gnf || d.prix_indicatif_gnf)}. Merci !\n` +
      `Nous réservons votre chambre ; votre bon d'hôtel arrive très bientôt ici.\nRéférence : ${d.id}` + ligneFacture(fac);
    const opt = d.type === 'visa' || d.type === 'blocage';
    return `Bonjour, ici VOYAGE FACILE ✈️\n${opt ? 'Frais bien reçus' : 'Paiement bien reçu'} : ${gnf(d.paiement_montant_gnf || d.prix_final_gnf || d.prix_indicatif_gnf)}. Merci !\n` +
      `${opt ? 'Votre réservation arrive très bientôt ici.' : 'Votre billet arrive très bientôt ici.'}\nRéférence : ${d.id}` + ligneFacture(fac);
  }
  function refuse(d, url){
    return `Bonjour, ici VOYAGE FACILE.\nNous ne trouvons pas votre paiement${d.paiement_ref ? ` (référence ${d.paiement_ref})` : ''}.\n` +
      `Vérifiez le SMS d'Orange Money et renvoyez la bonne référence ici : ${url || lienConnu(d)}\nRéférence : ${d.id}`;
  }
  // Billet joint dans l'Espace agence : le client le télécharge depuis son lien personnel.
  // Réservation (visa / prix bloqué) : code, date limite et suite à donner.
  function reservation(d, ref, ou){
    const lim = d.option_expire ? `, valable jusqu'au ${dateLimite(d.option_expire)}` : '';
    const suite = d.type === 'visa' ? 'Joignez-la à votre dossier de visa. Une fois le visa obtenu, achetez votre billet ici : les frais sont déduits.'
      : 'Achetez votre billet avant la date limite : les frais déjà payés sont déduits.';
    return `Bonjour, ici VOYAGE FACILE ✈️\nVotre réservation est prête${ref ? ` (code ${ref})` : ''}${lim}.\n${ou}\n${suite}\nRéférence : ${d.id}`;
  }
  function bonHotel(d, ref, ou){
    return `Bonjour, ici VOYAGE FACILE 🏨\nVotre réservation d'hôtel est confirmée${ref ? ` (n° de confirmation ${ref})` : ''}.\n${voyage(d)}\n${ou}\n` +
      `Présentez ce bon et votre pièce d'identité à l'arrivée. Bon séjour !`;
  }
  function billet(d, ref, url){
    if (d.type === 'hotel') return bonHotel(d, ref, `Téléchargez votre bon d'hôtel ici : ${url || lienConnu(d)}`);
    if (d.type === 'visa' || d.type === 'blocage') return reservation(d, ref, `Téléchargez-la ici : ${url || lienConnu(d)}`);
    return `Bonjour, ici VOYAGE FACILE ✈️\nVotre billet est prêt${ref ? ` (réservation ${ref})` : ''}.\n` +
      `Téléchargez-le ici : ${url || lienConnu(d)}\nBon voyage, partez sans souci !`;
  }
  // Billet envoyé directement en pièce jointe sur WhatsApp.
  function billetJoint(d, ref){
    if (d.type === 'hotel') return bonHotel(d, ref, 'Vous trouverez votre bon d\'hôtel ci-joint.');
    if (d.type === 'visa' || d.type === 'blocage') return reservation(d, ref, 'Vous la trouverez ci-jointe.');
    return `Bonjour, ici VOYAGE FACILE ✈️\nVotre billet est prêt${ref ? ` (réservation ${ref})` : ''}.\nVous le trouverez ci-joint.\nBon voyage, partez sans souci !`;
  }

  window.MessagesClient = { lien, lienConnu, facture, facturePdf, envoyerFacture, etatEnvoi, prix, recu, refuse, billet, billetJoint, voyage };
})();
