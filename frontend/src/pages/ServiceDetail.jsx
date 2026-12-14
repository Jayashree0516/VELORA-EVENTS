import { Link, Navigate, useParams } from 'react-router-dom';
import Button from '../components/Button.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { services } from '../data/services.js';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug || item.legacySlugs?.includes(slug));

  if (!service) {
    return <main className="container not-found"><h1>That service is not on our list.</h1><Link to="/services">Explore our services</Link></main>;
  }
  if (service.slug !== slug) return <Navigate to={`/services/${service.slug}`} replace />;

  const darkSection = service.theme === 'corporate' || service.theme === 'production';

  return (
    <>
      <PageMeta title={service.title} description={service.short} />
      <main id="main-content" className={`service-detail-page service-detail-page--${service.theme}`}>
        <section className="service-detail-hero">
          <img src={service.image} alt={service.alt} fetchpriority="high" />
          <div className="service-detail-hero__shade" />
          <div className="container service-detail-hero__content">
            <Link className="back-link" to="/services">← All services</Link>
            <p className="eyebrow">A VELORA experience</p>
            <h1>{service.title}</h1>
            <p>{service.description}</p>
            <div className="service-detail-hero__actions">
              <Button to={`/services/${service.slug}/enquire`}>Enquire Now</Button>
              <Button to={`/booking?service=${service.slug}`} variant="outline-light">Book Your Event</Button>
            </div>
          </div>
        </section>

        <section className="section service-detail-overview">
          <div className="container service-detail-overview__grid">
            <SectionHeading eyebrow="A thoughtful beginning" title={service.overviewTitle} description={service.overview} />
            <aside className="service-detail-overview__note">
              <span aria-hidden="true">✦</span>
              <p>{service.overviewAside}</p>
              <Link className="text-link" to={`/contact?service=${service.slug}`}>Talk through your plans <span aria-hidden="true">→</span></Link>
            </aside>
          </div>
        </section>

        <section className={`section service-detail-types${darkSection ? ' service-detail-types--dark' : ''}`}>
          <div className="container">
            <SectionHeading
              eyebrow="Ways we can help"
              title="Made for this kind of gathering."
              description="Choose a format that fits your occasion, or bring us a starting idea and we can shape it together."
              light={darkSection}
            />
            <div className="service-detail-types__grid">
              {service.eventTypes.map((item, index) => (
                <article key={item.title}>
                  <span className="service-detail-index">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-detail-care">
          <div className="container">
            <div className="service-detail-care__heading">
              <SectionHeading
                eyebrow="The details, held together"
                title="What We Take Care Of"
                description="The support is shaped around your plan, with each moving part considered in context."
              />
            </div>
            <ol className="service-detail-care__list">
              {service.care.map((item, index) => (
                <li key={item}><span>0{index + 1}</span><p>{item}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section service-detail-process">
          <div className="container">
            <SectionHeading
              eyebrow="From first conversation to event day"
              title="Our Planning Process"
              description="A clear sequence keeps decisions, suppliers and timing moving in the same direction."
              light
            />
            <div className="service-detail-process__grid">
              {service.planningProcess.map((step, index) => (
                <article key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-detail-strengths">
          <div className="container">
            <SectionHeading
              eyebrow="The VELORA difference"
              title="Why Choose VELORA EVENTS"
              description="Good planning is personal, considered and clear at every step."
            />
            <div className="service-detail-strengths__grid">
              {service.strengths.map((item) => (
                <article key={item.title}>
                  <span aria-hidden="true">✦</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-detail-faq">
          <div className="container service-detail-faq__grid">
            <SectionHeading
              eyebrow="A few helpful answers"
              title="Frequently Asked Questions"
              description="Every event is different. If you have a question that is not covered here, we would be glad to hear from you."
            />
            <div className="service-detail-faq__list">
              {service.faqs.map((item) => (
                <details key={item.question}>
                  <summary>{item.question}<span aria-hidden="true">+</span></summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-detail-gallery">
          <div className="container">
            <SectionHeading
              eyebrow="A visual collection"
              title="Ideas for your occasion."
              description={`Explore ${service.detailImages.length} photographs selected for ${service.title.toLowerCase()}.`}
            />
            <div className="service-photo-grid">
              {service.detailImages.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption>
                    <span>{image.caption}</span>
                    {image.sourceUrl && <a href={image.sourceUrl} target="_blank" rel="noreferrer">Photo by {image.photographer}</a>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section service-detail-cta">
          <div className="container service-detail-cta__inner">
            <div>
              <p className="eyebrow">Your event starts with a conversation</p>
              <h2>Let’s make room<br />for <em>what matters.</em></h2>
              <p>Tell us what you are planning, and we will help you consider the right next step.</p>
            </div>
            <div className="service-detail-cta__actions">
              <Button to={`/services/${service.slug}/enquire`}>Enquire Now</Button>
              <Button to={`/booking?service=${service.slug}`} variant="outline-light">Book Your Event</Button>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
