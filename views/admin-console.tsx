"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Announcement, SectionKey } from "@/models";
import { demoAnnouncements, demoEvents, demoGroups, demoMedia, demoMessages } from "@/services/demo-data";
import { Icon } from "@/components/icon";
import { DemoButton } from "@/components/demo-button";
import { AdminSidebar } from "@/components/admin-sidebar";
import { workflows, type WorkflowDefinition } from "@/services/workflows";
import { simulateAction } from "@/services/demo-actions";

const titles: Record<SectionKey, { eyebrow: string; title: string; description: string; action: string }> = {
  overview: { eyebrow: "MERCREDI 18 JUIN 2025", title: "Bonjour, Jean 👋", description: "Voici ce qui se passe dans votre paroisse cette semaine.", action: "Voir mon site" },
  site: { eyebrow: "VOTRE VITRINE", title: "Mon site public", description: "Personnalisez les pages et l’identité de votre paroisse.", action: "Prévisualiser" },
  content: { eyebrow: "ÉDITORIAL", title: "Contenus", description: "Annonces, actualités et pages de votre communauté.", action: "Nouvelle annonce" },
  events: { eyebrow: "AGENDA PAROISSIAL", title: "Événements", description: "Organisez les célébrations, rencontres et inscriptions.", action: "Créer un événement" },
  community: { eyebrow: "VIE COMMUNAUTAIRE", title: "Communauté", description: "Groupes, équipes et membres qui font vivre la paroisse.", action: "Nouveau groupe" },
  finance: { eyebrow: "GESTION FINANCIÈRE", title: "Contributions", description: "Suivez les déclarations et leur vérification.", action: "Enregistrer un don" },
  messages: { eyebrow: "SECRÉTARIAT", title: "Messages", description: "Les échanges et demandes reçus par la paroisse.", action: "Nouveau message" },
  media: { eyebrow: "PHOTOS & DOCUMENTS", title: "Médiathèque", description: "Vos albums et fichiers, réunis au même endroit.", action: "Ajouter un média" },
  settings: { eyebrow: "ESPACE PAROISSIAL", title: "Paramètres", description: "Gérez l’identité, les accès et les préférences de votre espace.", action: "Enregistrer" },
  access: { eyebrow: "ORGANISATIONS & AUTORISATIONS", title: "Organisation & accès", description: "Préparez votre espace et gérez les autorisations de l’équipe.", action: "Nouvelle organisation" },
  schedules: { eyebrow: "HORAIRES RELIGIEUX", title: "Horaires", description: "Célébrations régulières et changements exceptionnels.", action: "Ajouter un horaire" },
  leadership: { eyebrow: "RESPONSABLES & ÉQUIPES", title: "Responsables & équipes", description: "Mandats, chorales, commissions et ministères.", action: "Ajouter un responsable" },
  membership: { eyebrow: "ADHÉSIONS & CARTES", title: "Adhésions & cartes", description: "Demandes de membre et cartes vérifiables.", action: "Nouvelle demande" },
  appointments: { eyebrow: "SECRÉTARIAT", title: "Rendez-vous", description: "Demandes, affectations et confirmations de rendez-vous.", action: "Créer un rendez-vous" },
  prayer: { eyebrow: "ACCOMPAGNEMENT PASTORAL", title: "Prières & témoignages", description: "Demandes privées et témoignages soumis à modération.", action: "Ajouter une demande" },
  domains: { eyebrow: "DOMAINES & PUBLICATION", title: "Domaines", description: "Vérification de propriété, DNS, HTTPS et publication.", action: "Ajouter un domaine" },
  subscriptions: { eyebrow: "OFFRES SAAS", title: "Abonnements", description: "Offre, modules actifs et échéances de démonstration.", action: "Changer d’offre" },
  notifications: { eyebrow: "ALERTES & PRÉFÉRENCES", title: "Notifications", description: "Envois, préférences et rappels programmés.", action: "Créer une notification" },
  privacy: { eyebrow: "CONFIDENTIALITÉ", title: "Confidentialité", description: "Demandes d’accès, exports et règles de conservation.", action: "Nouvelle demande" },
  operations: { eyebrow: "EXPLOITATION", title: "Exploitation & incidents", description: "Disponibilité, sauvegardes et réponse aux incidents.", action: "Déclarer un incident" },
  quality: { eyebrow: "QUALITÉ & LIVRAISON", title: "QA & livraisons", description: "Critères de validation, releases et reprise.", action: "Préparer une livraison" },
};

