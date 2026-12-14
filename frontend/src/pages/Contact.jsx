import { useSearchParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm.jsx';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { services } from '../data/services.js';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const service = services.find((item) => item.slug === searchParams.get('service'));

  return (
    <>
      <PageMeta title="Contact" description="Tell VELORA EVENTS what you are celebrating and begin planning an occasion that feels entirely your own." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--contact" eyebrow="Begin a conversation" title="Let’s make room for" emphasis="something memorable." description="Tell us what you’re celebrating, where and when. We’ll be in touch to learn more about the occasion you have in mind." />
        <section className="section contact-page"><div className="container contact-layout">
          <div className="contact-intro"><SectionHeading eyebrow="Your event, your way" title={<>Tell us a little<br />about <em>the occasion.</em></>} /><p>The more you can share, the more thoughtfully we can begin. A few early details are all we need for a first conversation.</p><div className="contact-note"><span aria-hidden="true">✦</span><p>Have a date or destination in mind? Include it in your note and we’ll take it from there.</p></div></div>
          <ContactForm key={service?.slug || 'general'} serviceCategory={service?.title || ''} serviceSlug={service?.slug || ''} />
        </div></section>
      </main>
    </>
  );
}
