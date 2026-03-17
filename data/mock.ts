export const currentUser = {
  id: 'u1',
  name: 'Abdou Wahab Ben Geloune',
  email: 'abdouwahab@groupeweego.com',
  role: 'Directeur Groupe',
  avatar: 'AW',
  filiale: 'Groupe',
}

export const filialesData = ['Groupe', 'Sénégal', 'Guinée']

export const kpiData = {
  projetsActifs: 24, projetsVariation: 3,
  budgetEngage: 4_820_000_000, budgetVariation: 8.2,
  pipelineValeur: 2_350_000_000, pipelineCount: 18,
  vehiculesOk: 47, vehiculesTotal: 52,
}

export const budgetSecteur = [
  { name: 'BTP & Immobilier',  value: 38, fill: '#0D3320' },
  { name: 'Supply Chain',      value: 28, fill: '#3A7A4A' },
  { name: 'Mobilité WOMA',     value: 18, fill: '#5FAF72' },
  { name: 'Technologies',      value: 11, fill: '#1A4731' },
  { name: 'Institutionnel',    value: 5,  fill: '#9CB8A5' },
]

export const tachesJour = [
  { id: 't1', titre: 'Valider BC-2025-089 (Groupe Badara)', urgence: 'haute',   assignee: 'MA', module: 'Achats',  echeance: "Aujourd'hui" },
  { id: 't2', titre: 'Revue budget Projet Kaloum Q2',       urgence: 'moyenne', assignee: 'AW', module: 'Projets', echeance: 'Demain' },
  { id: 't3', titre: 'Envoyer contrat Royal Ark (signé)',   urgence: 'haute',   assignee: 'MA', module: 'CRM',     echeance: "Aujourd'hui" },
]

export const fournisseursPerf = [
  { name: 'CFAO Equipment',    performance: 94 },
  { name: 'Groupe Badara SA',  performance: 88 },
  { name: 'IB Import Export',  performance: 82 },
  { name: 'Sococe Distribution', performance: 76 },
  { name: 'Trans Guinée SARL', performance: 71 },
]

