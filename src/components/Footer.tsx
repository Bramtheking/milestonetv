import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, Tv2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

interface FooterProps {
  onAdminClick?: () => void;
}

const Footer = ({ onAdminClick }: FooterProps) => {
  return (
    <footer className="bg-milestone-navy text-white relative overflow-hidden">
      {/* Decorative top line */}
      <div className="h-1 w-full bg-gradient-to-r from-milestone-blue via-milestone-cyan to-milestone-blue" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Tv2 className="w-6 h-6 text-milestone-cyan" />
              <h3 className="text-xl font-black text-white">
                Milestone <span className="text-milestone-cyan">TV</span>
              </h3>
            </div>
            <p className="text-white/70 mb-5 leading-relaxed max-w-sm">
              Broadcasting educational content, news, and inspiring stories to help our community
              learn, grow, and thrive. Your premier destination for quality live TV programming.
            </p>
            <div className="flex space-x-2">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <Button
                  key={i}
                  variant="ghost"
                  size="icon"
                  className="text-white/70 hover:text-milestone-cyan hover:bg-white/10 rounded-full transition-all hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </Button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold mb-5 text-milestone-cyan uppercase tracking-widest">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Live TV', href: '#home' },
                { label: 'Courses', href: '#courses' },
                { label: 'Articles', href: '#articles' },
                { label: 'Gallery', href: '#gallery' },
                {
                  label: 'Contact Us',
                  href: 'https://portal.milestoneinstitute.ac.ke/enquiries?cid=Sm+BFwHAOCU/R+Rv3s4GpQ==',
                  external: true,
                },
              ].map((l) => (
                <li key={l.label}>
                  {l.external ? (
                    <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-white transition-colors text-sm">
                      {l.label}
                    </a>
                  ) : (
                    <a href={l.href} className="text-white/70 hover:text-white transition-colors text-sm">
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                <button
                  onClick={onAdminClick}
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  Admin Portal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold mb-5 text-milestone-cyan uppercase tracking-widest">Contact Us</h3>
            <div className="space-y-3.5">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-milestone-cyan mt-0.5 shrink-0" />
                <span className="text-white/70 text-sm">Milestone Institute Campus</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-milestone-cyan shrink-0" />
                <span className="text-white/70 text-sm">+254 712 403 409</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-milestone-cyan shrink-0" />
                <span className="text-white/70 text-sm">tv@milestoneinstitute.ac.ke</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © {new Date().getFullYear()} Milestone Institute TV. All rights reserved. Learn, Grow &amp; Thrive. 🎬
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" className="text-white/40 hover:text-white transition-colors">
                Privacy Policy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
