import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const RESUME = '/MohsinKhanShaik_AiInfrastructure_V1.pdf';

const links = [
  { label: 'Home',       href: '#home' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
          background: scrolled ? 'rgba(9,9,11,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(16px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">

          {/* Logo — left */}
          <a
            href="#home"
            className="text-xs tracking-[0.3em] uppercase font-medium transition-colors duration-200"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: '#E49B2E' }}
          >
            MKS
          </a>

          {/* Desktop nav links — center */}
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm tracking-wide transition-colors duration-200 font-medium"
                style={{ color: '#555558' }}
                onMouseEnter={e => e.currentTarget.style.color = '#FAFAFA'}
                onMouseLeave={e => e.currentTarget.style.color = '#555558'}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA — right */}
          <a
            href={RESUME}
            download
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide transition-all duration-200"
            style={{ color: '#E49B2E' }}
            onMouseEnter={e => e.currentTarget.style.color = '#F5C060'}
            onMouseLeave={e => e.currentTarget.style.color = '#E49B2E'}
          >
            <Download size={11} strokeWidth={2} />
            Hire Me
          </a>

          {/* Mobile hamburger — right */}
          <button
            className="md:hidden flex items-center justify-center w-8 h-8 transition-colors duration-200"
            style={{ color: '#A1A1AA' }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            onMouseEnter={e => e.currentTarget.style.color = '#FAFAFA'}
            onMouseLeave={e => e.currentTarget.style.color = '#A1A1AA'}
          >
            {open ? <X size={17} strokeWidth={1.5} /> : <Menu size={17} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile menu — full-screen overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col transition-all duration-300"
        style={{
          background: 'rgba(9,9,11,0.97)',
          backdropFilter: 'blur(20px)',
          opacity: open ? 1 : 0,
          pointerEvents: open ? 'auto' : 'none',
          transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        {/* Spacer for header height */}
        <div className="h-14" />

        <nav className="flex flex-col justify-center flex-1 px-8 gap-1">
          {links.map((l, i) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-4 text-3xl font-extrabold tracking-tight transition-colors duration-200 border-b"
              style={{
                color: '#2D2D31',
                borderColor: 'rgba(255,255,255,0.04)',
                letterSpacing: '-0.03em',
                transitionDelay: open ? `${i * 40}ms` : '0ms',
              }}
              onMouseEnter={e => e.currentTarget.style.color = '#FAFAFA'}
              onMouseLeave={e => e.currentTarget.style.color = '#2D2D31'}
            >
              {l.label}
            </a>
          ))}

          <a
            href={RESUME}
            download
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex items-center gap-2 text-base font-semibold"
            style={{ color: '#E49B2E' }}
          >
            <Download size={16} strokeWidth={2} />
            Hire Me
          </a>
        </nav>

        <div className="px-8 pb-10">
          <p
            className="text-xs"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: '#2D2D31', letterSpacing: '0.15em' }}
          >
            mohsinkhanshaik2@gmail.com
          </p>
        </div>
      </div>
    </>
  );
}
