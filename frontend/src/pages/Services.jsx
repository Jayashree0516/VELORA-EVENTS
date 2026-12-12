import Button from '../components/Button.jsx';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import { services } from '../data/services.js';

export default function Services() {
  return (
    <>
      <PageMeta title="Services" description="Explore wedding planning, corporate events, private celebrations, event design and production with VELORA EVENTS." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--services" eyebrow="Our services" title="Every detail, thoughtfully" emphasis="in place." description="From the first idea to the final farewell, we bring the right creative minds and careful planning together around your occasion." />
        <section className="section services-page">
          <div className="container"><SectionHeading eyebrow="How we can help" title={<>One team, many ways to<br /><em>make a moment.</em></>} description="Choose a service to explore, or bring us the whole occasion. We’ll shape a plan that fits." /><div className="service-grid service-grid--all">{services.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div></div>
        </section>
        <section className="service-endnote section--wine"><div className="container service-endnote__inner"><p>Not sure which service is right for you?</p><Button to="/contact" variant="outline-light">Let’s talk it through</Button></div></section>
      </main>
    </>
  );
}
