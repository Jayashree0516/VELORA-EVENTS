import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { packages } from '../data/packages.js';

export default function Packages() {
  return (
    <>
      <PageMeta title="Packages" description="Explore flexible event planning collections from VELORA EVENTS. Each package is tailored to your occasion and priorities." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--packages" eyebrow="Planning, your way" title="A thoughtful place" emphasis="to begin." description="Every occasion is personal. Our planning collections offer a starting point, then we shape the details around you." />
        <section className="section packages-page"><div className="container">
          <SectionHeading eyebrow="Our planning collections" title={<>The right support for<br /><em>your kind of occasion.</em></>} description="No fixed formula. Just a clear starting point and a team ready to tailor it to your priorities." />
          <div className="package-grid">{packages.map((item) => <article className={`package-card ${item.featured ? 'package-card--featured' : ''}`} key={item.name}><figure className="package-card__visual"><img src={item.image} alt={item.imageAlt} loading="lazy" decoding="async" /></figure><p className="eyebrow">{item.label}</p><h2>{item.name}</h2><p>{item.description}</p><ul>{item.features.map((feature) => <li key={feature}><span aria-hidden="true">✦</span>{feature}</li>)}</ul><Link className="text-link" to="/contact">Enquire about this collection <span aria-hidden="true">→</span></Link></article>)}</div>
        </div></section>
        <section className="packages-note section--charcoal"><div className="container packages-note__inner"><div><p className="eyebrow">A note on pricing</p><h2>Built around your<br /><em>brief, not a template.</em></h2></div><p>Every celebration has its own needs, scale and setting. We’ll learn about your plans first, then prepare a considered proposal around the experience you want to create.</p></div></section>
      </main>
    </>
  );
}
