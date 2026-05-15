import { motion } from 'framer-motion';
import { MapPin, TrendingUp, Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

const cardStyles = [
  {
    bar: '#E49B2E',
    iconColor: '#E49B2E',
    iconBg: 'rgba(228, 155, 46, 0.10)',
    iconBorder: 'rgba(228, 155, 46, 0.22)',
    badgeColor: '#E49B2E',
    badgeBg: 'rgba(228, 155, 46, 0.09)',
    badgeBorder: 'rgba(228, 155, 46, 0.22)',
    bulletColor: 'rgba(228, 155, 46, 0.45)',
  },
  {
    bar: '#C07A18',
    iconColor: '#C07A18',
    iconBg: 'rgba(192, 122, 24, 0.10)',
    iconBorder: 'rgba(192, 122, 24, 0.22)',
    badgeColor: '#C07A18',
    badgeBg: 'rgba(192, 122, 24, 0.08)',
    badgeBorder: 'rgba(192, 122, 24, 0.20)',
    bulletColor: 'rgba(192, 122, 24, 0.45)',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 lg:py-40 px-6 z-10">
      <div className="max-w-5xl mx-auto">

        <motion.div {...fadeUp(0)} className="mb-16">
          <span className="section-label">// Career Timeline</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: '#FAFAFA' }}>
            Professional{' '}
            <span className="accent-text">Experience</span>
          </h2>
          <p className="mt-4 text-base max-w-xl" style={{ color: '#555558' }}>
            Building resilient infrastructure at the intersection of AI and reliability engineering.
          </p>
        </motion.div>

        <div className="space-y-5">
          {experience.map((job, i) => {
            const c = cardStyles[i % cardStyles.length];
            return (
              <motion.div
                key={job.company}
                {...fadeUp(i * 0.12)}
                className="glass glass-hover rounded-2xl overflow-hidden cursor-default"
              >
                {/* Amber top bar */}
                <div className="h-px" style={{ background: `linear-gradient(to right, ${c.bar}, transparent 70%)` }} />

                <div className="p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: c.iconBg, border: `1px solid ${c.iconBorder}` }}
                      >
                        <Briefcase size={15} style={{ color: c.iconColor }} />
                      </div>
                      <div>
                        <span
                          className="inline-block font-mono text-[10px] tracking-widest uppercase px-3 py-1 rounded-full mb-2"
                          style={{ color: c.badgeColor, background: c.badgeBg, border: `1px solid ${c.badgeBorder}`, fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          {job.company}
                        </span>
                        <h3 className="text-xl font-bold leading-snug" style={{ color: '#FAFAFA', letterSpacing: '-0.025em' }}>
                          {job.role}
                        </h3>
                      </div>
                    </div>
                    <div className="shrink-0 sm:text-right ml-14 sm:ml-0">
                      <p className="text-sm font-medium" style={{ fontFamily: "'JetBrains Mono', monospace", color: '#A1A1AA' }}>
                        {job.period}
                      </p>
                      <p className="flex sm:justify-end items-center gap-1 mt-1.5 text-xs" style={{ color: '#555558' }}>
                        <MapPin size={10} /> {job.location}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 ml-14">
                    {job.highlights.map((item, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: '#A1A1AA' }}>
                        <TrendingUp size={13} className="shrink-0 mt-0.5" style={{ color: c.bulletColor }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
