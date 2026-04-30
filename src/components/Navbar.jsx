import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Leaf, Home as HomeIcon, Search } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';
import { useUserStore } from '../store/useUserStore';
import { motion } from 'framer-motion';

const Navbar = () => {
  const location = useLocation();
  const totalItems = useCartStore((state) => state.getTotalItems());
  const { isAuthenticated, user } = useUserStore();

  const links = [
    { name: 'หน้าแรก', path: '/' },
    { name: 'เมนูอาหาร', path: '/menu' },
    { name: 'โปรโมชัน', path: '/promotions' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Navbar */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-primary-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-primary-500 p-2 rounded-xl text-white group-hover:bg-primary-600 transition-colors">
                <Leaf size={24} />
              </div>
              <span className="font-bold text-xl text-gray-800 tracking-tight">
                Fresh<span className="text-primary-500">Bite</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-1 py-2 text-sm font-medium transition-colors ${
                    isActive(link.path) ? 'text-primary-600' : 'text-gray-600 hover:text-primary-500'
                  }`}
                >
                  {link.name}
                  {isActive(link.path) && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 rounded-t-full"
                      initial={false}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Desktop Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <Link to="/cart" className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors">
                <ShoppingCart size={24} />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full border-2 border-white"
                  >
                    {totalItems}
                  </motion.span>
                )}
              </Link>
              {isAuthenticated ? (
                <Link to="/profile" className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">
                    {user?.name?.[0] || 'U'}
                  </div>
                  <span className="text-sm font-medium">{user?.name}</span>
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary-500 rounded-full hover:bg-primary-600 shadow-sm shadow-primary-500/30 transition-all hover:-translate-y-0.5"
                >
                  <User size={18} />
                  เข้าสู่ระบบ
                </Link>
              )}
            </div>
            
            {/* Mobile Top Right - Empty or optional (Logo is centered or left aligned) */}
            <div className="md:hidden flex items-center">
              {/* Optional: could place a notification icon here */}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          <Link 
            to="/" 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive('/') ? 'text-primary-500' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <HomeIcon size={24} className={isActive('/') ? 'fill-primary-100' : ''} />
            <span className="text-[10px] font-medium">หน้าแรก</span>
          </Link>
          
          <Link 
            to="/menu" 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive('/menu') ? 'text-primary-500' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <Search size={24} />
            <span className="text-[10px] font-medium">เมนูอาหาร</span>
          </Link>

          <Link 
            to="/cart" 
            className={`relative flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive('/cart') ? 'text-primary-500' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <div className="relative">
              <ShoppingCart size={24} className={isActive('/cart') ? 'fill-primary-100' : ''} />
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-2 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full">
                  {totalItems}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">ตะกร้า</span>
          </Link>

          <Link 
            to={isAuthenticated ? "/profile" : "/login"} 
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive('/login') || isActive('/profile') ? 'text-primary-500' : 'text-gray-500 hover:text-gray-900'}`}
          >
            <User size={24} className={isActive('/login') || isActive('/profile') ? 'fill-primary-100' : ''} />
            <span className="text-[10px] font-medium">{isAuthenticated ? 'โปรไฟล์' : 'เข้าสู่ระบบ'}</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
