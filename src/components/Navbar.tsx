import { useState } from 'react';
import { Menu, X, Tv2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import milestonelogo from '@/assets/milestone-logo.png';

interface NavbarProps {
  onAdminClick?: () => void;
}

const Navbar = ({ onAdminClick }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-milestone-navy shadow-lg sticky top-0 z-50 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={onAdminClick}
          >
            <img
              src={milestonelogo}
              alt="Milestone Institute"
              className="h-10 w-10 rounded-lg group-hover:scale-105 transition-transform"
            />
            <div className="text-white">
              <div className="font-black text-lg leading-tight flex items-center gap-1.5">
                MILESTONE
                <span className="text-milestone-cyan flex items-center gap-1">
                  <Tv2 className="w-4 h-4" /> TV
                </span>
              </div>
              <div className="text-xs text-milestone-cyan/80 leading-none">Learn, Grow &amp; Thrive</div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {[
              { label: 'Home', href: '#home' },
              { label: 'Live TV', href: '#home' },
              { label: 'Courses', href: '#courses' },
              { label: 'Articles', href: '#articles' },
              { label: 'Gallery', href: '#gallery' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-2 text-white/90 hover:text-milestone-cyan transition-colors font-medium text-sm rounded-lg hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <Link
              to="/mobile-app"
              className="px-3 py-2 text-white/90 hover:text-milestone-cyan transition-colors font-medium text-sm rounded-lg hover:bg-white/5"
            >
              Mobile App
            </Link>
            <a
              href="https://portal.milestoneinstitute.ac.ke/admissionv2?cid=Sm+BFwHAOCU/R+Rv3s4GpQ=="
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 bg-milestone-red hover:bg-red-600 text-white px-5 py-2 rounded-full font-bold text-sm transition-all hover:scale-105 shadow-md"
            >
              Apply Now
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/10"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-milestone-navy/95 backdrop-blur-sm border-t border-white/10 pb-4">
            <div className="pt-2 space-y-0.5">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Live TV', href: '#home' },
                { label: 'Courses', href: '#courses' },
                { label: 'Articles', href: '#articles' },
                { label: 'Gallery', href: '#gallery' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 text-white/90 hover:text-milestone-cyan hover:bg-white/5 transition-colors font-medium rounded-lg mx-2"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to="/mobile-app"
                onClick={() => setIsMenuOpen(false)}
                className="block px-4 py-2.5 text-white/90 hover:text-milestone-cyan hover:bg-white/5 transition-colors font-medium rounded-lg mx-2"
              >
                Mobile App
              </Link>
              <div className="px-2 pt-2">
                <a
                  href="https://portal.milestoneinstitute.ac.ke/admissionv2?cid=Sm+BFwHAOCU/R+Rv3s4GpQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center px-4 py-2.5 bg-milestone-red hover:bg-red-600 text-white rounded-full font-bold transition-colors"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