const sectionMap: Record<string, SectionKey> = { site: "site", content: "content", events: "events", community: "community", finance: "finance", messages: "messages", media: "media", settings: "settings", access: "access", schedules: "schedules", leadership: "leadership", membership: "membership", appointments: "appointments", prayer: "prayer", domains: "domains", subscriptions: "subscriptions", notifications: "notifications", privacy: "privacy", operations: "operations", quality: "quality" };

function Status({ children }: { children: string }) {
  const normalized = children.toLowerCase();
  const kind = /publié|traité|active|actif|approuvée|confirmé|réussie|validée|validé|vérifié|prêt|en ligne|envoyée/.test(normalized) ? "success" : /brouillon|réviser|en cours|attente|examiner|modérer|confirmer|vérifier|programmée/.test(normalized) ? "pending" : "new";
  return <span className={`status-pill ${kind}`}><i />{children}</span>;
}

function AdminHeader({ currentTitle }: { currentTitle: string }) {
  const [query, setQuery] = useState("");
  return <div className="admin-topbar"><div className="breadcrumb"><span>Mon espace</span><Icon name="chevron" size={14} /><b>{currentTitle}</b></div><div className="topbar-actions"><label className="admin-search"><Icon name="search" size={17} /><input aria-label="Rechercher" value={query} onChange={e => setQuery(e.target.value)} placeholder="Rechercher…" />{query && <span className="search-result">Démo</span>}</label><button className="icon-button notification-button" aria-label="Notifications"><Icon name="bell" size={18} /><i /></button><div className="topbar-profile"><div className="avatar avatar-user">JM</div><span><b>Jean Mukendi</b><small>Administrateur</small></span><Icon name="chevron" size={15} /></div></div></div>;
}

function DashboardView() {
  const chart = [34, 43, 38, 54, 48, 64, 58, 72, 62, 82, 71, 91];
  return <>
    <div className="dashboard-metrics">
      <Metric icon="users" label="Membres actifs" value="1 248" change="+8,2 %" note="ce mois-ci" tone="sage" />
      <Metric icon="calendar" label="Inscriptions à venir" value="186" change="+12 %" note="sur 4 événements" tone="lilac" />
      <Metric icon="gift" label="Contributions reçues" value="2,84 M" change="+5,4 %" note="CDF · ce mois-ci" tone="sand" />
      <Metric icon="book" label="Visites du site" value="3 602" change="+18 %" note="vs. mois dernier" tone="rose" />
    </div>
    <div className="dashboard-grid">
      <section className="panel activity-panel"><div className="panel-head"><div><h2>Votre communauté</h2><p>Visites du site · 12 derniers mois</p></div><button className="period-select">Cette année <Icon name="chevron" size={14} /></button></div><div className="chart-summary"><strong>28 496</strong><span><i>↗ 14,8 %</i> vs. année passée</span></div><div className="chart"><div className="chart-y"><span>4k</span><span>3k</span><span>2k</span><span>1k</span></div><div className="chart-bars">{chart.map((height, i) => <div key={i} className="chart-column"><span className={i === 9 ? "bar active" : "bar"} style={{ height: `${height}%` }} />{i % 2 === 0 && <small>{["Jan", "Mar", "Mai", "Jul", "Sep", "Nov"][i / 2]}</small>}</div>)}</div></div></section>
      <section className="panel week-panel"><div className="panel-head"><div><h2>Cette semaine</h2><p>Les prochains rendez-vous</p></div><Link className="panel-link" href="/admin/events">Tout voir <Icon name="arrow" size={15} /></Link></div><div className="week-events">{demoEvents.slice(0, 3).map((event, i) => <div className="week-event" key={event.id}><div className={`event-day day-${i}`}><b>{i === 0 ? "22" : i === 1 ? "27" : "28"}</b><small>{i === 0 ? "DIM" : i === 1 ? "VEN" : "SAM"}</small></div><div className="week-event-info"><b>{event.title}</b><small>{event.time} · {event.location}</small></div><Icon name="chevron" size={16} /></div>)}</div><Link className="week-calendar" href="/admin/events"><Icon name="calendar" size={17} /> Ouvrir le calendrier <Icon name="arrow" size={15} /></Link></section>
      <section className="panel announcement-panel"><div className="panel-head"><div><h2>Dernières annonces</h2><p>Suivez vos publications récentes</p></div><Link className="panel-link" href="/admin/content">Gérer <Icon name="arrow" size={15} /></Link></div><div className="announcement-list">{demoAnnouncements.slice(0, 3).map((item, i) => <AnnouncementRow key={item.id} item={item} index={i} />)}</div></section>
      <section className="panel community-panel"><div className="panel-head"><div><h2>Vos communautés</h2><p>Des groupes actifs cette semaine</p></div><Link className="panel-link" href="/admin/community">Explorer <Icon name="arrow" size={15} /></Link></div><div className="community-mini-list">{demoGroups.slice(0, 3).map((group, i) => <div className="community-mini" key={group.id}><span className={`mini-group-icon mini-${i}`}><Icon name={i === 1 ? "sun" : i === 2 ? "heart" : "users"} size={16} /></span><span><b>{group.name}</b><small>{group.category} · {group.members} membres</small></span><span className="presence-dots"><i /><i /><i /></span></div>)}</div></section>
    </div>
    <div className="demo-disclaimer"><Icon name="spark" size={16} /><span><b>Mode démonstration</b> · Les chiffres et les actions de cet espace sont simulés.</span></div>
  </>;
}

