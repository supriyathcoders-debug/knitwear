import { useState } from 'react';
import { Filter, Search } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const categories = [
  'All',
  'PC & Spun Fabrics',
  'Sportswear',
  'Velvet',
  'Winter Fabrics',
  'Jacquard Fabric',
  'Other Fabrics'
];

const products = [
  { id: 1, name: 'GeoWeave Jacquard Collection 1', category: 'Jacquard Fabric', gsm: '220-280', comp: '100% Polyester', width: '58/60"', img: '/images/geoweave_jacquard.png' },
  { id: 2, name: 'Premium Pastel Ribbed Knit', category: 'PC & Spun Fabrics', gsm: '180-200', comp: '60% Cotton 40% Poly', width: '48"', img: '/images/pastel_ribbed.png' },
  { id: 3, name: 'ActiveDry Sportswear Mesh', category: 'Sportswear', gsm: '140-160', comp: '95% Poly 5% Spandex', width: '60"', img: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
  { id: 4, name: 'Royal Crush Velvet', category: 'Velvet', gsm: '280-320', comp: '100% Polyester', width: '54"', img: 'https://images.unsplash.com/photo-1584282717326-80f0c0576352?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80' },
  { id: 5, name: 'Jacquard Bloom 3', category: 'Jacquard Fabric', gsm: '300-350', comp: 'Cotton/Poly Blend', width: '60"', img: '/images/jacquard_bloom.png' },
  { id: 6, name: 'Classic Woven Jacquard Series 2', category: 'Jacquard Fabric', gsm: '200-240', comp: 'Viscose/Poly', width: '58"', img: '/images/classic_woven.png' },
];

const Products = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const initialCategory = searchParams.get('category');
  
  // Convert URL param to category name
  const mapParamToCategory = (param) => {
    if (!param) return 'All';
    const mapping = {
      'pc-spun': 'PC & Spun Fabrics',
      'sportswear': 'Sportswear',
      'velvet': 'Velvet',
      'jacquard': 'Jacquard Fabric',
      'winter': 'Winter Fabrics'
    };
    return mapping[param] || 'All';
  };

  const [activeCategory, setActiveCategory] = useState(mapParamToCategory(initialCategory));
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-24 pb-12 bg-light-100 min-h-screen">
      <div className="bg-primary-900 text-light-100 py-16 px-4 mt-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">Our Fabric Collection</h1>
          <p className="text-lg text-primary-400 max-w-2xl mx-auto">
            Explore our diverse range of premium quality fabrics tailored for your B2B manufacturing needs.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-primary-100 sticky top-32">
            <h3 className="font-serif text-xl font-bold text-primary-900 mb-6 flex items-center">
              <Filter className="mr-2" size={20} /> Categories
            </h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category}>
                  <button
                    onClick={() => setActiveCategory(category)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                      activeCategory === category 
                        ? 'bg-primary-900 text-light-100 font-medium' 
                        : 'text-primary-700 hover:bg-primary-100'
                    }`}
                  >
                    {category}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product Grid */}
        <div className="w-full lg:w-3/4">
          <div className="mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl font-serif font-bold text-primary-900">{activeCategory} Fabrics</h2>
            <div className="relative w-full sm:w-64">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-primary-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-500 bg-white"
              />
              <Search className="absolute left-3 top-2.5 text-primary-400" size={18} />
            </div>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-primary-100 hover:shadow-lg transition-shadow group">
                <div className="h-48 overflow-hidden">
                  <img src={product.img} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <span className="text-xs font-bold tracking-wider text-accent-600 uppercase mb-2 block">{product.category}</span>
                  <h3 className="text-lg font-serif font-bold text-primary-900 mb-4">{product.name}</h3>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-500">GSM</span>
                      <span className="font-medium text-primary-900">{product.gsm}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-500">Width</span>
                      <span className="font-medium text-primary-900">{product.width}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-primary-500">Comp.</span>
                      <span className="font-medium text-primary-900">{product.comp}</span>
                    </div>
                  </div>

                  <a 
                    href={`/contact?product=${encodeURIComponent(product.name)}`}
                    className="block w-full text-center bg-primary-900 text-light-100 py-2 rounded font-medium hover:bg-accent-600 hover:text-primary-900 transition-colors"
                  >
                    Enquiry Now
                  </a>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-primary-100">
              <p className="text-primary-500 text-lg">No products found matching your criteria.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Products;