export const projets = [
  {
    id: 'p1', ref: 'PRJ-2025-001', nom: 'Construction Centre Commercial Kaloum',
    filiale: 'Guinée', chef: 'Abdou Wahab Ben Geloune', chefInitials: 'AW',
    statut: 'En cours', avancement: 67,
    budget: 1_200_000_000, depense: 804_000_000,
    dateDebut: '2024-09-01', dateFin: '2025-08-30',
    client: 'Ministère Commerce Guinée', localisation: 'Kaloum, Conakry',
    description: 'Construction d\'un centre commercial de 4 étages avec parking souterrain, 80 boutiques et espaces administratifs.',
    risque: 'Moyen',
    equipe: ['Abdou Wahab Ben Geloune', 'Maimouna Sow', 'Jeylani Sy', 'Adama Dia'],
  },
  {
    id: 'p2', ref: 'PRJ-2025-002', nom: 'Réhabilitation Route Coyah–Kindia',
    filiale: 'Guinée', chef: 'Oumar Ben Geloune', chefInitials: 'OB',
    statut: 'En cours', avancement: 43,
    budget: 2_800_000_000, depense: 1_204_000_000,
    dateDebut: '2024-11-15', dateFin: '2025-11-14',
    client: 'BCRG / UE', localisation: 'Axe Coyah–Kindia',
    description: 'Réhabilitation de 87 km de route nationale avec pose de 12 ponceaux et signalisation complète.',
    risque: 'Élevé',
    equipe: ['Oumar Ben Geloune', 'Joseph Koffi Dokpo', 'Salimatou Diallo'],
  },
  {
    id: 'p3', ref: 'PRJ-2025-003', nom: 'Immeuble de Bureaux Plateau Dakar',
    filiale: 'Sénégal', chef: 'François Sène', chefInitials: 'FS',
    statut: 'En cours', avancement: 85,
    budget: 650_000_000, depense: 552_500_000,
    dateDebut: '2024-06-01', dateFin: '2025-05-31',
    client: 'Groupe Saër Invest', localisation: 'Plateau, Dakar',
    description: 'Construction R+5 de bureaux haut standing avec climatisation centralisée et groupe électrogène.',
    risque: 'Faible',
    equipe: ['François Sène', 'Aïssatou Touré', 'Awa Silma Bathily'],
  },
  {
    id: 'p4', ref: 'PRJ-2025-004', nom: 'Entrepôt Logistique Matoto',
    filiale: 'Guinée', chef: 'Abd Haq Ben Geloune', chefInitials: 'AH',
    statut: 'En attente', avancement: 0,
    budget: 420_000_000, depense: 0,
    dateDebut: '2025-04-01', dateFin: '2025-10-30',
    client: 'WEEGO Supply Chain', localisation: 'Matoto, Conakry',
    description: 'Construction d\'un entrepôt de 3500m² pour activités de stockage et distribution.',
    risque: 'Faible',
    equipe: ['Abd Haq Ben Geloune', 'Halimatou Alim Diallo'],
  },
  {
    id: 'p5', ref: 'PRJ-2024-018', nom: 'Réseau Fibre Optique Ziguinchor',
    filiale: 'Sénégal', chef: 'Patrick Amedivlo', chefInitials: 'PA',
    statut: 'Terminé', avancement: 100,
    budget: 380_000_000, depense: 362_000_000,
    dateDebut: '2024-02-01', dateFin: '2024-12-31',
    client: 'Sonatel / BM', localisation: 'Ziguinchor, Casamance',
    description: 'Déploiement de 120 km de fibre optique en zone péri-urbaine et rurale.',
    risque: 'Faible',
    equipe: ['Patrick Amedivlo', 'Aminata Sassa Camara'],
  },
  {
    id: 'p6', ref: 'PRJ-2025-005', nom: 'Infrastructure Minière Boké',
    filiale: 'Guinée', chef: 'Frederic Beyneix', chefInitials: 'FB',
    statut: 'En cours', avancement: 29,
    budget: 1_850_000_000, depense: 536_500_000,
    dateDebut: '2025-01-15', dateFin: '2026-01-14',
    client: 'SMB-Winning Consortium', localisation: 'Boké, Guinée',
    description: 'Construction de bâtiments administratifs et logements pour personnel minier (120 unités).',
    risque: 'Moyen',
    equipe: ['Frederic Beyneix', 'Jeylani Sy', 'Adama Dia', 'Jean Louis Fournier'],
  },
]

export const ganttPhases = [
  { id: 'g1', phase: 'Études & Plans',  debut: 0,  duree: 8,  statut: 'Terminé',  color: '#3A7A4A' },
  { id: 'g2', phase: 'Fondations',      debut: 6,  duree: 12, statut: 'Terminé',  color: '#3A7A4A' },
  { id: 'g3', phase: 'Gros Œuvre',      debut: 16, duree: 20, statut: 'En cours', color: '#D97706' },
  { id: 'g4', phase: 'Second Œuvre',    debut: 32, duree: 16, statut: 'À venir',  color: '#9CB8A5' },
  { id: 'g5', phase: 'VRD & Extérieurs',debut: 40, duree: 8,  statut: 'À venir',  color: '#9CB8A5' },
  { id: 'g6', phase: 'Réception',       debut: 48, duree: 4,  statut: 'À venir',  color: '#2563EB' },
]

