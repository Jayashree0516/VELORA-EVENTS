import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import PageMeta from '../components/PageMeta.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { aboutImages } from '../data/eventImages.js';
import { services } from '../data/services.js';
import { experiencePrinciples } from '../data/testimonials.js';

const philosophy = [
  { title: 'Creativity', text: 'We look for the character in every occasion and shape an experience around it.' },
  { title: 'Personalization', text: 'Your priorities, people and sense of style guide the decisions we make together.' },
  { title: 'Quality', text: 'We give each element considered attention, from the first plan to the final details.' },
  { title: 'Care', text: 'Clear communication and thoughtful coordination help the day feel calm and welcoming.' },
];

const planningSteps = [
  ['01', 'Initial discussion', 'We begin by listening to what you are celebrating and what matters most.'],
  ['02', 'Understanding requirements', 'We learn about your priorities, practical needs, guests, setting and timing.'],
  ['03', 'Concept and design', 'We shape a creative direction and event experience around your brief.'],
  ['04', 'Planning and coordination', 'We bring together suppliers, schedules, details and the guest journey.'],
  ['05', 'Event execution', 'We coordinate the moving parts so you can be present for the occasion.'],
];

export default function About() {
  return (
    <>
      <PageMeta title="About us" description="Meet VELORA EVENTS and discover our thoughtful, personal approach to planning weddings, corporate events and private celebrations." />
      <main id="main-content">
        <section className="about-masthead">
          <Reveal className="container about-masthead__grid">
            <div className="about-masthead__copy">
              <p className="eyebrow">About VELORA</p>
              <h1>Every gathering<br />has a story <em>to tell.</em></h1>
              <p>VELORA EVENTS plans weddings, corporate events, private celebrations and destination occasions. From creative direction and event design to coordination and production, we bring the details together around the experience you want to create.</p>
              <Button to="/services">Explore our services</Button>
            </div>
            <figure className="about-masthead__visual">
              <img src={aboutImages.introduction.src} alt={aboutImages.introduction.alt} fetchpriority="high" />
              <figcaption>Considered from the very first conversation</figcaption>
            </figure>
          </Reveal>
        </section>

        <section className="section about-story">
          <Reveal className="container about-image-text">
            <figure className="about-image-text__visual">
              <img src={aboutImages.story.src} alt={aboutImages.story.alt} loading="lazy" decoding="async" />
            </figure>
            <div className="about-image-text__copy">
              <p className="eyebrow">Our story</p>
              <h2>A way of working,<br /><em>shaped around you.</em></h2>
              <p>VELORA’s story is expressed in the work itself: listening closely, turning ideas into a clear direction, and caring for the details that shape how an occasion feels. We bring planning, design and coordination together so each celebration can feel personal to its hosts and guests.</p>
              <p>There is no one template for a meaningful event. Each conversation is a chance to understand what matters and build the right experience around it.</p>
            </div>
          </Reveal>
        </section>

        <section className="section about-philosophy section--charcoal">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Our philosophy" title={<>Beautifully considered.<br /><em>Entirely personal.</em></>} description="Creativity and care belong together. We use both to make thoughtful decisions at every stage of the planning journey." light />
            </Reveal>
            <div className="about-philosophy__grid">
              {philosophy.map((principle, index) => (
                <Reveal key={principle.title}>
                  <article>
                    <span>0{index + 1}</span>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-vision">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Our vision and mission" title={<>A clear intention.<br /><em>A thoughtful practice.</em></>} />
            </Reveal>
            <div className="about-vision__grid">
              <Reveal>
                <article className="about-vision-card about-vision-card--vision">
                  <p className="eyebrow">Our vision</p>
                  <h3>To make room for moments that bring people closer.</h3>
                  <p>We imagine celebrations where the setting, the details and the feeling of welcome come together naturally.</p>
                </article>
              </Reveal>
              <Reveal>
                <article className="about-vision-card about-vision-card--mission">
                  <p className="eyebrow">Our mission</p>
                  <h3>To make thoughtful planning feel personal and clear.</h3>
                  <p>We listen, shape the creative direction and coordinate the practical details around each client’s occasion.</p>
                </article>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="section about-approach section--wine">
          <Reveal className="container about-image-text about-image-text--reverse">
            <figure className="about-image-text__visual">
              <img src={aboutImages.approach.src} alt={aboutImages.approach.alt} loading="lazy" decoding="async" />
            </figure>
            <div className="about-image-text__copy">
              <p className="eyebrow">Our approach</p>
              <h2>Start with your brief.<br /><em>Shape the whole feeling.</em></h2>
              <p>We begin with a conversation about the occasion, the people coming together and the atmosphere you have in mind. From there, we develop the concept, consider the setting and map the practical steps needed to bring everything to life.</p>
              <p>Every choice has a reason: to serve your priorities, welcome your guests and make the experience feel cohesive.</p>
            </div>
          </Reveal>
        </section>

        <section className="section about-care">
          <div className="container">
            <Reveal>
              <SectionHeading
                title="What We Take Care Of"
                description="From the first idea to the final celebration, we bring every detail together to create a seamless and memorable experience."
              />
            </Reveal>
            <div className="about-care__grid">
              {aboutImages.careServices.map((service) => (
                <Reveal key={service.title}>
                  <article className="about-care-card">
                    <figure className="about-care-card__image">
                      <img src={service.src} alt={service.alt} loading="lazy" decoding="async" />
                    </figure>
                    <div className="about-care-card__copy">
                      <h3>{service.title}</h3>
                      <p>{service.description}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-expertise">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Our expertise" title={<>Different occasions.<br /><em>One considered approach.</em></>} description="Explore the event categories VELORA plans and the creative and operational support available for each." />
            </Reveal>
            <div className="about-expertise__grid">
              {services.map((service, index) => (
                <Reveal key={service.slug}>
                  <article>
                    <span>0{index + 1}</span>
                    <h3>{service.title}</h3>
                    <p>{service.short}</p>
                    <Link to={`/services/${service.slug}`}>Explore this service <span aria-hidden="true">→</span></Link>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-behind section--charcoal">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Behind the scenes" title={<>The preparation behind<br /><em>the feeling.</em></>} description="A glimpse of the thinking, teamwork and styling that help an event come together." light />
            </Reveal>
            <div className="about-behind__grid">
              {aboutImages.behindScenes.map((image) => (
                <Reveal key={image.src}>
                  <figure>
                    <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-strengths">
          <div className="container about-strengths__grid">
            <Reveal>
              <SectionHeading eyebrow="Why choose VELORA" title={<>Thoughtful by nature.<br /><em>Steady by design.</em></>} description="Our strengths come from the way we listen, shape ideas and coordinate each part of the occasion." />
            </Reveal>
            <div className="about-strengths__list">
              {experiencePrinciples.map((principle, index) => (
                <Reveal key={principle.title}>
                  <article>
                    <span>0{index + 1}</span>
                    <div><h3>{principle.title}</h3><p>{principle.text}</p></div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-process section--wine">
          <div className="container">
            <Reveal>
              <SectionHeading eyebrow="Our planning process" title={<>From first conversation<br /><em>to the day itself.</em></>} description="A collaborative journey, with clear steps and room to make the experience your own." />
            </Reveal>
            <div className="about-process__grid">
              {planningSteps.map(([number, title, copy]) => (
                <Reveal key={number}>
                  <article>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{copy}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="about-cta">
          <div className="container about-cta__inner">
            <div><p className="eyebrow">Your moment starts here</p><h2>Let’s plan something<br /><em>meaningful.</em></h2></div>
            <Button to="/booking">Plan your event</Button>
          </div>
        </section>
      </main>
    </>
  );
}
