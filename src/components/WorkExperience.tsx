type ExperienceGroup = {
  heading: string
  bullets: string[]
}

type Experience = {
  title: string
  company: string
  location: string
  period: string
  groups: ExperienceGroup[]
}

const experiences: Experience[] = [
  {
    title: 'Software Developer',
    company: 'Bumperactive, Inc.',
    location: 'Remote',
    period: 'March 2026 - Present',
    groups: [
      {
        heading: 'Backend & Platform Engineering',
        bullets: [
          'Integrated Supabase for relational data storage, asset management, and serverless Edge Functions that power backend business logic and pipeline orchestration; managed Row Level Security (RLS) policies enforcing data access control across client accounts.',
          'Created and managed CI/CD pipelines automating storefront deployments and platform releases, ensuring consistent delivery across client environments.',
          'Automated database backups end-to-end with GitHub Actions CI/CD, scheduling backups to run autonomously and protecting production data with zero manual intervention.',
          'Implemented type-safe form validation and data flows with Zod schemas and TanStack Query, improving data integrity from client submission through warehouse fulfillment.'
        ]
      },
      {
        heading: 'AI-Accelerated Development',
        bullets: [
          'Embedded AI-assisted development workflows (Claude Code, Cursor, autonomous coding agents) to accelerate feature delivery, prototyping, and refactors across the platform.',
          'Designed structured data pipelines feeding campaign data directly into manufacturing and warehouse fulfillment systems.'
        ]
      },
      {
        heading: 'Full-Stack & Frontend Engineering',
        bullets: [
          'Architecting a React-based client onboarding platform capturing campaign details, logo/artwork uploads, and storefront theme preferences — reducing campaign setup time.',
          'Built a real-time brand customizer enabling clients to configure header, background, text, and hover colors plus font selections with live storefront preview, eliminating manual back-and-forth revision cycles.',
          'Developed a reusable component library with shadcn/ui, ensuring design consistency and accessibility across all client-facing interfaces.'
        ]
      },
      {
        heading: 'eCommerce Storefront Development',
        bullets: [
          'Build and maintain custom BigCommerce storefronts for political campaigns using the Stencil framework and Handlebars templating, delivering end-to-end merchandise operations (t-shirts, yard signs, mugs, hats, buttons).',
          "Translate campaign brand identities into fully configured storefronts, implementing custom color systems, typography, and layouts tailored to each candidate's visual requirements."
        ]
      }
    ]
  },
  {
    title: 'Continuous Operations Software Engineer',
    company: 'Gerson Lehrman Group',
    location: 'Austin, TX',
    period: 'June 2021 - October 2025',
    groups: [
      {
        heading: 'Backend & Distributed Systems',
        bullets: [
          'Architected and implemented an enterprise-wide ECS scheduled-task healthcheck system monitoring 50+ critical cron jobs, reducing undetected job failures from ~15% to under 1% and decreasing mean time to detection (MTTD) from 4 hours to under 5 minutes through real-time PagerDuty alerting.',
          'Designed and deployed an intelligent auto-remediation service that automatically retried failed job executions and resolved deadlock conditions, achieving a 78% autonomous resolution rate and eliminating 200+ manual interventions per quarter.',
          'Built a distributed lock management system with automatic recovery, reducing job failures due to stuck locks by 92% and improving scheduled-task reliability from 85% to 98.5%.',
          'Reduced operational overhead by 50% through automated incident detection and self-healing capabilities, freeing engineering teams to focus on feature development.'
        ]
      },
      {
        heading: 'Cloud Architecture & DevOps',
        bullets: [
          'Leveraged AWS services (EC2, ECS, Lambda, DynamoDB, S3) to build a scalable microservices architecture supporting 3x traffic growth without infrastructure redesign.',
          'Managed 200+ cloud resources across multiple environments using Terraform infrastructure as code with version-controlled configuration.',
          'Integrated comprehensive monitoring with Observe and Sumo Logic, establishing dashboards and alerts that reduced incident response time by 65%.',
          'Implemented CI/CD with AWS CodePipeline and GitHub Actions, cutting deployment time by 60% and increasing release frequency from weekly to daily.'
        ]
      },
      {
        heading: 'Full-Stack Development & Collaboration',
        bullets: [
          'Developed and maintained frontend (React, Angular, Vue) and backend (Node.js, Python) applications serving 10,000+ daily active users across business-critical platforms.',
          'Resolved 150+ production tickets spanning application bugs and performance issues, maintaining a 99.7% uptime SLA through rapid root-cause analysis.',
          'Partnered with product managers and designers to translate business needs into technical specifications for 20+ features; conducted code reviews and mentored junior engineers; presented architecture proposals to leadership.'
        ]
      }
    ]
  }
]

export default function WorkExperience() {
  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Work</span>{' '}
            <span className="crypto-text-glow">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-crypto-accent to-crypto-purple mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A summary of my professional journey and key contributions in software engineering.
          </p>
        </div>

        {/* Experience cards */}
        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="crypto-card group hover:border-crypto-green transition-all duration-300 mb-8"
            >
              {/* Header */}
              <div className="mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-crypto-accent">
                      <span className="font-semibold">{exp.company}</span>
                      <span className="hidden sm:block text-gray-400">•</span>
                      <span className="text-gray-300">{exp.location}</span>
                    </div>
                  </div>
                  <div className="mt-2 md:mt-0">
                    <span className="inline-block px-3 py-1 bg-crypto-accent/20 text-crypto-accent rounded-full text-sm font-medium">
                      {exp.period}
                    </span>
                  </div>
                </div>
              </div>

              {/* Responsibilities by area */}
              <div className="space-y-6">
                {exp.groups.map((group) => (
                  <div key={group.heading}>
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-crypto-accent mb-3">
                      {group.heading}
                    </h4>
                    <ul className="space-y-3">
                      {group.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex} className="flex items-start gap-3">
                          <div className="w-2 h-2 bg-crypto-accent rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-300 leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional info */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="crypto-card text-center">
            <div className="text-3xl mb-4">⚡</div>
            <h4 className="text-xl font-bold text-white mb-2">Problem Solver</h4>
            <p className="text-gray-300">
              Expert at identifying and resolving complex software issues and performance bottlenecks
            </p>
          </div>

          <div className="crypto-card text-center">
            <div className="text-3xl mb-4">🚀</div>
            <h4 className="text-xl font-bold text-white mb-2">DevOps Focused</h4>
            <p className="text-gray-300">
              Strong background in CI/CD, cloud infrastructure, and autonomous database backup automation with GitHub Actions
            </p>
          </div>

          <div className="crypto-card text-center">
            <div className="text-3xl mb-4">🤝</div>
            <h4 className="text-xl font-bold text-white mb-2">Team Player</h4>
            <p className="text-gray-300">
              Collaborative approach to working with cross-functional teams and stakeholders
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
