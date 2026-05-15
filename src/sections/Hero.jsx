import { motion } from 'framer-motion';
import { MapPin, Mail, ArrowDown } from 'lucide-react';
import { personal, stats } from '../data/portfolio';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-20 overflow-hidden"
    >
      {/* Fine dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-5xl mx-auto w-full z-10">

        {/* Status badge */}
        <motion.div {...fadeUp(0)} className="mb-8">
          <span className="amber-badge">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ background: '#E49B2E' }}
            />
            Open to new opportunities
          </span>
        </motion.div>

        {/* Name — only "Khan" gets the gradient */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-6xl md:text-8xl lg:text-[7.5rem] font-extrabold leading-[0.88] tracking-[-0.04em] mb-7"
        >
          <span style={{ color: '#FAFAFA' }}>Mohsin</span>{' '}
          <span className="gradient-text">Khan</span>{' '}
          <span style={{ color: '#2D2D31' }}>Shaik</span>
        </motion.h1>

        {/* Role + meta */}
        <motion.div
          {...fadeUp(0.2)}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-5"
        >
          <p
            className="text-base md:text-lg font-semibold tracking-tight"
            style={{ color: '#FAFAFA' }}
          >
            {personal.title}
          </p>
          <span className="hidden md:block w-px h-4" style={{ background: '#2D2D31' }} />
          <span className="flex items-center gap-1.5 text-sm" style={{ color: '#555558' }}>
            <MapPin size={12} style={{ color: '#E49B2E' }} />
            {personal.location}
          </span>
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-1.5 text-sm transition-colors duration-200"
            style={{ color: '#555558' }}
            onMouseEnter={e => e.currentTarget.style.color = '#A1A1AA'}
            onMouseLeave={e => e.currentTarget.style.color = '#555558'}
          >
            <Mail size={12} style={{ color: '#E49B2E' }} />
            {personal.email}
          </a>
        </motion.div>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.28)}
          className="text-base md:text-lg max-w-2xl leading-relaxed mb-12"
          style={{ color: '#555558', fontWeight: 400 }}
        >
          {personal.tagline}
        </motion.p>

        {/* Stats */}
        <motion.div
          {...fadeUp(0.36)}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass glass-hover rounded-2xl px-5 py-5 text-center cursor-default"
            >
              <p
                className="text-2xl md:text-3xl font-extrabold mb-1"
                style={{ color: '#E49B2E', letterSpacing: '-0.03em' }}
              >
                {s.value}
              </p>
              <p
                className="text-[10px] uppercase tracking-widest leading-tight"
                style={{ fontFamily: "'JetBrains Mono', monospace", color: '#555558' }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div {...fadeUp(0.44)} className="flex flex-wrap gap-3">
          <a
            href="#experience"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-bold transition-all duration-280"
            style={{
              background: '#E49B2E',
              color: '#09090B',
              transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#F5C060'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#E49B2E'; }}
          >
            View Experience
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-sm font-semibold transition-all duration-280"
            style={{
              border: '1px solid rgba(255,255,255,0.10)',
              color: '#A1A1AA',
              transitionTimingFunction: 'cubic-bezier(0.4,0,0.2,1)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(228,155,46,0.30)';
              e.currentTarget.style.color = '#FAFAFA';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.10)';
              e.currentTarget.style.color = '#A1A1AA';
            }}
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#experience"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-colors duration-200"
        style={{ color: '#2D2D31' }}
        aria-label="Scroll down"
        onMouseEnter={e => e.currentTarget.style.color = '#555558'}
        onMouseLeave={e => e.currentTarget.style.color = '#2D2D31'}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.6rem',
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>
        <ArrowDown size={11} className="animate-bounce" />
      </motion.a>
    </section>
  );
}
