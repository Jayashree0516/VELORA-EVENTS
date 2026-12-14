import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { apiRequest } from '../api.js';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { services } from '../data/services.js';

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function ServiceEnquiry() {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const submitLock = useRef(false);

  if (!service) {
    return <main className="container not-found"><h1>That service is not on our list.</h1><Link to="/services">Explore our services</Link></main>;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || submitLock.current) return;

    submitLock.current = true;
    setSubmitting(true);
    setError('');
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await apiRequest('/api/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          eventType: service.title,
          serviceSlug: service.slug,
          date: data.date,
          location: data.location,
          message: data.message,
        }),
      });
      form.reset();
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      submitLock.current = false;
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageMeta title={`Enquire about ${service.title}`} description={`Share your plans for ${service.title} with VELORA EVENTS.`} />
      <main id="main-content">
        <PageHero
          className="page-hero--floral page-hero--contact"
          eyebrow={`An enquiry for ${service.title}`}
          title="Tell us what"
          emphasis="you have in mind."
          description="Share a few details and our team will be in touch to understand the occasion and the support you need."
        />
        <section className="section booking-section">
          <div className="container booking-layout">
            <div className="booking-intro">
              <p className="eyebrow">A thoughtful first step</p>
              <h2>Every plan begins<br />with <em>a conversation.</em></h2>
              <p>Your service category is already selected. Add the details you know so we can follow up about the right next steps.</p>
              <div className="booking-note"><span aria-hidden="true">✦</span><p>Your information is used only to follow up about this event enquiry.</p></div>
            </div>
            {submitted ? (
              <section className="booking-confirmation" role="status" aria-live="polite">
                <p className="eyebrow">Enquiry received</p>
                <h2>LET’S BEGIN<br /><em>{service.title}</em></h2>
                <p>Thank you for reaching out. Your enquiry has been received and our team will contact you soon.</p>
                <Link className="text-link" to={`/services/${service.slug}`}>Return to {service.title}</Link>
              </section>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <h2>Tell us about your event</h2>
                <p className="booking-form__required">Fields marked * are required.</p>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="booking-fields">
                  <label>Full Name *<input name="name" autoComplete="name" required minLength="2" maxLength="120" placeholder="Your full name" /></label>
                  <label>Email Address *<input name="email" type="email" autoComplete="email" required maxLength="190" placeholder="you@example.com" /></label>
                  <label>Phone Number *<input name="phone" type="tel" autoComplete="tel" required maxLength="30" pattern="[0-9+ ]{7,30}" title="Use 7 to 30 digits, spaces, or a leading plus sign" placeholder="+91 98765 43210" /></label>
                  <label>Service Category *<input value={service.title} readOnly /></label>
                  <label>Preferred Event Date<input name="date" type="date" min={getToday()} /></label>
                  <label>Event Location<input name="location" autoComplete="address-level2" maxLength="255" placeholder="City, venue or destination" /></label>
                  <label className="booking-fields__full">Message *<textarea name="message" rows="5" minLength="10" maxLength="5000" required placeholder="Tell us about the occasion and what you are looking for." /></label>
                </div>
                <button className="button button--primary booking-submit" type="submit" disabled={submitting}>
                  {submitting ? 'Submitting enquiry...' : 'Send your enquiry'} <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
