import { motion } from 'framer-motion';
import { Cpu, Shield, Cloud, Wrench } from 'lucide-react';

const AMBER       = '#E49B2E';
const AMBER_MUTED = '#C07A18';
const AMBER_DIM   = 'rgba(228, 155, 46, 0.09)';
const AMBER_BORDER = 'rgba(228, 155, 46, 0.20)';
const AMBER_GLOW   = 'rgba(228, 155, 46, 0.14)';

const pillars = [
  { icon: Cpu,    title: 'AI / ML Infrastructure',       desc: 'GenAI workloads, model serving pipelines, and GPU-optimized Kubernetes clusters.' },
  { icon: Shield, title: 'Reliability Engineering',       desc: 'SLA/SLO management, error budgets, and high-availability system design.' },
  { icon: Cloud,  title: 'Cloud Native & Orchestration',  desc: 'Deep expertise in the AWS ecosystem and full Kubernetes (EKS) lifecycle management.' },
  { icon: Wrench, title: 'Platform Automation',           desc: 'Self-service platforms powered by Terraform IaC and Python-based automation.' },
];

const matrix = [
  {
    category: 'Cloud & Orchestration',
    skills: ['AWS (EC2, S3, EKS, Lambda, IAM, VPC)', 'Kubernetes (EKS)', 'Docker', 'Helm', 'Route53', 'Load Balancing', 'Service Mesh (Istio)'],
  },
  {
    category: 'Automation & CI/CD',
    skills: ['Terraform', 'CloudFormation', 'GitHub Actions', 'Jenkins', 'GitLab CI/CD', 'Python (Advanced)', 'Bash', 'SQL'],
  },
  {
    category: 'Observability & SRE',
    skills: ['Prometheus', 'Grafana', 'CloudWatch', 'ELK Stack', 'OpenTelemetry', 'Incident RCA', 'Disaster Recovery', 'Capacity Planning'],
  },
  {
    category: 'Data & AI Operations',
    skills: ['PostgreSQL', 'DynamoDB', 'Redis', 'MongoDB', 'Model Deployment Pipelines', 'Feature Stores', 'GenAI Optimization'],
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.65, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 lg:py-40 px-6 z-10">
      <div className="max-w-6xl mx-auto">

        <motion.div {...fadeUp(0)} className="mb-16">
          <span className="section-label">// Technical Arsenal</span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight" style={{ color: '#FAFAFA' }}>
            Skills &amp; <span className="accent-text">Expertise</span>
          </h2>
          <p className="mt-4 text-base max-w-xl" style={{ color: '#555558' }}>
            A curated stack built for fault-tolerant, AI-native platforms at enterprise scale.
          </p>
        </motion.div>

        {/* Pillar cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {pillars.map((p, i) => {
            const Icon = p.icon;
            const accent = i % 2 === 0 ? AMBER : AMBER_MUTED;
            return (
              <motion.div
                key={p.title}
                {...fadeUp(i * 0.08)}
                className="glass glass-hover rounded-2xl p-6 cursor-default flex flex-col"
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                  style={{
                    background: AMBER_DIM,
                    border: `1px solid ${AMBER_BORDER}`,
                    boxShadow: `0 0 18px ${AMBER_GLOW}`,
                  }}
                >
                  <Icon size={17} style={{ color: accent }} />
                </div>
                <h3 className="text-sm font-semibold mb-2 leading-snug" style={{ color: '#FAFAFA' }}>
                  {p.title}
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: '#555558' }}>{p.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Skill matrix */}
        <div className="grid sm:grid-cols-2 gap-4">
          {matrix.map((group, i) => (
            <motion.div
              key={group.category}
              {...fadeUp(0.1 + i * 0.08)}
              className="glass glass-hover rounded-2xl p-7 cursor-default"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-1 h-4 rounded-full" style={{ background: i % 2 === 0 ? AMBER : AMBER_MUTED }} />
                <h3
                  className="text-[10px] tracking-widest uppercase"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: i % 2 === 0 ? AMBER : AMBER_MUTED }}
                >
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full cursor-default transition-colors duration-200"
                    style={{
                      color: '#A1A1AA',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.07)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.color = '#FAFAFA';
                      e.currentTarget.style.borderColor = 'rgba(228,155,46,0.25)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.color = '#A1A1AA';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
