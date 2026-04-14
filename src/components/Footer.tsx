import { Link } from 'react-router-dom';
import { Laptop, Mail, MapPin, Phone, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <Laptop className="h-6 w-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-tight text-white font-display">KEERTI</span>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">Computer Institute</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Empowering students with industry-relevant computer skills since 1998. Join us to build your future in technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-slate-900 rounded-full hover:bg-primary hover:text-white transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">All Courses</Link></li>
              <li><Link to="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Book Free Demo</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-semibold mb-6">Popular Courses</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/courses" className="hover:text-primary transition-colors">Web Development</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Graphic Design</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Tally Prime</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">Python Programming</Link></li>
              <li><Link to="/courses" className="hover:text-primary transition-colors">MS Office</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6">Contact Info</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0" />
                <span>Wadala East, Mumbai, Maharashtra 400037</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>098195 90553</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>info@keerticomputer.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Keerti Computer Institute. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
