import { motion } from 'framer-motion'
import { Mail, Linkedin, MessageCircle } from 'lucide-react'

const socialLinks = [
  {
    name: 'Email',
    icon: Mail,
    href: 'https://mail.google.com/mail/?view=cm&fs=1&to=mandavenkatakotaiah@gmail.com',
    label: 'mandavenkatakotaiah@gmail.com',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/venkat-naidu-m-b08630226',
    label: 'linkedin.com/in/venkat-naidu-m-b08630226',
  },
]

const openExternalLink = (url) => {
  window.open(url, '_blank', 'noopener,noreferrer')
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-surface py-24">
      <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="section-label">Contact</p>

          <h2 className="section-title">Get In Touch</h2>

          <p className="section-subtitle">
            Let&apos;s work together on your next project. I&apos;m always open
            to discussing new ideas and opportunities.
          </p>
        </motion.div>

        <div className="relative z-10 mx-auto mt-12 max-w-2xl space-y-6">
          <div className="space-y-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  event.preventDefault()
                  openExternalLink(link.href)
                }}
                className="card relative z-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <link.icon className="text-primary" size={22} />
                </div>

                <div>
                  <p className="text-sm text-body/70">{link.name}</p>

                  <p className="font-medium text-primary-dark break-all">
                    {link.label}
                  </p>
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://wa.me/917032320916"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => {
              event.preventDefault()
              openExternalLink('https://wa.me/917032320916')
            }}
            className="btn-primary relative z-10 mx-auto flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 sm:w-auto"
          >
            <MessageCircle size={18} />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
