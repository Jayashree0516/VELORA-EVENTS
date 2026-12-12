import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="container not-found"><p className="eyebrow">A little detour</p><h1>This page is not on the guest list.</h1><p>Let’s take you back to the beginning.</p><Link className="button button--primary" to="/">Return home <span aria-hidden="true">↗</span></Link></main>;
}
