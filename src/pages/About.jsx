import { CheckCircle, Factory, ShieldCheck, Settings } from 'lucide-react';

const About = () => {
  return (
    <div className="pt-24 pb-12 bg-light-100 min-h-screen">
      {/* Header */}
      <div className="relative text-light-100 py-24 px-4 mt-8 bg-cover bg-center overflow-hidden" style={{ backgroundImage: "url('/images/about_header.png')" }}>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20 max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-serif font-bold mb-6 drop-shadow-md">About Neeraj Knitwears</h1>
          <p className="text-xl text-light-200 max-w-2xl mx-auto drop-shadow">
            Three decades of excellence in fabric manufacturing, engineering quality textiles for global brands.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-serif font-bold text-primary-900 mb-6">Our Legacy</h2>
            <p className="text-primary-700 text-lg mb-4">
              Established in 1993 in Ludhiana, Punjab, Neeraj Knitwears began with a vision to provide superior quality knitted fabrics to the Indian garment industry. 
            </p>
            <p className="text-primary-700 text-lg mb-4">
              Over the past 30+ years, we have grown from a modest knitting unit into a comprehensive textile manufacturing powerhouse. We pride ourselves on blending the tactile artistry of traditional craftsmanship with the precision of modern machinery.
            </p>
            <p className="text-primary-700 text-lg">
              Today, our fabrics are the foundation for leading sportswear, winterwear, and high-fashion brands across the globe.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Factory" className="rounded-lg h-64 w-full object-cover shadow-lg" />
            <img src="https://images.unsplash.com/photo-1605289364188-6623192084c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Fabric" className="rounded-lg h-64 w-full object-cover shadow-lg mt-8" />
          </div>
        </div>

        <div className="mb-24">
          <h2 className="text-3xl font-serif font-bold text-primary-900 mb-12 text-center">Manufacturing Infrastructure</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary-100">
              <Factory className="text-accent-500 mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-900 mb-3">Modern Machinery</h3>
              <p className="text-primary-700">Equipped with the latest circular knitting and jacquard machines imported from Germany and Japan to ensure flawless fabric construction.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary-100">
              <Settings className="text-accent-500 mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-900 mb-3">High Capacity</h3>
              <p className="text-primary-700">Capable of producing high volumes of custom fabrics daily, meeting tight deadlines for bulk B2B orders without compromising quality.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm border border-primary-100">
              <ShieldCheck className="text-accent-500 mb-4" size={40} />
              <h3 className="text-xl font-bold text-primary-900 mb-3">Quality Lab</h3>
              <p className="text-primary-700">In-house testing facility to check GSM, color fastness, shrinkage, and pilling before any fabric roll leaves our premises.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
