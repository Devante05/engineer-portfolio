type SkillCategory = {
  title: string
  icon: string
  skills: string[]
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Backend',
    icon: '⚙️',
    skills: [
      'Node.js',
      'Python',
      'GraphQL',
      'RESTful APIs',
      'Microservices',
      'Event-Driven Architecture',
      'Distributed Systems',
      'Supabase Edge Functions'
    ]
  },
  {
    title: 'AI / LLM',
    icon: '🤖',
    skills: [
      'OpenAI API',
      'Anthropic Claude',
      'LangChain',
      'Vercel AI SDK',
      'Multi-Agent Orchestration',
      'Prompt Engineering',
      'Claude Code',
      'Cursor',
      'GitHub Copilot',
      'Codex'
    ]
  },
  {
    title: 'Cloud & DevOps',
    icon: '🚀',
    skills: [
      'AWS',
      'EC2',
      'ECS',
      'Lambda',
      'SQS',
      'SNS',
      'DynamoDB',
      'S3',
      'CodePipeline',
      'GCP',
      'Docker',
      'Terraform',
      'Jenkins',
      'GitHub Actions',
      'CI/CD',
      'Database Backup Automation',
      'Vercel'
    ]
  },
  {
    title: 'Languages',
    icon: '💻',
    skills: ['TypeScript', 'JavaScript', 'Python', 'SQL']
  },
  {
    title: 'Databases',
    icon: '🗄️',
    skills: ['PostgreSQL (Supabase)', 'MySQL', 'DynamoDB', 'MongoDB', 'SQLite', 'S3']
  },
  {
    title: 'Frontend',
    icon: '🎨',
    skills: ['React', 'Angular', 'Vue', 'Redux', 'TanStack Query', 'shadcn/ui', 'Handlebars']
  },
  {
    title: 'Validation & Data',
    icon: '✅',
    skills: ['Zod', 'TanStack Query & Router']
  },
  {
    title: 'Observability',
    icon: '📊',
    skills: ['Sentry', 'Observe', 'Sumo Logic', 'PagerDuty', 'Jest']
  },
  {
    title: 'eCommerce',
    icon: '🛒',
    skills: ['Shopify', 'BigCommerce Stencil', 'Handlebars', 'BigCommerce API']
  },
  {
    title: 'Practices',
    icon: '🧭',
    skills: ['Agile', 'TDD', 'Container Orchestration', 'Infrastructure as Code', 'AI-First Product Development']
  }
]

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Technical</span>{' '}
            <span className="crypto-text-glow">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-crypto-accent to-crypto-purple mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise across backend, cloud, AI, and full-stack development.
          </p>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="crypto-card group hover:border-crypto-green transition-all duration-300"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-crypto-accent/10 text-crypto-accent text-sm rounded-full border border-crypto-accent/30 hover:bg-crypto-accent hover:text-black transition-colors duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
