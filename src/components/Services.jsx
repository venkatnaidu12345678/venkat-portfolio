import { motion } from 'framer-motion'
import {
  Code2,
  Layout,
  Smartphone,
  Server,
  Palette,
  Database,
} from 'lucide-react'

const services = [
  { title: 'Web Development', icon: Code2 },
  { title: 'ReactJS Apps', icon: Layout },
  { title: 'React Native', icon: Smartphone },
  { title: 'UI/UX Design', icon: Palette },
  { title: 'Node.js Backend', icon: Server },
  { title: 'MongoDB', icon: Database },
]

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-surface py-24">
      <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute -right-32 bottom-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />

      <div className="section-container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">Services</p>
          <h2 className="section-title">What Do I Offer</h2>
          <p className="section-subtitle">
            Delivering end-to-end frontend and full-stack solutions with modern
            technologies and a focus on performance and user experience.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="card flex flex-col items-center text-center"
            >
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-primary shadow-soft">
                <service.icon className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-semibold capitalize text-primary-dark">
                {service.title}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
