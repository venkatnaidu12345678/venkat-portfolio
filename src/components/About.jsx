import { motion } from 'framer-motion'
import { Lightbulb, Rocket } from 'lucide-react'
import { PROFILE_IMAGE } from '../config/assets'

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '4+', label: 'Projects Done' },
  { value: '2', label: 'Companies Worked' },
  { value: '10+', label: 'Technologies' },
]

export default function About() {
  return (
    <section id="about" className="bg-white py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">About Me</p>
          <h2 className="section-title">I am a Passionate Frontend Developer</h2>
        </motion.div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative mx-auto max-w-md lg:mx-0"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute h-[320px] w-[320px] rounded-full border-[3px] border-dashed border-primary/20" />
              <div className="absolute h-[280px] w-[280px] rounded-full bg-primary/15" />
              <div className="relative z-10 h-64 w-64 overflow-hidden rounded-full border-[5px] border-white shadow-float">
                <img
                  src={PROFILE_IMAGE}
                  alt="Venkat Naidu"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-body">
              Experienced React Developer with 3+ years of expertise in building
              responsive and scalable applications using ReactJS, React Native,
              Node.js, and modern UI technologies.
            </p>

            <p className="leading-relaxed text-body/80">
              I specialize in crafting intuitive user interfaces and robust
              frontend architectures. From insurance chatbots to AI-powered
              logistics platforms, I bring ideas to life with clean code and
              attention to detail.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="card !shadow-none">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Lightbulb className="text-primary" size={22} />
                </div>
                <h3 className="mb-2 font-semibold capitalize text-primary-dark">Smart Work</h3>
                <p className="text-sm leading-relaxed text-body">
                  Building scalable React applications with clean architecture
                  and reusable component patterns.
                </p>
              </div>
              <div className="card !shadow-none">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Rocket className="text-primary" size={22} />
                </div>
                <h3 className="mb-2 font-semibold capitalize text-primary-dark">Modern Work</h3>
                <p className="text-sm leading-relaxed text-body">
                  Working with React, Node.js, MongoDB, and modern UI libraries
                  to deliver polished digital experiences.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="card-mint"
            >
              <p className="text-4xl font-bold text-primary-dark">{stat.value}</p>
              <p className="mt-2 text-sm font-medium capitalize text-primary">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
