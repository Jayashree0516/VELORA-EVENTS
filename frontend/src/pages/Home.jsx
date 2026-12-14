import { Link } from 'react-router-dom';
import AboutEditorial from '../components/AboutEditorial.jsx';
import Button from '../components/Button.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import ServiceCard from '../components/ServiceCard.jsx';
import WorkCard from '../components/WorkCard.jsx';
import { homeImages } from '../data/eventImages.js';
import { services } from '../data/services.js';
import { experiencePrinciples } from '../data/testimonials.js';

const featuredServices = services.slice(0, 3).map((service) => {
  const image = homeImages.serviceCards[service.slug];
  return { ...service, image: image.src, alt: image.alt };
});

export default function Home() {
  return (
    <>
      <PageMeta title="Home" description="VELORA EVENTS creates thoughtful weddings, corporate gatherings and private celebrations. Every Moment. Beautifully Orchestrated." />
      <main id="main-content">
        <section className="hero">
          <img className="hero__image" src={homeImages.hero.src} alt={homeImages.hero.alt} fetchpriority="high" />
          <div className="hero__shade"></div>
          <div className="container hero__content">
            <p className="eyebrow"><span className="eyebrow-rule"></span> VELORA EVENTS <span className="eyebrow-rule"></span> EST. IN THE MOMENT</p>
            <h1>WE CREATE MOMENTS<br />THAT LAST <em>FOREVER</em></h1>
            <p className="hero__intro">From intimate gatherings to grand celebrations, we bring your vision to life with elegance, creativity and perfection.</p>
            <div className="hero__actions"><Button to="/services">Explore Our Services</Button><Button to="/contact" variant="outline-light">Book a Consultation</Button></div>
            <a className="hero__scroll" href="#introduction"><span>Scroll to discover</span><span className="hero__scroll-line"></span></a>
          </div>
          <div className="hero__signature" aria-hidden="true">V</div>
        </section>

        <section className="highlights" aria-label="What we bring to your occasion">
          <div className="container highlights__grid">
            <div className="highlight"><span className="highlight__icon" aria-hidden="true">✳</span><span>Memorable Experiences</span></div>
            <div className="highlight"><span className="highlight__icon" aria-hidden="true">◇</span><span>Creative Event Planning</span></div>
            <div className="highlight"><span className="highlight__icon" aria-hidden="true">✦</span><span>Professional Execution</span></div>
          </div>
        </section>

        <AboutEditorial id="introduction" image={homeImages.editorial} />

        <section className="section services-preview section--charcoal">
          <div className="container">
            <div className="section-heading-row"><SectionHeading eyebrow="What we create" title={<>An occasion for <em>every story.</em></>} description="A thoughtful team, a clear plan and an experience shaped around the way you want people to feel." light /><Link className="text-link text-link--gold" to="/services">Explore every service <span aria-hidden="true">↗</span></Link></div>
            <div className="service-grid">{featuredServices.map((service, index) => <ServiceCard key={service.slug} service={service} index={index} />)}</div>
          </div>
        </section>

        <section className="section selected-work">
          <div className="container">
            <div className="section-heading-row"><SectionHeading eyebrow="A sense of the possible" title={<>Gathered with <em>intention.</em></>} description="Every celebration has its own character. Here are a few glimpses of the worlds we love to create." /><Link className="text-link" to="/portfolio">View the portfolio <span aria-hidden="true">↗</span></Link></div>
            <div className="work-grid">{homeImages.featuredWork.map((item, index) => <WorkCard key={item.title} item={item} index={index} />)}</div>
          </div>
        </section>

        <section className="section philosophy section--wine">
          <div className="container philosophy__grid">
            <div><p className="eyebrow">The VELORA difference</p><h2>Considered in every detail.<br /><em>Effortless in the moment.</em></h2><p className="philosophy__intro">We believe the most beautiful events are not just seen. They are felt—in the welcome, the atmosphere and the way everything comes together.</p></div>
            <div className="principle-list">{experiencePrinciples.map((principle, index) => <article key={principle.title}><span>0{index + 1}</span><div><h3>{principle.title}</h3><p>{principle.text}</p></div></article>)}</div>
          </div>
        </section>

        <section className="promise-quote">
          <div className="container promise-quote__inner">
            <p className="eyebrow">The VELORA promise</p>
            <blockquote>“The most beautiful events are not just seen. They are felt.”</blockquote>
            <p>Considered planning, thoughtful details and the freedom to be fully present.</p>
          </div>
        </section>

        <section className="gallery-preview section">
          <div className="container">
            <div className="section-heading-row"><SectionHeading eyebrow="The little things, the lasting feeling" title={<>A glimpse into <em>VELORA.</em></>} /><Link className="text-link" to="/gallery">Visit the gallery <span aria-hidden="true">↗</span></Link></div>
            <div className="gallery-preview__grid">{homeImages.galleryPreview.map((image) => <Link className="gallery-preview__item" to="/gallery" key={image.caption}><img src={image.src} alt={image.alt} loading="lazy" decoding="async" /><span>{image.caption}</span></Link>)}</div>
          </div>
        </section>

        <section className="packages-teaser">
          <div className="container packages-teaser__inner"><div><p className="eyebrow">A thoughtful way to begin</p><h2>Every event is different.<br /><em>Your plan should be too.</em></h2><p>Explore our planning collections, then let’s shape the right experience around your occasion.</p></div><Button to="/packages" variant="outline-light">Explore our packages</Button></div>
        </section>

        <section className="closing-cta section">
          <div className="container closing-cta__inner"><p className="eyebrow">Your moment starts here</p><h2>Tell us what you’re<br /><em>celebrating.</em></h2><p>We’ll bring the curiosity, care and creative thinking to make it extraordinary.</p><Button to="/booking">Plan your event</Button></div>
        </section>
      </main>
    </>
  );
}
