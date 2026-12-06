/* =====================================================================
   VOYAGE FACILE — langue de l'application (français / anglais)
   - Français par défaut dans les pays francophones ; ailleurs, la langue
     du téléphone décide (français si le téléphone est en français,
     sinon anglais). Le client change à tout moment (bouton FR / EN).
   - Les textes sont écrits en français dans le code ; en anglais, ils
     sont remplacés à l'affichage grâce au dictionnaire ci-dessous.
   - L'espace agence reste en français.
   Commun à l'application et au site.
   ===================================================================== */
(function(){
  const EN = {
    // ---------- Général / en-tête / onglets ----------
    'Voyage Facile':'Voyage Facile', 'Retour':'Return', 'PARTEZ SANS SOUCI':'TRAVEL WORRY-FREE', 'Aide et contact':'Help & contact',
    'Aide et contact et questions fréquentes':'Help, contact and FAQ', 'Accueil':'Home', 'Vols':'Flights', 'Services':'Services', 'Assistant':'Assistant',
    'Mes voyages':'My trips', 'Aide':'Help', 'Aide et contact ':'Help & contact', 'Changer de langue':'Change language',
    // ---------- Accueil ----------
    "Réservez votre billet d'avion depuis votre téléphone, sans vous déplacer.":'Book your plane ticket from your phone, without going anywhere.',
    'Réserver un vol':'Book a flight', 'Où voulez-vous aller ?':'Where do you want to go?', '12 ans et plus':'12 and over', 'Enfants':'Children', '2 à 11 ans':'2 to 11 years', 'Moins':'Fewer', 'Plus':'More', 'Le prix le plus bas':'The lowest price', 'Plus de place et de confort':'More space and comfort', 'Grand confort et services prioritaires':'Great comfort and priority services', 'Le plus haut niveau de confort':'The highest level of comfort', 'Les services exacts dépendent de la compagnie.':'Exact services depend on the airline.', 'Recherches récentes':'Recent searches', 'voyageurs':'travellers', 'voyageur':'traveller', 'Ces dates sont passées : choisissez de nouvelles dates.':'These dates have passed: choose new dates.', 'Au départ de {v}':'From {v}', 'Voir les vols':'See flights', 'La tour Eiffel, les grands boulevards et les musées':'The Eiffel Tower, grand boulevards and museums', "L'île de Gorée, la corniche et la teranga":'Gorée Island, the corniche and teranga hospitality', 'La lagune, le Plateau et la chaleur des maquis':'The lagoon, the Plateau and lively open-air eateries', "La mosquée Hassan II et la corniche face à l'océan":'The Hassan II Mosque and the oceanfront corniche', 'Entre deux continents : bazars et mosquées historiques':'Between two continents: bazaars and historic mosques', 'Gratte-ciel, shopping et désert aux portes de la ville':'Skyscrapers, shopping and desert at the city gates', 'La porte des lieux saints, au bord de la mer Rouge':'Gateway to the holy sites, on the Red Sea', "La Grand-Place, au cœur de l'Europe":'The Grand-Place, in the heart of Europe', 'La capitale, entre la mer et les îles de Loos':'The capital, between the sea and the Loos Islands', 'Sur les rives du fleuve Niger':'On the banks of the Niger River', 'Hôtels partout dans le monde':'Hotels all over the world', 'Prix en direct, près du lieu que vous voulez':'Live prices, close to the place you want', 'Pas encore de date ?':'No dates yet?', 'Trouvez le jour le moins cher sur deux mois':'Find the cheapest day over two months', 'Découvrir':'Discover', 'Rechercher un vol':'Search for a flight', 'Vols du jour, prix dans votre monnaie':"Today's flights, prices in your currency", 'Que voulez-vous faire ?':'What would you like to do?', 'Vols sans date':'Flights without dates', 'Plusieurs villes':'Multi-city', 'Mes factures':'My invoices', 'Assistant 24h/24':'24/7 assistant', "Billets d'avion":'Plane tickets', 'Destinations populaires':'Popular destinations',
    'Nos services':'Our services', 'Comment ça marche ?':'How does it work?', 'Cherchez votre vol':'Search for your flight',
    'Vols du jour, prix total dans votre monnaie.':"Today's flights, total price in your currency.",
    'Choisissez et confirmez':'Choose and confirm', 'Noms des passagers et votre numéro WhatsApp.':'Passenger names and your WhatsApp number.',
    'Un conseiller vous répond':'An advisor gets back to you',
    'Il confirme le prix sur WhatsApp, vous payez, vous recevez votre billet.':'They confirm the price on WhatsApp, you pay, you receive your ticket.',
    'Vous payez seulement après la confirmation du conseiller':'You only pay after the advisor confirms',
    'Paiement par Orange Money ou en agence':'Pay by Orange Money or at the agency', 'Nous ne demandons jamais votre code secret':'We never ask for your PIN',
    "Besoin d'aide ?":'Need help?', 'Un conseiller vous répond sur WhatsApp.':'An advisor answers you on WhatsApp.',
    'Aide, contact et questions fréquentes':'Help, contact and FAQ', 'Espace agence':'Agency area',
    "Administration — réservé à l'agence VOYAGE FACILE":'Administration — VOYAGE FACILE agency only', 'Votre dernière demande':'Your latest request',
    'Vers les grandes villes':'To major cities', 'Partout dans le monde':'All over the world',
    // ---------- Recherche de vols ----------
    'Où partez-vous ?':'Where are you going?', 'Vols du jour, prix en GNF.':"Today's flights.",
    "Demander à l'assistant":'Ask the assistant', 'Type de voyage':'Trip type', 'Aller-retour':'Round trip', 'Aller simple':'One way',
    "Multi-trajet":"Multi-city", "Ajouter un trajet":"Add a trip", "Retirer":"Remove", "Trajet {n}":"Trip {n}", "Date":"Date", "Jusqu'à {n} trajets. Vous choisissez ensuite un vol pour chaque trajet.":"Up to {n} trips. You then choose a flight for each trip.", "Trajet {n} : indiquez la ville de départ (vérifiez l'orthographe).":"Trip {n}: enter the departure city (check the spelling).", "Trajet {n} : indiquez la destination (vérifiez l'orthographe).":"Trip {n}: enter the destination (check the spelling).", "Trajet {n} : le départ et la destination sont identiques.":"Trip {n}: departure and destination are the same.", "Trajet {n} : choisissez la date.":"Trip {n}: choose the date.", "Trajet {n} : la date doit être après celle du trajet précédent.":"Trip {n}: the date must be after the previous trip.", "Bonjour VOYAGE FACILE, je cherche un voyage en plusieurs trajets : {l}. {n}. Pouvez-vous m'aider ?":"Hello VOYAGE FACILE, I am looking for a multi-city trip: {l}. {n}. Can you help me?", "le {d}":"on {d}", "Demander ce voyage à un conseiller":"Ask an advisor for this trip", "Votre conseiller cherche les vols pour vous et vous répond sur WhatsApp.":"Your advisor looks for the flights for you and replies on WhatsApp.", "Part avant l'arrivée du trajet précédent":"Leaves before the previous trip arrives", "Choisissez un vol pour chaque trajet. Prix pour {n} passager(s), confirmé par votre conseiller avant paiement.":"Choose a flight for each trip. Price for {n} passenger(s), confirmed by your advisor before payment.", "{n} vols":"{n} flights", "1 vol":"1 flight", "Voir plus de vols":"Show more flights", "Trajet {n} : ce vol part avant l'arrivée du trajet précédent. Choisissez un vol plus tard ou changez la date.":"Trip {n}: this flight leaves before the previous trip arrives. Choose a later flight or change the date.", "Total des {n} trajets":"Total for the {n} trips",
    'Départ':'From', 'Inverser départ et destination':'Swap departure and destination', '⇅ Inverser':'⇅ Swap', 'Destination':'Destination',
    'Ville ou aéroport (ex. Paris)':'City or airport (e.g. Paris)', 'Ville ou aéroport':'City or airport', 'Départ le':'Departure date', 'Retour le':'Return date',
    'Adultes':'Adults', 'Enfants 2-11 ans':'Children 2-11', 'Classe':'Class', 'Économique':'Economy', 'Éco premium':'Premium economy',
    'Affaires':'Business', 'Première':'First', 'Je préfère les vols directs (sans escale)':'I prefer direct flights (no stops)',
    'Rechercher les vols':'Search flights', 'Recherche des meilleurs vols…':'Finding the best flights…', 'Aucun aéroport trouvé':'No airport found',
    'Moins cher':'Cheapest', 'Plus rapide':'Fastest', 'Départ tôt':'Earliest', 'Direct uniquement':'Direct only', 'Bagage en soute':'Checked bag',
    'Compagnie':'Airline', 'Compagnie (facultatif)':'Airline (optional)', 'Toutes les compagnies':'All airlines', 'Toutes':'All', 'vols':'flights', 'dès':'from',
    'Compagnies africaines':'African airlines', 'Europe':'Europe', 'Moyen-Orient et Turquie':'Middle East and Turkey', 'Amériques':'Americas', 'Le moins cher':'Cheapest', 'Le plus rapide':'Fastest', 'Direct':'Direct', 'direct':'direct', 'total':'total',
    'Choisir ce vol':'Choose this flight', 'Détails':'Details', 'Détails du vol':'Flight details', 'Fermer':'Close', 'Retour aux vols':'Back to flights',
    'Vol {v}':'Flight {v}', 'opéré par {c}':'operated by {c}', 'Escale à {v}':'Layover in {v}', 'Longue escale':'Long layover', 'Escale de nuit':'Overnight layover',
    "Changement d'aéroport : arrivée à l'aéroport {a}, départ de l'aéroport {b}. Prévoyez le trajet entre les deux.":'Airport change: you arrive at {a} and leave from {b}. Allow time to travel between them.',
    'Escale(s) : {e}':'Stop(s): {e}', '1 escale':'1 stop', '{n} escales':'{n} stops', 'Arrivée {a} · Départ {b}':'Arrives {a} · Departs {b}', "d'attente":'wait',
    'À confirmer':'To be confirmed', '1 passager':'1 passenger', '{n} passagers':'{n} passengers', 'Durée':'Duration', 'Escales':'Stops', 'Bagages':'Baggage',
    'Prix total':'Total price', 'pour 1 passager':'for 1 passenger', 'pour {n} passagers':'for {n} passengers',
    'Bagages : votre conseiller vous confirme la franchise de la compagnie.':'Baggage: your advisor will confirm the airline allowance.',
    "Bagage en soute non compris dans ce prix : la compagnie le fait payer en plus. Demandez le tarif à votre conseiller.":'Checked bag not included in this price: the airline charges extra for it. Ask your advisor for the fee.',
    "Escale : vérifiez si un visa de transit est demandé pour le pays de l'escale.":'Layover: check whether a transit visa is required for the layover country.',
    'Prix indicatif : votre conseiller confirme le prix et les places avec la compagnie avant tout paiement.':'Estimated price: your advisor confirms the price and seats with the airline before any payment.', 'Aucun vol avec ces critères.':'No flights match these filters.', 'Voir tous les vols':'See all flights',
    'Aucun vol trouvé.':'No flights found.', 'Demander à un conseiller':'Ask an advisor', 'Aller':'Outbound',
    'Prix en':'Prices in', 'Changer':'Change',
    '{n} vols sur {t}':'{n} flights of {t}', '{n} vol sur {t}':'{n} flight of {t}',
    'Prix total pour 1 passager':'Total price for 1 passenger', 'Prix total pour {n} passagers':'Total price for {n} passengers',
    'Prix confirmé par votre conseiller avant paiement.':'Price confirmed by your advisor before payment.',
    'Toutes les compagnies ({n})':'All airlines ({n})', '{n} escale(s)':'{n} stop(s)', '{n} bagage cabine':'{n} cabin bag', '{n} en soute':'{n} checked',
    'pas de bagage en soute':'no checked bag', 'Merci de compléter : {liste}.':'Please complete: {liste}.',
    "la ville de départ (vérifiez l'orthographe)":'the departure city (check the spelling)', "la destination (vérifiez l'orthographe)":'the destination (check the spelling)',
    'la date de départ':'the departure date', 'la date de retour':'the return date',
    'Bonjour VOYAGE FACILE, je cherche un vol {o} → {d} le {j}.':'Hello VOYAGE FACILE, I am looking for a flight {o} → {d} on {j}.',
    // ---------- Passagers ----------
    'Vos informations':'Your details', 'Noms exactement comme sur le passeport.':'Names exactly as on the passport.',
    'Votre numéro WhatsApp':'Your WhatsApp number', 'E-mail (facultatif)':'Email (optional)', "Message pour l'agence (facultatif)":'Message for the agency (optional)',
    'Bagages, siège, besoin particulier…':'Baggage, seat, special needs…',
    'Je confirme ma demande. Un conseiller vérifie le prix avec la compagnie et me contacte sur WhatsApp avant tout paiement.':
      'I confirm my request. An advisor checks the price with the airline and contacts me on WhatsApp before any payment.',
    'Envoyer ma demande':'Send my request', 'Envoi…':'Sending…', 'Passager {n}':'Passenger {n}', 'Passager {n} (enfant)':'Passenger {n} (child)',
    'Civilité':'Title', 'Garçon':'Boy', 'Fille':'Girl', 'Monsieur':'Mr', 'Madame':'Mrs', 'Mademoiselle':'Miss', 'Prénom(s)':'First name(s)', 'Nom':'Last name',
    'Date de naissance':'Date of birth', 'Jour':'Day', 'Mois':'Month', 'Année':'Year',
    'janvier':'January', 'février':'February', 'mars':'March', 'avril':'April', 'mai':'May', 'juin':'June', 'juillet':'July', 'août':'August',
    'septembre':'September', 'octobre':'October', 'novembre':'November', 'décembre':'December',
    'Total : {p}':'Total: {p}', '({n} passager(s))':'({n} passenger(s))',
    'Passager {n} : indiquez le prénom et le nom.':'Passenger {n}: enter the first and last name.',
    'Passager {n} : choisissez Garçon ou Fille.':'Passenger {n}: choose Boy or Girl.',
    'Passager {n} : choisissez Monsieur, Madame ou Mademoiselle.':'Passenger {n}: choose Mr, Mrs or Miss.',
    'Passager {n} : date de naissance incomplète ou impossible (jour, mois et année).':'Passenger {n}: date of birth incomplete or impossible (day, month and year).',
    'Passager {n} : la date de naissance est nécessaire pour émettre le billet.':'Passenger {n}: the date of birth is needed to issue the ticket.',
    'Indiquez votre numéro WhatsApp.':'Enter your WhatsApp number.', 'Cochez la case pour confirmer votre demande.':'Tick the box to confirm your request.',
    'Demande envoyée !':'Request sent!', 'Référence :':'Reference:',
    "Un conseiller vérifie le prix et les places avec la compagnie, puis vous écrit sur WhatsApp. Suivez l'avancement dans":
      'An advisor checks the price and seats with the airline, then messages you on WhatsApp. Follow the progress in',
    'Ne payez rien avant la confirmation de votre conseiller. Nous ne vous demanderons jamais votre code secret Orange Money.':
      'Do not pay anything before your advisor confirms. We will never ask for your Orange Money PIN.',
    'Voir mes voyages':'See my trips', "Écrire à l'agence sur WhatsApp":'Message the agency on WhatsApp', 'Nouvelle recherche':'New search',
    "Bonjour VOYAGE FACILE, je viens d'envoyer la demande {r} ({t}, {p}).":'Hello VOYAGE FACILE, I have just sent request {r} ({t}, {p}).',
    // ---------- Mes voyages ----------
    'Actualiser':'Refresh', 'Suivez vos demandes en temps réel.':'Track your requests in real time.', 'Mise à jour…':'Updating…',
    'Reçue':'Received', 'En vérification':'Being checked', 'Prix confirmé':'Price confirmed', 'Billet envoyé':'Ticket sent', 'Annulée':'Cancelled',
    'Votre conseiller vérifie le prix et les places avec la compagnie.':'Your advisor is checking the price and seats with the airline.',
    'Votre conseiller est en train de vérifier avec la compagnie.':'Your advisor is checking with the airline.',
    'Le prix est confirmé. Payez avec Orange Money ci-dessous, ou en agence.':'The price is confirmed. Pay with Orange Money below, or at the agency.',
    'Votre billet vous a été envoyé sur WhatsApp. Bon voyage !':'Your ticket has been sent to you on WhatsApp. Have a good trip!',
    'Cette demande a été annulée. Écrivez-nous pour une nouvelle recherche.':'This request was cancelled. Message us for a new search.',
    "Aucun voyage pour l'instant.":'No trips yet.', 'Chercher un vol':'Search for a flight', 'Réf. {r}':'Ref. {r}', 'Prix indicatif':'Estimated price',
    'Référence billet':'Ticket reference', 'Votre billet est prêt : téléchargez-le ci-dessous. Bon voyage !':'Your ticket is ready: download it below. Have a good trip!', 'Télécharger mon billet':'Download my ticket', 'Télécharger ma facture':'Download my invoice', 'Réessayer':'Try again', 'Ouverture de votre facture…':'Opening your invoice…', 'Facture authentique':'Genuine invoice', 'Cette facture a bien été émise par VOYAGE FACILE.':'This invoice was issued by VOYAGE FACILE.', 'Facture introuvable':'Invoice not found', "Ce lien ne correspond à aucune facture de VOYAGE FACILE. Si quelqu'un vous a remis ce document, écrivez-nous pour le vérifier.":'This link does not match any VOYAGE FACILE invoice. If someone gave you this document, message us to check it.', 'Facture n°':'Invoice no.', 'Payée le':'Paid on', 'Montant payé':'Amount paid', 'Client':'Customer', 'Dossier':'Booking', 'Moyen de paiement':'Payment method', 'Télécharger la facture (PDF)':'Download the invoice (PDF)', 'Vérification…':'Checking…', 'Vérification de facture':'Invoice check', 'Écrire à VOYAGE FACILE':'Message VOYAGE FACILE', 'Bonjour VOYAGE FACILE, je souhaite vérifier une facture.':'Hello VOYAGE FACILE, I would like to check an invoice.', 'Pour':'For', 'Ouverture de votre billet…':'Opening your ticket…',
    "Le billet n'est pas encore disponible. Votre conseiller vous prévient sur WhatsApp dès qu'il est prêt.":'The ticket is not available yet. Your advisor will let you know on WhatsApp as soon as it is ready.', "Écrire à l'agence":'Message the agency', 'Bonjour VOYAGE FACILE, au sujet de ma demande {r} :':'Hello VOYAGE FACILE, about my request {r}:',
    // Rappels de voyage
    "Départ aujourd'hui":'Departure today', 'Départ demain':'Departure tomorrow', 'Départ dans {n} jours':'Departure in {n} days',
    'Préparation {a}/{b}':'Checklist {a}/{b}', 'Bon voyage !':'Have a good trip!',
    'Passeport valable au moins 6 mois après la date de retour':'Passport valid for at least 6 months after the return date',
    "Visa ou autorisation d'entrée vérifiés (si nécessaire)":'Visa or entry permit checked (if needed)',
    'Carnet de vaccination (fièvre jaune) dans le bagage à main':'Vaccination card (yellow fever) in your hand luggage',
    'Billet et référence enregistrés sur le téléphone':'Ticket and reference saved on your phone',
    'Bagages pesés selon la franchise de la compagnie':"Bags weighed against the airline's allowance",
    "Arriver à l'aéroport 3 heures avant le départ":'Arrive at the airport 3 hours before departure',
    'Départ dans {n} jours : préparez votre voyage':'Departure in {n} days: get your trip ready',
    // Faire payer un proche
    'Faire payer un proche':'Ask someone to pay', 'Lien de paiement prêt : choisissez la personne sur WhatsApp.':'Payment link ready: choose the person on WhatsApp.',
    "Bonjour, peux-tu m'aider à payer mon billet d'avion VOYAGE FACILE ({t}) ? Tu vois le montant et tu paies en toute sécurité ici : {u}":
      'Hello, can you help me pay for my VOYAGE FACILE plane ticket ({t})? You can see the amount and pay safely here: {u}',
    "Envoyez un lien à un parent ou un ami : il voit le montant et paie à votre place. Il ne voit ni votre numéro ni votre billet.":
      'Send a link to a relative or friend: they see the amount and pay for you. They cannot see your number or your ticket.',
    // ---------- Services ----------
    'Hôtel':'Hotel', 'Toutes les villes, tous budgets':'All cities, all budgets', 'Ville':'City', "Date d'arrivée":'Arrival date', 'Personnes':'People',
    'Budget par nuit (GNF)':'Budget per night', 'Visa':'Visa', 'Dossier, rendez-vous, suivi':'Application, appointment, follow-up', 'Pays du visa':'Visa country',
    'Type (tourisme, affaires, études…)':'Type (tourism, business, studies…)', 'Date de voyage prévue':'Planned travel date', 'Nombre de personnes':'Number of people',
    'Hajj & Omra':'Hajj & Umrah', 'Formules complètes':'Complete packages', 'Formule (Omra, Omra Ramadan, Hajj)':'Package (Umrah, Ramadan Umrah, Hajj)',
    'Période souhaitée':'Preferred period', 'Nombre de pèlerins':'Number of pilgrims', 'Confort (standard, confort, VIP)':'Comfort (standard, comfort, VIP)',
    'Assurance voyage':'Travel insurance', 'Santé et rapatriement':'Health and repatriation', 'Date de départ':'Departure date', 'Date de retour':'Return date',
    'Nombre de voyageurs':'Number of travellers', 'Votre nom':'Your name', 'Précisions (facultatif)':'Details (optional)', 'Envoyer sur WhatsApp':'Send on WhatsApp',
    'Remplissez au moins une information.':'Fill in at least one field.', 'Bonjour VOYAGE FACILE, demande : {s}':'Hello VOYAGE FACILE, request: {s}', 'Nom : {n}':'Name: {n}',
    // ---------- Aide ----------
    'Nous sommes là pour vous.':'We are here for you.', "Appeler l'agence":'Call the agency', 'E-mail':'Email', 'Monnaie des prix':'Price currency',
    'Afficher les prix en':'Show prices in', 'Langue':'Language',
    'Choisie automatiquement selon votre pays. Les prix sont convertis depuis le franc guinéen (GNF) ; votre conseiller confirme le montant exact avant paiement.':
      'Chosen automatically from your country. Prices are converted from the Guinean franc (GNF); your advisor confirms the exact amount before payment.',
    'Questions fréquentes':'Frequently asked questions', 'Le prix affiché est-il définitif ?':'Is the displayed price final?',
    "C'est le prix total trouvé au moment de votre recherche. Votre conseiller le confirme avec la compagnie avant tout paiement.":
      'It is the total price found at the time of your search. Your advisor confirms it with the airline before any payment.',
    'Comment je paie ?':'How do I pay?',
    'Par Orange Money ou en agence, selon les instructions de votre conseiller. Ne communiquez jamais votre code secret.':
      "By Orange Money or at the agency, following your advisor's instructions. Never share your PIN.",
    'Comment je reçois mon billet ?':'How do I receive my ticket?',
    "Par WhatsApp, et par e-mail si vous l'avez indiqué. Sa référence s'affiche aussi dans « Mes voyages ».":'By WhatsApp, and by email if you gave one. Its reference also shows in “My trips”.',
    'Puis-je changer la date de mon billet ?':'Can I change the date of my ticket?',
    'Oui, selon les règles de la compagnie. Écrivez-nous sur WhatsApp avec votre référence : nous vous donnons le prix du changement.':
      "Yes, according to the airline's rules. Message us on WhatsApp with your reference: we will give you the price of the change.",
    'Quelqu\'un d\'autre peut-il payer pour moi ?':'Can someone else pay for me?',
    "Oui. Dans « Mes voyages », touchez « Faire payer un proche » et envoyez le lien sur WhatsApp. La personne voit le montant et paie, sans voir votre numéro ni votre billet.":
      'Yes. In “My trips”, tap “Ask someone to pay” and send the link on WhatsApp. The person sees the amount and pays, without seeing your number or your ticket.',
    "Réservé à l'équipe VOYAGE FACILE":'VOYAGE FACILE team only', 'Crédits photos et taux de change':'Photo credits and exchange rates', 'Mentions et crédits':'Notices and credits', 'Crédits':'Credits', 'Taux de change :':'Exchange rates:',
    'Voyage Facile · version':'Voyage Facile · version', ' · mise à jour {v}':' · update {v}', 'Prix affichés en {d}':'Prices shown in {d}',
    'Icônes : Lucide (licence ISC).':'Icons: Lucide (ISC licence).', 'Bannière':'Banner', 'Assurance':'Insurance',
    'Destination : {v}. Choisissez vos dates.':'Destination: {v}. Choose your dates.',
    'Bonjour':'Good morning', 'Bon après-midi':'Good afternoon', 'Bonsoir':'Good evening',
    "{m} ! Réservez votre billet d'avion depuis votre téléphone, sans vous déplacer.":'{m}! Book your plane ticket from your phone, without going anywhere.',
    'Bonjour VOYAGE FACILE, ':'Hello VOYAGE FACILE, ',
    // Pays (destinations)
    'France':'France', 'Sénégal':'Senegal', "Côte d'Ivoire":'Ivory Coast', 'Maroc':'Morocco', 'Turquie':'Turkey', 'Émirats arabes unis':'United Arab Emirates',
    "Entre les collines vertes et les plages":"Between green hills and beaches", "L'arche de l'Indépendance et l'océan":"Independence Arch and the ocean", "La grande métropole de l'Afrique de l'Ouest":"The great metropolis of West Africa", "Le monument de l'Indépendance et le bord de mer":"Independence Monument and the seafront", "La ville aux sept collines":"The city of seven hills", "La ville aux portes de la savane":"The city at the edge of the savannah", "La capitale de l'Union africaine":"Home of the African Union", "La ville de l'or, cœur économique du pays":"The city of gold, the economic heart of the country", "La ville aux mille collines":"The city of a thousand hills", "Les pyramides de Gizeh et le Nil":"The pyramids of Giza and the Nile", "La médina et la mosquée Zitouna":"The medina and the Zitouna mosque", "Gratte-ciel et boutres sur la corniche":"Skyscrapers and dhows along the corniche", "Le théâtre romain et la citadelle":"The Roman theatre and the citadel", "Les tours du Koweït face au Golfe":"The Kuwait Towers facing the Gulf", "Tower Bridge, Big Ben et la Tamise":"Tower Bridge, Big Ben and the Thames", "Manhattan, la ville qui ne dort jamais":"Manhattan, the city that never sleeps", "La grande ville francophone d'Amérique":"The great French-speaking city of America", "La Gran Vía et les grandes places":"The Gran Vía and the great squares", "Les toits de l'Alfama au-dessus du Tage":"The roofs of Alfama above the Tagus", "Le Colisée et la ville éternelle":"The Colosseum and the Eternal City", "Les gratte-ciel au bord du Main":"Skyscrapers on the banks of the Main", "Les canaux, les ponts et les vélos":"Canals, bridges and bicycles", "Le jet d'eau et le lac Léman":"The water jet and Lake Geneva", "La vieille ville posée sur l'eau":"The old town set on the water", "Le château de Schönbrunn et ses jardins":"Schönbrunn Palace and its gardens", "Les quais de la Liffey":"The quays of the Liffey", "Les maisons colorées de Nyhavn":"The colourful houses of Nyhavn", "L'Acropole au-dessus de la ville":"The Acropolis above the city", "L'opéra au bord du fjord":"The opera house by the fjord",
    'Arabie saoudite':'Saudi Arabia', 'Belgique':'Belgium', 'Guinée':'Guinea', 'Mali':'Mali', 'Nigeria':'Nigeria', 'Ghana':'Ghana', 'Royaume-Uni':'United Kingdom',
    'États-Unis':'United States', 'Canada':'Canada', 'Chine':'China', 'Sierra Leone':'Sierra Leone', 'Kenya':'Kenya', 'Éthiopie':'Ethiopia', 'Afrique du Sud':'South Africa',
    'Vols depuis {v}':'Flights from {v}',
    // ---------- Erreurs réseau ----------
    'Pas de connexion Internet. Vérifiez votre réseau puis réessayez.':'No Internet connection. Check your network and try again.',
    'Le service ne répond pas. Réessayez ou écrivez-nous sur WhatsApp.':'The service is not responding. Try again or message us on WhatsApp.',
    'Pas de connexion Internet. Vérifiez votre réseau.':'No Internet connection. Check your network.',
    // ---------- Paiement Orange Money ----------
    'Paiement reçu':'Payment received', ' en agence':' at the agency', ' · réf. {r}':' · ref. {r}', 'Merci, bon voyage !':'Thank you, have a good trip!',
    'Votre billet est en préparation.':'Your ticket is being prepared.', 'Paiement déclaré':'Payment reported', '(réf. {r}).':'(ref. {r}).',
    "L'agence vérifie la réception sur son compte Orange Money. Vous serez prévenu sur WhatsApp.":'The agency is checking receipt on its Orange Money account. You will be notified on WhatsApp.',
    'Payer avec Orange Money':'Pay with Orange Money',
    "La référence envoyée n'a pas été retrouvée par l'agence. Vérifiez le SMS d'Orange Money et renvoyez-la, ou écrivez-nous.":
      'The agency could not find the reference you sent. Check the Orange Money SMS and send it again, or message us.',
    "⏳ Paiement Orange Money en cours. Si vous l'avez validé, touchez « Actualiser ».":'⏳ Orange Money payment in progress. If you have confirmed it, tap “Refresh”.',
    'Montant à payer':'Amount to pay', 'Reprendre le paiement Orange Money':'Resume Orange Money payment',
    "Page sécurisée d'Orange Money : vous validez avec votre code secret sur votre téléphone.":'Secure Orange Money page: you confirm with your PIN on your phone.',
    'Composez {a} (paiement marchand), entrez le code marchand {c} et le montant {m}.':'Dial {a} (merchant payment), enter merchant code {c} and the amount {m}.',
    "Composez {a}, choisissez « Transfert d'argent » et envoyez {m} au {n}{t}.":'Dial {a}, choose “Money transfer” and send {m} to {n}{t}.',
    'Ou payer avec le code *144#':'Or pay with the *144# code', 'Comment payer':'How to pay', 'Ouvrir {c} sur le téléphone':'Open {c} on the phone',
    'Validez avec {v} code secret. Ne le donnez à personne, même pas à l\'agence.':'Confirm with {v} PIN. Never give it to anyone, not even the agency.',
    'votre':'your', "Recopiez ici la référence de transaction reçue par SMS d'Orange Money :":'Copy here the transaction reference from the Orange Money SMS:',
    'Référence du SMS Orange Money':'Orange Money SMS reference', 'Numéro qui a payé (si différent du vôtre)':'Number that paid (if different from yours)',
    'Votre numéro Orange Money (celui qui a payé)':'Your Orange Money number (the one that paid)',
    "J'ai payé : envoyer la référence":'I have paid: send the reference',
    'Montant élevé ? Vous pouvez payer en plusieurs fois : mettez toutes les références, séparées par un espace.':'Large amount? You can pay in several parts: enter all the references, separated by a space.',
    'Votre conseiller vous indique comment payer sur WhatsApp (Orange Money ou en agence).':'Your advisor tells you how to pay on WhatsApp (Orange Money or at the agency).',
    'Vous pouvez aussi payer directement en agence.':'You can also pay directly at the agency.', 'Un instant…':'One moment…',
    "Ouverture d'Orange Money…":'Opening Orange Money…', "Recopiez la référence reçue par SMS d'Orange Money.":'Copy the reference from the Orange Money SMS.',
    "Indiquez votre numéro Orange Money (celui qui a payé).":'Enter your Orange Money number (the one that paid).',
    "Merci ! L'agence vérifie votre paiement.":'Thank you! The agency is checking your payment.', 'Une erreur est survenue. Réessayez.':'Something went wrong. Try again.',
    // ---------- Mise à jour ----------
    'Continuer':'Continue', 'Mise à jour disponible':'Update available', "Installation en cours, gardez l'application ouverte.":'Installing, please keep the app open.',
    'Application mise à jour':'App updated',
    // Page de paiement simple (lien personnel du client)
    "Chargement…":"Loading…",
    "Besoin d'aide ? Écrivez-nous sur WhatsApp":"Need help? Message us on WhatsApp",
    "Bonjour VOYAGE FACILE, j'ai besoin d'aide pour payer mon billet.":"Hello VOYAGE FACILE, I need help paying for my ticket.",
    "Votre voyage":"Your trip",
    "Votre voyage aller-retour":"Your round trip",
    "Référence":"Reference",
    "Copier":"Copy",
    "Copié ✓":"Copied ✓",
    "Envoyez le montant par Orange Money":"Send the amount with Orange Money",
    "Code marchand":"Merchant code",
    "Numéro":"Number",
    "Montant":"Amount",
    "Ouvrir Orange Money":"Open Orange Money",
    "Validez avec votre code secret. Ne le donnez à personne, même pas à l'agence.":"Confirm with your PIN. Never share it with anyone, not even the agency.",
    "Après le paiement":"After paying",
    "Orange Money vous envoie un SMS avec une référence de transaction.":"Orange Money sends you an SMS with a transaction reference.",
    "J'ai payé":"I have paid",
    "Collez la référence reçue par SMS":"Paste the reference from the SMS",
    "Payé depuis un autre numéro ?":"Paid from another number?",
    "Numéro Orange Money qui a payé":"Orange Money number that paid",
    "Envoyer la référence":"Send the reference",
    "Cette demande est annulée.":"This request has been cancelled.",
    "Pour toute question, écrivez-nous sur WhatsApp.":"For any question, message us on WhatsApp.",
    "Paiement reçu, merci !":"Payment received, thank you!",
    "Votre billet est prêt.":"Your ticket is ready.",
    "Votre billet arrive très bientôt sur WhatsApp.":"Your ticket is coming very soon on WhatsApp.",
    "Paiement envoyé":"Payment sent",
    "L'agence vérifie la réception et vous prévient sur WhatsApp.":"The agency is checking receipt and will let you know on WhatsApp.",
    "Prix en cours de vérification":"Price being checked",
    "Votre conseiller vérifie le prix et les places avec la compagnie. Vous recevrez le lien de paiement sur WhatsApp.":"Your advisor is checking the price and seats with the airline. You will receive the payment link on WhatsApp.",
    "Référence non retrouvée":"Reference not found",
    "Vérifiez le SMS d'Orange Money et renvoyez la bonne référence.":"Check the Orange Money SMS and send the correct reference again.",
    "Paiement Orange Money en cours":"Orange Money payment in progress",
    "Si vous avez validé le paiement, touchez « Actualiser ».":"If you have confirmed the payment, tap “Refresh”.",
    "Page sécurisée d'Orange Money : vous validez avec votre code secret.":"Secure Orange Money page: you confirm with your PIN.",
    "Votre conseiller vous envoie les instructions de paiement sur WhatsApp.":"Your advisor will send you the payment instructions on WhatsApp.",
    "Bonjour VOYAGE FACILE, je souhaite payer ma demande {r}.":"Hello VOYAGE FACILE, I would like to pay for my request {r}.",
    "Écrire à VOYAGE FACILE":"Message VOYAGE FACILE",
    "Lien de paiement":"Payment link",
    "Bonjour VOYAGE FACILE, mon lien de paiement ne s'ouvre pas.":"Hello VOYAGE FACILE, my payment link won't open.",
    "Lien de paiement invalide ou incomplet. Écrivez-nous sur WhatsApp : nous vous renvoyons le bon lien.":"Invalid or incomplete payment link. Message us on WhatsApp and we will send you the right link.",
    "Collez la référence reçue par SMS.":"Paste the reference from the SMS.",
    "Nous vérifions votre paiement":"We are checking your payment",
    "Cela peut prendre quelques secondes.":"This may take a few seconds.",
    "Paiement annulé":"Payment cancelled",
    "Vous pouvez réessayer ci-dessous.":"You can try again below.",
    // Recherche : attente et secours
    'Nous comparons les compagnies…':'Comparing airlines…',
    "Encore un instant, nous vérifions d'autres compagnies…":'One moment, checking more airlines…',
    "La recherche prend un peu plus de temps que d'habitude, nous continuons…":'The search is taking a little longer than usual, still working…',
    'Dates trop lointaines':'Dates too far ahead', "La recherche n'a pas abouti":"The search didn't go through", 'Relancer la recherche':'Search again',
    'Demander ce vol à un conseiller':'Ask an advisor for this flight', 'Votre conseiller cherche le vol pour vous et vous répond sur WhatsApp.':'Your advisor looks for the flight and replies on WhatsApp.',
    "Bonjour VOYAGE FACILE, je cherche un vol {o} → {d}, départ le {j}{r}, {n}, classe {c}. Pouvez-vous m'aider ?":'Hello VOYAGE FACILE, I am looking for a flight {o} → {d}, leaving on {j}{r}, {n}, {c} class. Can you help me?',
    ', retour le {d}':', returning on {d}',
    'Téléchargement…':'Downloading…', 'Téléchargement… {p} %':'Downloading… {p}%', 'Installation…':'Installing…', 'Mise à jour reportée':'Update postponed',
    "Le téléchargement n'a pas abouti (connexion faible ?). Nous réessaierons automatiquement.":'The download did not finish (weak connection?). We will try again automatically.',
    'Nouvelle version à installer':'New version to install', 'Télécharger la nouvelle version':'Download the new version', 'Plus tard':'Later',
    "Cette mise à jour demande d'installer la nouvelle application ({v}). Vos voyages restent enregistrés.":'This update requires installing the new app ({v}). Your trips stay saved.',
    // ---------- Assistant ----------
    'Assistant VOYAGE FACILE':'VOYAGE FACILE assistant', '● Disponible 24 h/24':'● Available 24/7', 'Nouvelle discussion':'New chat', 'Votre message':'Your message',
    'Écrivez votre message…':'Type your message…', 'Envoyer':'Send', 'Je veux un billet {o} – {d}':'I want a ticket {o} – {d}',
    'Un vol direct pour {d} la semaine prochaine':'A direct flight to {d} next week', 'Où en est ma demande ?':'Where is my request?',
    'Je cherche un hôtel à {v}':"I'm looking for a hotel in {v}",
    "Bonjour et bienvenue chez **VOYAGE FACILE**.\nJe trouve votre vol au meilleur prix, je prépare votre réservation, je suis vos demandes et je réponds à vos questions de voyage (visa, bagages, escales, conseils), à toute heure.\nÉcrivez, ou touchez le micro pour discuter de vive voix. Où souhaitez-vous partir ?":
      "Hello and welcome to **VOYAGE FACILE**.\nI find your flight at the best price, prepare your booking, track your requests and answer your travel questions (visa, baggage, layovers, tips), at any time.\nType, or tap the microphone to talk with me live. Where would you like to go?",
    "Je ne connais pas encore mes dates":"I don't know my dates yet", "Durée du séjour":"Length of stay", "{n} jours":"{n} days", "1 mois":"1 month", "2 mois":"2 months", "3 mois":"3 months",
    "Prix les plus bas, jour par jour":"Lowest prices, day by day", "Aller-retour, {n} jours sur place":"Round trip, {n} days there",
    "prix total pour {n} voyageurs":"total price for {n} travellers", "prix pour 1 voyageur":"price for 1 traveller",
    "Prix « à partir de », à confirmer. Touchez un jour pour voir les vols.":"“From” prices, to be confirmed. Tap a day to see the flights.",
    "Jours les moins chers":"Cheapest days", "Le moins cher : {j}":"Cheapest: {j}", "parmi les moins chers":"among the cheapest",
    "Aucun prix trouvé pour les deux prochains mois. Essayez une autre destination ou demandez ce voyage à un conseiller.":"No prices found for the next two months. Try another destination or ask an advisor for this trip.",
    "Bonjour VOYAGE FACILE, je cherche le meilleur prix pour un vol {o} → {d} dans les deux prochains mois.":"Hello VOYAGE FACILE, I am looking for the best price for a flight {o} → {d} in the next two months.",
    "Près de (facultatif)":"Near (optional)", "Mosquée, monument, quartier, aéroport…":"Mosque, landmark, area, airport…", "Près de {l}":"Near {l}",
    "À {d} de {l}":"{d} from {l}", "{n} m":"{n} m", "{n} km":"{n} km", "Plus proche":"Closest",
    "Lieu « près de » introuvable : vérifiez l'orthographe, choisissez-le dans la liste ou videz ce champ.":"“Near” place not found: check the spelling, choose it from the list or clear this field.",
    "Faut-il un visa pour {d} ?":"Do I need a visa for {d}?",
    "Je vous écoute…":"I'm listening…", "Je cherche la réponse…":"Looking for the answer…", "Je vous réponds…":"Answering…",
    "Couper et parler":"Interrupt and speak", "Terminer":"End", "Terminer la conversation":"End the conversation",
    "Parler à l'assistant":"Talk to the assistant", "Lire les réponses à voix haute":"Read answers aloud",
    "La reconnaissance de la voix n'est pas disponible sur ce téléphone. Vérifiez que l'application Google est installée et à jour.":"Voice recognition is not available on this phone. Check that the Google app is installed and up to date.",
    "Autorisez le micro pour parler à l'assistant (Réglages du téléphone → Applications → Voyage Facile → Autorisations).":"Allow the microphone to talk to the assistant (Phone settings → Apps → Voyage Facile → Permissions).",
    "Autorisez le micro dans votre navigateur pour parler à l'assistant.":"Allow the microphone in your browser to talk to the assistant.",
    "Pour parler à l'assistant, installez la dernière version de l'application.":"To talk to the assistant, install the latest version of the app.",
    "Bonjour et bienvenue chez **VOYAGE FACILE**.\nJe trouve votre vol au meilleur prix, je prépare votre réservation et je vous donne l'avancement de vos demandes, à toute heure.\nOù souhaitez-vous partir ?":
      "Hello and welcome to **VOYAGE FACILE**.\nI find your flight at the best price, prepare your booking and give you updates on your requests, any time.\nWhere would you like to go?",
    '{n} vol(s) trouvé(s) · {p} passager(s)':'{n} flight(s) found · {p} passenger(s)',
    '{n} autre(s) vol(s) : demandez-moi « plus rapide », « direct » ou une compagnie précise.':'{n} more flight(s): ask me for “fastest”, “direct” or a specific airline.',
    'Prix total, confirmé par votre conseiller avant paiement.':'Total price, confirmed by your advisor before payment.',
    'Je choisis le vol n°{i} ({c}, départ {h}).':'I choose flight no. {i} ({c}, departing {h}).', 'Vérifiez votre demande':'Check your request',
    'Passager(s) :':'Passenger(s):', 'WhatsApp :':'WhatsApp:', 'Total':'Total', 'Demande envoyée · Référence':'Request sent · Reference',
    'Confirmer et envoyer':'Confirm and send', 'Un conseiller vérifie le prix avec la compagnie et vous contacte sur WhatsApp avant tout paiement.':
      'An advisor checks the price with the airline and contacts you on WhatsApp before any payment.',
    "L'envoi n'a pas abouti. Réessayez.":'Sending failed. Try again.',
    "Votre demande {r} est envoyée. Un conseiller vérifie avec la compagnie et vous écrit sur WhatsApp. Vous pouvez suivre l'avancement dans « Mes voyages ».":
      'Your request {r} has been sent. An advisor checks with the airline and messages you on WhatsApp. You can follow the progress in “My trips”.',
    "L'assistant ne répond pas. Réessayez.":'The assistant is not responding. Try again.', 'Écrire sur WhatsApp':'Message on WhatsApp',
    'M. ':'Mr ', 'Mme ':'Mrs ', 'Mlle ':'Miss ',
    // ---------- Site : page de suivi ----------
    'Suivre et payer ma demande':'Track and pay my request',
    'Une fois le prix confirmé par votre conseiller, vous payez ici par Orange Money.':'Once your advisor confirms the price, you pay here by Orange Money.',
    'Retrouver une demande':'Find a request', 'Ajouter une autre demande':'Add another request', 'Référence de la demande':'Request reference',
    'Numéro WhatsApp utilisé':'WhatsApp number used', 'Voir ma demande':'See my request', 'Écrivez-nous sur WhatsApp':'Message us on WhatsApp',
    'Nous ne vous demanderons jamais votre code secret Orange Money.':'We will never ask for your Orange Money PIN.',
    'Ne plus afficher cette demande sur cet appareil':'Stop showing this request on this device',
    'Indiquez la référence reçue (ex. VF-K7P3QX).':'Enter the reference you received (e.g. VF-K7P3QX).',
    'Indiquez le numéro WhatsApp utilisé pour la demande.':'Enter the WhatsApp number used for the request.',
    'Aucune demande avec cette référence et ce numéro. Vérifiez-les, ou écrivez-nous sur WhatsApp.':'No request with this reference and number. Check them, or message us on WhatsApp.',
    "⏳ Nous vérifions votre paiement auprès d'Orange Money. Cela peut prendre quelques secondes.":'⏳ We are checking your payment with Orange Money. This can take a few seconds.',
    'Le paiement Orange Money a été annulé. Vous pouvez réessayer ci-dessous.':'The Orange Money payment was cancelled. You can try again below.',
    "Votre conseiller vérifie le prix et les places avec la compagnie. Ne payez rien pour l'instant.":'Your advisor is checking the price and seats with the airline. Do not pay anything yet.',
    "Votre conseiller est en train de vérifier avec la compagnie. Ne payez rien pour l'instant.":'Your advisor is checking with the airline. Do not pay anything yet.',
    'Le prix est confirmé : vous pouvez payer ci-dessous par Orange Money, ou en agence.':'The price is confirmed: you can pay below by Orange Money, or at the agency.',
    'Payer pour un proche':'Pay for someone', 'Voyageur(s) : {p}':'Traveller(s): {p}', 'Départ le {d}':'Departure on {d}',
    "Vous payez le billet d'un proche. Vérifiez le trajet et le prénom avant de payer.":"You are paying for someone's ticket. Check the route and first name before paying.",
    "Le prix n'est pas encore confirmé par le conseiller. Revenez sur ce lien un peu plus tard : le bouton de paiement apparaîtra ici.":
      'The advisor has not confirmed the price yet. Come back to this link a little later: the payment button will appear here.',
    "Bonjour VOYAGE FACILE, j'ai une question sur ma demande.":'Hello VOYAGE FACILE, I have a question about my request.',
    "Bonjour VOYAGE FACILE, j'ai besoin d'aide pour suivre ou payer ma demande.":'Hello VOYAGE FACILE, I need help tracking or paying my request.',
    'Besoin d\'aide ?':'Need help?',
    // ---------- Corbeille (Mes voyages / Mes demandes) ----------
    'Corbeille':'Trash', "Effacer l'historique":'Clear history', "Effacer l'historique ?":'Clear history?', 'Effacer':'Clear',
    'Vos {n} voyages iront dans la corbeille. Vous pourrez les restaurer pendant {j} jours.':'Your {n} trips will go to the trash. You can restore them for {j} days.',
    'Votre voyage ira dans la corbeille. Vous pourrez le restaurer pendant {j} jours.':'Your trip will go to the trash. You can restore it for {j} days.',
    'Vos {n} demandes iront dans la corbeille. Vous pourrez les restaurer pendant {j} jours.':'Your {n} requests will go to the trash. You can restore them for {j} days.',
    'Votre demande ira dans la corbeille. Vous pourrez la restaurer pendant {j} jours.':'Your request will go to the trash. You can restore it for {j} days.',
    'Historique effacé':'History cleared', 'Voyage mis à la corbeille':'Trip moved to trash', 'Demande mise à la corbeille':'Request moved to trash',
    'Supprimer de mes voyages':'Remove from my trips', 'Supprimer de mes demandes':'Remove from my requests', 'Mes demandes':'My requests',
    'Les éléments restent {n} jours dans la corbeille, puis sont effacés définitivement.':'Items stay in the trash for {n} days, then are deleted for good.',
    'Effacé dans {n} jours':'Deleted in {n} days', 'Effacé demain':'Deleted tomorrow', 'Restaurer':'Restore', 'Supprimer':'Delete',
    'La corbeille est vide.':'The trash is empty.', 'Action impossible':'Action not possible', 'Restauré':'Restored',
    'Supprimer définitivement ?':'Delete permanently?', '« {x} » sera effacé pour toujours. Cette action est irréversible.':'"{x}" will be deleted forever. This cannot be undone.',
    'Supprimé définitivement':'Permanently deleted', 'Vider la corbeille ?':'Empty the trash?', 'Vider la corbeille':'Empty trash', 'Vider':'Empty',
    'Les {n} éléments seront effacés pour toujours. Cette action est irréversible.':'All {n} items will be deleted forever. This cannot be undone.',
    'Corbeille vidée':'Trash emptied', 'Annuler':'Cancel', 'Confirmer':'Confirm',
    // ---------- Visa de transit ----------
    "Escale à {v} : un visa de transit est exigé (passeport : {p}), même sans sortir de l'aéroport.":'Layover in {v}: an airport transit visa is required (passport: {p}), even without leaving the airport.',
    "Sauf si vous avez un visa ou un titre de séjour valable de l'Union européenne, des États-Unis, du Canada ou du Japon.":'Unless you hold a valid visa or residence permit from the European Union, the United States, Canada or Japan.',
    "Escale à {v} : ce trajet passe par plusieurs aéroports européens ou change d'aéroport. Il faut un visa Schengen (passeport : {p}).":'Layover in {v}: this route goes through several European airports or changes airport. A Schengen visa is required (passport: {p}).',
    'Escale à {v} : un visa de transit britannique est exigé (passeport : {p}).':'Layover in {v}: a UK transit visa is required (passport: {p}).',
    "Sauf avec un visa ou un titre de séjour valable des États-Unis, du Canada, de l'Australie, de la Nouvelle-Zélande ou de l'Europe.":'Unless you hold a valid visa or residence permit from the United States, Canada, Australia, New Zealand or Europe.',
    "Escale à {v} avec changement d'aéroport : un visa britannique est exigé (passeport : {p}).":'Layover in {v} with an airport change: a UK visa is required (passport: {p}).',
    'Escale à {v} : un visa américain est exigé (passeport : {p}), même pour une simple correspondance.':'Layover in {v}: a US visa is required (passport: {p}), even for a simple connection.',
    'Escale à {v} : un visa canadien de transit est exigé (passeport : {p}).':'Layover in {v}: a Canadian transit visa is required (passport: {p}).',
    'Visa de transit':'Transit visa', 'Pays du passeport':'Passport country', 'Pas de visa de transit connu pour ce trajet':'No known transit visa for this route',
    'Passeport : {p}. Votre conseiller le confirme avant le paiement.':'Passport: {p}. Your advisor confirms this before payment.',
    "Vol direct : pas d'escale":'Direct flight: no layover', 'Visas exigés pendant les escales':'Visas required during layovers', "Visa exigé pendant l'escale":'Visa required during the layover',
    "Sans ce visa, la compagnie peut refuser l'embarquement et le billet peut être perdu. Choisissez un autre vol ou vérifiez avec votre conseiller.":'Without this visa, the airline can refuse boarding and the ticket may be lost. Choose another flight or check with your advisor.',
    "J'ai ce visa, ou un visa / titre de séjour qui m'en dispense":'I have this visa, or a visa / residence permit that exempts me', 'Aller et retour':'Outbound and return',
    'Visa de transit : cochez la case si vous avez ce visa, sinon choisissez un autre vol.':'Transit visa: tick the box if you have this visa, otherwise choose another flight.',
    // ---------- Bloquer le prix / Réservation pour visa ----------
    'Que voulez-vous ?':'What would you like?', 'Acheter le billet':'Buy the ticket',
    'Votre conseiller confirme le prix, vous payez, vous recevez le billet.':'Your advisor confirms the price, you pay, you receive the ticket.',
    'Bloquer ce prix':'Lock this price', 'Frais : {p}':'Fee: {p}',
    "Le temps de réunir l'argent. La durée dépend de la compagnie : votre conseiller vous donne la date limite. Frais déduits du billet.":'Time to gather the money. How long depends on the airline: your advisor gives you the deadline. Fee deducted from the ticket.',
    'Réservation pour mon visa':'Reservation for my visa',
    'Une réservation à joindre au dossier de visa. Vous achetez le billet après le visa : frais déduits.':'A reservation for your visa application. You buy the ticket after the visa: fee deducted.',
    'Réservation pour visa':'Visa reservation', 'Prix bloqué':'Price locked', 'En préparation':'Being prepared', 'Frais à payer':'Fee to pay', 'Réservation prête':'Reservation ready',
    "Votre conseiller prépare votre réservation pour le visa. Ne payez rien pour l'instant.":"Your advisor is preparing your visa reservation. Don't pay anything yet.",
    'Payez les frais de réservation ci-dessous. Votre conseiller vous envoie ensuite la réservation pour votre dossier de visa.':'Pay the reservation fee below. Your advisor then sends you the reservation for your visa application.',
    'Votre réservation est prête : joignez-la à votre dossier de visa. Une fois le visa obtenu, achetez le billet : les frais sont déduits.':'Your reservation is ready: add it to your visa application. Once you get the visa, buy the ticket: the fee is deducted.',
    "Votre conseiller bloque le prix avec la compagnie. Ne payez rien pour l'instant.":"Your advisor is locking the price with the airline. Don't pay anything yet.",
    'Payez les frais ci-dessous : votre conseiller bloque le prix et vous donne la date limite.':'Pay the fee below: your advisor locks the price and gives you the deadline.',
    'Le prix est bloqué. Achetez le billet avant la date limite : les frais déjà payés sont déduits.':'The price is locked. Buy the ticket before the deadline: the fee already paid is deducted.',
    'Prix du billet (indicatif)':'Ticket price (estimate)', "Réservation valable jusqu'au":'Reservation valid until', "Prix bloqué jusqu'au":'Price locked until',
    "Délai dépassé : demandez à votre conseiller s'il peut prolonger.":'Deadline passed: ask your advisor whether it can be extended.',
    'Frais de réservation déjà payés (déduits)':'Reservation fee already paid (deducted)', "J'ai mon visa : acheter le billet":'I have my visa: buy the ticket',
    'Acheter le billet maintenant':'Buy the ticket now', 'Bonjour VOYAGE FACILE, je veux acheter le billet de ma réservation {r} ({t}).':'Hello VOYAGE FACILE, I want to buy the ticket for my reservation {r} ({t}).',
    'Demande de réservation pour visa envoyée !':'Visa reservation request sent!', 'Demande pour bloquer le prix envoyée !':'Price lock request sent!',
    "Votre conseiller vérifie le vol, puis vous écrit sur WhatsApp pour les frais. Après le paiement des frais, il pose l'option et vous envoie la réservation pour votre dossier de visa.":'Your advisor checks the flight, then writes to you on WhatsApp about the fee. Once the fee is paid, they place the hold and send you the reservation for your visa application.',
    'Votre conseiller vérifie le prix avec la compagnie, puis vous écrit sur WhatsApp. Après le paiement des frais, il bloque le prix et vous donne la date limite pour acheter le billet.':'Your advisor checks the price with the airline, then writes to you on WhatsApp. Once the fee is paid, they lock the price and give you the deadline to buy the ticket.',
    "Un conseiller vérifie le prix et les places avec la compagnie, puis vous écrit sur WhatsApp. Suivez l'avancement dans Mes voyages.":'An advisor checks the price and seats with the airline, then writes to you on WhatsApp. Follow progress in My trips.',
    'Frais de réservation':'Reservation fee', 'Reste à payer':'Balance to pay', 'Code de réservation':'Reservation code', 'Télécharger ma réservation':'Download my reservation',
    'Votre réservation est prête.':'Your reservation is ready.', 'Votre réservation arrive très bientôt sur WhatsApp.':'Your reservation is coming very soon on WhatsApp.',
    'Frais de réservation pour visa':'Visa reservation fee', 'Frais pour bloquer le prix':'Price lock fee', "Déduits du billet si vous l'achetez ensuite":'Deducted from the ticket if you buy it later',
    'Frais de réservation déjà déduits : {f}':'Reservation fee already deducted: {f}',
    'Merci ! Votre réservation est prête.':'Thank you! Your reservation is ready.',
    // ---------- Discussions de l'assistant ----------
    'Mes discussions':'My chats', "Aujourd'hui":'Today', 'Nouvelle':'New', 'Hier':'Yesterday', '{n} messages':'{n} messages', '{n} message':'{n} message', 'Discussion':'Chat',
    'Supprimer cette discussion ?':'Delete this chat?', "Aucune discussion pour l'instant. Vos discussions apparaîtront ici.":'No chats yet. Your chats will appear here.', 'Votre réservation est en préparation.':'Your reservation is being prepared.',
    "Votre demande {r} est envoyée. Un conseiller vérifie avec la compagnie et vous écrit sur WhatsApp. Suivez l'avancement et payez sur la page « Suivre et payer ma demande » (suivi.html).":"Your request {r} has been sent. An advisor checks with the airline and writes to you on WhatsApp. Track it and pay on the “Track and pay my request” page (suivi.html).",
    "Votre hôtel":"Your hotel",
    "Votre réservation d'hôtel est confirmée.":"Your hotel booking is confirmed.",
    "Nous réservons votre chambre : votre bon d'hôtel arrive très bientôt sur WhatsApp.":"We are booking your room: your hotel voucher will arrive on WhatsApp very soon.",
    "Votre conseiller vérifie la disponibilité et le prix avec l'hôtel. Vous recevrez le lien de paiement sur WhatsApp.":"Your advisor is checking availability and price with the hotel. You will receive the payment link on WhatsApp.",
    "Le prix est confirmé. Payez ci-dessous pour recevoir votre billet.":"The price is confirmed. Pay below to receive your ticket.",
    "Choisir cet hôtel":"Choose this hotel",
    "Votre chambre":"Your room",
    "{n} photos · faites glisser":"{n} photos · swipe",
    "Voir sur la carte":"See on the map",
    "Les détails de cet hôtel ne sont pas disponibles pour le moment.":"Details for this hotel are not available right now.",
    "Chargement des détails…":"Loading details…",
    "Horaires":"Times",
    "Arrivée à partir de":"Check-in from",
    "Départ avant":"Check-out before",
    "À propos de l'hôtel":"About the hotel",
    "Lire la suite":"Read more",
    "Équipements":"Facilities",
    "Voir tout ({n})":"See all ({n})",
    "Informations importantes":"Important information",
    // ---------- Hôtels et monde entier ----------
    'Trouvez votre hôtel':'Find your hotel',
    'Hôtels du monde entier, prix total dans votre monnaie.':'Hotels worldwide, total price in your currency.',
    'Dites-nous où et quand : un conseiller vous trouve le meilleur hôtel pour votre budget et vous répond sur WhatsApp.':'Tell us where and when: an advisor finds the best hotel for your budget and replies on WhatsApp.',
    'Ville, quartier ou hôtel (ex. Dakar)':'City, area or hotel (e.g. Dakar)',
    "Arrivée à l'hôtel":'Check-in',
    "Départ de l'hôtel":'Check-out',
    'Chambres':'Rooms',
    'Enfants (0 à 17 ans)':'Children (0 to 17)',
    'Rechercher les hôtels':'Search hotels',
    'Recherche des hôtels disponibles…':'Searching available hotels…',
    "Nom de la personne qui arrive à l'hôtel, comme sur sa pièce d'identité.":'Name of the guest checking in, as on their ID.',
    'Budget par nuit (facultatif)':'Budget per night (optional)',
    'ex. 50 € ou 500 000 GNF':'e.g. €50 or 500,000 GNF',
    'Vos souhaits (facultatif)':'Your wishes (optional)',
    'Quartier, étoiles, petit-déjeuner, piscine…':'Area, stars, breakfast, pool…',
    "Heure d'arrivée, lit bébé, besoin particulier…":'Arrival time, baby cot, special request…',
    "Je confirme ma demande. Un conseiller vérifie la disponibilité et le prix avec l'hôtel et me contacte sur WhatsApp avant tout paiement.":'I confirm my request. An advisor checks availability and price with the hotel and contacts me on WhatsApp before any payment.',
    'Ne payez rien avant la confirmation de votre conseiller.':'Do not pay anything before your advisor confirms.',
    '{n} nuits':'{n} nights',
    '1 nuit':'1 night',
    'Âge enfant {n}':'Child {n} age',
    "moins d'1 an":'under 1',
    '{n} ans':'{n} years',
    '1 an':'1 year',
    'la destination':'the destination',
    "la date d'arrivée":'the check-in date',
    "la date de départ de l'hôtel":'the check-out date',
    "La date de départ doit être après la date d'arrivée.":'The check-out date must be after the check-in date.',
    '30 nuits au maximum par réservation.':'30 nights maximum per booking.',
    'Il faut au moins un adulte par chambre.':'At least one adult per room is required.',
    "Indiquez l'âge de chaque enfant (les prix en dépendent).":"Enter each child's age (prices depend on it).",
    "Destination introuvable : vérifiez l'orthographe ou choisissez-la dans la liste.":'Destination not found: check the spelling or choose it from the list.',
    'Aucun hôtel disponible pour ces dates.':'No hotels available for these dates.',
    'Votre conseiller cherche des hôtels pour vous et vous répond sur WhatsApp.':'Your advisor looks for hotels for you and replies on WhatsApp.',
    "Annulation gratuite jusqu'au {d}":'Free cancellation until {d}',
    'Annulation gratuite':'Free cancellation',
    'Non remboursable':'Non-refundable',
    'Tout compris':'All inclusive',
    'Pension complète':'Full board',
    'Demi-pension':'Half board',
    'Petit-déjeuner inclus':'Breakfast included',
    'Chambre seule':'Room only',
    'Exceptionnel':'Exceptional',
    'Très bien':'Very good',
    'Bien':'Good',
    'Correct':'Fair',
    '{n} avis':'{n} reviews',
    'total pour {n}':'total for {n}',
    'soit {p} par nuit':'i.e. {p} per night',
    'Choisir':'Choose',
    '{n} hôtels disponibles':'{n} hotels available',
    '{n} hôtel disponible':'{n} hotel available',
    '{n} voyageurs':'{n} travellers',
    '1 voyageur':'1 traveller',
    'Mieux notés':'Top rated',
    "Plus d'étoiles":'Most stars',
    'Petit-déjeuner':'Breakfast',
    "Voir plus d'hôtels":'See more hotels',
    'Aucun hôtel avec ces critères.':'No hotels match these filters.',
    'Voir tous les hôtels':'See all hotels',
    'Aucun ne convient ? Demander à un conseiller':'None suits you? Ask an advisor',
    'Du {a} au {d}':'From {a} to {d}',
    'Du {a} au {d} · {n}':'From {a} to {d} · {n}',
    '{n} chambres':'{n} rooms',
    '1 chambre':'1 room',
    '{n} adultes':'{n} adults',
    '1 adulte':'1 adult',
    '{n} enfants':'{n} children',
    '1 enfant':'1 child',
    "Taxe de séjour éventuelle à payer à l'hôtel, selon la ville.":'Any city tax is paid at the hotel, depending on the city.',
    "Demande d'hôtel":'Hotel request',
    'Un conseiller vous propose des hôtels et un prix sur WhatsApp.':'An advisor sends you hotel options and a price on WhatsApp.',
    "Indiquez le prénom et le nom de la personne qui arrive à l'hôtel.":'Enter the first and last name of the guest checking in.',
    'Choisissez Monsieur, Madame ou Mademoiselle.':'Choose Mr, Mrs or Miss.',
    'Hôtel à {v}':'Hotel in {v}',
    "Demande d'hôtel envoyée !":'Hotel request sent!',
    'Votre conseiller cherche les meilleurs hôtels pour vos dates et votre budget, puis vous écrit sur WhatsApp avec une proposition.':'Your advisor looks for the best hotels for your dates and budget, then writes to you on WhatsApp with an offer.',
    "Votre conseiller vérifie la disponibilité et le prix avec l'hôtel, puis vous écrit sur WhatsApp. Suivez l'avancement dans Mes voyages.":'Your advisor checks availability and price with the hotel, then writes to you on WhatsApp. Follow progress in My trips.',
    "Bonjour VOYAGE FACILE, je viens d'envoyer la demande d'hôtel {r} ({h}).":'Hello VOYAGE FACILE, I have just sent hotel request {r} ({h}).',
    'Réservation confirmée':'Booking confirmed',
    "Votre conseiller vérifie la disponibilité et le prix avec l'hôtel.":'Your advisor is checking availability and price with the hotel.',
    "Votre conseiller vérifie avec l'hôtel.":'Your advisor is checking with the hotel.',
    'Le prix est confirmé. Payez ci-dessous pour réserver votre chambre.':'The price is confirmed. Pay below to book your room.',
    'Votre réservation est confirmée. Bon séjour !':'Your booking is confirmed. Enjoy your stay!',
    'Votre conseiller cherche des hôtels pour vos dates et vous écrit sur WhatsApp.':'Your advisor is looking for hotels for your dates and will write to you on WhatsApp.',
    "Votre réservation est confirmée : téléchargez votre bon d'hôtel ci-dessous. Bon séjour !":'Your booking is confirmed: download your hotel voucher below. Enjoy your stay!',
    "Votre facture arrive ici dès que votre paiement est reçu.":"Your invoice appears here as soon as your payment is received.", "Aucune facture pour l'instant.":"No invoices yet.",
    'Elle apparaîtra ici dès que votre paiement sera reçu.':'It will appear here as soon as your payment is received.', 'Payée le':'Paid on', 'Voyage':'Trip', 'Dossier':'Booking', 'Montant':'Amount',
    "Billet d'avion":'Flight ticket', 'Frais pour bloquer le prix du billet':'Fee to hold the ticket price', 'Frais de réservation pour le dossier de visa':'Booking fee for the visa file', "Séjour à l'hôtel":'Hotel stay',
    'Discussion en direct':'Live conversation', 'Voir le fil':'Show chat', 'Micro':'Mic', 'Micro coupé':'Mic off', 'Son':'Sound', 'Son coupé':'Sound off', 'Plein écran':'Full screen',
    "Parlez quand vous voulez, sans toucher l'écran.":'Speak whenever you like, no need to touch the screen.', 'Un instant.':'Just a moment.',
    "Touchez l'écran pour me couper la parole.":'Tap the screen to interrupt me.', 'Touchez « Micro » pour reparler.':'Tap “Mic” to speak again.', 'En pause':'Paused',
    "Touchez l'écran pour reprendre la discussion.":'Tap the screen to resume the conversation.', 'Voir les {n} vols':'See the {n} flights', 'Voir et confirmer ma demande':'Review and confirm my request',
    "Je n'ai pas pu répondre. Vérifiez votre connexion, puis reposez votre question.":"I couldn't answer. Check your connection, then ask your question again.",
    'Bébés':'Infants', 'Moins de 2 ans, sur vos genoux':'Under 2, on your lap', 'Passager {n} (bébé, moins de 2 ans)':'Passenger {n} (infant, under 2)',
    'Passager {n} : un bébé doit avoir moins de 2 ans le jour du départ. Sinon, comptez-le comme enfant.':'Passenger {n}: an infant must be under 2 on the day of departure. Otherwise, count them as a child.',
    'Connectez-vous avec votre e-mail':'Sign in with your e-mail', 'Vos voyages et factures sur tous vos téléphones':'Your trips and invoices on all your phones', 'Se connecter':'Sign in',
    'Retrouvez tout votre historique : voyages, billets et factures, sur tous vos téléphones et sur le site.':'Find your whole history: trips, tickets and invoices, on all your phones and on the website.',
    'Votre adresse e-mail':'Your e-mail address', 'Recevoir mon code':'Get my code', 'Plus tard':'Later',
    'Pas de mot de passe à retenir : nous vous envoyons un code à 6 chiffres par e-mail.':'No password to remember: we send you a 6-digit code by e-mail.',
    'Entrez le code reçu':'Enter the code you received', 'Envoyé à {e} par VOYAGE FACILE. Regardez aussi dans les « Spams ».':'Sent to {e} by VOYAGE FACILE. Also check your spam folder.',
    'Code à 6 chiffres':'6-digit code', 'Me connecter':'Sign in', 'Code valable 10 minutes':'Code valid for 10 minutes', 'Renvoyer le code':'Resend the code', 'Renvoyer le code ({s} s)':'Resend the code ({s} s)',
    "Changer d'e-mail":'Change e-mail', 'Connexion…':'Signing in…', 'Vous êtes connecté':'You are signed in', 'Vous êtes déconnecté':'You are signed out', 'Se déconnecter':'Sign out', 'Compte relié':'Account linked',
    'Adresse e-mail invalide.':'Invalid e-mail address.',
    'La connexion par e-mail sera disponible très bientôt. En attendant, vos voyages restent dans « Mes voyages » sur ce téléphone.':'Sign-in by e-mail will be available very soon. Meanwhile, your trips stay in “My trips” on this phone.',
    "Le code n'a pas pu partir. Vérifiez l'adresse e-mail et réessayez dans un instant.":"The code could not be sent. Check the e-mail address and try again in a moment.",
    '{n} voyage':'{n} trip', '{n} voyages':'{n} trips', '{n} facture':'{n} invoice', '{n} factures':'{n} invoices',
    'Prévenez-moi si le prix baisse':'Tell me if the price drops', 'Nous vérifions chaque jour pour vous':'We check every day for you', 'Alerte de prix activée':'Price alert on',
    'Nous vérifions ce prix chaque jour pour vous':'We check this price every day for you', 'Alerte déjà active':'Alert already on', 'Alerte créée':'Alert created',
    "Prix le plus bas aujourd'hui":'Lowest price today', 'Voir mes alertes':'See my alerts', 'Fermer':'Close', ' et recevrez un e-mail':' and get an e-mail', ' et recevrez une notification':' and get a notification', ' et recevrez une notification et un e-mail':' and get a notification and an e-mail',
    'Chaque jour, nous relançons cette recherche. Si le prix baisse, vous le verrez dans « Mes voyages »{e}.':'Every day, we run this search again. If the price drops, you will see it in “My trips”{e}.',
    'Mes alertes de prix':'My price alerts', 'Le prix a baissé : −{p}':'Price dropped: −{p}', "vérifié à l'instant":'checked just now', 'vérifié il y a {n} h':'checked {n} h ago', 'vérifié il y a {n} j':'checked {n} d ago',
    'Supprimer':'Delete', 'Voir les vols':'See flights', '1 voyageur':'1 traveller', '🔔 Le prix a baissé : {t} (−{p})':'🔔 Price dropped: {t} (−{p})',
    'Hôtels':'Hotels',
    "Arrivée à l'hôtel aujourd'hui":'Hotel check-in today',
    "Arrivée à l'hôtel demain":'Hotel check-in tomorrow',
    "Arrivée à l'hôtel dans {n} jours":'Hotel check-in in {n} days',
    'Prix':'Price',
    'À confirmer par votre conseiller':'To be confirmed by your advisor',
    'N° de confirmation':'Confirmation no.',
    "Télécharger mon bon d'hôtel":'Download my hotel voucher',
    "Bonjour, peux-tu m'aider à payer ma réservation d'hôtel VOYAGE FACILE ({t}) ? Tu vois le montant et tu paies en toute sécurité ici : {u}":'Hi, can you help me pay for my VOYAGE FACILE hotel booking ({t})? You can see the amount and pay securely here: {u}',
    'Recherche en direct, partout dans le monde':'Live search, worldwide',
    "{m} ! Réservez vos billets d'avion et vos hôtels depuis votre téléphone, partout dans le monde.":'{m}! Book your flights and hotels from your phone, anywhere in the world.',
    "Réservez vos billets d'avion et vos hôtels depuis votre téléphone, partout dans le monde.":'Book your flights and hotels from your phone, anywhere in the world.',
    'Paiement par Orange Money, par un proche ou en agence':'Pay with Orange Money, through someone else or at the agency',
    "En Guinée : par Orange Money ou en agence. Depuis un autre pays : touchez « Faire payer un proche » pour qu'une personne en Guinée paie pour vous, ou votre conseiller vous indique un autre moyen de paiement. Ne communiquez jamais votre code secret.":'In Guinea: with Orange Money or at the agency. From another country: tap “Ask someone to pay” so someone in Guinea pays for you, or your advisor will tell you another payment method. Never share your secret code.',
    'Puis-je réserver un hôtel ?':'Can I book a hotel?',
    "Oui, partout dans le monde : touchez « Hôtels » sur l'accueil. Vous voyez les hôtels disponibles et le prix total de votre séjour ; un conseiller confirme la chambre et le prix avant tout paiement.":'Yes, anywhere in the world: tap “Hotels” on the home screen. You see the available hotels and the total price of your stay; an advisor confirms the room and price before any payment.',
    "Dans « Mes voyages » (bouton « Télécharger »), par WhatsApp, et par e-mail si vous l'avez indiqué. Pour un hôtel, c'est votre bon d'hôtel.":'In “My trips” (“Download” button), on WhatsApp, and by email if you gave one. For a hotel, it is your hotel voucher.',
    'Payer':'Pay',
    "Vous n'êtes pas en Guinée ? Touchez « Faire payer un proche » pour qu'une personne en Guinée paie avec Orange Money, ou écrivez à votre conseiller sur WhatsApp : il vous indique les autres moyens de paiement possibles depuis votre pays.":'Not in Guinea? Tap “Ask someone to pay” so someone in Guinea pays with Orange Money, or message your advisor on WhatsApp: they will tell you the other ways to pay from your country.',
    'Payer avec Orange Money Guinée':'Pay with Orange Money Guinea',
    'Avec un compte Orange Money Guinée :':'With an Orange Money Guinea account:',
    "Merci ! Votre réservation d'hôtel est confirmée.":'Thank you! Your hotel booking is confirmed.',
    "Votre réservation d'hôtel est en cours.":'Your hotel booking is in progress.',
    'Je veux un billet pour {d}':'I want a ticket to {d}',
    'Un vol pour {d} le mois prochain':'A flight to {d} next month',
    'Une fois le prix confirmé par votre conseiller, vous payez ici.':'Once your advisor confirms the price, you pay here.',
    'Prix affichés en':'Prices shown in',
    'Réserver un hôtel':'Book a hotel',
    "Bonjour VOYAGE FACILE, j'ai une question sur un hôtel.":'Hello VOYAGE FACILE, I have a question about a hotel.',
  };

  // Phrases avec des parties variables (texte déjà affiché), pour les textes construits ailleurs.
  const MOTIFS = [
    [/^(\d+) vols? sur (\d+) · Prix total pour (\d+) passagers?\. Prix confirmé par votre conseiller avant paiement\.$/,
      '$1 of $2 flights · total price for $3 passenger(s). Price confirmed by your advisor before payment.'],
    [/^(.+) \(aller-retour\)$/, '$1 (round trip)'], [/^(.+) \(aller simple\)$/, '$1 (one way)'],
    [/^ex\. (MP[\w.]+)$/, 'e.g. $1'],
  ];

  const FRANCOPHONES_LANGUE = /^fr\b/i;
  const norm = s => String(s).replace(/[\s  ]+/g, ' ').trim();
  const DICO = {};
  for (const k in EN) DICO[norm(k)] = EN[k];

  function lire(){ try { return localStorage.getItem('vf-langue'); } catch(e){ return null; } }
  function detecter(){
    const tel = String((navigator.languages && navigator.languages[0]) || navigator.language || '');
    if (window.Pays && window.Pays.francophone) return 'fr';          // pays francophone : français
    if (FRANCOPHONES_LANGUE.test(tel)) return 'fr';                     // téléphone en français
    if (!window.Pays || !window.Pays.code) return 'fr';                 // pays inconnu : langue de l'agence
    return 'en';
  }
  const choix = lire();
  const code = choix === 'fr' || choix === 'en' ? choix : detecter();

  const remplir = (s, v) => v ? String(s).replace(/\{(\w+)\}/g, (_, k) => v[k] != null ? v[k] : '') : s;
  function enAnglais(fr){
    const k = norm(fr);
    if (DICO[k] != null) return DICO[k];
    for (const [re, rep] of MOTIFS) if (re.test(k)) return k.replace(re, rep);
    return null;
  }
  // Traduit un texte (avec des {variables} éventuelles) dans la langue choisie.
  function t(fr, v){
    if (code !== 'en') return remplir(fr, v);
    const e = enAnglais(fr);
    return remplir(e != null ? e : fr, v);
  }

  window.L = {
    code,
    loc: code === 'en' ? 'en-GB' : 'fr-FR',
    t,
    choisir(c){ if (c !== 'fr' && c !== 'en') return; try { localStorage.setItem('vf-langue', c); } catch(e){} location.reload(); },
    autre: () => code === 'en' ? 'fr' : 'en',
  };
  document.documentElement.lang = code;
  if (code !== 'en') return;

  // ----- Traduction de l'affichage (anglais) -----
  // Zones jamais traduites : espace agence, messages écrits par le client ou par l'assistant (déjà dans sa langue).
  const IGNORER = '#v-agence, script, style, [data-no-t], .ia-m.me, .ia-m.bot';
  const ATTRS = ['placeholder', 'aria-label', 'title', 'label'];
  function texte(n){
    const brut = n.nodeValue; if (!brut || brut.length > 600) return;
    if (n.parentElement && n.parentElement.tagName === 'TEXTAREA') return;
    const k = norm(brut); if (!k) return;
    const e = enAnglais(k); if (e == null || e === k) return;
    const m = brut.match(/^\s*/)[0], f = brut.match(/\s*$/)[0];
    n.nodeValue = m + e + f;
  }
  function attrs(el){
    for (const a of ATTRS) { const v = el.getAttribute && el.getAttribute(a); if (v) { const e = enAnglais(v); if (e != null && e !== v) el.setAttribute(a, e); } }
  }
  const ignore = el => !el || (el.closest && el.closest(IGNORER));
  function parcourir(r){
    if (r.nodeType === 3) { if (!ignore(r.parentElement)) texte(r); return; }
    if (r.nodeType !== 1 || ignore(r)) return;
    attrs(r);
    const w = document.createTreeWalker(r, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
      acceptNode: n => n.nodeType === 1 && n.matches(IGNORER) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) texte(n); else attrs(n); }
  }
  if (document.title) document.title = t(document.title);
  if (document.body) parcourir(document.body);
  new MutationObserver(ms => {
    for (const m of ms) {
      if (m.type === 'childList') m.addedNodes.forEach(parcourir);
      else if (m.type === 'characterData') parcourir(m.target);
      else if (m.type === 'attributes' && !ignore(m.target)) attrs(m.target);
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  document.addEventListener('DOMContentLoaded', () => parcourir(document.body));
})();
