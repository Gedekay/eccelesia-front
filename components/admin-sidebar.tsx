import Link from "next/link";
import { Icon } from "@/components/icon";
import type { SectionKey } from "@/models";

const nav: { key: SectionKey; label: string; icon: "grid" | "church" | "book" | "calendar" | "users" | "gift" | "mail" | "image" | "settings" | "clock" | "heart" | "check" | "external" | "bell" | "spark" }[] = [
  { key: "overview", label: "Vue d’ensemble", icon: "grid" },
  { key: "site", label: "Mon site", icon: "church" },
  { key: "content", label: "Contenus", icon: "book" },
  { key: "events", label: "Événements", icon: "calendar" },
  { key: "schedules", label: "Horaires", icon: "clock" },
  { key: "community", label: "Communauté", icon: "users" },
  { key: "leadership", label: "Responsables & équipes", icon: "heart" },
  { key: "membership", label: "Adhésions & cartes", icon: "check" },
  { key: "finance", label: "Contributions", icon: "gift" },
  { key: "messages", label: "Messages", icon: "mail" },
  { key: "appointments", label: "Rendez-vous", icon: "clock" },
  { key: "prayer", label: "Prières & témoignages", icon: "heart" },
  { key: "media", label: "Médiathèque", icon: "image" },
  { key: "notifications", label: "Notifications", icon: "bell" },
  { key: "settings", label: "Paramètres", icon: "settings" },
  { key: "access", label: "Organisation & accès", icon: "users" },
  { key: "domains", label: "Domaines", icon: "external" },
  { key: "subscriptions", label: "Abonnements", icon: "gift" },
  { key: "privacy", label: "Confidentialité", icon: "check" },
  { key: "operations", label: "Exploitation", icon: "settings" },
  { key: "quality", label: "QA & livraisons", icon: "spark" },
];

export function AdminSidebar({ current }: { current: SectionKey }) {
  return <aside className="admin-sidebar">
    <Link className="brand admin-brand" href="/"><span className="brand-mark"><Icon name="church" size={22} /></span><span className="brand-name">ecclesia<span>.</span><small>ESPACE PAROISSIAL</small></span></Link>
    <div className="tenant-switch"><div className="tenant-seal">SJ</div><div><strong>Saint-Joseph</strong><small>Matonge, Kinshasa</small></div><Icon name="chevron" size={16} /></div>
    <span className="side-label">ESPACE PAROISSIAL</span>
    <nav className="side-nav">{nav.map(item => <Link key={item.key} href={item.key === "overview" ? "/admin" : `/admin/${item.key}`} className={current === item.key ? "active" : ""}><Icon name={item.icon} size={18} /><span>{item.label}</span>{item.key === "messages" && <b>3</b>}</Link>)}</nav>
    <div className="sidebar-bottom"><div className="help-card"><span className="help-icon"><Icon name="spark" size={17} /></span><strong>Besoin d’aide ?</strong><p>Notre équipe est là pour vous accompagner.</p><a href="mailto:support@ecclesia.cd">Contacter le support <Icon name="arrow" size={14} /></a></div><div className="user-card"><div className="avatar avatar-user">JM</div><div><strong>Jean Mukendi</strong><small>Administrateur</small></div><button aria-label="Menu du profil"><Icon name="more" size={18} /></button></div></div>
  </aside>;
}
