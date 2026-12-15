import type { Announcement, CommunityGroup, EventItem } from "@/models";

// Jeu de données local de démonstration. Aucun appel réseau ni backend.
export const demoEvents: EventItem[] = [
  { id: "EV-042", title: "Messe dominicale", date: "Dim. 22 juin", time: "09:00", category: "Célébration", location: "Église principale", attendees: 248, status: "Publié" },
  { id: "EV-043", title: "Veillée de prière", date: "Ven. 27 juin", time: "18:30", category: "Prière", location: "Chapelle Sainte-Marie", attendees: 86, status: "Publié" },
  { id: "EV-044", title: "Rencontre des jeunes", date: "Sam. 28 juin", time: "14:00", category: "Communauté", location: "Salle paroissiale", attendees: 32, status: "Brouillon" },
];

export const demoGroups: CommunityGroup[] = [
  { id: "GR-01", name: "Communauté Saint-Paul", category: "CEVB", members: 42, meeting: "Mercredi, 17:00" },
  { id: "GR-02", name: "Chorale Sainte-Cécile", category: "Chorale", members: 28, meeting: "Samedi, 15:00" },
  { id: "GR-03", name: "Jeunesse en marche", category: "Jeunesse", members: 64, meeting: "Dimanche, 12:00" },
  { id: "GR-04", name: "Commission solidarité", category: "Service", members: 17, meeting: "1er samedi du mois" },
];

export const demoAnnouncements: Announcement[] = [
  { id: "AN-018", title: "Inscriptions à la catéchèse 2025–2026", category: "Vie paroissiale", date: "18 juin 2025", status: "Publié" },
  { id: "AN-017", title: "Collecte de solidarité pour les familles", category: "Entraide", date: "15 juin 2025", status: "Publié" },
  { id: "AN-016", title: "Horaires adaptés pendant les travaux", category: "Information", date: "12 juin 2025", status: "À réviser" },
  { id: "AN-015", title: "Retour sur la fête de la paroisse", category: "Actualité", date: "09 juin 2025", status: "Brouillon" },
];

export const demoMessages = [
  { id: "MSG-104", name: "Marie Kanku", subject: "Inscription au baptême", date: "Aujourd'hui, 09:42", status: "Nouveau" },
  { id: "MSG-103", name: "Jean-Pierre M.", subject: "Demande de rendez-vous", date: "Aujourd'hui, 08:16", status: "En cours" },
  { id: "MSG-102", name: "Anonyme", subject: "Question sur les horaires", date: "Hier, 16:30", status: "Traité" },
];

export const demoMedia = [
  { title: "Messe de Pentecôte", kind: "Album photo", count: "24 photos", color: "sage" },
  { title: "La vie de notre communauté", kind: "Vidéo", count: "03:42", color: "sand" },
  { title: "Programme pastoral 2025", kind: "Document", count: "PDF · 2,4 Mo", color: "rose" },
];
