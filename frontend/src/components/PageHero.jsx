export default function PageHero({ eyebrow, title, emphasis, description, image, imageAlt = '', className = '', children }) {
  return (
    <section className={`page-hero ${className} ${image ? 'page-hero--image' : ''}`.trim()}>
      {image && <img className="page-hero__image" src={image} alt={imageAlt} loading="eager" />}
      <div className="container page-hero__content">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}{emphasis && <> <em>{emphasis}</em></>}</h1>
        {description && <p className="page-hero__description">{description}</p>}
        {children}
      </div>
    </section>
  );
}
