import { useState } from 'react';
import { apiRequest } from '../api.js';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    setSubmitting(true);
    setSubmitted(false);
    setError('');
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const message = [
        data.message,
        data.date && `Preferred event date: ${data.date}`,
        data.location && `Event location: ${data.location}`,
      ].filter(Boolean).join('\n\n');

      await apiRequest('/api/contact', { method: 'POST', body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
        subject: data.eventType,
        message,
      }) });
      setSubmitted(true);
      form.reset();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      {submitted && <p className="form-success" role="status">Thank you for reaching out. Your message has been received.</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-grid">
        <label>Your name<input name="name" autoComplete="name" required minLength="2" maxLength="120" placeholder="How should we address you?" /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" required maxLength="190" placeholder="you@example.com" /></label>
        <label>Phone number<input name="phone" type="tel" autoComplete="tel" required maxLength="30" pattern="[0-9+ ]{7,30}" title="Use 7 to 30 digits, spaces, or a leading plus sign" placeholder="+91 98765 43210" /></label>
        <label>What are you planning?<select name="eventType" required defaultValue=""><option value="" disabled>Select an occasion</option><option>Wedding celebration</option><option>Corporate event</option><option>Private celebration</option><option>Destination event</option><option>Something else</option></select></label>
        <label>Preferred date<input name="date" type="date" /></label>
        <label>Event location<input name="location" autoComplete="address-level2" placeholder="City or destination" /></label>
        <label className="form-full">A little about your event<textarea name="message" rows="5" minLength="10" maxLength="5000" required placeholder="The occasion, the feeling, the details you already know..." /></label>
      </div>
      <button className="button button--primary" type="submit" disabled={submitting}>{submitting ? 'Sending...' : 'Send your inquiry'} <span aria-hidden="true">↗</span></button>
    </form>
  );
}
