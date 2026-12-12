import AboutEditorial from '../components/AboutEditorial.jsx';
import Button from '../components/Button.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { experiencePrinciples } from '../data/testimonials.js';

const process = [
  ['01', 'Listen closely', 'We begin with your story, your hopes and the people you want to bring together.'],
  ['02', 'Shape the feeling', 'We develop the creative direction, experience and plan around what matters most.'],
  ['03', 'Bring it to life', 'Our team coordinates each moving part so you can be fully present on the day.'],
];

export default function About() {
  return (
    <>
      <PageMeta title="About us" description="Get to know VELORA EVENTS, an event management studio creating personal, considered celebrations." />
      <main id="main-content">
        <AboutEditorial headingLevel={1} />
        <section className="section section--charcoal">
          <div className="container"><SectionHeading eyebrow="What we value" title={<>The difference is in <em>the feeling.</em></>} light /><div className="values-grid">{experiencePrinciples.map((principle, index) => <article key={principle.title}><span>0{index + 1}</span><h3>{principle.title}</h3><p>{principle.text}</p></article>)}</div></div>
        </section>
        <section className="section process-section">
          <div className="container"><SectionHeading eyebrow="Our approach" title={<>Thoughtfully planned.<br /><em>Beautifully present.</em></>} description="A steady, collaborative process gives your ideas room to grow and your event the care it deserves." /><div className="process-grid">{process.map(([number, title, copy]) => <article key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></article>)}</div></div>
        </section>
        <section className="about-cta"><div className="container about-cta__inner"><div><p className="eyebrow">A good place to begin</p><h2>Let’s make room<br />for <em>something special.</em></h2></div><Button to="/contact">Meet your event planner</Button></div></section>
      </main>
    </>
  );
}