function Metric({ icon, label, value, change, note, tone }: { icon: "users" | "calendar" | "gift" | "book"; label: string; value: string; change: string; note: string; tone: string }) {
  return <article className="metric-card"><div className={`metric-icon ${tone}`}><Icon name={icon} size={19} /></div><span className="metric-label">{label}</span><div className="metric-number">{value}{icon === "gift" && <small> CDF</small>}</div><span className="metric-foot"><i>{change}</i> {note}</span><span className="metric-sparkline">⌁</span></article>;
}

function AnnouncementRow({ item, index }: { item: Announcement; index: number }) {
  return <div className="announcement-row"><span className={`announcement-thumb thumb-${index}`}><Icon name={index === 1 ? "heart" : index === 2 ? "clock" : "book"} size={17} /></span><span className="announcement-info"><b>{item.title}</b><small>{item.category} · {item.date}</small></span><Status>{item.status}</Status><button aria-label="Plus d’options"><Icon name="more" size={18} /></button></div>;
}

function ListView({ section }: { section: Exclude<SectionKey, "overview"> }) {
  const [filter, setFilter] = useState("");
  const title = titles[section];
  const announcements = useMemo(() => demoAnnouncements.filter(item => `${item.title} ${item.category}`.toLowerCase().includes(filter.toLowerCase())), [filter]);
  const events = useMemo(() => demoEvents.filter(item => `${item.title} ${item.category}`.toLowerCase().includes(filter.toLowerCase())), [filter]);
  const groups = useMemo(() => demoGroups.filter(item => `${item.name} ${item.category}`.toLowerCase().includes(filter.toLowerCase())), [filter]);
  return <>
    {section === "site" && <div className="site-preview-card"><div className="preview-image"><div className="preview-window"><span className="preview-dots"><i/><i/><i/></span><strong>SAINT-JOSEPH<br /><em>DE MATONGE</em></strong><small>Une communauté vivante au cœur de Kinshasa</small><button>Découvrir notre paroisse ↗</button></div></div><div className="preview-info"><span className="eyebrow"><i/> VOTRE SITE PUBLIC</span><h2>La foi nous rassemble.</h2><p>Votre site est en ligne et visible par tous. Modifiez son apparence, son contenu ou ses horaires à tout moment.</p><div className="preview-domain"><span><Icon name="external" size={16}/></span><span><b>saintjoseph.ecclesia.cd</b><small>Connecté · HTTPS actif</small></span><Status>Publié</Status></div><div className="preview-buttons"><DemoButton className="button button-dark button-small" action="save" subject="Les modifications du site">Personnaliser <Icon name="edit" size={15}/></DemoButton><DemoButton className="button button-outline button-small" action="publish" subject="L’aperçu du site">Aperçu public <Icon name="external" size={15}/></DemoButton></div></div></div>}
    {section === "settings" && <div className="settings-grid"><div className="panel settings-card"><div className="settings-icon"><Icon name="church"/></div><h2>Identité paroissiale</h2><p>Nom, coordonnées et présentation qui apparaissent sur votre site.</p><label>Nom de la paroisse<input defaultValue="Paroisse Saint-Joseph de Matonge" /></label><label>Ville<input defaultValue="Kinshasa, RDC" /></label><DemoButton className="button button-dark button-small" action="save" subject="Votre identité">Enregistrer les changements <Icon name="check" size={16}/></DemoButton></div><div className="panel settings-card"><div className="settings-icon lilac"><Icon name="users"/></div><h2>Équipe & accès</h2><p>Les personnes qui peuvent gérer votre espace paroissial.</p><div className="team-member"><div className="avatar avatar-user">JM</div><span><b>Jean Mukendi</b><small>Administrateur · Vous</small></span><Status>Actif</Status></div><div className="team-member"><div className="avatar avatar-rose">AM</div><span><b>Anne-Marie Kanku</b><small>Éditrice</small></span><Status>Actif</Status></div><DemoButton className="button button-outline button-small" action="create" subject="Votre invitation">Inviter un membre <Icon name="plus" size={15}/></DemoButton></div></div>}
    {section === "finance" && <div className="finance-summary"><div className="panel finance-total"><span className="eyebrow">CONTRIBUTIONS · JUIN 2025</span><strong>2 840 000 <small>CDF</small></strong><p>Montant confirmé ce mois-ci</p><div className="finance-balance"><span>Déclarations à vérifier</span><b>12 <Icon name="arrow" size={15}/></b></div></div><div className="panel finance-info"><span className="metric-icon sand"><Icon name="gift" size={19}/></span><h2>Transparence & confiance</h2><p>Une contribution déclarée n’est pas un paiement confirmé. Les reçus ne sont émis qu’après vérification.</p><a href="#contributions">Comprendre le suivi des dons <Icon name="arrow" size={15}/></a></div></div>}
    <div className="list-toolbar"><label className="list-search"><Icon name="search" size={17}/><input value={filter} onChange={e => setFilter(e.target.value)} placeholder={section === "community" ? "Rechercher un groupe…" : section === "events" ? "Rechercher un événement…" : "Rechercher…"}/></label><button className="filter-button"><Icon name="settings" size={16}/> Filtres <span>Tout</span></button><DemoButton className="button button-dark button-small" subject={title.action} action={section === "media" ? "upload" : "create"}><Icon name="plus" size={16}/>{title.action}</DemoButton></div>
    <section className="panel data-panel">
      <div className="table-headline"><div><h2>{section === "events" ? "Tous les événements" : section === "community" ? "Groupes paroissiaux" : section === "messages" ? "Boîte de réception" : section === "media" ? "Vos fichiers" : section === "finance" ? "Dernières contributions" : "Toutes les publications"}</h2><p>{section === "events" ? "Votre agenda paroissial" : section === "community" ? `${demoGroups.length} groupes actifs` : section === "messages" ? `${demoMessages.length} messages récents` : section === "media" ? `${demoMedia.length} fichiers dans votre médiathèque` : "Mise à jour de votre espace"}</p></div><button className="view-toggle selected"><Icon name="grid" size={16}/></button><button className="view-toggle"><Icon name="book" size={16}/></button></div>
      {section === "community" ? <div className="data-table"><div className="table-row table-labels"><span>GROUPE</span><span>CATÉGORIE</span><span>MEMBRES</span><span>PROCHAINE RENCONTRE</span><span></span></div>{groups.map(group => <div className="table-row" key={group.id}><span className="table-primary"><i className="table-avatar"><Icon name="users" size={17}/></i><b>{group.name}</b></span><span>{group.category}</span><span>{group.members} membres</span><span>{group.meeting}</span><button className="row-more" aria-label="Options"><Icon name="more" size={17}/></button></div>)}</div>
        : section === "events" ? <div className="data-table"><div className="table-row table-labels"><span>ÉVÉNEMENT</span><span>DATE & HEURE</span><span>INSCRITS</span><span>STATUT</span><span></span></div>{events.map(event => <div className="table-row" key={event.id}><span className="table-primary"><i className="table-avatar event-avatar"><Icon name="calendar" size={17}/></i><b>{event.title}<small>{event.location}</small></b></span><span>{event.date}<small>{event.time}</small></span><span>{event.attendees} personnes</span><span><Status>{event.status}</Status></span><button className="row-more" aria-label="Options"><Icon name="more" size={17}/></button></div>)}</div>
        : section === "messages" ? <div className="data-table"><div className="table-row table-labels"><span>EXPÉDITEUR</span><span>OBJET</span><span>REÇU</span><span>STATUT</span><span></span></div>{demoMessages.map(msg => <div className="table-row" key={msg.id}><span className="table-primary"><i className="table-avatar message-avatar">{msg.name.slice(0,1)}</i><b>{msg.name}</b></span><span>{msg.subject}</span><span>{msg.date}</span><span><Status>{msg.status}</Status></span><button className="row-more" aria-label="Options"><Icon name="more" size={17}/></button></div>)}</div>
        : section === "media" ? <div className="media-grid">{demoMedia.map(item=><div className="media-card" key={item.title}><div className={`media-art ${item.color}`}><Icon name={item.kind === "Vidéo" ? "play" : item.kind === "Document" ? "book" : "image"} size={26}/><button aria-label="Options"><Icon name="more" size={17}/></button></div><b>{item.title}</b><small>{item.kind} · {item.count}</small></div>)}</div>
        : section === "finance" ? <div className="data-table"><div className="table-row table-labels"><span>CONTRIBUTION</span><span>DONATEUR</span><span>DATE</span><span>STATUT</span><span></span></div>{["Campagne de solidarité", "Offrande dominicale", "Travaux de la chapelle"].map((x,i)=><div className="table-row" key={x}><span className="table-primary"><i className="table-avatar finance-avatar"><Icon name="gift" size={17}/></i><b>{x}<small>DON-{2025-i}0{i+3}</small></b></span><span>{["M. Kanku", "Anonyme", "Famille M."][i]}</span><span>{["18 juin", "17 juin", "15 juin"][i]}</span><span><Status>{i === 1 ? "En cours" : "Traité"}</Status></span><button className="row-more" aria-label="Options"><Icon name="more" size={17}/></button></div>)}</div>
        : <div className="data-table"><div className="table-row table-labels"><span>PUBLICATION</span><span>CATÉGORIE</span><span>MODIFIÉ</span><span>STATUT</span><span></span></div>{announcements.map(item => <div className="table-row" key={item.id}><span className="table-primary"><i className="table-avatar"><Icon name="book" size={17}/></i><b>{item.title}</b></span><span>{item.category}</span><span>{item.date}</span><span><Status>{item.status}</Status></span><button className="row-more" aria-label="Options"><Icon name="more" size={17}/></button></div>)}</div>}
      <div className="table-footer"><span>Affichage des éléments de démonstration</span><div><button disabled>Précédent</button><button className="page-current">1</button><button>Suivant <Icon name="arrow" size={14}/></button></div></div>
    </section>
    <div className="demo-disclaimer"><Icon name="spark" size={16}/><span><b>Mode démonstration</b> · Les données affichées sont fictives et toutes les actions sont simulées.</span></div>
  </>;
}

