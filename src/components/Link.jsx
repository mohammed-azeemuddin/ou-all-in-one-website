import { forwardRef } from 'react';
import { Link as RouterLink, NavLink as RouterNavLink } from 'react-router-dom';

// Every page lives at its slash address (/papers/pharmacy/), and the address without the slash is a
// 301 to it. Google runs our JavaScript, so links drawn by React must carry the slash too, or it keeps
// finding the redirect addresses and reports them under "Page with redirect" in Search Console.
// App-only addresses (the PDF viewer, folders, search, admin) and files are left as they are.
export function withSlash(to) {
  if (typeof to !== 'string' || !to.startsWith('/')) return to;
  const [, path, rest] = to.match(/^([^?#]*)(.*)$/);
  if (path === '/' || path.endsWith('/') || /\.[a-z0-9]+$/i.test(path) || /^\/(view|folder|search|admin)(\/|$)/.test(path)) return to;
  return `${path}/${rest}`;
}

export const Link = forwardRef(function Link({ to, ...props }, ref) {
  return <RouterLink ref={ref} to={withSlash(to)} {...props} />;
});

export const NavLink = forwardRef(function NavLink({ to, ...props }, ref) {
  return <RouterNavLink ref={ref} to={withSlash(to)} {...props} />;
});
