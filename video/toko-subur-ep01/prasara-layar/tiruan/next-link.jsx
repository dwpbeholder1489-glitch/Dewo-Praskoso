// Tiruan next/link: <a> biasa, navigasi dicegah (layar diam untuk video).
import React from 'react';
const Link = React.forwardRef(function Link({ href, children, prefetch, replace, scroll, shallow, legacyBehavior, passHref, onClick, ...rest }, ref) {
  const h = typeof href === 'string' ? href : (href?.pathname || '#');
  return <a ref={ref} href={h} onClick={(e) => { e.preventDefault(); onClick?.(e); }} {...rest}>{children}</a>;
});
export default Link;
