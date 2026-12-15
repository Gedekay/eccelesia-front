import type { SectionKey } from "@/models";

export type WorkflowRow = { title: string; detail: string; status: string; date: string };
export type WorkflowDefinition = {
  eyebrow: string;
  description: string;
  summary: { label: string; value: string; note: string }[];
  steps: string[];
  fields: { label: string; placeholder: string }[];
  rows: WorkflowRow[];
};

// Parcours d'interface tirés du SOP. Les lignes et transitions sont fictives.
export const workflows: Partial<Record<SectionKey, WorkflowDefinition>> = {
  access: {
    eyebrow: "ORGANISATIONS & AUTORISATIONS", description: "Préparez un espace paroissial, invitez son équipe et attribuez les accès adaptés.",
    summary: [{ label: "Organisations", value: "1", note: "espace actif" }, { label: "Membres de l’équipe", value: "4", note: "3 rôles attribués" }, { label: "Invitations", value: "1", note: "en attente" }],
    steps: ["Créer l’espace", "Configurer l’église", "Inviter l’équipe", "Vérifier les accès"],
    fields: [{ label: "Nom de l’organisation", placeholder: "Ex. Paroisse Sainte-Anne" }, { label: "Adresse e-mail du responsable", placeholder: "responsable@paroisse.cd" }],
    rows: [{ title: "Jean Mukendi", detail: "Administrateur paroissial · Accès complet", status: "Actif", date: "Depuis le 02 juin" }, { title: "Anne-Marie Kanku", detail: "Éditrice · Contenus et médias", status: "Actif", date: "Depuis le 04 juin" }, { title: "Patrick Kalala", detail: "Financier · Contributions et rapports", status: "Invitation envoyée", date: "Il y a 2 jours" }],
  },
  schedules: {
    eyebrow: "HORAIRES RELIGIEUX", description: "Publiez les célébrations régulières et gérez les exceptions liées aux fêtes ou changements temporaires.",
    summary: [{ label: "Horaires réguliers", value: "6", note: "sur 4 jours" }, { label: "Exceptions à venir", value: "2", note: "à confirmer" }, { label: "Prochaine célébration", value: "Dim. 09:00", note: "Messe dominicale" }],
    steps: ["Choisir le type", "Définir la récurrence", "Ajouter les exceptions", "Publier sur le site"],
    fields: [{ label: "Nom de la célébration", placeholder: "Ex. Messe dominicale" }, { label: "Jour et heure", placeholder: "Dimanche · 09:00" }],
    rows: [{ title: "Messe dominicale", detail: "Tous les dimanches · Église principale", status: "Publié", date: "09:00" }, { title: "Adoration eucharistique", detail: "Jeudi · Chapelle Sainte-Marie", status: "Publié", date: "17:30" }, { title: "Confessions", detail: "Samedi · Église principale", status: "Publié", date: "16:00" }, { title: "Horaire de la fête patronale", detail: "Exception ponctuelle · 29 juin", status: "À confirmer", date: "08:00" }],
  },
  leadership: {
    eyebrow: "RESPONSABLES & ÉQUIPES", description: "Mettez à jour les responsables, leurs mandats et les équipes qui servent la communauté.",
    summary: [{ label: "Responsables", value: "8", note: "3 mandats actifs" }, { label: "Équipes", value: "12", note: "chorales, commissions…" }, { label: "Mandats à renouveler", value: "2", note: "cette année" }],
    steps: ["Créer une fiche", "Définir le mandat", "Associer une équipe", "Choisir les infos publiques"],
    fields: [{ label: "Nom du responsable", placeholder: "Prénom et nom" }, { label: "Fonction ou équipe", placeholder: "Ex. Responsable de chorale" }],
    rows: [{ title: "Père Jean-Baptiste Mbuyi", detail: "Curé · Mandat actif", status: "Publié", date: "Depuis 2022" }, { title: "Sœur Thérèse Mavinga", detail: "Catéchèse · Responsable", status: "Publié", date: "Depuis 2023" }, { title: "Chorale Sainte-Cécile", detail: "Équipe musicale · 28 membres", status: "Publié", date: "Mis à jour le 12 juin" }, { title: "Commission solidarité", detail: "Service paroissial · 17 membres", status: "Brouillon", date: "À compléter" }],
  },
  membership: {
    eyebrow: "ADHÉSIONS & CARTES", description: "Examinez les demandes, recueillez la décision et délivrez des cartes membres vérifiables.",
    summary: [{ label: "Demandes à examiner", value: "12", note: "4 reçues cette semaine" }, { label: "Membres actifs", value: "1 248", note: "dans la paroisse" }, { label: "Cartes émises", value: "986", note: "dont 24 numériques" }],
    steps: ["Recevoir la demande", "Vérifier les informations", "Décider et informer", "Émettre ou révoquer la carte"],
    fields: [{ label: "Nom du demandeur", placeholder: "Prénom et nom" }, { label: "Communauté souhaitée", placeholder: "Choisir un groupe" }],
    rows: [{ title: "Marie Kanku", detail: "Adhésion · Communauté Saint-Paul", status: "À examiner", date: "Aujourd’hui" }, { title: "David Nsimba", detail: "Renouvellement de carte", status: "En cours", date: "Hier" }, { title: "Esther Ilunga", detail: "Nouvelle adhésion · Jeunesse", status: "Approuvée", date: "16 juin" }, { title: "Carte EC-00842", detail: "Membre · QR actif", status: "Active", date: "12 juin" }],
  },
  appointments: {
    eyebrow: "RENDEZ-VOUS & SECRÉTARIAT", description: "Affectez les demandes aux personnes habilitées, protégez les échanges et suivez les confirmations.",
    summary: [{ label: "Nouveaux messages", value: "3", note: "à traiter" }, { label: "Rendez-vous à confirmer", value: "5", note: "cette semaine" }, { label: "Temps moyen de réponse", value: "1,4 j", note: "sur le mois" }],
    steps: ["Recevoir en privé", "Affecter au bon responsable", "Confirmer le rendez-vous", "Clôturer et conserver une trace"],
    fields: [{ label: "Sujet de la demande", placeholder: "Décrivez brièvement la demande" }, { label: "Responsable", placeholder: "Choisir une personne habilitée" }],
    rows: [{ title: "Rencontre avec le curé", detail: "Demande de rendez-vous · Confidentiel", status: "À confirmer", date: "Aujourd’hui" }, { title: "Préparation au baptême", detail: "Secrétariat · Affecté à Anne-Marie", status: "En cours", date: "Aujourd’hui" }, { title: "Accompagnement pastoral", detail: "Accès restreint · Père Jean-Baptiste", status: "Confirmé", date: "Demain, 10:00" }],
  },
  prayer: {
    eyebrow: "PRIÈRES & TÉMOIGNAGES", description: "Les intentions sont privées par défaut. Seuls les témoignages explicitement autorisés peuvent être publiés après modération.",
    summary: [{ label: "Intentions privées", value: "7", note: "accès pastoral limité" }, { label: "Témoignages à modérer", value: "2", note: "aucune publication auto" }, { label: "Partagés avec accord", value: "14", note: "cette année" }],
    steps: ["Recevoir en privé", "Respecter le consentement", "Modérer le témoignage", "Publier si autorisé"],
    fields: [{ label: "Type de demande", placeholder: "Intention privée ou témoignage" }, { label: "Visibilité", placeholder: "Privée par défaut" }],
    rows: [{ title: "Demande de prière", detail: "Contenu masqué · visible par le responsable pastoral", status: "Privée", date: "Aujourd’hui" }, { title: "Témoignage — guérison", detail: "Consentement à vérifier avant publication", status: "À modérer", date: "Hier" }, { title: "Intention anonyme", detail: "Aucune donnée personnelle dans la liste", status: "Privée", date: "16 juin" }],
  },
  domains: {
    eyebrow: "DOMAINES & PUBLICATION", description: "Associez le domaine de l’église à son espace. La publication reste bloquée tant que la propriété n’est pas vérifiée.",
    summary: [{ label: "Domaine principal", value: "En ligne", note: "HTTPS actif" }, { label: "Vérification DNS", value: "Validée", note: "domaine sécurisé" }, { label: "Publication", value: "Active", note: "dernière mise à jour aujourd’hui" }],
    steps: ["Ajouter le domaine", "Créer l’entrée DNS", "Vérifier la propriété", "Activer HTTPS et publier"],
    fields: [{ label: "Nom de domaine", placeholder: "www.ma-paroisse.cd" }, { label: "Type d’enregistrement", placeholder: "CNAME · valeur fournie après ajout" }],
    rows: [{ title: "saintjoseph.ecclesia.cd", detail: "Domaine de démonstration · TLS actif", status: "Actif", date: "Principal" }, { title: "paroissesaintjoseph.cd", detail: "Vérification de propriété terminée", status: "Vérifié", date: "Mis à jour le 17 juin" }, { title: "www.paroissesaintjoseph.cd", detail: "Alias du domaine principal", status: "En attente", date: "DNS à confirmer" }],
  },
  subscriptions: {
    eyebrow: "OFFRES & ABONNEMENTS", description: "Consultez l’offre, les échéances et les droits activés pour cet espace. Aucun paiement n’est effectué en mode démo.",
    summary: [{ label: "Offre actuelle", value: "Communauté", note: "abonnement annuel" }, { label: "Prochaine échéance", value: "01 août", note: "dans 44 jours" }, { label: "Modules actifs", value: "8 / 10", note: "offre actuelle" }],
    steps: ["Choisir une offre", "Vérifier les modules", "Confirmer le renouvellement", "Garder les données lors d’une suspension"],
    fields: [{ label: "Offre", placeholder: "Essentielle · Communauté · Institutionnelle" }, { label: "Cycle de facturation", placeholder: "Mensuel ou annuel" }],
    rows: [{ title: "Communauté", detail: "Site complet · 10 modules · Support standard", status: "Active", date: "Jusqu’au 01 août 2026" }, { title: "Domaine personnalisé", detail: "Inclus dans votre offre", status: "Actif", date: "Renouvellement annuel" }, { title: "Historique de facturation", detail: "Facture de démonstration · aucune transaction réelle", status: "Disponible", date: "02 août 2025" }],
  },
  notifications: {
    eyebrow: "ALERTES & PRÉFÉRENCES", description: "Suivez les envois et respectez les préférences de chaque personne. Les notifications visibles ici sont fictives.",
    summary: [{ label: "Notifications envoyées", value: "182", note: "ce mois-ci" }, { label: "En attente", value: "4", note: "prochaine vérification automatique" }, { label: "Canaux actifs", value: "2", note: "e-mail et centre de notifications" }],
    steps: ["Choisir l’événement", "Respecter les préférences", "Envoyer sans contenu sensible", "Suivre les échecs et reprises"],
    fields: [{ label: "Catégorie", placeholder: "Événement, annonce, rappel" }, { label: "Canal", placeholder: "Centre de notifications ou e-mail" }],
    rows: [{ title: "Rappel — Messe dominicale", detail: "Centre de notifications · 248 destinataires", status: "Envoyée", date: "Aujourd’hui, 07:00" }, { title: "Nouvelle annonce paroissiale", detail: "E-mail · 312 abonnés", status: "Envoyée", date: "Hier, 18:00" }, { title: "Veillée de prière", detail: "Envoi programmé · aperçu sans donnée sensible", status: "Programmée", date: "26 juin, 10:00" }],
  },
  privacy: {
    eyebrow: "CONFIDENTIALITÉ & CONSERVATION", description: "Suivez les demandes d’accès, de rectification, d’export ou de suppression de manière contrôlée et traçable.",
    summary: [{ label: "Demandes ouvertes", value: "2", note: "accès et rectification" }, { label: "Exports actifs", value: "1", note: "lien chiffré temporaire" }, { label: "Règles de rétention", value: "À valider", note: "politique locale requise" }],
    steps: ["Vérifier l’identité", "Identifier les données et obligations", "Faire approuver l’action", "Exécuter et tracer le résultat"],
    fields: [{ label: "Type de demande", placeholder: "Accès, export, rectification, suppression" }, { label: "Personne concernée", placeholder: "Référence de la demande" }],
    rows: [{ title: "Demande PR-2025-018", detail: "Export des données personnelles · identité vérifiée", status: "En cours", date: "Aujourd’hui" }, { title: "Demande PR-2025-016", detail: "Rectification du profil membre", status: "À examiner", date: "Hier" }, { title: "Export sécurisé EX-004", detail: "Lien temporaire · expiration dans 48 heures", status: "Prêt", date: "17 juin" }],
  },
  operations: {
    eyebrow: "EXPLOITATION & INCIDENTS", description: "Surveillez la disponibilité, les sauvegardes et la reprise. Les indicateurs ci-dessous sont illustratifs.",
    summary: [{ label: "Disponibilité", value: "99,9 %", note: "30 derniers jours" }, { label: "Dernière sauvegarde", value: "02:15", note: "chiffrée · succès" }, { label: "Incidents ouverts", value: "0", note: "aucune alerte active" }],
    steps: ["Surveiller les services", "Sauvegarder base et fichiers", "Tester une restauration isolée", "Qualifier et documenter les incidents"],
    fields: [{ label: "Objet de l’incident", placeholder: "Résumé factuel du problème" }, { label: "Gravité", placeholder: "Faible, élevée, critique" }],
    rows: [{ title: "Sauvegarde quotidienne", detail: "Base et fichiers · stockage chiffré", status: "Réussie", date: "Aujourd’hui, 02:15" }, { title: "Restauration de contrôle", detail: "Environnement isolé · données cohérentes", status: "Validée", date: "10 juin" }, { title: "Surveillance des services", detail: "Web · API · base de données · stockage", status: "En ligne", date: "Temps réel simulé" }],
  },
  quality: {
    eyebrow: "QA & MISE EN PRODUCTION", description: "Préparez une livraison vérifiable : revue des parcours, contrôles de permissions, validation mobile et plan de retour arrière.",
    summary: [{ label: "Version candidate", value: "0.4.0", note: "staging" }, { label: "Critères vérifiés", value: "18 / 20", note: "2 à compléter" }, { label: "Décision de release", value: "En attente", note: "approbation requise" }],
    steps: ["Relire parcours et maquettes", "Vérifier permissions et isolation", "Valider staging et sauvegarde", "Approuver ou revenir en arrière"],
    fields: [{ label: "Version", placeholder: "Ex. 0.5.0" }, { label: "Résumé de livraison", placeholder: "Parcours inclus et points de vigilance" }],
    rows: [{ title: "Isolation entre organisations", detail: "Accès croisé refusé dans le scénario de contrôle", status: "Validé", date: "Aujourd’hui" }, { title: "Navigation mobile", detail: "Vérifier l’affichage à 360 px", status: "À vérifier", date: "Release 0.4.0" }, { title: "Plan de retour arrière", detail: "Étapes et responsable définis", status: "Prêt", date: "Release 0.4.0" }],
  },
};
