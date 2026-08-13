import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary-900 text-light-200 pt-16 pb-8 border-t border-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-light-100 mb-6">Neeraj Knitwears</h3>
            <p className="text-[#a0a0a0] mb-6 leading-relaxed">
              Trusted custom fabric manufacturer for 30+ years, blending traditional craftsmanship with modern technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-light-100 mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">About Us</Link></li>
              <li><Link to="/products" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Our Products</Link></li>
              <li><Link to="/contact" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Contact Us</Link></li>
              <li><a href="#" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Download Brochure</a></li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-light-100 mb-6">Our Fabrics</h4>
            <ul className="space-y-3">
              <li><Link to="/products?category=pc-spun" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">PC & Spun Fabrics</Link></li>
              <li><Link to="/products?category=sportswear" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Sportswear</Link></li>
              <li><Link to="/products?category=velvet" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Velvet</Link></li>
              <li><Link to="/products?category=jacquard" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Jacquard Fabric</Link></li>
              <li><Link to="/products?category=winter" className="text-[#a0a0a0] hover:text-accent-500 transition-colors">Winter Fabrics</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-light-100 mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-[#a0a0a0]">
                <MapPin className="mr-3 text-accent-500 shrink-0" size={20} />
                <span>D322, Focal Point, Phase VIII, Ludhiana, Punjab, 141010</span>
              </li>
              <li className="flex items-center text-[#a0a0a0]">
                <Phone className="mr-3 text-accent-500 shrink-0" size={20} />
                <span>+91-9876200647, +91-8181000039</span>
              </li>
              <li className="flex items-center text-[#a0a0a0]">
                <Mail className="mr-3 text-accent-500 shrink-0" size={20} />
                <span>Neerajknitwear@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-[#a0a0a0]">
          <p>&copy; {new Date().getFullYear()} Neeraj Knitwears. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-light-200">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-light-200">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
