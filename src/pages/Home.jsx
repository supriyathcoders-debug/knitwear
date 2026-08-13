import { ArrowRight, CheckCircle, Factory, ShieldCheck, Award, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary-900/70 z-10"></div>
          <img 
            src="/images/hero_fabric.png" 
            alt="Textile Loom" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-light-100 mb-6 leading-tight">
            Trusted Custom Fabric Manufacturer for 30+ Years
          </h1>
          <p className="text-xl md:text-2xl text-light-200 mb-10 font-light">
            Blending traditional craftsmanship with modern production technology to deliver premium B2B textiles.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/contact" 
              className="bg-accent-500 text-primary-900 px-8 py-4 rounded font-bold text-lg hover:bg-accent-600 transition-colors flex items-center group w-full sm:w-auto justify-center"
            >
              Get a Quote <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/products" 
              className="bg-transparent border-2 border-light-100 text-light-100 px-8 py-4 rounded font-bold text-lg hover:bg-light-100 hover:text-primary-900 transition-colors w-full sm:w-auto justify-center"
            >
              Explore Our Fabrics
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-primary-800 py-12 border-b border-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Award className="text-accent-500 mb-3" size={40} />
              <h3 className="text-3xl font-serif font-bold text-light-100">30+</h3>
              <p className="text-primary-400 font-medium">Years Experience</p>
            </div>
            <div className="flex flex-col items-center">
              <Factory className="text-accent-500 mb-3" size={40} />
              <h3 className="text-3xl font-serif font-bold text-light-100">State-of-the-art</h3>
              <p className="text-primary-400 font-medium">Manufacturing</p>
            </div>
            <div className="flex flex-col items-center">
              <ShieldCheck className="text-accent-500 mb-3" size={40} />
              <h3 className="text-3xl font-serif font-bold text-light-100">100%</h3>
              <p className="text-primary-400 font-medium">Quality Assurance</p>
            </div>
            <div className="flex flex-col items-center">
              <Globe className="text-accent-500 mb-3" size={40} />
              <h3 className="text-3xl font-serif font-bold text-light-100">Global</h3>
              <p className="text-primary-400 font-medium">Export Reach</p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-light-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold tracking-widest text-accent-600 uppercase mb-3">Our Legacy</h2>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-primary-900 mb-6 leading-tight">
                Crafting Excellence Since 1993
              </h3>
              <p className="text-primary-700 text-lg mb-6 leading-relaxed">
                Neeraj Knitwears is a legacy manufacturer based in Ludhiana, Punjab. For over three decades, we have been the trusted partner for garment brands, exporters, and wholesalers seeking premium custom fabrics.
              </p>
              <p className="text-primary-700 text-lg mb-8 leading-relaxed">
                We blend traditional textile craftsmanship with cutting-edge production technology to deliver superior PC & Spun Fabrics, Sportswear, Velvet, and intricate Jacquards.
              </p>
              <ul className="space-y-4 mb-8">
                {['Custom Fabric Engineering', 'High-Volume Production Capacity', 'Strict Quality Control', 'Timely Global Delivery'].map((item, idx) => (
                  <li key={idx} className="flex items-center text-primary-800 font-medium">
                    <CheckCircle className="text-accent-500 mr-3 shrink-0" size={20} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center font-bold text-primary-900 border-b-2 border-accent-500 pb-1 hover:text-accent-600 transition-colors group">
                Read Our Full Story <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            <div className="relative h-[600px] rounded-xl overflow-hidden shadow-2xl">
              <img 
                src="/images/colorful_stack.png" 
                alt="Fabric Close Up" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-primary-900 text-light-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold tracking-widest text-accent-500 uppercase mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-serif font-bold mb-6">Premium Fabric Categories</h3>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'PC & Spun Fabrics', img: 'https://images.unsplash.com/photo-1596700676451-2d7cce5e6900?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { title: 'Sportswear', img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { title: 'Velvet', img: 'https://images.unsplash.com/photo-1584282717326-80f0c0576352?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { title: 'Winter Fabrics', img: 'https://images.unsplash.com/photo-1606509037303-34e819bda7c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { title: 'Jacquard Fabric', img: 'https://images.unsplash.com/photo-1550974483-e18e001c2331?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
              { title: 'Other Fabrics', img: 'https://images.unsplash.com/photo-1544441893-675973e31985?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80' },
            ].map((cat, idx) => (
              <Link to={`/products`} key={idx} className="group relative h-80 overflow-hidden rounded-lg bg-primary-800">
                <div className="absolute inset-0 bg-primary-900/40 group-hover:bg-primary-900/20 transition-all z-10"></div>
                <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute bottom-0 left-0 p-6 z-20">
                  <h4 className="text-2xl font-serif font-bold text-light-100 group-hover:text-accent-500 transition-colors">{cat.title}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