export const opportunites = [
  {
    id: 'o1', titre: 'Plateforme Transfer Digital', entreprise: 'Royal Ark Finance',
    initiales: 'RA', valeur: 450_000_000, probabilite: 75,
    etape: 'Négociation', proprietaire: 'MA', proprietaireNom: 'Michel Adjavon',
    dateCloture: '2025-04-30', dernierContact: 1,
    service: 'Tech', filiale: 'Groupe',
    description: 'Développement d\'une plateforme web de gestion des transferts d\'argent avec intégration mobile money.',
    contacts: [{ nom: 'Cheikh Sow', poste: 'DG', email: 'c.sow@royalark.sn', tel: '+221 77 456 78 90' }],
  },
  {
    id: 'o2', titre: 'Réhabilitation Infrastructures Portuaires',
    entreprise: 'Port Autonome Conakry', initiales: 'PC',
    valeur: 1_200_000_000, probabilite: 60,
    etape: 'Proposition', proprietaire: 'AW', proprietaireNom: 'Abdou Wahab Ben Geloune',
    dateCloture: '2025-06-15', dernierContact: 3,
    service: 'BTP', filiale: 'Guinée',
    description: 'Rénovation de 3 quais de déchargement et construction d\'entrepôts frigorifiques.',
    contacts: [{ nom: 'Bouba Camara', poste: 'Directeur Technique', email: 'b.camara@pac.gn', tel: '+224 620 11 22 33' }],
  },
  {
    id: 'o3', titre: 'Flotte Véhicules Institutionnels',
    entreprise: 'USAID Guinée', initiales: 'US',
    valeur: 320_000_000, probabilite: 45,
    etape: 'Qualification', proprietaire: 'MA', proprietaireNom: 'Michel Adjavon',
    dateCloture: '2025-05-20', dernierContact: 8,
    service: 'Mobilité', filiale: 'Guinée',
    description: 'Fourniture et maintenance de 24 véhicules 4x4 pour programmes terrain USAID.',
    contacts: [{ nom: 'James Koroma', poste: 'Operations Manager', email: 'j.koroma@usaid.gov', tel: '+224 655 00 11 22' }],
  },
  {
    id: 'o4', titre: 'Système Biométrique Présence',
    entreprise: 'Société Minière Dinguiraye', initiales: 'SM',
    valeur: 185_000_000, probabilite: 82,
    etape: 'Négociation', proprietaire: 'PA', proprietaireNom: 'Patrick Amedivlo',
    dateCloture: '2025-04-10', dernierContact: 2,
    service: 'Tech', filiale: 'Guinée',
    description: 'Déploiement de 45 terminaux biométriques pour 2800 agents avec logiciel RH intégré.',
    contacts: [{ nom: 'Djenabou Kouyaté', poste: 'DRH', email: 'd.kouyate@smd.gn', tel: '+224 628 44 55 66' }],
  },
  {
    id: 'o5', titre: 'Construction Résidence Universitaire',
    entreprise: 'Université Cheikh Anta Diop', initiales: 'UC',
    valeur: 780_000_000, probabilite: 30,
    etape: 'Prospect', proprietaire: 'FS', proprietaireNom: 'François Sène',
    dateCloture: '2025-08-30', dernierContact: 14,
    service: 'BTP', filiale: 'Sénégal',
    description: 'Construction de 3 bâtiments R+4 de 200 chambres étudiantes avec espaces communs.',
    contacts: [{ nom: 'Pr. Lamine Fall', poste: 'VP Finance', email: 'l.fall@ucad.edu.sn', tel: '+221 33 820 00 00' }],
  },
  {
    id: 'o6', titre: 'Supply Chain Minier — Boké',
    entreprise: 'WCS Mining Boké', initiales: 'WC',
    valeur: 920_000_000, probabilite: 68,
    etape: 'Proposition', proprietaire: 'AW', proprietaireNom: 'Abdou Wahab Ben Geloune',
    dateCloture: '2025-05-30', dernierContact: 4,
    service: 'Supply', filiale: 'Guinée',
    description: 'Gestion complète de la chaîne d\'approvisionnement pour site minier: 180 références, 3 entrepôts.',
    contacts: [{ nom: 'Huang Wei', poste: 'Supply Manager', email: 'h.wei@wcs.com', tel: '+224 622 88 99 00' }],
  },
  {
    id: 'o7', titre: 'Application Mobile WOMA Pro',
    entreprise: 'Orange Guinée', initiales: 'OG',
    valeur: 260_000_000, probabilite: 55,
    etape: 'Qualification', proprietaire: 'AK', proprietaireNom: 'Abdoulaye Kaba',
    dateCloture: '2025-06-30', dernierContact: 5,
    service: 'Tech', filiale: 'Guinée',
    description: 'Développement app mobile de gestion de flotte avec GPS temps réel pour flottes Orange.',
    contacts: [{ nom: 'Fatou Diallo', poste: 'Directrice Digital', email: 'f.diallo@orange-guinee.com', tel: '+224 600 00 00 00' }],
  },
  {
    id: 'o8', titre: 'Centrale Solaire 500kW',
    entreprise: 'CBG Compagnie', initiales: 'CB',
    valeur: 540_000_000, probabilite: 20,
    etape: 'Prospect', proprietaire: 'JL', proprietaireNom: 'Jean Louis Fournier',
    dateCloture: '2025-09-15', dernierContact: 21,
    service: 'BTP', filiale: 'Guinée',
    description: 'Installation centrale solaire photovoltaïque avec système de stockage batteries pour site bauxite.',
    contacts: [{ nom: 'Koné Mamadou', poste: 'Directeur Technique', email: 'k.mamadou@cbg.com', tel: '+224 630 22 33 44' }],
  },
  {
    id: 'o9', titre: 'Audit & Certification ISO 27001',
    entreprise: 'Ecobank Sénégal', initiales: 'EB',
    valeur: 95_000_000, probabilite: 88,
    etape: 'Gagné', proprietaire: 'PA', proprietaireNom: 'Patrick Amedivlo',
    dateCloture: '2025-03-31', dernierContact: 0,
    service: 'Tech', filiale: 'Sénégal',
    description: 'Mission d\'audit sécurité informatique et accompagnement certification ISO 27001.',
    contacts: [{ nom: 'Rokhaya Ndiaye', poste: 'RSSI', email: 'r.ndiaye@ecobank.com', tel: '+221 78 300 00 00' }],
  },
]

