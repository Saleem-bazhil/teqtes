const footerLinks = {
  Platform: [
    { label: 'Services', href: '#services' },
    { label: 'Cloud Arch', href: '#' },
    { label: 'Security', href: '#' },
    { label: 'AI Solutions', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms', href: '#' },
  ],
  Contact: [
    { label: 'Contact Us', href: '#' },
    { label: 'Support', href: '#' },
    { label: 'Sales', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 relative border-t border-outline-variant/10">
      {/* Subtle top gradient */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-5 gap-12 mb-16">
          {/* Brand column */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-surface font-extrabold text-sm">TN</span>
              </div>
              <span className="text-xl font-bold text-on-surface tracking-tight">
                TechNexus
              </span>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
              Pioneering the future of enterprise automation with human-centric
              AI design.
            </p>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold text-on-surface uppercase tracking-[0.15em] mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-on-surface-variant hover:text-primary transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-outline-variant/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant">
            © {new Date().getFullYear()} TechNexus. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="text-xs text-on-surface-variant hover:text-primary transition-colors">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
