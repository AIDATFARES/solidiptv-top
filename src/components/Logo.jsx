'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Mark: white "S" on a flat brick-red tile with a pale blue bar (same drawing as public/brand/solidiptv-mark.svg). */
export function LogoMark({ size = 38 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="tt-logo__mark">
      <rect width="64" height="64" rx="6" fill="#c0392b" />
      <text x="32" y="43" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontSize="30" fontWeight="800" fill="#ffffff" letterSpacing="-1">S</text>
      <rect x="14" y="50" width="36" height="5" rx="1" fill="#c5d2da" />
    </svg>
  );
}

/** Solid IPTV logo, linking home (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="Solid IPTV, home" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">Solid</span>
        <span className="mi-logo__sub">IPTV</span>
      </span>
    </Link>
  );
}
