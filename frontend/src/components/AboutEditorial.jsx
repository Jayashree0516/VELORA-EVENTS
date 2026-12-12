import Button from './Button.jsx';
import Reveal from './Reveal.jsx';
import { galleryImages } from '../data/gallery.js';

const principles = [
  { title: 'Creativity', description: 'Unique concepts for every occasion.' },
  { title: 'Elegance', description: 'Beautiful details and thoughtful styling.' },
  { title: 'Perfection', description: 'A seamless event experience from beginning to end.' },
];

export default function AboutEditorial({ id, headingLevel = 2 }) {
  const image = galleryImages[0];
  const Heading = headingLevel === 1 ? 'h1' : 'h2';

  return (
    <section className="section introduction about-editorial" id={id}>
      <Reveal className="container introduction__grid">
        <div className="introduction__visual">
          <div className="introduction__photo">
            <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
          </div>
          <span className="image-caption">A feeling, beautifully remembered</span>
          <span className="introduction__seal" aria-hidden="true">É</span>
          <span className="introduction__line" aria-hidden="true"></span>
        </div>
        <div className="introduction__copy">
          <p className="eyebrow"><span className="eyebrow-rule"></span> THE ART OF CELEBRATION</p>
          <Heading>Every Detail.<br />Every Emotion.<br /><em>Every Moment.</em></Heading>
          <p className="introduction__description">Some moments deserve more than a celebration. They deserve to become unforgettable memories. From intimate gatherings to grand celebrations, discover thoughtfully imagined event experiences where creativity meets elegance and every detail tells a story.</p>
          <div className="brand-principles">
            {principles.map((principle, index) => (
              <article className="brand-principle" key={principle.title}>
                <span>0{index + 1}</span>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </article>
            ))}
          </div>
          <Button to="/services" variant="outline-light" className="about-editorial__button">Explore Our Experiences</Button>
        </div>
      </Reveal>
    </section>
  );
}
