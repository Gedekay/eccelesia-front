import Link from "next/link";
import { Icon } from "@/components/icon";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand" href="/demo"><span className="brand-mark"><Icon name="church" size={22} /></span><span className="brand-name">ecclesia<span>.</span><small>SAINT-JOSEPH DE MATONGE</small></span></Link>
          <p>Une communauté de foi, d’espérance et de fraternité au cœur de Kinshasa.</p>
        </div>
        <div><span className="footer-title">Découvrir</span><a href="#paroisse">Notre paroisse</a><a href="#communaute">Nos communautés</a><a href="#actualites">Actualités</a></div>
        <div><span className="footer-title">Nous rejoindre</span><a href="#agenda">Horaires des célébrations</a><a href="#contact">Nous contacter</a><a href="#soutenir">Faire un don</a></div>
        <div className="footer-contact"><span className="footer-title">Nous trouver</span><p>Matonge, Kinshasa<br />République démocratique du Congo</p><a href="mailto:bonjour@saintjoseph.cd">bonjour@saintjoseph.cd</a></div>
      </div>
      <div className="footer-bottom"><span>© 2025 Paroisse Saint-Joseph de Matonge</span><span>Fait avec foi et fraternité <span className="olive">✳</span></span></div>
    </footer>
  );
}