function WorkflowView({ workflow, action }: { workflow: WorkflowDefinition; action: string }) {
  const [rows, setRows] = useState(workflow.rows);
  const [search, setSearch] = useState("");
  const [values, setValues] = useState(["", ""]);
  const [notice, setNotice] = useState("");
  const visibleRows = useMemo(() => rows.filter(row => `${row.title} ${row.detail}`.toLowerCase().includes(search.toLowerCase())), [rows, search]);
  function createRecord(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const recordName = values[0].trim() || action;
    const details = values[1].trim() || "Élément ajouté à la démonstration";
    setRows(current => [{ title: recordName, detail: details, status: "Brouillon", date: "À l’instant" }, ...current]);
    setNotice(simulateAction("create", recordName));
    setValues(["", ""]);
  }
  function updateRecord(index: number) {
    const record = visibleRows[index];
    if (!record) return;
    setRows(current => current.map(item => item === record ? { ...item, status: "Traité" } : item));
    setNotice(simulateAction("save", record.title));
  }
  return <div className="workflow-page">
    <div className="workflow-summary">{workflow.summary.map((item, index) => <article className="workflow-stat" key={item.label}><span className={`workflow-stat-icon tone-${index}`}><Icon name={index === 0 ? "grid" : index === 1 ? "check" : "spark"} size={17}/></span><span className="workflow-stat-label">{item.label}</span><strong>{item.value}</strong><small>{item.note}</small></article>)}</div>
    <section className="panel workflow-progress"><div className="workflow-progress-head"><div><h2>Parcours de gestion</h2><p>Étapes prévues pour traiter cette fonctionnalité.</p></div><span className="demo-tag"><Icon name="spark" size={13}/> Démonstration</span></div><div className="workflow-steps">{workflow.steps.map((step, index) => <div className="workflow-step" key={step}><span className={index === 0 ? "workflow-step-number current" : "workflow-step-number"}>{index === 0 ? <Icon name="check" size={13}/> : `0${index + 1}`}</span><span>{step}</span>{index < workflow.steps.length - 1 && <i/>}</div>)}</div></section>
    <div className="workflow-columns"><section className="panel workflow-records"><div className="panel-head"><div><h2>Suivi des éléments</h2><p>Les exemples affichés sont fictifs.</p></div><span className="record-count">{rows.length} éléments</span></div><label className="workflow-search"><Icon name="search" size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Rechercher dans la liste…"/></label><div className="workflow-record-list">{visibleRows.map((row,index)=><article className="workflow-record" key={`${row.title}-${row.date}-${index}`}><span className="workflow-record-icon"><Icon name="book" size={17}/></span><span className="workflow-record-copy"><b>{row.title}</b><small>{row.detail}</small></span><span className="workflow-record-meta"><Status>{row.status}</Status><small>{row.date}</small></span><button className="workflow-record-action" onClick={() => updateRecord(index)}>{row.status === "Traité" ? "Terminé" : "Ouvrir"}<Icon name="chevron" size={14}/></button></article>)}{visibleRows.length === 0 && <div className="workflow-empty"><Icon name="search" size={22}/><b>Aucun élément trouvé</b><span>Essaie une autre recherche.</span></div>}</div><div className="workflow-footnote"><Icon name="heart" size={14}/> Les permissions et données sensibles sont à valider avant tout branchement réel.</div></section>
      <section className="panel workflow-create"><span className="workflow-form-symbol"><Icon name="plus" size={18}/></span><span className="eyebrow"><i/> NOUVEL ÉLÉMENT</span><h2>{action}</h2><p>Ajoute un exemple à cette vue. Rien n’est envoyé ni conservé sur un serveur.</p><form onSubmit={createRecord}>{workflow.fields.map((field,index)=><label className="workflow-field" key={field.label}>{field.label}<input required={index === 0} value={values[index]} onChange={event => setValues(current => current.map((value,i)=>i===index?event.target.value:value))} placeholder={field.placeholder}/></label>)}<button className="button button-dark button-small" type="submit">Ajouter en démonstration <Icon name="arrow" size={15}/></button></form>{notice && <div className="workflow-notice" role="status"><Icon name="check" size={15}/>{notice}</div>}</section></div>
    <div className="demo-disclaimer"><Icon name="spark" size={16}/><span><b>Simulation uniquement</b> · Les étapes, statuts et indicateurs illustrent le fonctionnement attendu. Aucun backend, paiement, message ou domaine réel n’est connecté.</span></div>
  </div>;
}

export function AdminConsole({ section: rawSection = "overview" }: { section?: string }) {
  const section: SectionKey = sectionMap[rawSection] ?? "overview";
  const title = titles[section];
  const workflow = workflows[section];
  const existingListSections: SectionKey[] = ["site", "content", "events", "community", "finance", "messages", "media", "settings"];
  return <div className="admin-app"><AdminSidebar current={section}/><div className="admin-main"><AdminHeader currentTitle={title.title}/><main className="admin-content"><div className="admin-page-heading"><div><span className="eyebrow"><i/>{title.eyebrow}</span><h1>{title.title}</h1><p>{title.description}</p></div><div className="heading-actions">{section === "overview" ? <Link className="button button-outline button-small" href="/">Voir mon site <Icon name="external" size={15}/></Link> : <DemoButton className="button button-dark button-small" subject={title.action} action={section === "media" ? "upload" : "create"}><Icon name="plus" size={16}/>{title.action}</DemoButton>}</div></div>{section === "overview" ? <DashboardView/> : existingListSections.includes(section) ? <ListView key={section} section={section}/> : workflow ? <WorkflowView key={section} workflow={workflow} action={title.action}/> : <DashboardView/>}</main></div></div>;
}
