import { motion } from 'framer-motion'

const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'ReactJS', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'React Native', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 80 },
      { name: 'MongoDB', level: 75 },
      { name: 'Redux Toolkit', level: 85 },
      { name: 'Git & AWS S3', level: 80 },
    ],
  },
]

const techPills = [
  'ReactJS',
  'React Native',
  'Bootstrap',
  'Material UI',
  'PrimeReact',
  'REST APIs',
]

export default function Skills() {
  return (
    <section id="skills" className="bg-white py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">My Skill</p>
          <h2 className="section-title">I Am Expert In</h2>
          <p className="section-subtitle">
            I&apos;ve built and maintained responsive web applications across
            multiple industries using modern frontend and full-stack technologies.
          </p>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: groupIndex * 0.15 }}
              className="card"
            >
              <h3 className="mb-8 text-xl font-semibold capitalize text-primary-dark">
                {group.title}
              </h3>
              <div className="space-y-6">
                {group.skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium text-primary-dark">{skill.name}</span>
                      <span className="text-sm font-semibold text-primary">{skill.level}%</span>
                    </div>
                    <div className="progress-track">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.1 }}
                        className="progress-fill"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16"
        >
          <div className="mb-8 text-center">
            <p className="section-label">Technologies</p>
            <h3 className="text-2xl font-bold capitalize text-primary-dark">
              Tools I Work With
            </h3>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {techPills.map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="skill-pill"
              >
                {tech}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
