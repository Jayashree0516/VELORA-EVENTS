import { Link } from 'react-router-dom';

export default function ServiceCard({ service, index = 0 }) {
  return (
    <article className="service-card">
      <Link to={`/services/${service.slug}`} className="service-card__image-link">
        <img src={service.image} alt={service.alt} loading="lazy" decoding="async" />
        <span className="service-card__number" aria-hidden="true">0{index + 1}</span>
        <span className="service-card__arrow" aria-hidden="true">↗</span>
      </Link>
      <div className="service-card__body"><h3><Link to={`/services/${service.slug}`}>{service.title}</Link></h3><p>{service.short}</p><Link className="text-link" to={`/services/${service.slug}`}>Discover the service <span aria-hidden="true">→</span></Link></div>
    </article>
  );
}
