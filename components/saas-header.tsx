"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";

const links = [["Fonctionnalités", "#fonctionnalites"], ["Comment ça marche", "#methode"], ["Tarifs", "#tarifs"], ["À propos", "#a-propos"]] as const;

export function SaasHeader() {
  const [open, setOpen] = useState(false);
  return <header className="saas-header">
    <Link className="saas-brand" href="/" aria-label="Ecclesia Digital, accueil"><span className="saas-brand-mark"><Icon name="church" size={19}/></span><span>ecclesia<span className="brand-dot">.</span><small>LA PRÉSENCE DIGITALE DES ÉGLISES</small></span></Link>
    <button className="saas-menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}><Icon name={open ? "close" : "menu"}/></button>
    <nav className={open ? "saas-nav open" : "saas-nav"}>{links.map(([label, href])=><a key={label} href={href} onClick={()=>setOpen(false)}>{label}</a>)}<Link className="saas-nav-demo" href="/demo" onClick={()=>setOpen(false)}>Voir un exemple</Link><Link className="button button-dark saas-header-cta" href="/admin">Découvrir la démo <Icon name="arrow" size={15}/></Link></nav>
  </header>;
}
