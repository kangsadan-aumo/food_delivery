import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Star, Clock, Filter, ShoppingCart, Plus, Grid, List } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';
import { mockProducts, mockCategories } from '../data/mockData';
import FoodModal from '../components/FoodModal';

const Menu = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [selectedProduct, setSelectedProduct] = useState(null);
  
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    const category = searchParams.get('category');
    if (category) {
      setActiveCategory(category);
    }
  }, [searchParams]);

  const filteredProducts = mockProducts.filter((product) => {
    const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product, qty = 1) => {
    addToCart(product, qty);
    toast.success(`เพิ่ม ${product.name} ลงตะกร้าแล้ว!`);
  };

  return (
    <div className="pb-16 md:pb-0 min-h-screen bg-gray-50">
      {/* Header section */}
      <div className="bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col gap-4">
            
            {/* Search and View Toggle */}
            <div className="flex gap-2 w-full">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="ค้นหาเมนูอาหาร..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                />
              </div>
              <div className="flex bg-gray-100 p-1 rounded-xl shrink-0">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  <Grid size={20} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-white shadow-sm text-primary-600' : 'text-gray-500 hover:text-gray-900'}`}
                >
                  <List size={20} />
                </button>
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-1">
              <button
                onClick={() => {
                  setActiveCategory('All');
                  setSearchParams({});
                }}
                className={`whitespace-nowrap px-5 py-2 rounded-full font-bold text-sm transition-colors shrink-0 ${
                  activeCategory === 'All'
                    ? 'bg-primary-500 text-white shadow-md'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                ทั้งหมด
              </button>
              {mockCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.name);
                    setSearchParams({ category: category.name });
                  }}
                  className={`whitespace-nowrap px-5 py-2 rounded-full font-bold text-sm transition-colors shrink-0 flex items-center gap-1.5 ${
                    activeCategory === category.name
                      ? 'bg-primary-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <span>{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>
            
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">
          {activeCategory === 'All' ? 'เมนูทั้งหมด' : `หมวดหมู่: ${activeCategory}`}
          <span className="text-gray-500 text-base font-normal ml-2">({filteredProducts.length} รายการ)</span>
        </h1>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">ไม่พบเมนูอาหาร</h3>
            <p className="text-gray-500">ลองค้นหาด้วยคำอื่น หรือเลือกหมวดหมู่ใหม่</p>
          </div>
        ) : (
          <div className={`grid gap-3 sm:gap-4 md:gap-6 ${
            viewMode === 'grid' 
              ? 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}>
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedProduct(product)}
                className={`bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all cursor-pointer group hover:border-primary-200 flex ${viewMode === 'list' ? 'flex-row h-32 sm:h-36' : 'flex-col h-full'}`}
              >
                <div className={`relative overflow-hidden shrink-0 ${viewMode === 'list' ? 'w-32 sm:w-40 h-full' : 'h-32 sm:h-40 md:h-48 w-full'}`}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {viewMode === 'grid' && (
                    <>
                      <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                        <Star size={10} className="text-yellow-400 fill-yellow-400" />
                        {product.rating}
                      </div>
                      <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                        <Clock size={10} className="text-primary-500" />
                        {product.time}
                      </div>
                    </>
                  )}
                </div>
                
                <div className={`p-3 flex-grow flex flex-col justify-between ${viewMode === 'list' ? 'sm:p-4' : 'sm:p-4 md:p-5'}`}>
                  <div>
                    <h3 className={`font-bold text-gray-900 leading-tight group-hover:text-primary-600 line-clamp-2 ${viewMode === 'list' ? 'text-sm sm:text-lg mb-1' : 'text-sm sm:text-base md:text-lg'}`}>
                      {product.name}
                    </h3>
                    <p className={`text-gray-500 mt-1 line-clamp-1 sm:line-clamp-2 ${viewMode === 'list' ? 'text-xs sm:text-sm' : 'text-xs sm:text-sm hidden sm:block'}`}>
                      {product.description}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-end mt-2">
                    <span className="font-bold text-sm sm:text-base md:text-lg text-primary-600">฿{product.price}</span>
                    <button 
                      onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                      className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-primary-50 text-primary-600 rounded-full hover:bg-primary-500 hover:text-white transition-colors shrink-0 shadow-sm"
                    >
                      <Plus size={16} className="sm:w-5 sm:h-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <FoodModal 
        isOpen={!!selectedProduct} 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart} 
      />
    </div>
  );
};

export default Menu;