export const etapesCRM = ['Prospect', 'Qualification', 'Proposition', 'Négociation', 'Gagné', 'Perdu']

export const vehicules = [
  { id: 'v1', immatriculation: 'RC-2345-GN', marque: 'Toyota',     modele: 'Land Cruiser 200', filiale: 'Guinée',  type: '4x4',    statut: 'Opérationnel', km: 87420,  prochainEntretien: '2025-05-10', responsable: 'Jeylani Sy' },
  { id: 'v2', immatriculation: 'RC-6789-GN', marque: 'Toyota',     modele: 'HJ105',            filiale: 'Guinée',  type: 'Pick-up', statut: 'Maintenance',  km: 134200, prochainEntretien: '2025-03-15', responsable: 'Adama Dia' },
  { id: 'v3', immatriculation: 'DK-4521-SN', marque: 'Nissan',     modele: 'Patrol Y62',       filiale: 'Sénégal', type: '4x4',    statut: 'Opérationnel', km: 52300,  prochainEntretien: '2025-06-20', responsable: 'François Sène' },
  { id: 'v4', immatriculation: 'RC-1122-GN', marque: 'Mitsubishi', modele: 'L200',             filiale: 'Guinée',  type: 'Pick-up', statut: 'Opérationnel', km: 76800,  prochainEntretien: '2025-04-15', responsable: 'Oumar Ben Geloune' },
  { id: 'v5', immatriculation: 'RC-9900-GN', marque: 'Mercedes',   modele: 'Sprinter 516',     filiale: 'Guinée',  type: 'Minibus', statut: 'Immobilisé',   km: 198400, prochainEntretien: '2025-03-01', responsable: 'Joseph Koffi Dokpo' },
  { id: 'v6', immatriculation: 'DK-8833-SN', marque: 'Ford',       modele: 'Ranger',           filiale: 'Sénégal', type: 'Pick-up', statut: 'Opérationnel', km: 34500,  prochainEntretien: '2025-07-10', responsable: 'Awa Silma Bathily' },
  { id: 'v7', immatriculation: 'RC-3344-GN', marque: 'Toyota',     modele: 'Hilux',            filiale: 'Guinée',  type: 'Pick-up', statut: 'Opérationnel', km: 65200,  prochainEntretien: '2025-05-25', responsable: 'Abd Haq Ben Geloune' },
]

