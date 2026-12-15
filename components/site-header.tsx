"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";

const links = [
  ["Notre paroisse", "#paroisse"], ["Vie paroissiale", "#communaute"],
  ["Agenda", "#agenda"], ["Actualités", "#actualites"],
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/demo" aria-label="Exemple de site paroissial">
        <span className="brand-mark"><Icon name="church" size={23} /></span>
        <span className="brand-name">ecclesia<span>.</span><small>SAINT-JOSEPH DE MATONGE</small></span>
      </Link>
      <button className="mobile-menu" aria-label="Ouvrir le menu" onClick={() => setOpen(!open)}><Icon name={open ? "close" : "menu"} /></button>
      <nav className={open ? "public-nav open" : "public-nav"}>
        {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}
        <Link className="nav-admin" href="/admin"><span>Espace paroissial</span><Icon name="arrow" size={16} /></Link>
      </nav>
    </header>
  );
}
