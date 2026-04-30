import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '../store/useCartStore';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCartStore();
  const navigate = useNavigate();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 0 ? (subtotal > 300 ? 0 : 35) : 0;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
        <div className="w-48 h-48 bg-primary-50 rounded-full flex items-center justify-center mb-6 text-primary-300">
          <ShoppingBag size={80} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">ตะกร้าของคุณว่างเปล่า</h2>
        <p className="text-gray-500 mb-8 text-center max-w-sm">
          ยังไม่มีเมนูในตะกร้า ลองดูเมนูแนะนำหรือโปรโมชันของเราสิ
        </p>
        <Link
          to="/menu"
          className="inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-primary-500 hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1"
        >
          ดูเมนูอาหาร
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">ตะกร้าสินค้า</h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart Items */}
        <div className="lg:w-2/3 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="flex items-start bg-white p-4 rounded-2xl shadow-sm border border-gray-100 gap-4">
              <img
                src={item.image}
                alt={item.name}
                className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-xl shrink-0"
              />
              <div className="flex-grow flex flex-col justify-between min-h-[5rem] sm:min-h-[6rem]">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-gray-900 leading-tight line-clamp-2">{item.name}</h3>
                    <p className="text-xs text-gray-500 mt-1">{item.category}</p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 text-gray-300 hover:text-red-500 transition-colors shrink-0"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="font-bold text-lg text-primary-600">฿{item.price}</div>
                  <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 p-0.5">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-primary-600 hover:bg-white bg-white rounded-full transition-colors shadow-sm border border-gray-100"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 flex items-center justify-center text-white bg-primary-500 hover:bg-primary-600 rounded-full transition-colors shadow-sm"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="flex justify-end pt-4">
            <button 
              onClick={clearCart}
              className="text-sm text-red-500 font-medium hover:text-red-700 underline"
            >
              ล้างตะกร้าทั้งหมด
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-900 mb-6">สรุปคำสั่งซื้อ</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>ยอดรวม ({cart.reduce((acc, item) => acc + item.quantity, 0)} รายการ)</span>
                <span>฿{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>ค่าจัดส่ง</span>
                {deliveryFee === 0 ? (
                  <span className="text-primary-600 font-medium">ฟรี</span>
                ) : (
                  <span>฿{deliveryFee}</span>
                )}
              </div>
              {subtotal > 0 && subtotal <= 300 && (
                <div className="text-xs text-primary-600 bg-primary-50 p-3 rounded-xl border border-primary-100 flex items-start gap-2">
                  <div className="bg-white p-1 rounded-full"><Plus size={12} className="text-primary-500" /></div>
                  <span>สั่งเพิ่มอีก ฿{300 - subtotal} เพื่อรับสิทธิ์ส่งฟรี!</span>
                </div>
              )}
              
              <div className="pt-4 border-t border-gray-100">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">ยอดสุทธิ</span>
                  <span className="text-2xl font-bold text-primary-600">฿{total}</span>
                </div>
              </div>
            </div>

            {/* Promo code */}
            <div className="mb-6">
              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="โค้ดส่วนลด" 
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white text-sm"
                />
                <button className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap">
                  ใช้โค้ด
                </button>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1 flex justify-center items-center gap-2"
            >
              ดำเนินการชำระเงิน <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
