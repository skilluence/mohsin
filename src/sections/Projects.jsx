import { motion } from 'framer-motion';
import { Zap, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';

const AMBER       = '#E49B2E';
const AMBER_MUTED = '#C07A18';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 lg:py-40 px-6 z-10">
      <div className="max-w-6xl mx-auto">

        <motion.div {...fadeUp(0)} className="mb-16">
          <span className="section-label">// Selected Work</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: '#FAFAFA' }}>
            Featured <span className="accent-text">Projects</span>
          </h2>
          <p className="mt-4 text-base max-w-xl" style={{ color: '#555558' }}>
            Production-grade platforms built for scale, observability, and AI workloads.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj, i) => {
            const bar = i % 2 === 0 ? AMBER : AMBER_MUTED;
            const stackColor = i % 2 === 0
              ? { color: '#E49B2E', bg: 'rgba(228,155,46,0.08)', border: 'rgba(228,155,46,0.20)' }
              : { color: '#C07A18', bg: 'rgba(192,122,24,0.08)', border: 'rgba(192,122,24,0.20)' };

            return (
              <motion.div
                key={proj.title}
                {...fadeUp(i * 0.15)}
                className="glass glass-hover rounded-2xl overflow-hidden flex flex-col cursor-default"
              >
                <div className="h-px" style={{ background: `linear-gradient(to right, ${bar}, transparent 75%)` }} />

                <div className="p-8 flex flex-col flex-1">
                  <div className="flex items-center justify-between mb-5">
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-full"
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        letterSpacing: '0.08em',
                        color: bar,
                        background: stackColor.bg,
                        border: `1px solid ${stackColor.border}`,
                      }}
                    >
                      <Zap size={9} />
                      Project {String(i + 1).padStart(2, '0')}
                    </span>
                    <ArrowUpRight size={14} style={{ color: '#2D2D31' }} />
                  </div>

                  <h3 className="text-lg font-bold leading-snug mb-4" style={{ color: '#FAFAFA', letterSpacing: '-0.02em' }}>
                    {proj.title}
                  </h3>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-2.5 py-1 rounded-md"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          color: stackColor.color,
                          background: stackColor.bg,
                          border: `1px solid ${stackColor.border}`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Bullets */}
                  <ul className="space-y-3 flex-1">
                    {proj.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: '#A1A1AA' }}>
                        <span className="shrink-0 mt-0.5 leading-none" style={{ color: `${bar}70`, fontSize: '1rem' }}>›</span>
                        <span>{b}</span>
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
