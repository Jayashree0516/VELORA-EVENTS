import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import { apiRequest } from '../api.js';
import { services } from '../data/services.js';

const eventTypes = [
  'Wedding',
  'Engagement',
  'Birthday',
  'Anniversary',
  'Corporate Event',
  'Private Celebration',
  'Other',
];

const budgetRanges = [
  'Under ₹2,00,000',
  '₹2,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  '₹10,00,000 – ₹25,00,000',
  '₹25,00,000+',
  'Not sure yet',
];

function getToday() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60_000).toISOString().slice(0, 10);
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get('service');
  const service = services.find((item) => item.slug === serviceSlug);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [packages, setPackages] = useState([]);
  const [packagesError, setPackagesError] = useState('');
  const [packagesLoading, setPackagesLoading] = useState(true);
  const submitLock = useRef(false);

  useEffect(() => {
    let active = true;
    apiRequest('/api/packages')
      .then((data) => {
        if (active) setPackages(data.packages);
      })
      .catch((requestError) => {
        if (active) setPackagesError(`Package options could not be loaded: ${requestError.message} You can still request a custom package.`);
      })
      .finally(() => {
        if (active) setPackagesLoading(false);
      });
    return () => { active = false; };
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (submitLock.current) return;

    submitLock.current = true;
    setSubmitting(true);
    setError('');
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      await apiRequest('/api/bookings', {
        method: 'POST',
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          phone: data.phone,
          eventType: service?.title || data.eventType,
          serviceSlug: service?.slug,
          date: data.date,
          location: data.location,
          guestCount: data.guestCount,
          budget: data.budget,
          message: data.message,
          packageId: data.packageId === 'custom' ? null : Number(data.packageId),
          packageChoice: data.packageId === 'custom' ? 'custom' : undefined,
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
      <PageMeta
        title="Plan Your Event"
        description="Share your celebration details with VELORA EVENTS and begin planning a beautifully orchestrated event."
      />
      <main id="main-content">
        <PageHero
          className="page-hero--floral page-hero--booking"
          eyebrow="Your celebration begins here"
          title="Let's plan something"
          emphasis="beautiful."
          description="Tell us about your celebration. Share your vision, and let VELORA EVENTS bring every detail to life."
        />
        <section className="section booking-section">
          <div className="container booking-layout">
            <div className="booking-intro">
              <p className="eyebrow">A thoughtful first step</p>
              <h2>Every great occasion<br />starts with <em>your story.</em></h2>
              <p>Share a few details about what you’re imagining. Our team will be in touch to learn more and talk through what comes next.</p>
              <div className="booking-note"><span aria-hidden="true">✦</span><p>Your information is used only to follow up about your event request.</p></div>
            </div>
            {submitted ? (
              <section className="booking-confirmation" role="status" aria-live="polite">
                <p className="eyebrow">Booking request received</p>
                <h2>YOUR CELEBRATION<br /><em>STARTS HERE</em></h2>
                <p>Thank you for choosing VELORA EVENTS. Your booking request has been received. Our team will contact you soon to discuss your celebration.</p>
              </section>
            ) : (
              <form className="booking-form" onSubmit={handleSubmit}>
                <h2>Tell us about your event</h2>
                <p className="booking-form__required">Fields marked * are required.</p>
                {error && <p className="form-error" role="alert">{error}</p>}
                <div className="booking-fields">
                  <label>Full Name *<input name="name" autoComplete="name" required minLength="2" maxLength="120" placeholder="Your full name" /></label>
                  <label>Email Address *<input name="email" type="email" autoComplete="email" required maxLength="190" placeholder="you@example.com" /></label>
                  <label>Phone Number *<input name="phone" type="tel" autoComplete="tel" required maxLength="30" onInput={(event) => event.currentTarget.setCustomValidity(event.currentTarget.value.replace(/\D/g, '').length < 7 ? 'Enter a phone number with at least 7 digits.' : '')} placeholder="+91 98765 43210" /></label>
                  {service ? (
                    <label>Service Category *<input name="eventType" value={service.title} readOnly /></label>
                  ) : (
                    <label>Event Type *<select name="eventType" required defaultValue=""><option value="" disabled>Select an event type</option>{eventTypes.map((type) => <option key={type}>{type}</option>)}{services.map((item) => <option key={item.slug}>{item.title}</option>)}</select></label>
                  )}
                  <label>Event Date *<input name="date" type="date" min={getToday()} required /></label>
                  <label>Event Location *<input name="location" autoComplete="address-level2" required maxLength="255" placeholder="City, venue or destination" /></label>
                  <label>Number of Guests *<input name="guestCount" type="number" min="1" max="100000" step="1" required placeholder="e.g. 120" /></label>
                  <label>Estimated Budget *<select name="budget" required defaultValue=""><option value="" disabled>Select a budget range</option>{budgetRanges.map((range) => <option key={range}>{range}</option>)}</select></label>
                  <label>Package *<select name="packageId" required defaultValue=""><option value="" disabled>{packagesLoading ? 'Loading packages...' : 'Select a package'}</option>{packages.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}<option value="custom">Custom / discuss options</option></select></label>
                  <label className="booking-fields__full">Additional Requirements / Special Requests<textarea name="message" rows="5" maxLength="5000" placeholder="Tell us about your ideas, preferences or anything else we should know." /></label>
                </div>
                {packagesError && <p className="form-error" role="alert">{packagesError}</p>}
                <button className="button button--primary booking-submit" type="submit" disabled={submitting}>
                  {submitting ? 'Submitting request...' : 'Submit booking request'} <span aria-hidden="true">↗</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </>
  );
}
