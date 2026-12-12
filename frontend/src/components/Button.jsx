import { Link } from 'react-router-dom';

export default function Button({ children, to, href, onClick, variant = 'primary', type = 'button', className = '' }) {
  const classes = `button button--${variant} ${className}`.trim();
  const content = <>{children}<span aria-hidden="true">↗</span></>;
  if (to) return <Link className={classes} to={to} onClick={onClick}>{content}</Link>;
  if (href) return <a className={classes} href={href}>{content}</a>;
  return <button className={classes} type={type} onClick={onClick}>{content}</button>;
}
