import React from 'react';
import { Leaf, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="hidden md:block bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-500 p-1.5 rounded-lg text-white">
                <Leaf size={20} />
              </div>
              <span className="font-bold text-xl text-gray-800">
                Fresh<span className="text-primary-500">Bite</span>
              </span>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed">
              สั่งอาหารออนไลน์ง่ายๆ ส่งตรงถึงหน้าบ้านคุณ อร่อย สะอาด รวดเร็ว พร้อมโปรโมชันมากมายทุกวัน
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-primary-50 flex items-center justify-center text-primary-600 hover:bg-primary-500 hover:text-white transition-colors">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">เมนูแนะนำ</h3>
            <ul className="space-y-3">
              <li><Link to="/menu" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">อาหารไทย</Link></li>
              <li><Link to="/menu" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">อาหารญี่ปุ่น</Link></li>
              <li><Link to="/menu" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">อาหารเพื่อสุขภาพ</Link></li>
              <li><Link to="/menu" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">เครื่องดื่มและของหวาน</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">ช่วยเหลือ</h3>
            <ul className="space-y-3">
              <li><Link to="#" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">ศูนย์ช่วยเหลือ</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">คำถามที่พบบ่อย (FAQ)</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">นโยบายความเป็นส่วนตัว</Link></li>
              <li><Link to="#" className="text-gray-500 hover:text-primary-500 text-sm transition-colors">เงื่อนไขการใช้บริการ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">ติดต่อเรา</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-primary-500 mt-0.5" />
                <span className="text-gray-500 text-sm">123 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพฯ 10110</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary-500" />
                <span className="text-gray-500 text-sm">02-123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary-500" />
                <span className="text-gray-500 text-sm">support@freshbite.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} FreshBite. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-50 rounded-md">Visa</span>
            <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-50 rounded-md">Mastercard</span>
            <span className="text-xs text-gray-400 font-medium px-2 py-1 bg-gray-50 rounded-md">PromptPay</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
