import { useMemo, useState } from 'react';
import PageHero from '../components/PageHero.jsx';
import PageMeta from '../components/PageMeta.jsx';
import WorkCard from '../components/WorkCard.jsx';
import { portfolioCategories, portfolioItems } from '../data/portfolio.js';

export default function Portfolio() {
  const [selected, setSelected] = useState('All occasions');
  const visibleItems = useMemo(() => selected === 'All occasions' ? portfolioItems : portfolioItems.filter((item) => item.category === selected), [selected]);
  return (
    <>
      <PageMeta title="Portfolio" description="A selection of weddings, private gatherings, destination occasions and corporate events imagined by VELORA EVENTS." />
      <main id="main-content">
        <PageHero className="page-hero--floral page-hero--portfolio" eyebrow="Selected occasions" title="Beautifully brought" emphasis="together." description="A few stories of people, places and the details that made each gathering their own." />
        <section className="section portfolio-section"><div className="container">
          <div className="filter-bar" role="group" aria-label="Filter portfolio by event type">{portfolioCategories.map((category) => <button key={category} className={selected === category ? 'filter-chip filter-chip--active' : 'filter-chip'} type="button" aria-pressed={selected === category} onClick={() => setSelected(category)}>{category}</button>)}</div>
          <div className="work-grid work-grid--portfolio" aria-live="polite">{visibleItems.map((item, index) => <WorkCard key={item.title} item={item} index={index} />)}</div>
        </div></section>
      </main>
    </>
  );
}
