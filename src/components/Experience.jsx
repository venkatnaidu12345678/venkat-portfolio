import { motion } from 'framer-motion'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    company: 'Monocept',
    role: 'Senior Frontend Developer',
    period: 'Nov 2024 – Oct 2025',
    description:
      'Led frontend development initiatives, architecting scalable React applications and mentoring team members on best practices.',
  },
  {
    company: 'C360 Software Inc',
    role: 'Frontend Developer',
    period: 'Sep 2021 – Oct 2024',
    description:
      'Built responsive web applications using ReactJS, collaborated with cross-functional teams, and delivered high-quality user experiences.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="bg-surface py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">Experience</p>
          <h2 className="section-title">My Professional Journey</h2>
          <p className="section-subtitle">
            A timeline of my work experience building modern web applications.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-0 hidden h-full w-0.5 bg-primary/20 md:left-1/2 md:block md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative mb-12 flex flex-col md:flex-row ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="hidden w-1/2 md:block" />

              <div className="absolute left-6 top-6 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-primary shadow-soft md:left-1/2 md:block" />

              <div className={`w-full pl-14 md:w-1/2 md:pl-0 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <div className="card">
                  <div className="mb-3 flex items-center gap-2">
                    <Briefcase className="text-primary" size={20} />
                    <h3 className="text-lg font-semibold text-primary-dark">{exp.company}</h3>
                  </div>
                  <p className="mb-2 font-medium text-primary">{exp.role}</p>
                  <div className="mb-4 flex items-center gap-2 text-sm text-body">
                    <Calendar size={14} />
                    {exp.period}
                  </div>
                  <p className="text-sm leading-relaxed text-body">{exp.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
