import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Flame, ShoppingCart, Tag, Copy, Plus } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import toast from 'react-hot-toast';
import { mockProducts, mockCategories } from '../data/mockData';
import FoodModal from '../components/FoodModal';

const Home = () => {
  const addToCart = useCartStore((state) => state.addToCart);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleAddToCart = (product, qty = 1) => {
    addToCart(product, qty);
    toast.success(`เพิ่ม ${product.name} ลงตะกร้าแล้ว!`);
  };

  const copyPromo = (code) => {
    navigator.clipboard.writeText(code);
    toast.success(`คัดลอกโค้ด ${code} แล้ว!`, { icon: '✂️' });
  };

  return (
    <div className="pb-16 md:pb-0">
      {/* Hero Section */}
      <section className="relative bg-primary-50 pt-8 pb-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-0 -left-20 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob" />
          <div className="absolute top-0 -right-20 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-2xl opacity-70 animate-blob animation-delay-2000" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="md:w-1/2 space-y-4 md:space-y-6 text-center md:text-left pt-4 md:pt-0"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 text-primary-700 font-bold text-xs md:text-sm shadow-sm mx-auto md:mx-0">
                <Flame size={16} className="text-orange-500" />
                ส่งฟรีสำหรับออเดอร์แรก! ใช้โค้ด: FIRSTFREE
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                หิวเมื่อไหร่ <br/>
                ก็สั่งเลยที่ <span className="text-primary-500">FreshBite</span>
              </h1>
              <p className="text-base md:text-lg text-gray-600 px-4 md:px-0">
                รวมร้านเด็ด เมนูดัง พร้อมส่งตรงถึงหน้าบ้านคุณภายใน 30 นาที 
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center md:justify-start">
                <Link to="/menu" className="inline-flex justify-center items-center gap-2 px-8 py-3.5 bg-primary-500 text-white rounded-full font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30">
                  สั่งอาหารเลย
                  <ArrowRight size={18} />
                </Link>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:w-1/2 w-full max-w-sm md:max-w-none mx-auto"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-400 to-primary-200 rounded-[2rem] md:rounded-full blur-2xl opacity-30"></div>
                <img 
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" 
                  alt="Delicious food delivery" 
                  className="relative z-10 w-full h-auto rounded-[2rem] shadow-xl border-4 border-white object-cover aspect-video md:aspect-[4/3]"
                />
                
                {/* Floating card */}
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="absolute -bottom-4 -right-2 md:-bottom-6 md:-left-6 bg-white p-3 md:p-4 rounded-xl shadow-xl z-20 flex items-center gap-3"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-primary-100 rounded-full flex items-center justify-center text-lg md:text-xl">
                    ⏱️
                  </div>
                  <div>
                    <p className="text-[10px] md:text-xs text-gray-500 font-bold">ส่งเร็วสุด</p>
                    <p className="font-bold text-sm md:text-base text-gray-900">15-30 นาที</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Promos & Banners (Mobile + Desktop) */}
      <section className="py-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
        <div className="flex gap-4 overflow-x-auto snap-x hide-scrollbar pb-4">
          <div className="min-w-[280px] sm:min-w-[320px] snap-center bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-4 md:p-5 text-white flex justify-between items-center shadow-lg shadow-orange-500/20">
            <div>
              <p className="text-xs font-bold text-orange-100 uppercase tracking-wider mb-1">ส่วนลดลูกค้าใหม่</p>
              <p className="text-xl md:text-2xl font-bold mb-1">ลดทันที 50฿</p>
              <p className="text-xs text-white/80">เมื่อสั่งขั้นต่ำ 150฿</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center border border-white/30 cursor-pointer hover:bg-white/30 transition-colors" onClick={() => copyPromo('NEW50')}>
              <p className="font-mono font-bold text-lg tracking-widest leading-none">NEW50</p>
              <p className="text-[9px] mt-1 flex items-center justify-center gap-1"><Copy size={10} /> คัดลอก</p>
            </div>
          </div>

          <div className="min-w-[280px] sm:min-w-[320px] snap-center bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl p-4 md:p-5 text-white flex justify-between items-center shadow-lg shadow-blue-500/20">
            <div>
              <p className="text-xs font-bold text-blue-100 uppercase tracking-wider mb-1">Flash Sale</p>
              <p className="text-xl md:text-2xl font-bold mb-1">ส่งฟรีทุกออเดอร์</p>
              <p className="text-xs text-white/80">เฉพาะเวลา 14:00 - 16:00</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-center border border-white/30 cursor-pointer hover:bg-white/30 transition-colors" onClick={() => copyPromo('FREEDEL')}>
              <p className="font-mono font-bold text-lg tracking-widest leading-none">FREEDEL</p>
              <p className="text-[9px] mt-1 flex items-center justify-center gap-1"><Copy size={10} /> คัดลอก</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 md:py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">หมวดหมู่ยอดฮิต</h2>
            <p className="text-sm md:text-base text-gray-500">เลือกหมวดหมู่อาหารที่คุณชื่นชอบ</p>
          </div>
          <Link to="/menu" className="text-primary-600 font-bold text-sm hover:text-primary-700 hidden sm:flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-full">
            ดูทั้งหมด <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="flex overflow-x-auto gap-3 pb-4 hide-scrollbar snap-x md:grid md:grid-cols-4 lg:grid-cols-8 md:overflow-visible md:pb-0 md:snap-none">
          {mockCategories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="min-w-[100px] snap-center md:min-w-0"
            >
              <Link to={`/menu?category=${category.name}`} className="flex flex-col items-center justify-center p-4 md:p-5 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-primary-200 hover:bg-primary-50/50 transition-all group h-full">
                <span className="text-3xl md:text-4xl mb-2 group-hover:scale-110 transition-transform">{category.icon}</span>
                <span className="font-bold text-xs md:text-sm text-gray-800 text-center whitespace-nowrap">{category.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section className="py-10 md:py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-6 md:mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">เมนูแนะนำสำหรับคุณ</h2>
            <p className="text-sm md:text-base text-gray-500">
              คัดสรรเมนูยอดฮิตจากร้านดัง อร่อยจนต้องบอกต่อ
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {mockProducts.filter(p => p.isRecommended).map((product) => (
            <div key={product.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all group flex flex-col h-full hover:border-primary-200">
              <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden cursor-pointer" onClick={() => setSelectedProduct(product)}>
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-bold text-gray-800 flex items-center gap-1 shadow-sm">
                  <Star size={10} className="text-yellow-400 fill-yellow-400" />
                  {product.rating}
                </div>
              </div>
              <div className="p-3 sm:p-4 md:p-5 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-sm sm:text-base md:text-lg text-gray-900 line-clamp-1 md:line-clamp-2 leading-tight cursor-pointer hover:text-primary-600" onClick={() => setSelectedProduct(product)}>{product.name}</h3>
                  <p className="text-gray-500 text-xs sm:text-sm line-clamp-1 md:line-clamp-2 mt-1 hidden sm:block">
                    {product.description}
                  </p>
                </div>
                <div className="flex justify-between items-end mt-3">
                  <span className="font-bold text-sm sm:text-base md:text-lg text-primary-600">฿{product.price}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                    className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-primary-50 text-primary-600 rounded-full hover:bg-primary-500 hover:text-white transition-colors shrink-0 shadow-sm"
                    aria-label="Customize and Add"
                  >
                    <Plus size={16} className="sm:w-5 sm:h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FoodModal 
        isOpen={!!selectedProduct} 
        product={selectedProduct} 
        onClose={() => setSelectedProduct(null)} 
        onAddToCart={handleAddToCart} 
      />
    </div>
  );
};

export default Home;
