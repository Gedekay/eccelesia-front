"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/icon";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SectionHeading } from "@/components/section-heading";
import { DemoButton } from "@/components/demo-button";
import { demoEvents, demoGroups } from "@/services/demo-data";

const ministries = [
  { icon: "book" as const, tag: "FORMATION", title: "Grandir dans la foi", text: "Catéchèse, sacrements et accompagnement spirituel pour chaque étape de la vie." },
  { icon: "users" as const, tag: "COMMUNAUTÉ", title: "Cheminer ensemble", text: "Des petites communautés vivantes où chacun trouve sa place et peut servir." },
  { icon: "heart" as const, tag: "SOLIDARITÉ", title: "Prendre soin", text: "Une présence fraternelle auprès des familles et des personnes qui en ont besoin." },
  { icon: "sun" as const, tag: "CÉLÉBRATION", title: "Prier et célébrer", text: "Des temps de prière et de célébration ouverts à tous, dans la joie de l’Évangile." },
];

export function LandingView() {
  const [activeEvent, setActiveEvent] = useState(0);
  const event = demoEvents[activeEvent % demoEvents.length];
  return <main className="public-page">
    <div className="page-grain" aria-hidden="true" />
    <SiteHeader />
    <section className="hero" id="top">
      <div className="hero-copy">
        <span className="eyebrow"><i /> PAROISSE SAINT-JOSEPH DE MATONGE</span>
        <h1>La foi nous<br />rassemble.<br /><em>La fraternité</em><br />nous fait grandir.</h1>
        <p className="hero-intro">Au cœur de Kinshasa, une communauté vivante où chacun est accueilli, accompagné et invité à faire grandir l’espérance.</p>
        <div className="hero-actions"><a className="button button-dark" href="#agenda">Découvrir notre paroisse <Icon name="arrow" size={17} /></a><a className="text-link" href="#paroisse"><span className="play-circle"><Icon name="play" size={13} /></span> Faire connaissance</a></div>
        <div className="hero-note"><span className="avatar-stack"><i>JM</i><i>AM</i><i>PK</i></span><span><strong>Une famille de foi</strong><small>Bienvenue chez vous</small></span></div>
      </div>
      <div className="hero-visual">
        <div className="hero-photo" role="img" aria-label="Intérieur lumineux d'une église" />
        <div className="photo-wash" />
        <div className="hero-caption"><span className="caption-mark"><Icon name="church" size={19} /></span><span><b>Un lieu de rencontre</b><small>Au cœur de Matonge</small></span><span className="caption-arrow"><Icon name="arrow" size={16} /></span></div>
        <div className="floating-card welcome-float"><span className="mini-seal"><Icon name="heart" size={18} /></span><span><b>Tu es attendu.</b><small>Ta place est ici.</small></span></div>
        <div className="floating-card next-float"><span className="next-icon"><Icon name="calendar" size={17} /></span><span><small>PROCHAINE CÉLÉBRATION</small><b>Dimanche · 09:00</b></span><span className="live-dot" /></div>
        <div className="hero-stamp"><span>FOI</span><i>✳</i><span>COMMUNAUTÉ</span><i>✳</i><span>ESPÉRANCE</span><i>✳</i></div>
      </div>
      <a className="scroll-cue" href="#communaute"><span />Défiler pour découvrir</a>
    </section>

    <section className="trust-strip" aria-label="La paroisse en quelques chiffres">
      <div className="trust-intro"><span className="eyebrow"><i /> ENSEMBLE, DEPUIS TOUJOURS</span><p>Une communauté qui<br />grandit dans l’amour.</p></div>
      <div className="trust-stat"><strong>+1 200</strong><span>fidèles et familles</span></div>
      <div className="trust-stat"><strong>18</strong><span>communautés de base</span></div>
      <div className="trust-stat"><strong>7j<span>/</span>7</strong><span>présents pour vous</span></div>
      <span className="trust-flower">✳</span>
    </section>

    <section className="community-section content-wrap" id="communaute">
      <div className="section-topline"><SectionHeading eyebrow="LA VIE CHEZ NOUS" title="Une place pour" accent="chacun." copy="La paroisse, c’est bien plus qu’un lieu. C’est une famille qui se rassemble, se soutient et avance ensemble." /><a className="round-link" href="#services" aria-label="Voir toutes les activités"><Icon name="arrow" /></a></div>
      <div className="ministry-grid">{ministries.map((item, idx) => <article className={`ministry-card ministry-${idx + 1}`} key={item.title}><div className="ministry-top"><span className="ministry-icon"><Icon name={item.icon} size={21} /></span><span className="card-number">0{idx + 1}</span></div><span className="eyebrow">{item.tag}</span><h3>{item.title}</h3><p>{item.text}</p><a href="#services" className="card-arrow" aria-label={`En savoir plus : ${item.title}`}><Icon name="arrow" size={18} /></a></article>)}</div>
    </section>

    <section className="story-section content-wrap" id="paroisse">
      <div className="story-visual"><div className="story-photo" role="img" aria-label="Un rayon de soleil traverse une église" /><div className="story-glass"><Icon name="spark" size={21} /><span>Depuis des générations,<br /><b>la même espérance.</b></span></div><div className="story-side-note">MATONGE · KINSHASA</div></div>
      <div className="story-copy"><span className="eyebrow"><i /> NOTRE HISTOIRE</span><h2>Une église<br />au <em>cœur du quartier.</em></h2><p>Saint-Joseph de Matonge est une communauté enracinée dans son quartier et tournée vers l’avenir. Chaque jour, nous nous retrouvons pour prier, apprendre, partager et prendre soin les uns des autres.</p><p>Que tu sois d’ici ou de passage, fidèle de longue date ou simplement curieux, nos portes et nos cœurs sont ouverts.</p><a href="#contact" className="button button-outline">Notre histoire <Icon name="arrow" size={17} /></a><div className="signature"><span className="signature-mark">SJ</span><span><b>Une maison pour tous</b><small>La communauté Saint-Joseph</small></span></div></div>
    </section>

    <section className="event-section" id="agenda"><div className="event-inner content-wrap"><div className="event-heading"><SectionHeading eyebrow="À VIVRE ENSEMBLE" title="Les prochains" accent="rendez-vous." copy="Des moments pour nourrir la foi, créer du lien et partager la joie d’être ensemble." /><a className="text-link event-all" href="#actualites">Tout l’agenda <Icon name="arrow" size={17} /></a></div><div className="event-feature"><div className="event-visual"><div className="event-photo" /><span className="event-photo-tag"><i /> OUVERT À TOUS</span><div className="event-date-tile"><strong>22</strong><span>JUIN<br />DIM.</span></div></div><div className="event-details"><span className="eyebrow"><i /> {event.category.toUpperCase()} · {activeEvent + 1} / 0{demoEvents.length}</span><h3>{event.title}</h3><p>Un temps de célébration et de partage pour toute la communauté. Viens comme tu es, nous serons heureux de t’accueillir.</p><div className="event-meta"><span><Icon name="clock" size={18} />{event.time}</span><span><Icon name="map" size={18} />{event.location}</span></div><div className="event-bottom"><DemoButton className="button button-dark" subject="Votre place" action="create">Je participe <Icon name="arrow" size={17} /></DemoButton><button className="event-next" onClick={() => setActiveEvent((activeEvent + 1) % demoEvents.length)}>Autres rendez-vous <span><Icon name="arrow" size={15} /></span></button></div></div></div><div className="event-dots">{demoEvents.map((item, i) => <button key={item.id} onClick={() => setActiveEvent(i)} className={activeEvent === i ? "selected" : ""} aria-label={`Afficher ${item.title}`} />)}</div></div></section>

    <section className="groups-section content-wrap" id="services"><div className="section-topline"><SectionHeading eyebrow="FAIRE COMMUNAUTÉ" title="Nos petites communautés," accent="grandes familles." copy="Des équipes et des groupes où chacun peut tisser des liens et mettre ses talents au service des autres." /><a className="button button-outline" href="#contact">Trouver mon groupe <Icon name="arrow" size={16} /></a></div><div className="group-list">{demoGroups.slice(0, 3).map((group, i) => <a href="#contact" className="group-row" key={group.id}><span className={`group-symbol group-symbol-${i}`}><Icon name={i === 1 ? "sun" : i === 2 ? "heart" : "users"} size={20} /></span><span className="group-title"><small>{group.category}</small><b>{group.name}</b></span><span className="group-meeting"><Icon name="clock" size={16} />{group.meeting}</span><span className="group-members">{group.members} membres</span><span className="group-arrow"><Icon name="arrow" size={17} /></span></a>)}</div></section>

    <section className="quote-section content-wrap" id="actualites"><div className="quote-ornament">“</div><div className="quote-content"><span className="eyebrow"><i /> PAROLES DE LA COMMUNAUTÉ</span><blockquote>« Ici, j’ai trouvé une famille qui m’accompagne et m’aide à <em>grandir dans la foi.</em> »</blockquote><div className="quote-author"><span className="quote-avatar">AM</span><span><b>Anne-Marie K.</b><small>Membre de la communauté depuis 2018</small></span><span className="quote-stars">✳ ✳ ✳ ✳ ✳</span></div></div><div className="quote-watermark"><Icon name="church" size={155} /></div></section>

    <section className="visit-cta content-wrap" id="contact"><div className="cta-background" /><div className="cta-content"><span className="eyebrow"><i /> ON T’ATTEND</span><h2>Et si tu venais<br /><em>comme tu es ?</em></h2><p>Fais le premier pas. Nous serons heureux de t’accueillir et de faire ta connaissance.</p><div className="cta-buttons"><a className="button button-light" href="mailto:bonjour@saintjoseph.cd">Nous contacter <Icon name="arrow" size={17} /></a><Link className="cta-small-link" href="/admin">Gérer mon espace <Icon name="arrow" size={15} /></Link></div></div><div className="cta-seal"><Icon name="church" size={28} /><span>FOI · LIEN · ESPÉRANCE</span></div><span className="cta-spark">✳</span></section>
    <SiteFooter />
  </main>;
}