export const commandesAchat = [
  { id: 'bc1', ref: 'BC-2025-089', fournisseur: 'Groupe Badara SA',    articles: 'Ciment CEM II (200 sacs), Fer à béton 12mm', montant: 28_400_000, statut: 'Validation Direction', urgence: 'Haute',   dateCreation: '2025-03-10', projet: 'PRJ-2025-001' },
  { id: 'bc2', ref: 'BC-2025-088', fournisseur: 'CFAO Equipment',      articles: 'Groupe électrogène 150 KVA',                 montant: 78_000_000, statut: 'Livraison',            urgence: 'Normale', dateCreation: '2025-03-05', projet: 'PRJ-2025-003' },
  { id: 'bc3', ref: 'BC-2025-087', fournisseur: 'IB Import Export',    articles: 'Carburant gasoil (15 000L)',                 montant: 22_500_000, statut: 'Comptabilité',         urgence: 'Normale', dateCreation: '2025-03-01', projet: 'PRJ-2025-002' },
  { id: 'bc4', ref: 'BC-2025-086', fournisseur: 'Trans Guinée SARL',   articles: 'Location camion benne (30 jours)',           montant: 18_000_000, statut: 'Commande',             urgence: 'Basse',   dateCreation: '2025-02-25', projet: 'PRJ-2025-006' },
  { id: 'bc5', ref: 'BC-2025-085', fournisseur: 'Sococe Distribution', articles: 'Peinture extérieure + primaire',             montant: 9_200_000,  statut: 'Terminé',              urgence: 'Basse',   dateCreation: '2025-02-20', projet: 'PRJ-2025-003' },
]

export const stocks = [
  { id: 's1', article: 'Ciment CEM II 42.5',   categorie: 'Matériaux',    qte: 12,   seuil: 50,   unite: 'sacs',    entrepot: 'Dépôt Kaloum',  statut: 'RUPTURE'  },
  { id: 's2', article: 'Fer à béton 12mm',      categorie: 'Métallurgie',  qte: 2400, seuil: 1000, unite: 'barres',  entrepot: 'Dépôt Kaloum',  statut: 'OK'       },
  { id: 's3', article: 'Gasoil',                categorie: 'Énergie',      qte: 3200, seuil: 5000, unite: 'litres',  entrepot: 'Citerne Matoto', statut: 'SEUIL BAS'},
  { id: 's4', article: 'Carreaux 60x60',        categorie: 'Finition',     qte: 840,  seuil: 200,  unite: 'm²',      entrepot: 'Dépôt Plateau', statut: 'OK'       },
  { id: 's5', article: 'Câble électrique 6mm²', categorie: 'Électricité',  qte: 890,  seuil: 500,  unite: 'mètres',  entrepot: 'Dépôt Kaloum',  statut: 'OK'       },
  { id: 's6', article: 'Peinture extérieure',   categorie: 'Finition',     qte: 28,   seuil: 40,   unite: 'bidons',  entrepot: 'Dépôt Plateau', statut: 'SEUIL BAS'},
]

