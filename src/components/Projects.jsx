import { motion } from 'framer-motion'
import { ExternalLink, MessageSquare, Truck, BarChart3, Vote } from 'lucide-react'

const projects = [
  {
    title: 'Ely Chatbot',
    description: 'Insurance chatbot app for Max Life Insurance.',
    icon: MessageSquare,
    tags: ['React', 'Chatbot', 'Insurance'],
  },
  {
    title: 'Shipper Copilot',
    description: 'AI-powered logistics platform.',
    icon: Truck,
    tags: ['React', 'AI', 'Logistics'],
  },
  {
    title: 'Campaign360',
    description: 'Campaign management platform with analytics.',
    icon: BarChart3,
    tags: ['React', 'Analytics', 'Dashboard'],
  },
  {
    title: 'Itoconnect',
    description: 'Voter opinion collection platform.',
    icon: Vote,
    tags: ['React', 'Platform', 'Data'],
  },
]

export default function Projects() {
  return (
    <section id="projects" className="bg-white py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A selection of projects I&apos;ve contributed to across insurance,
            logistics, and campaign management domains.
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group card cursor-pointer overflow-hidden !p-0"
            >
              <div className="flex h-40 items-center justify-center bg-card-mint">
                <project.icon
                  className="text-primary transition-transform duration-300 group-hover:scale-110"
                  size={52}
                />
              </div>

              <div className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <h3 className="text-xl font-semibold capitalize text-primary-dark transition-colors group-hover:text-primary">
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={18}
                    className="text-body/50 transition-colors group-hover:text-primary"
                  />
                </div>

                <p className="mb-4 text-sm leading-relaxed text-body">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
