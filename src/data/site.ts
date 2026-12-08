/**
 * ---------------------------------------------------------------------------
 * SINGLE SOURCE OF TRUTH FOR ALL SITE CONTENT
 * Edit this file to update the site. No component changes required.
 * ---------------------------------------------------------------------------
 */

export type IconName =
  | 'cloud'
  | 'containers'
  | 'iac'
  | 'cicd'
  | 'monitoring'
  | 'code'
  | 'github'
  | 'linkedin'
  | 'x'
  | 'mail';

export interface Social {
  label: string;
  href: string;
  icon: IconName;
}

export interface SkillGroup {
  title: string;
  description: string;
  icon: IconName;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  featured?: boolean;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface SiteConfig {
  name: string;
  brand: string;
  role: string;
  company: string;
  location: string;
  email: string;
  tagline: string;
  heroLead: string;
  about: string[];
  availability: string;
  socials: Social[];
  skills: SkillGroup[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
}

export const site: SiteConfig = {
  name: 'Mohammed Mujahid Ul Islam',
  brand: 'DevOps with Mujahid',
  role: 'Software Engineer',
  company: 'Accenture',
  location: 'Hyderabad, India',
  email: 'devopswithmujahid@gmail.com',

  // Hero -------------------------------------------------------------------
  tagline: 'Shipping reliable software with cloud-native tooling and AI-assisted workflows.',
  heroLead:
    'I build the pipelines, platforms and automation that let teams ship calmly. 5+ years across DevOps, cloud infrastructure and developer tooling.',

  // About ------------------------------------------------------------------
  about: [
    'I am a Software Engineer at Accenture with 5+ years of experience across DevOps, cloud infrastructure and application delivery. My work sits where operations meets engineering: designing CI/CD pipelines, codifying infrastructure, and making deployments boring in the best possible way.',
    'Day to day I work with AWS, Docker and Kubernetes, automate everything with Terraform and Ansible, and wire up observability with Prometheus and Grafana. Lately I have been pairing that foundation with AI-assisted engineering tooling, using LLMs to speed up review, debugging and documentation without giving up on rigor.',
    'Before Accenture I worked at Concentrix, where I built and maintained automation for production systems. I also hold an MBA from Osmania University (2023), which shapes how I think about the cost and business impact of the platforms I run.',
  ],
  availability: 'Open to DevOps, platform engineering and cloud roles.',

  // Socials ----------------------------------------------------------------
  // TODO: replace the LinkedIn and X URLs below with your real profiles.
  socials: [
    { label: 'GitHub', href: 'https://github.com/codewithmmui', icon: 'github' },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/your-username',
      icon: 'linkedin',
    },
    { label: 'X', href: 'https://x.com/your-username', icon: 'x' },
    { label: 'Email', href: 'mailto:devopswithmujahid@gmail.com', icon: 'mail' },
  ],

  // Skills -----------------------------------------------------------------
  skills: [
    {
      title: 'Cloud',
      description: 'Designing and operating workloads on AWS.',
      icon: 'cloud',
      items: ['AWS', 'IAM', 'VPC', 'S3', 'EC2', 'Lambda'],
    },
    {
      title: 'Containers & Orchestration',
      description: 'Packaging, scheduling and scaling services.',
      icon: 'containers',
      items: ['Docker', 'Kubernetes', 'Helm', 'ArgoCD'],
    },
    {
      title: 'Infrastructure as Code',
      description: 'Reproducible environments, version controlled.',
      icon: 'iac',
      items: ['Terraform', 'Ansible', 'CloudFormation'],
    },
    {
      title: 'CI/CD',
      description: 'Fast, boring, automated delivery.',
      icon: 'cicd',
      items: ['GitHub Actions', 'Jenkins', 'GitLab CI', 'ArgoCD / GitOps'],
    },
    {
      title: 'Monitoring & Observability',
      description: 'Knowing about problems before users do.',
      icon: 'monitoring',
      items: ['Prometheus', 'Grafana', 'Alertmanager', 'Loki'],
    },
    {
      title: 'Scripting & Systems',
      description: 'Glue code and Linux fundamentals.',
      icon: 'code',
      items: ['Python', 'Bash', 'Linux', 'Git'],
    },
  ],

  // Projects ---------------------------------------------------------------
  // Placeholder content: edit titles, descriptions, tags and links freely.
  projects: [
    {
      title: 'AWS EKS Platform with Terraform',
      description:
        'Production-style AWS EKS platform built entirely as code: Terraform-managed networking and cluster, GitHub OIDC for keyless CI authentication, GitOps delivery, security hardening and observability.',
      tags: ['AWS', 'EKS', 'Terraform', 'GitHub OIDC', 'GitOps'],
      repoUrl: 'https://github.com/codewithmmui/terraform-aws-eks-platform',
      featured: true,
    },
    {
      title: 'Go CI/CD Pipeline with GitHub Actions',
      description:
        'End-to-end pipeline for a Go service: lint, test with coverage, build a multi-arch container image, scan it for vulnerabilities and push to a registry on every merge.',
      tags: ['Go', 'GitHub Actions', 'Docker', 'Trivy'],
      repoUrl: 'https://github.com/your-username/go-cicd-pipeline',
      featured: true,
    },
    {
      title: 'Kubernetes Delivery with ArgoCD',
      description:
        'GitOps reference setup: a Kustomize-managed application synced by ArgoCD, with progressive rollouts, health checks and automatic drift correction.',
      tags: ['Kubernetes', 'ArgoCD', 'Kustomize', 'GitOps'],
      repoUrl: 'https://github.com/codewithmmui/gitops-platform-demo',
    },
    {
      title: 'Terraform AWS Infrastructure Module',
      description:
        'Reusable Terraform modules for a production-shaped AWS baseline: VPC, ECS service, ALB, RDS and IAM, with remote state and environment separation.',
      tags: ['Terraform', 'AWS', 'ECS', 'Modules'],
      repoUrl: 'https://github.com/your-username/terraform-aws-modules',
    },
    {
      title: 'Trade with Mujahid',
      description:
        'A trading journal web app for logging trades, tracking performance and reviewing decisions. Built with a lightweight frontend and containerised for deployment.',
      tags: ['TypeScript', 'React', 'Docker', 'PostgreSQL'],
      repoUrl: 'https://github.com/your-username/trade-with-mujahid',
      liveUrl: 'https://example.com',
    },
  ],

  // Experience -------------------------------------------------------------
  experience: [
    {
      role: 'Software Engineer',
      company: 'Accenture',
      period: '2022 — Present',
      location: 'Hyderabad, India',
      summary:
        'Building and operating cloud infrastructure and delivery pipelines for enterprise clients.',
      highlights: [
        'Design and maintain CI/CD pipelines that take services from commit to production with automated testing and rollback paths.',
        'Codify AWS infrastructure with Terraform and configuration with Ansible, replacing manual provisioning with reviewed, repeatable changes.',
        'Operate containerised workloads on Kubernetes and improve deployment reliability through GitOps with ArgoCD.',
        'Instrument services with Prometheus and Grafana, cutting mean time to detect through actionable dashboards and alerts.',
      ],
      stack: ['AWS', 'Kubernetes', 'Terraform', 'Ansible', 'Jenkins', 'Prometheus', 'Grafana'],
    },
    {
      role: 'Software Engineer',
      company: 'Concentrix',
      period: '2019 — 2022',
      location: 'Hyderabad, India',
      summary:
        'Automated operational workflows and supported production systems for a large support platform.',
      highlights: [
        'Automated recurring operational tasks with Python and Bash, removing hours of manual effort each week.',
        'Maintained build and release jobs, improving deployment consistency across environments.',
        'Worked with support and engineering teams to troubleshoot production incidents and document runbooks.',
      ],
      stack: ['Python', 'Bash', 'Linux', 'Git', 'Jenkins'],
    },
  ],

  // Education --------------------------------------------------------------
  education: [
    {
      degree: 'MBA, Business Administration',
      school: 'Osmania University',
      period: '2023',
    },
  ],
};

export default site;