export const utilisateurs = [
  { id: 'u1',  nom: 'Abdou Wahab Ben Geloune',  email: 'abdouwahab@groupeweego.com',      role: 'Super Admin',          filialesAcces: ['Groupe','Guinée','Sénégal'], statut: 'Actif',   lastLogin: "Aujourd'hui 08:24", initiales: 'AW' },
  { id: 'u2',  nom: 'Abd Haq Ben Geloune',       email: 'abdel.haq@groupeweego.com',       role: 'Directeur',            filialesAcces: ['Groupe','Guinée'],          statut: 'Actif',   lastLogin: "Aujourd'hui 09:05", initiales: 'AH' },
  { id: 'u3',  nom: 'Oumar Ben Geloune',         email: 'oumar@groupeweego.com',           role: 'Chef de Projet',       filialesAcces: ['Guinée'],                   statut: 'Actif',   lastLogin: 'Hier 17:45',         initiales: 'OB' },
  { id: 'u4',  nom: 'Michel Adjavon',            email: 'michel.adjavon@groupeweego.com',  role: 'Directeur Commercial', filialesAcces: ['Groupe'],                   statut: 'Actif',   lastLogin: "Aujourd'hui 09:11", initiales: 'MA' },
  { id: 'u5',  nom: 'Maimouna Sow',              email: 'maimouna@groupeweego.com',        role: 'Directrice',           filialesAcces: ['Groupe','Sénégal'],         statut: 'Actif',   lastLogin: "Aujourd'hui 10:30", initiales: 'MS' },
  { id: 'u6',  nom: 'Patrick Amedivlo',          email: 'patrick@groupeweego.com',         role: 'Chef de Projet',       filialesAcces: ['Sénégal','Groupe'],         statut: 'Actif',   lastLogin: "Aujourd'hui 10:02", initiales: 'PA' },
  { id: 'u7',  nom: 'François Sène',             email: 'fr.ddsene@groupeweego.com',       role: 'Chef de Projet',       filialesAcces: ['Sénégal'],                  statut: 'Actif',   lastLogin: 'Hier 14:30',         initiales: 'FS' },
  { id: 'u8',  nom: 'Frederic Beyneix',          email: 'frederic.beyneix@groupeweego.com',role: 'Directeur Technique',  filialesAcces: ['Guinée','Groupe'],          statut: 'Actif',   lastLogin: 'Hier 11:20',         initiales: 'FB' },
  { id: 'u9',  nom: 'Halimatou Alim Diallo',     email: 'alim@groupeweego.com',            role: 'Responsable',          filialesAcces: ['Guinée'],                   statut: 'Actif',   lastLogin: 'Il y a 2j',          initiales: 'HA' },
  { id: 'u10', nom: 'Jean Louis Fournier',        email: 'jlf@groupeweego.com',             role: 'Partenaire',           filialesAcces: ['Groupe'],                   statut: 'Actif',   lastLogin: 'Il y a 3j',          initiales: 'JL' },
  { id: 'u11', nom: 'Jeylani Sy',                email: 'jeylani.sy@groupeweego.com',      role: 'Chargé de Projet',     filialesAcces: ['Guinée'],                   statut: 'Actif',   lastLogin: "Aujourd'hui 08:55", initiales: 'JS' },
  { id: 'u12', nom: 'Joseph Koffi Dokpo',        email: 'josephkoffidokpo@groupeweego.com',role: 'Chargé de Projet',     filialesAcces: ['Guinée'],                   statut: 'Actif',   lastLogin: 'Hier 16:10',         initiales: 'JK' },
  { id: 'u13', nom: 'Abdoulaye Kaba',            email: 'a.kaba@groupeweego.com',          role: 'Community Manager',    filialesAcces: ['Groupe'],                   statut: 'Actif',   lastLogin: "Aujourd'hui 11:00", initiales: 'AK' },
  { id: 'u14', nom: 'Adama Dia',                 email: 'damas@groupeweego.com',           role: 'Chargé de Projet',     filialesAcces: ['Guinée','Sénégal'],         statut: 'Actif',   lastLogin: 'Il y a 1j',          initiales: 'AD' },
  { id: 'u15', nom: 'Aminata Sassa Camara',      email: 'sassa@groupeweego.com',           role: 'Community Manager',    filialesAcces: ['Sénégal'],                  statut: 'Actif',   lastLogin: 'Il y a 2j',          initiales: 'AS' },
  { id: 'u16', nom: 'Awa Silma Bathily',         email: 'awasilma@groupeweego.com',        role: 'Assistante',           filialesAcces: ['Sénégal'],                  statut: 'Actif',   lastLogin: 'Il y a 1j',          initiales: 'AB' },
  { id: 'u17', nom: 'Aïssatou Touré',            email: 'astou@groupeweego.com',           role: 'Commerciale',          filialesAcces: ['Sénégal'],                  statut: 'Actif',   lastLogin: "Aujourd'hui 09:45", initiales: 'AT' },
  { id: 'u18', nom: 'Salimatou Diallo',          email: 'salimatoudiallo@groupeweego.com', role: 'Assistante',           filialesAcces: ['Guinée'],                   statut: 'Actif',   lastLogin: 'Il y a 3j',          initiales: 'SD' },
]

