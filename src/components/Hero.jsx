import { motion } from 'framer-motion'
import { Download, Mail } from 'lucide-react'
import { PROFILE_IMAGE } from '../config/assets'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-gradient pt-20">
      <div className="absolute -left-20 top-32 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-primary-light/40 blur-3xl" />

      <div className="section-container relative flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-12 py-16 lg:flex-row lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="order-2 flex-1 text-center lg:order-1 lg:text-left"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-6 text-4xl font-bold leading-tight text-primary-dark sm:text-5xl lg:text-6xl"
          >
            Hey! I am{' '}
            <span className="block sm:inline"> Venkat Naidu</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8 max-w-xl text-base leading-relaxed text-body sm:text-lg"
          >
            I am Frontend Developer, an experienced React Developer with 3+ years of
            expertise in building responsive and scalable applications using
            ReactJS, React Native, Node.js, and modern UI technologies.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 lg:justify-start"
          >
            <a href="#about" className="btn-primary">
              Learn More
            </a>
            <a href="#contact" className="btn-dark">
              <Mail size={16} />
              Hire Me
            </a>
            <a href="/resume.pdf" download className="btn-outline">
              <Download size={16} />
              Resume
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 flex-shrink-0 lg:order-2"
        >
          <div className="relative flex items-center justify-center">
            <div className="absolute h-[340px] w-[340px] rounded-full border-[3px] border-dashed border-primary/25 sm:h-[400px] sm:w-[400px]" />
            <div className="absolute h-[300px] w-[300px] rounded-full bg-primary/20 sm:h-[360px] sm:w-[360px]" />
            <div className="relative z-10 h-64 w-64 overflow-hidden rounded-full border-[6px] border-white shadow-float sm:h-80 sm:w-80">
              <img
                src={PROFILE_IMAGE}
                alt="Venkat Naidu"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="absolute -bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-2xl border border-primary/10 bg-white px-6 py-4 text-center shadow-float sm:-bottom-6"
            >
              <p className="text-lg font-bold text-primary-dark">React Developer</p>
              <p className="text-sm font-medium text-primary">4+ Projects Complete</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
