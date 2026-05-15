import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { education } from '../data/portfolio';

const AMBER       = '#E49B2E';
const AMBER_MUTED = '#C07A18';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Education() {
  return (
    <section id="education" className="relative py-28 lg:py-40 px-6 z-10">
      <div className="max-w-5xl mx-auto">

        <motion.div {...fadeUp(0)} className="mb-16">
          <span className="section-label">// Academic Background</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: '#FAFAFA' }}>
            Education
          </h2>
        </motion.div>

        <div className="space-y-5">
          {education.map((edu, i) => {
            const bar = i % 2 === 0 ? AMBER : AMBER_MUTED;
            const iconColor = bar;
            const iconBg = i % 2 === 0 ? 'rgba(228,155,46,0.09)' : 'rgba(192,122,24,0.09)';
            const iconBorder = i % 2 === 0 ? 'rgba(228,155,46,0.22)' : 'rgba(192,122,24,0.20)';

            return (
              <motion.div
                key={edu.school}
                {...fadeUp(i * 0.15)}
                className="glass glass-hover rounded-2xl overflow-hidden cursor-default"
              >
                <div className="h-px" style={{ background: `linear-gradient(to right, ${bar}, transparent 65%)` }} />

                <div className="p-7 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                  <div className="flex items-start gap-5">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: iconBg, border: `1px solid ${iconBorder}` }}
                    >
                      <GraduationCap size={17} style={{ color: iconColor }} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold" style={{ color: '#FAFAFA', letterSpacing: '-0.02em' }}>
                        {edu.degree}
                      </h3>
                      <p className="text-sm mt-1" style={{ color: '#A1A1AA' }}>{edu.school}</p>
                    </div>
                  </div>
                  <div className="shrink-0 md:text-right ml-16 md:ml-0 space-y-1.5">
                    <p className="flex md:justify-end items-center gap-1.5 text-sm" style={{ fontFamily: "'JetBrains Mono', monospace", color: '#A1A1AA' }}>
                      <Calendar size={10} style={{ color: 'rgba(228,155,46,0.45)' }} />
                      {edu.period}
                    </p>
                    <p className="flex md:justify-end items-center gap-1.5 text-xs" style={{ color: '#555558' }}>
                      <MapPin size={10} /> {edu.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
