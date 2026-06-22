import Link from "next/link";
import { Palette, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-slate-950 py-16 text-slate-400">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Branding & Logo */}
        <div className="md:col-span-2 space-y-6">
          <Link href="/" className="flex items-center space-x-2 group w-fit">
            <Palette className="h-8 w-8 text-brand-rose group-hover:rotate-12 transition-transform duration-300" />
            <div className="flex flex-col">
              <span className="font-serif text-xl font-bold tracking-wider text-white">
                FAC
              </span>
              <span className="text-[10px] tracking-[0.2em] text-slate-400 font-sans uppercase">
                IIT Kanpur
              </span>
            </div>
          </Link>
          <p className="max-w-sm text-sm leading-relaxed">
            The Fine Arts Club of IIT Kanpur is a community of painters, sketchers, sculptors, and digital artists pushing the boundaries of creativity and expression on campus.
          </p>
          <div className="flex space-x-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/5 hover:border-brand-rose hover:text-brand-rose text-slate-400 transition-colors duration-300 flex items-center justify-center"
              aria-label="Instagram"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/5 hover:border-brand-violet hover:text-brand-violet text-slate-400 transition-colors duration-300 flex items-center justify-center"
              aria-label="Facebook"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full bg-slate-900 border border-white/5 hover:border-brand-rose hover:text-brand-rose text-slate-400 transition-colors duration-300 flex items-center justify-center"
              aria-label="Youtube"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"></path>
                <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"></polygon>
              </svg>
            </a>
            <a
              href="mailto:finearts.iitk@gmail.com"
              className="p-2.5 rounded-full bg-slate-900 border border-white/5 hover:border-brand-amber hover:text-brand-amber text-slate-400 transition-colors duration-300"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-white font-semibold mb-6 tracking-wide">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link href="/" className="hover:text-white transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition-colors duration-200">
                About Club
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-white transition-colors duration-200">
                Events & Workshops
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-white transition-colors duration-200">
                Art Gallery
              </Link>
            </li>
          </ul>
        </div>

        {/* Info & Details */}
        <div>
          <h3 className="font-serif text-white font-semibold mb-6 tracking-wide">Club Room</h3>
          <p className="text-sm leading-relaxed mb-4">
            Fine Arts Club Room<br />
            Student Activity Center (SAC)<br />
            IIT Kanpur, Kalyanpur<br />
            Kanpur, UP - 208016
          </p>
          <p className="text-sm font-semibold text-white">
            Open daily: 6:00 PM - 10:00 PM
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs space-y-4 md:space-y-0">
        <p>&copy; {currentYear} Fine Arts Club, IIT Kanpur. All rights reserved.</p>
        <p className="flex items-center space-x-1">
          <span>Made with</span>
          <Heart className="h-3 w-3 text-brand-rose fill-brand-rose" />
          <span>for the love of art at IIT Kanpur</span>
        </p>
      </div>
    </footer>
  );
}
