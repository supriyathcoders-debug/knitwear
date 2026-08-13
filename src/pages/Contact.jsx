import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const Contact = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const prefilledProduct = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    category: '',
    message: prefilledProduct ? `I would like to inquire about the ${prefilledProduct} fabric.` : ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your enquiry. Our team will get back to you shortly.');
    setFormData({ name: '', company: '', phone: '', email: '', category: '', message: '' });
  };

  return (
    <div className="pt-24 pb-12 bg-light-100 min-h-screen">
      <div className="bg-primary-900 text-light-100 py-16 px-4 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-primary-400 max-w-2xl mx-auto">
            Get in touch for bulk orders, custom fabric engineering, or any business enquiries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-8">Get In Touch</h2>
            <p className="text-primary-700 text-lg mb-10 leading-relaxed">
              We look forward to discussing your fabric requirements. Our team is available Monday through Saturday, 9:00 AM to 6:00 PM (IST).
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-accent-500/20 p-4 rounded-full mr-6 shrink-0">
                  <MapPin className="text-accent-600" size={28} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-primary-900 mb-2">Our Factory</h3>
                  <p className="text-primary-700">D322, Focal Point, Phase VIII<br/>Ludhiana, Punjab, 141010<br/>India</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="bg-accent-500/20 p-4 rounded-full mr-6 shrink-0">
                  <Phone className="text-accent-600" size={28} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-primary-900 mb-2">Phone</h3>
                  <p className="text-primary-700">+91-9876200647<br/>+91-8181000039</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-accent-500/20 p-4 rounded-full mr-6 shrink-0">
                  <Mail className="text-accent-600" size={28} />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-primary-900 mb-2">Email</h3>
                  <p className="text-primary-700">Neerajknitwear@gmail.com</p>
                </div>
              </div>
            </div>

            {/* Placeholder Map */}
            <div className="mt-12 h-64 bg-primary-200 rounded-xl overflow-hidden shadow-sm relative">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109782.721200647!2d75.77665791771148!3d30.900424564858064!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a837462345a7d%3A0x681102348bf60696!2sLudhiana%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-primary-100">
            <h2 className="text-2xl font-serif font-bold text-primary-900 mb-6">Send an Enquiry</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-primary-700 mb-2">Full Name *</label>
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary-700 mb-2">Company Name *</label>
                  <input required type="text" name="company" value={formData.company} onChange={handleChange} className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-primary-700 mb-2">Phone Number *</label>
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-primary-700 mb-2">Email Address *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-primary-700 mb-2">Fabric Category of Interest</label>
                <select name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100">
                  <option value="">Select a category</option>
                  <option value="PC & Spun Fabrics">PC & Spun Fabrics</option>
                  <option value="Sportswear">Sportswear</option>
                  <option value="Velvet">Velvet</option>
                  <option value="Jacquard Fabric">Jacquard Fabric</option>
                  <option value="Winter Fabrics">Winter Fabrics</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-primary-700 mb-2">Requirement / Message *</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-3 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-light-100"></textarea>
              </div>

              <button type="submit" className="w-full bg-accent-500 text-primary-900 py-4 rounded-lg font-bold text-lg hover:bg-accent-600 transition-colors flex justify-center items-center">
                Submit Enquiry <Send size={20} className="ml-2" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
