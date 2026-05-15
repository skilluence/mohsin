import { motion } from 'framer-motion';
import { Mail, Phone, ExternalLink, MapPin, GitBranch, Link2 } from 'lucide-react';
import { personal } from '../data/portfolio';

const AMBER = '#E49B2E';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

const links = [
  { icon: Phone,     label: personal.phone,      sub: 'Phone',               href: `tel:${personal.phone}` },
  { icon: Link2,     label: 'LinkedIn',           sub: 'Professional Network', href: personal.linkedin },
  { icon: GitBranch, label: 'GitHub',             sub: 'Code & Projects',     href: 'https://github.com/mohsinkhanshaik' },
  { icon: MapPin,    label: personal.location,    sub: 'Location',            href: null },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 lg:py-40 px-6 z-10">
      <div className="max-w-5xl mx-auto">

        <motion.div {...fadeUp(0)} className="mb-16">
          <span className="section-label">// Let's Connect</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: '#FAFAFA' }}>
            Get In <span className="accent-text">Touch</span>
          </h2>
          <p className="mt-4 text-base max-w-xl" style={{ color: '#555558' }}>
            Open to roles in AI Infrastructure, Site Reliability, and Platform Engineering.
          </p>
        </motion.div>

        {/* Primary email — full width */}
        <motion.a
          {...fadeUp(0.1)}
          href={`mailto:${personal.email}`}
          className="glass glass-hover rounded-2xl overflow-hidden flex cursor-pointer mb-4"
        >
          <div className="h-px w-full absolute" />
          <div
            className="flex items-center justify-between w-full p-7"
            style={{ background: 'linear-gradient(135deg, rgba(228,155,46,0.07) 0%, transparent 60%)' }}
          >
            <div className="flex items-center gap-5">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: 'rgba(228,155,46,0.10)', border: '1px solid rgba(228,155,46,0.22)' }}
              >
                <Mail size={18} style={{ color: AMBER }} />
              </div>
              <div>
                <p
                  className="text-[9px] uppercase tracking-widest mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: '#555558' }}
                >
                  Primary Contact
                </p>
                <p className="text-lg font-bold" style={{ color: '#FAFAFA', letterSpacing: '-0.02em' }}>
                  {personal.email}
                </p>
              </div>
            </div>
            <span
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
              style={{ background: AMBER, color: '#09090B' }}
            >
              Send Email <ExternalLink size={10} />
            </span>
          </div>
        </motion.a>

        {/* Other links — 2 col grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {links.map(({ icon: Icon, label, sub, href }, i) => {
            const Tag = href ? 'a' : 'div';
            return (
              <motion.div key={label} {...fadeUp(0.15 + i * 0.07)}>
                <Tag
                  href={href || undefined}
                  target={href && !href.startsWith('tel') ? '_blank' : undefined}
                  rel={href && !href.startsWith('tel') ? 'noopener noreferrer' : undefined}
                  className={`glass rounded-2xl flex items-center gap-4 p-5 h-full ${href ? 'glass-hover cursor-pointer' : 'cursor-default'}`}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(228,155,46,0.08)', border: '1px solid rgba(228,155,46,0.18)' }}
                  >
                    <Icon size={15} style={{ color: AMBER }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[9px] uppercase tracking-wider mb-0.5"
                      style={{ fontFamily: "'JetBrains Mono', monospace", color: '#555558' }}
                    >
                      {sub}
                    </p>
                    <p className="text-sm font-medium truncate" style={{ color: '#A1A1AA' }}>{label}</p>
                  </div>
                  {href && <ExternalLink size={12} style={{ color: '#2D2D31', flexShrink: 0 }} />}
                </Tag>
              </motion.div>
            );
          })}
        </div>

        {/* Decorative line */}
        <motion.div
          {...fadeUp(0.55)}
          className="mt-16 h-px"
          style={{ background: 'linear-gradient(to right, transparent, rgba(228,155,46,0.3) 40%, rgba(228,155,46,0.3) 60%, transparent)' }}
        />
      </div>
    </section>
  );
}
