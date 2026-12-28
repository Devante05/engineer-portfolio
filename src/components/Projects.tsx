type Project = {
  id: number
  title: string
  description: string
  technologies: string[]
  demoUrl: string
  githubUrl?: string
  image: string
  featured: boolean
}

// Project data - updated with latest resume information
const projects: Project[] = [
  {
    id: 1,
    title: 'SPRX AI',
    description: 'AI-powered services platform for creators and brands — AI agents handle content scheduling, trend scraping, AI video generation, website audits, SEO optimization, and custom workflow automation. Architected a multi-agent Python backend with autonomous CEO, CFO, and CTO agents orchestrating business operations via SQLite-backed state management and Telegram bot integration. Built dual Vite/React frontends deployed on Vercel with serverless API routes for lead capture and audit delivery.',
    technologies: ['React', 'Vite', 'Python', 'SQLite', 'Vercel', 'AI Agents'],
    demoUrl: 'https://sprx-ai.vercel.app',
    image: '/images/projects/sprx-ai.png',
    featured: true
  },
  {
    id: 2,
    title: 'ATX iPhone Repair',
    description: 'Responsive business website for local iPhone repair service featuring appointment scheduling and service catalog. Built with React and TypeScript, deployed on Vercel.',
    technologies: ['TypeScript', 'React', 'Vercel'],
    demoUrl: 'https://atx-iphone-repair.vercel.app/',
    githubUrl: 'https://github.com/Devante05/iphone-repair',
    image: '/images/projects/atx-iphone-repair.vercel.app.png',
    featured: true
  },
  {
    id: 3,
    title: 'SyntraMarket Crypto Store',
    description: 'Full-stack e-commerce platform with cryptocurrency payment integration and real-time price tracking. Built with React, TypeScript, and Vite.',
    technologies: ['TypeScript', 'React', 'Vite', 'Vercel'],
    demoUrl: 'https://crypto-store-nine.vercel.app',
    githubUrl: 'https://github.com/Devante05/crypto-store',
    image: '/images/projects/crypto-store-nine.vercel.app.png',
    featured: true
  },
  {
    id: 4,
    title: 'Slushed Society',
    description: 'Mobile-first storefront and operations dashboard for a small-batch, zero-proof frozen daiquiri pickup business. Guests browse flavors, build a cart, and check out without an account to reserve a 15-minute pickup window. Staff manage live tickets, order status transitions, frozen stock, and batch publishing, while owners configure menu pricing, pickup capacity, closures, staff accounts, and daily sales reports. Includes transactional stock allocation, idempotent checkout with price-change and conflict handling, and private receipt tracking.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Prisma', 'PostgreSQL', 'Vercel'],
    demoUrl: 'https://slushed-society.vercel.app',
    image: '/images/projects/slushed-society.png',
    featured: true
  },
  {
    id: 5,
    title: 'Amexi Detailing',
    description: 'Premium mobile car detailing website for an Austin, TX business, featuring service and package menus, a photo gallery, process and review sections, and a booking form with click-to-call contact. Built with React, TypeScript, Vite, and Tailwind CSS with a custom dark theme, scroll-reveal animations, and reduced-motion accessibility.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://amexi-detailing.vercel.app',
    githubUrl: 'https://github.com/Devante05/amexi-detailing',
    image: '/images/projects/amexi-detailing.png',
    featured: true
  },
  {
    id: 6,
    title: 'Williams Carpet Cleaning',
    description: 'Marketing website and online booking platform for an Austin, TX carpet cleaning business, featuring transparent per-room pricing, add-ons, a MapLibre service-area map, reviews, and a booking flow with live arrival-window availability and server-recomputed quotes. Includes a Supabase-authenticated owner dashboard for confirming, declining, or completing bookings and managing blocked dates, with Resend email notifications. Built with Next.js, React, TypeScript, Tailwind CSS, and Supabase.',
    technologies: ['Next.js', 'React', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Vercel'],
    demoUrl: 'https://carpet-cleaner-theta.vercel.app',
    githubUrl: 'https://github.com/Devante05/carpet-cleaner',
    image: '/images/projects/williams-carpet-cleaning.png',
    featured: true
  }
]

export default function Projects() {
  const featuredProjects = projects.filter(project => project.featured)

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">Featured</span>{' '}
            <span className="crypto-text-glow">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-crypto-accent to-crypto-purple mx-auto mb-6"></div>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Here are some of my recent projects that showcase my skills in full-stack development, 
            AI systems, and creative problem-solving.
          </p>
        </div>

        {/* Featured projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProjects.map((project) => (
            <div 
              key={project.id} 
              className="crypto-card group hover:scale-105 transition-all duration-300"
            >
              {/* Project image */}
              <div className="relative overflow-hidden rounded-lg mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <a 
                    href={project.demoUrl} 
                    className="crypto-button text-sm py-2 px-4"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                  {project.githubUrl && (
                    <a 
                      href={project.githubUrl} 
                      className="border border-crypto-accent text-crypto-accent py-2 px-4 rounded-lg text-sm hover:bg-crypto-accent hover:text-black transition-all duration-300"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              {/* Project info */}
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="px-3 py-1 bg-crypto-accent/20 text-crypto-accent text-sm rounded-full border border-crypto-accent/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <p className="text-xl text-gray-300 mb-6">
            Want to see more of my work or collaborate on a project?
          </p>
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="crypto-button"
          >
            Let&apos;s Work Together
          </button>
        </div>
      </div>
    </section>
  )
}
