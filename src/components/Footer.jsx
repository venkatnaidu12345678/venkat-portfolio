import { Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-primary/10 bg-white py-8">
      <div className="section-container">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-body">
            © {currentYear} Venkat Naidu. All rights reserved.
          </p>
          <p className="flex items-center gap-1 text-sm text-body">
            Built by
            <Heart size={14} className="text-primary" fill="currentColor" />
             Venkat Naidu
          </p>
        </div>
      </div>
    </footer>
  )
}
