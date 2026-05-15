export const personal = {
  name: 'Mohsin Khan Shaik',
  title: 'AI Infrastructure & Site Reliability Engineer',
  tagline: 'Building fault-tolerant, cloud-native platforms that power mission-critical AI workloads at scale.',
  location: 'Michigan, USA',
  email: 'mohsinkhanshaik2@gmail.com',
  phone: '+1 (248) 866-0447',
  linkedin: 'https://www.linkedin.com/in/mohsin-khan-shaik-972817213',
};

export const skills = [
  {
    category: 'Programming & Scripting',
    items: ['Python', 'Bash', 'SQL', 'Shell Scripting', 'YAML', 'JSON', 'REST APIs', 'Git'],
  },
  {
    category: 'Cloud & Infrastructure',
    items: ['AWS (EC2, S3, EKS, ECS, Lambda, IAM, VPC)', 'Kubernetes', 'Docker', 'Terraform', 'CloudFormation', 'Serverless Architecture', 'IaC'],
  },
  {
    category: 'CI/CD & DevOps',
    items: ['Jenkins', 'GitHub Actions', 'GitLab CI/CD', 'Bitbucket Pipelines', 'Release Engineering'],
  },
  {
    category: 'Observability & Monitoring',
    items: ['Prometheus', 'Grafana', 'Kibana', 'AWS CloudWatch', 'ELK Stack', 'OpenTelemetry', 'Logging & Alerting'],
  },
  {
    category: 'Databases & Systems',
    items: ['PostgreSQL', 'MySQL', 'DynamoDB', 'Redis', 'MongoDB', 'Linux Administration', 'Performance Tuning'],
  },
  {
    category: 'SRE & Platform Engineering',
    items: ['SLA/SLO Monitoring', 'Incident Management', 'Root Cause Analysis', 'High Availability', 'Disaster Recovery', 'Capacity Planning'],
  },
  {
    category: 'AI Infrastructure & MLOps',
    items: ['GenAI Infrastructure', 'Model Deployment', 'AI Platform Automation', 'MLOps Fundamentals', 'Model Serving', 'Feature Store Concepts'],
  },
  {
    category: 'Security & DevSecOps',
    items: ['IAM Policies', 'Secrets Management', 'Infrastructure Security', 'CI/CD Security', 'Compliance Enforcement'],
  },
];

export const experience = [
  {
    role: 'AI Infrastructure Reliability Engineer',
    company: 'Coinbase',
    period: 'Jan 2025 – Present',
    location: 'USA',
    highlights: [
      'Designed and operated production-grade Kubernetes clusters on AWS using Terraform, reducing provisioning time by 35%',
      'Built end-to-end CI/CD pipelines with Python, Bash, and IaC, cutting manual deployment effort by 45%',
      'Implemented observability systems (metrics, logging, alerting), reducing MTTR by 40%',
      'Integrated DevSecOps security controls into CI/CD pipelines, reducing review delays by 30%',
      'Led incident response and RCA processes, reducing recurring incidents by 28%',
      'Optimized Kubernetes resource utilization for AI infrastructure workloads',
    ],
  },
  {
    role: 'AI Infrastructure Engineer – GenAI & Cloud Optimization',
    company: 'CirrusLabs',
    period: 'Feb 2022 – Dec 2023',
    location: 'India',
    highlights: [
      'Built automated infrastructure optimization frameworks on AWS and Terraform, reducing operational effort by 40%',
      'Designed IaC templates with Terraform and CloudFormation, reducing provisioning time by 50%',
      'Developed AI-driven automation supporting GenAI workloads at enterprise scale',
      'Implemented monitoring pipelines via AWS CloudWatch for improved system visibility',
      'Supported containerized and serverless architectures for improved reliability and scalability',
    ],
  },
];

export const projects = [
  {
    title: 'Enterprise AI Infrastructure Monitoring & Automation Platform',
    stack: ['AWS', 'Kubernetes', 'Terraform', 'Grafana', 'Python'],
    bullets: [
      'Cloud-native observability platform for Kubernetes workloads with centralized logging',
      'Automated provisioning workflows, reducing configuration effort by 45%',
      'Proactive alerting and auto-remediation, cutting incident response time by 38%',
      'Improved cluster scalability for AI workloads',
    ],
  },
  {
    title: 'GenAI-Powered Infrastructure Optimization Platform',
    stack: ['AWS', 'Python', 'Terraform', 'Lambda'],
    bullets: [
      'GenAI-driven system to identify inefficiencies and improve resource utilization by 25%',
      'Automation workflows for idle resource detection and compute optimization',
      'CloudWatch metrics + serverless automation for real-time monitoring',
      'Enhanced governance and observability through automated dashboards',
    ],
  },
];

export const education = [
  {
    degree: "Master's in Data Analytics",
    school: 'Indiana Wesleyan University',
    period: 'Jan 2024 – Aug 2025',
    location: 'USA',
  },
  {
    degree: "Bachelor's in Information Technology",
    school: 'Shadan College of Engineering and Technology',
    period: 'Jun 2018 – Jan 2023',
    location: 'India',
  },
];

export const stats = [
  { value: '35%', label: 'Provisioning Time Reduction' },
  { value: '45%', label: 'Deployment Effort Cut' },
  { value: '40%', label: 'MTTR Improvement' },
  { value: '3+', label: 'Years of Experience' },
];
