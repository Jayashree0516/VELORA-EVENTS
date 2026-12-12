export default function WorkCard({ item, index = 0 }) {
  return (
    <article className={`work-card work-card--${index % 2 ? 'offset' : 'standard'}`}>
      <div className="work-card__image"><img src={item.image} alt={item.alt} loading="lazy" decoding="async" /><span className="work-card__category">{item.category}</span><span className="work-card__index">0{index + 1}</span></div>
      <div className="work-card__caption"><div><p>{item.detail}</p><h3>{item.title}</h3></div><span className="work-card__arrow" aria-hidden="true">↗</span></div>
    </article>
  );
}
