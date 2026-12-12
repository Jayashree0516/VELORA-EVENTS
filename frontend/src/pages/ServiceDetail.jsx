import { Link, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { services } from '../data/services.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  if (!service) return <main className="container not-found"><h1>That service is not on our list.</h1><Link to="/services">Explore our services</Link></main>;
  return (
    <>
      <PageMeta title={service.title} description={service.short} />
      <main id="main-content">
        <section className="service-detail-hero">
          <img src={service.image} alt={service.alt} fetchpriority="high" />
          <div className="service-detail-hero__shade"></div>
          <div className="container service-detail-hero__content"><Link className="back-link" to="/services">← All services</Link><p className="eyebrow">A VELORA experience</p><h1>{service.title}</h1><p>{service.description}</p><Button to="/contact">Enquire about this service</Button></div>
        </section>
        <section className="section detail-content"><div className="container detail-grid"><div><SectionHeading eyebrow="Considered from the beginning" title={<>The pieces that make<br />it <em>feel complete.</em></>} /><p>Every occasion asks for something different. We bring these capabilities together in a way that feels right for your people, your place and your priorities.</p></div><div className="capability-panel"><p className="eyebrow">What we can take care of</p><ul>{service.capabilities.map((capability, index) => <li key={capability}><span>0{index + 1}</span>{capability}</li>)}</ul></div></div></section>
        <section className="detail-next section--charcoal"><div className="container detail-next__inner"><div><p className="eyebrow">The first step is a conversation</p><h2>Tell us what you’re<br /><em>imagining.</em></h2></div><Button to="/contact" variant="outline-light">Plan your event</Button></div></section>
      </main>
    </>
  );
}