export const notifications = [
  { id: 'n1', module: 'Flotte',  titre: 'Entretien Toyota HJ105 en retard',      desc: 'Vidange dépassée de 2400 km. Intervention urgente requise.',                     time: 'Il y a 1h',  lu: false, type: 'danger'  },
  { id: 'n2', module: 'Achat',   titre: 'BC-2025-089 en attente validation',      desc: 'Commande Groupe Badara SA — 28,4M GNF en attente de votre validation.',          time: 'Il y a 2h',  lu: false, type: 'warning' },
  { id: 'n3', module: 'CRM',     titre: 'Réunion Royal Ark confirmée',            desc: 'Michel Adjavon confirme la réunion Royal Ark — Mercredi 10h00.',                  time: 'Il y a 3h',  lu: false, type: 'info'    },
  { id: 'n4', module: 'Projet',  titre: 'Route Coyah: délai dépassé',             desc: 'Phase Terrassement — 8 jours de retard. Action corrective requise.',              time: 'Hier 16h',   lu: true,  type: 'danger'  },
  { id: 'n5', module: 'Stock',   titre: 'Stock ciment sous seuil',                desc: 'Ciment CEM II — 12 sacs restants, seuil minimum 50 sacs.',                        time: 'Hier 09h',   lu: true,  type: 'warning' },
  { id: 'n6', module: 'Projet',  titre: 'Milestone atteint: Fondations Kaloum',  desc: 'Phase Fondations du projet Centre Commercial Kaloum validée à 100%.',             time: 'Il y a 2j',  lu: true,  type: 'success' },
  { id: 'n7', module: 'CRM',     titre: 'Nouvelle opportunité ajoutée',           desc: 'Patrick Amedivlo a ajouté l\'opportunité Audit Ecobank (95M XOF).',               time: 'Il y a 3j',  lu: true,  type: 'info'    },
]

export const auditLog = [
  { id: 'al1', ts: '2025-03-16 09:47', user: 'Michel Adjavon',           ip: '196.28.45.22', module: 'CRM',     action: 'Mise à jour', objet: 'Opportunité Royal Ark',     detail: 'Étape: Proposition → Négociation', filiale: 'Groupe'  },
  { id: 'al2', ts: '2025-03-16 09:11', user: 'Abdou Wahab Ben Geloune', ip: '196.28.45.10', module: 'Projets', action: 'Connexion',   objet: 'Session',                    detail: 'Connexion réussie',                filiale: 'Groupe'  },
  { id: 'al3', ts: '2025-03-15 17:32', user: 'Halimatou Alim Diallo',   ip: '196.28.46.88', module: 'Achats',  action: 'Création',    objet: 'BC-2025-089',               detail: 'Bon de commande créé (28 400 000 GNF)', filiale: 'Guinée'  },
  { id: 'al4', ts: '2025-03-15 16:14', user: 'Oumar Ben Geloune',       ip: '196.28.46.14', module: 'Projets', action: 'Mise à jour', objet: 'PRJ-2025-001',              detail: 'Avancement: 65% → 67%',            filiale: 'Guinée'  },
  { id: 'al5', ts: '2025-03-14 11:20', user: 'Patrick Amedivlo',        ip: '221.45.12.33', module: 'CRM',     action: 'Création',    objet: 'Opportunité Ecobank',       detail: 'Nouvelle opportunité (95 000 000 XOF)', filiale: 'Sénégal' },
  { id: 'al6', ts: '2025-03-13 14:05', user: 'Abdoulaye Kaba',          ip: '196.28.45.55', module: 'CRM',     action: 'Mise à jour', objet: 'Opportunité Orange Guinée', detail: 'Probabilité: 45% → 55%',           filiale: 'Guinée'  },
  { id: 'al7', ts: '2025-03-12 10:30', user: 'Maimouna Sow',            ip: '221.45.12.10', module: 'Projets', action: 'Création',    objet: 'PRJ-2025-005',              detail: 'Nouveau projet Infrastructure Boké', filiale: 'Groupe'  },
]

export const formatXOF = (val: number) =>
  new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 }).format(val) + ' GNF'

export const formatMillions = (val: number) => {
  if (val >= 1_000_000_000) return (val / 1_000_000_000).toFixed(1) + ' Md'
  if (val >= 1_000_000)     return (val / 1_000_000).toFixed(0) + ' M'
  return val.toString()
}
