import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/useCartStore';
import { useUserStore } from '../store/useUserStore';
import toast from 'react-hot-toast';
import { MapPin, CreditCard, Banknote, User, Clock, Plus, Package, Wallet } from 'lucide-react';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCartStore();
  const { 
    isAuthenticated, user, savedAddresses, savedCards, addAddress, addCard,
    trueMoneyLinked, trueMoneyPhone, linkTrueMoney, walletBalance, withdrawWallet
  } = useUserStore();
  const navigate = useNavigate();

  const subtotal = getTotalPrice();
  const deliveryFee = subtotal > 0 ? (subtotal > 300 ? 0 : 35) : 0;
  const total = subtotal + deliveryFee;

  const [checkoutAsGuest, setCheckoutAsGuest] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [timeLeft, setTimeLeft] = useState(900);
  const [errors, setErrors] = useState({});

  const [isAddressExpanded, setIsAddressExpanded] = useState(
    !(isAuthenticated && savedAddresses && savedAddresses.length > 0)
  );

  const [selectedAddressId, setSelectedAddressId] = useState(
    isAuthenticated && savedAddresses && savedAddresses.length > 0 ? savedAddresses[0].id : 'new'
  );
  const [newAddress, setNewAddress] = useState({ name: '', phone: '', detail: '' });

  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [selectedCardId, setSelectedCardId] = useState(
    isAuthenticated && savedCards && savedCards.length > 0 ? savedCards[0].id : 'new'
  );
  const [newCard, setNewCard] = useState({ number: '', name: '', expiry: '', cvv: '' });

  // TrueMoney state
  const [trueMoneyStep, setTrueMoneyStep] = useState(1);
  const [tmPhone, setTmPhone] = useState('');
  const [tmOtp, setTmOtp] = useState('');

  useEffect(() => {
    if (showQR && timeLeft > 0) {
      const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
      return () => clearInterval(timer);
    }
  }, [showQR, timeLeft]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const getSelectedAddress = () => {
    if (selectedAddressId === 'new') return newAddress;
    return savedAddresses.find(a => a.id === selectedAddressId) || {};
  };

  const getSelectedCardDisplay = () => {
    if (selectedCardId === 'new') {
      return newCard.number && newCard.number.length >= 4 ? `•••• ${newCard.number.slice(-4)}` : '';
    }
    const card = savedCards.find(c => c.id === selectedCardId);
    return card ? `•••• ${card.last4}` : '';
  };

  const validate = () => {
    const newErrors = {};
    if (selectedAddressId === 'new') {
      if (!newAddress.name.trim()) newErrors.name = 'กรุณากรอกชื่อ-นามสกุล';
      if (!newAddress.phone.trim()) newErrors.phone = 'กรุณากรอกเบอร์โทรศัพท์';
      else if (!/^[0-9]{9,10}$/.test(newAddress.phone)) newErrors.phone = 'เบอร์โทรศัพท์ไม่ถูกต้อง';
      if (!newAddress.detail.trim()) newErrors.detail = 'กรุณากรอกที่อยู่จัดส่ง';
    }

    if (paymentMethod === 'credit_card' && selectedCardId === 'new') {
      if (!newCard.number.trim() || newCard.number.length < 15) newErrors.cardNumber = 'ข้อมูลบัตรไม่ครบถ้วน';
      if (!newCard.name.trim()) newErrors.cardName = 'กรุณากรอกชื่อบนบัตร';
      if (!newCard.expiry.trim()) newErrors.cardExpiry = 'กรุณากรอกวันหมดอายุ';
      if (!newCard.cvv.trim() || newCard.cvv.length < 3) newErrors.cardCvv = 'CVV ไม่ถูกต้อง';
    }

    return newErrors;
  };

  const handleVerifyPayment = () => {
    toast.success('ชำระเงินสำเร็จ! กำลังเตรียมจัดส่ง', { icon: '✅' });
    navigate('/tracking');
    setTimeout(() => clearCart(), 100);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      if (newErrors.name || newErrors.phone || newErrors.detail) {
        setIsAddressExpanded(true);
      }
      return;
    }

    if (isAuthenticated && selectedAddressId === 'new') {
      addAddress({ label: 'ที่อยู่ใหม่', name: newAddress.name, phone: newAddress.phone, detail: newAddress.detail });
    }

    if (paymentMethod === 'transfer') {
      setShowQR(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    } 
    
    if (paymentMethod === 'wallet') {
      if (walletBalance < total) {
        toast.error('ยอดเงินใน FreshWallet ไม่เพียงพอ กรุณาเติมเงินหรือเปลี่ยนวิธีชำระเงิน');
        return;
      }
      withdrawWallet(total);
      toast.success('ชำระเงินผ่าน FreshWallet สำเร็จ!', { icon: '💳' });
      navigate('/tracking');
      setTimeout(() => clearCart(), 100);
      return;
    }

    if (paymentMethod === 'truemoney') {
      if (!trueMoneyLinked) {
        toast.error('กรุณาผูกบัญชี TrueMoney Wallet ก่อนชำระเงิน');
        return;
      }
      toast.success('ชำระเงินผ่าน TrueMoney Wallet สำเร็จ!', { icon: '📱' });
      navigate('/tracking');
      setTimeout(() => clearCart(), 100);
      return;
    }

    if (paymentMethod === 'credit_card') {
      if (isAuthenticated && selectedCardId === 'new') {
        const last4 = newCard.number.slice(-4);
        addCard({ last4, brand: 'Visa', name: newCard.name });
      }
      toast.success('ชำระเงินผ่านบัตรเครดิตสำเร็จ!', { icon: '💳' });
      navigate('/tracking');
      setTimeout(() => clearCart(), 100);
      return;
    }

    if (paymentMethod === 'cash') {
      toast('กรุณาเตรียมเงินสดให้พร้อมสำหรับชำระกับพนักงานจัดส่ง', { icon: '💵', duration: 4000 });
      navigate('/tracking');
      setTimeout(() => clearCart(), 100);
      return;
    }
  };

  if (cart.length === 0 && !showQR) {
    navigate('/cart');
    return null;
  }

  if (!isAuthenticated && !checkoutAsGuest) {
    return (
      <div className="fixed inset-0 bg-gray-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl animate-in zoom-in duration-300">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6 text-primary-600">
            <User size={40} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">เข้าสู่ระบบก่อนสั่งซื้อ?</h2>
          <p className="text-gray-500 mb-8">สมาชิกจะได้รับส่วนลดพิเศษ สะสมแต้ม และใช้ที่อยู่ที่บันทึกไว้ได้</p>
          <div className="space-y-3">
            <button 
              onClick={() => navigate('/login')} 
              className="w-full py-3.5 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30"
            >
              เข้าสู่ระบบ / สมัครสมาชิก
            </button>
            <button 
              onClick={() => setCheckoutAsGuest(true)} 
              className="w-full py-3.5 bg-gray-50 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors border border-gray-200"
            >
              สั่งซื้อแบบไม่ระบุตัวตน (Guest)
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">ชำระเงิน</h1>

      {showQR ? (
        <div className="max-w-2xl mx-auto bg-white p-6 sm:p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">ชำระเงินผ่าน PromptPay</h2>
          <p className="text-gray-500 mb-8">สแกน QR Code ด้านล่างเพื่อชำระเงิน</p>
          
          <div className="bg-gray-50 p-6 rounded-3xl mb-6 border-2 border-dashed border-gray-200 relative overflow-hidden">
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
              alt="PromptPay QR Code" 
              className="w-48 h-48 sm:w-64 sm:h-64 object-contain mix-blend-multiply opacity-80 relative z-10"
            />
          </div>

          <div className="text-2xl font-bold text-primary-600 mb-4">
            ยอดชำระ: ฿{total}
          </div>

          <div className="flex items-center gap-2 text-orange-600 bg-orange-50 px-5 py-2.5 rounded-full mb-8">
            <Clock size={20} />
            <span className="font-bold text-lg">{formatTime(timeLeft)}</span>
            <span className="font-medium text-sm ml-1">นาที</span>
          </div>

          <div className="w-full max-w-sm space-y-4">
            <button
              onClick={handleVerifyPayment}
              className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1"
            >
              ตรวจสอบการชำระเงิน
            </button>
            <button
              onClick={() => setShowQR(false)}
              className="w-full py-4 bg-white text-gray-600 rounded-xl font-medium hover:bg-gray-50 border border-gray-200 transition-colors"
            >
              ยกเลิก/เปลี่ยนวิธีชำระเงิน
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column: Address and Order Summary */}
          <div className="lg:w-2/3 space-y-6">
            
            {/* Address Section */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MapPin size={24} className="text-primary-500" />
                  ข้อมูลการจัดส่ง
                </div>
                {!isAddressExpanded && (
                  <button type="button" onClick={() => setIsAddressExpanded(true)} className="text-sm text-primary-600 font-bold hover:underline bg-primary-50 px-3 py-1.5 rounded-lg">
                    เปลี่ยนที่อยู่
                  </button>
                )}
              </h2>
              
              {!isAddressExpanded ? (
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-start gap-3">
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-bold text-gray-900">{getSelectedAddress().name || user?.name || 'ลูกค้า'}</span>
                      {getSelectedAddress().label && (
                        <span className="text-[10px] font-bold bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">{getSelectedAddress().label}</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mb-1">{getSelectedAddress().detail}</p>
                    <p className="text-sm text-gray-500">โทร: {getSelectedAddress().phone || '0812345678'}</p>
                  </div>
                </div>
              ) : (
                <div className="animate-in fade-in duration-300">
                  {isAuthenticated && savedAddresses && savedAddresses.length > 0 && (
                    <div className="mb-6 space-y-3">
                      <label className="block text-sm font-medium text-gray-700 mb-2">เลือกที่อยู่ที่บันทึกไว้</label>
                      {savedAddresses.map((addr) => (
                        <label key={addr.id} className={`flex items-start p-4 border rounded-2xl cursor-pointer transition-colors ${selectedAddressId === addr.id ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500' : 'border-gray-200 hover:bg-gray-50'}`}>
                          <input
                            type="radio"
                            name="addressSelection"
                            value={addr.id}
                            checked={selectedAddressId === addr.id}
                            onChange={() => setSelectedAddressId(addr.id)}
                            className="mt-1 text-primary-600 focus:ring-primary-500"
                          />
                          <div className="ml-3">
                            <p className="font-bold text-gray-900">{addr.label}</p>
                            <p className="text-sm text-gray-500 mt-1">{addr.detail}</p>
                          </div>
                        </label>
                      ))}
                      <label className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-colors ${selectedAddressId === 'new' ? 'border-primary-500 bg-primary-50 ring-1 ring-primary-500' : 'border-gray-200 hover:bg-gray-50'}`}>
                        <input
                          type="radio"
                          name="addressSelection"
                          value="new"
                          checked={selectedAddressId === 'new'}
                          onChange={() => setSelectedAddressId('new')}
                          className="text-primary-600 focus:ring-primary-500"
                        />
                        <div className="ml-3 flex items-center gap-2 text-primary-600 font-bold">
                          <Plus size={18} /> เพิ่มที่อยู่ใหม่
                        </div>
                      </label>
                    </div>
                  )}

                  {selectedAddressId === 'new' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-2xl border border-gray-100">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                        <input
                          type="text"
                          value={newAddress.name}
                          onChange={(e) => setNewAddress({...newAddress, name: e.target.value})}
                          className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.name ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}
                          placeholder="นาย ทดสอบ ระบบ"
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">เบอร์โทรศัพท์ <span className="text-red-500">*</span></label>
                        <input
                          type="tel"
                          value={newAddress.phone}
                          onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                          className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.phone ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}
                          placeholder="0812345678"
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                      </div>
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-1">รายละเอียดที่อยู่ (บ้านเลขที่, ซอย, ถนน) <span className="text-red-500">*</span></label>
                        <textarea
                          value={newAddress.detail}
                          onChange={(e) => setNewAddress({...newAddress, detail: e.target.value})}
                          rows={3}
                          className={`w-full px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 ${errors.detail ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'}`}
                          placeholder="เช่น 123/45 คอนโด ABC ชั้น 5 ห้อง 501..."
                        />
                        {errors.detail && <p className="text-red-500 text-xs mt-1">{errors.detail}</p>}
                      </div>
                    </div>
                  )}

                  <div className="mt-4 flex justify-end">
                    <button 
                      type="button" 
                      onClick={() => {
                        const errs = validate();
                        if (selectedAddressId === 'new' && (errs.name || errs.phone || errs.detail)) {
                          setErrors(errs);
                          return;
                        }
                        setIsAddressExpanded(false);
                      }} 
                      className="px-6 py-2.5 bg-primary-500 text-white rounded-xl font-bold hover:bg-primary-600 transition-colors"
                    >
                      ยืนยันที่อยู่
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Order Summary Section */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Package size={24} className="text-primary-500" />
                สรุปคำสั่งซื้อ
              </h2>
              
              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between items-start gap-4">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded bg-primary-50 flex items-center justify-center text-primary-600 font-bold text-sm shrink-0">
                        {item.quantity}x
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900 leading-tight">{item.name}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-gray-900 whitespace-nowrap">฿{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3 bg-gray-50 -mx-6 -mb-6 p-6 rounded-b-3xl">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>ยอดรวม</span>
                  <span>฿{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>ค่าจัดส่ง</span>
                  {deliveryFee === 0 ? (
                    <span className="text-primary-600 font-bold">ฟรี</span>
                  ) : (
                    <span>฿{deliveryFee}</span>
                  )}
                </div>
                
                {!checkoutAsGuest && (
                  <div className="pt-2">
                     <div className="flex gap-2">
                      <input 
                        type="text" 
                        placeholder="โค้ดส่วนลด" 
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                      />
                      <button type="button" className="px-5 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors whitespace-nowrap">
                        ใช้โค้ด
                      </button>
                    </div>
                  </div>
                )}
                
                <div className="pt-4 border-t border-gray-200 flex justify-between items-center mt-2">
                  <span className="text-lg font-bold text-gray-900">ยอดสุทธิ</span>
                  <span className="text-2xl font-bold text-primary-600">฿{total}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Payment Method */}
          <div className="lg:w-1/3">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Banknote size={24} className="text-primary-500" />
                วิธีชำระเงิน
              </h2>
              
              <div className="space-y-3 mb-8">
                {/* Cash */}
                <label className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-colors ${paymentMethod === 'cash' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <Banknote size={20} className={paymentMethod === 'cash' ? 'text-primary-600' : 'text-gray-400'} />
                    <span className="font-bold text-gray-900 text-sm">เงินสด</span>
                  </div>
                  <input type="radio" name="paymentMethod" value="cash" checked={paymentMethod === 'cash'} onChange={(e) => setPaymentMethod(e.target.value)} className="text-primary-600 w-4 h-4" />
                </label>

                {/* PromptPay */}
                <label className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-colors ${paymentMethod === 'transfer' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={paymentMethod === 'transfer' ? 'text-primary-600' : 'text-gray-400'}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                    <span className="font-bold text-gray-900 text-sm">พร้อมเพย์</span>
                  </div>
                  <input type="radio" name="paymentMethod" value="transfer" checked={paymentMethod === 'transfer'} onChange={(e) => setPaymentMethod(e.target.value)} className="text-primary-600 w-4 h-4" />
                </label>

                {/* TrueMoney Wallet */}
                <div className={`border rounded-2xl transition-colors overflow-hidden ${paymentMethod === 'truemoney' ? 'border-orange-500 bg-orange-50/50' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <label className="flex items-center justify-between p-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-[10px] ${paymentMethod === 'truemoney' ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>TW</div>
                      <span className="font-bold text-gray-900 text-sm">TrueMoney Wallet</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {paymentMethod === 'truemoney' && trueMoneyLinked && (
                        <span className="text-xs font-bold text-orange-600 bg-white px-2.5 py-1 rounded-md border border-orange-200 shadow-sm">{trueMoneyPhone}</span>
                      )}
                      <input type="radio" name="paymentMethod" value="truemoney" checked={paymentMethod === 'truemoney'} onChange={(e) => setPaymentMethod(e.target.value)} className="text-orange-500 focus:ring-orange-500 w-4 h-4" />
                    </div>
                  </label>

                  {paymentMethod === 'truemoney' && !trueMoneyLinked && (
                    <div className="px-4 pb-4 pt-2 border-t border-orange-100 bg-white">
                      {trueMoneyStep === 1 ? (
                        <div className="space-y-3">
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">เบอร์โทรศัพท์ที่ผูกกับ TrueMoney</label>
                          <div className="flex gap-2">
                            <input 
                              type="tel" 
                              maxLength="10"
                              value={tmPhone} 
                              onChange={e => setTmPhone(e.target.value.replace(/\D/g, ''))} 
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500" 
                              placeholder="08xxxxxxxx" 
                            />
                            <button 
                              type="button" 
                              onClick={() => { 
                                if(tmPhone.length >= 9) setTrueMoneyStep(2); 
                                else toast.error('เบอร์โทรศัพท์ไม่ถูกต้อง'); 
                              }} 
                              className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-xl hover:bg-orange-600 whitespace-nowrap transition-colors"
                            >
                              รับ OTP
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3 animate-in fade-in">
                          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">รหัส OTP (6 หลัก) ส่งไปที่ {tmPhone}</label>
                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              maxLength="6" 
                              value={tmOtp} 
                              onChange={e => setTmOtp(e.target.value.replace(/\D/g, ''))} 
                              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-orange-500 text-center tracking-widest text-lg font-medium" 
                              placeholder="000000" 
                            />
                            <button 
                              type="button" 
                              onClick={() => { 
                                if(tmOtp.length === 6) { 
                                  linkTrueMoney(tmPhone); 
                                  toast.success('ผูกบัญชี TrueMoney สำเร็จ!', { icon: '✅' }); 
                                } else {
                                  toast.error('รหัส OTP ไม่ถูกต้อง'); 
                                }
                              }} 
                              className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-xl hover:bg-orange-600 whitespace-nowrap transition-colors"
                            >
                              ยืนยัน
                            </button>
                          </div>
                          <button type="button" onClick={() => setTrueMoneyStep(1)} className="text-[10px] text-orange-600 font-bold hover:underline">เปลี่ยนเบอร์โทรศัพท์</button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* FreshWallet Option */}
                {isAuthenticated && (
                  <label className={`flex items-center justify-between p-4 border rounded-2xl cursor-pointer transition-colors ${paymentMethod === 'wallet' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                    <div className="flex items-center gap-3">
                      <Wallet size={20} className={paymentMethod === 'wallet' ? 'text-primary-600' : 'text-gray-400'} />
                      <span className="font-bold text-gray-900 text-sm">FreshWallet (กระเป๋าเงิน)</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-primary-700 tracking-wide bg-white px-2.5 py-1 rounded-md border border-primary-200 shadow-sm">
                        ฿{walletBalance.toLocaleString('th-TH')}
                      </span>
                      <input type="radio" name="paymentMethod" value="wallet" checked={paymentMethod === 'wallet'} onChange={(e) => setPaymentMethod(e.target.value)} className="text-primary-600 w-4 h-4" />
                    </div>
                  </label>
                )}

                {/* Credit Card */}
                <div className={`border rounded-2xl transition-colors overflow-hidden ${paymentMethod === 'credit_card' ? 'border-primary-500 bg-primary-50' : 'border-gray-200 hover:bg-gray-50'}`}>
                  <label className="flex items-center justify-between p-4 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <CreditCard size={20} className={paymentMethod === 'credit_card' ? 'text-primary-600' : 'text-gray-400'} />
                      <span className="font-bold text-gray-900 text-sm">บัตรเครดิต</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {paymentMethod === 'credit_card' && getSelectedCardDisplay() && (
                        <span className="text-xs font-bold text-primary-700 tracking-widest bg-white px-2.5 py-1 rounded-md border border-primary-200 shadow-sm">{getSelectedCardDisplay()}</span>
                      )}
                      <input type="radio" name="paymentMethod" value="credit_card" checked={paymentMethod === 'credit_card'} onChange={(e) => setPaymentMethod(e.target.value)} className="text-primary-600 w-4 h-4" />
                    </div>
                  </label>
                  
                  {paymentMethod === 'credit_card' && (
                    <div className="px-4 pb-4 pt-2 border-t border-primary-100 bg-white">
                      {isAuthenticated && savedCards && savedCards.length > 0 && (
                        <div className="mb-4 pt-2 space-y-2">
                          <label className="block text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">เลือกบัตร</label>
                          {savedCards.map(card => (
                            <label key={card.id} className={`flex items-center p-3 border rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors ${selectedCardId === card.id ? 'border-primary-500 ring-1 ring-primary-500' : 'border-gray-200'}`}>
                              <input type="radio" name="cardSelection" value={card.id} checked={selectedCardId === card.id} onChange={() => setSelectedCardId(card.id)} className="text-primary-600 focus:ring-primary-500 mr-3 w-4 h-4" />
                              <CreditCard size={18} className="text-gray-400 mr-2" />
                              <span className="font-bold text-sm text-gray-700 flex-grow">{card.brand} •••• {card.last4}</span>
                            </label>
                          ))}
                          <label className={`flex items-center p-3 border rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors ${selectedCardId === 'new' ? 'border-primary-500 ring-1 ring-primary-500' : 'border-gray-200'}`}>
                            <input type="radio" name="cardSelection" value="new" checked={selectedCardId === 'new'} onChange={() => setSelectedCardId('new')} className="text-primary-600 focus:ring-primary-500 mr-3 w-4 h-4" />
                            <Plus size={18} className="text-primary-600 mr-2" />
                            <span className="font-bold text-sm text-primary-600">เพิ่มบัตรใบใหม่</span>
                          </label>
                        </div>
                      )}

                      {selectedCardId === 'new' && (
                        <div className="grid grid-cols-2 gap-3 pt-2">
                          <div className="col-span-2">
                            <input type="text" maxLength="16" value={newCard.number} onChange={(e) => setNewCard({...newCard, number: e.target.value.replace(/\D/g, '')})} className={`w-full px-3 py-2.5 text-sm border rounded-xl ${errors.cardNumber ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:ring-2 focus:ring-primary-500 outline-none`} placeholder="หมายเลขบัตร 16 หลัก" />
                            {errors.cardNumber && <p className="text-red-500 text-[10px] mt-1">{errors.cardNumber}</p>}
                          </div>
                          <div className="col-span-2">
                            <input type="text" value={newCard.name} onChange={(e) => setNewCard({...newCard, name: e.target.value})} className={`w-full px-3 py-2.5 text-sm border rounded-xl ${errors.cardName ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:ring-2 focus:ring-primary-500 outline-none`} placeholder="ชื่อบนบัตร (ภาษาอังกฤษ)" />
                          </div>
                          <div>
                            <input type="text" maxLength="5" value={newCard.expiry} onChange={(e) => setNewCard({...newCard, expiry: e.target.value})} className={`w-full px-3 py-2.5 text-sm border rounded-xl ${errors.cardExpiry ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:ring-2 focus:ring-primary-500 outline-none`} placeholder="MM/YY" />
                          </div>
                          <div>
                            <input type="password" maxLength="3" value={newCard.cvv} onChange={(e) => setNewCard({...newCard, cvv: e.target.value.replace(/\D/g, '')})} className={`w-full px-3 py-2.5 text-sm border rounded-xl ${errors.cardCvv ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-gray-50'} focus:ring-2 focus:ring-primary-500 outline-none`} placeholder="CVV" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1"
                >
                  {paymentMethod === 'transfer' ? 'ดำเนินการชำระเงิน' : 'ยืนยันสั่งซื้อ'}
                </button>
              </div>
            </div>
          </div>

        </form>
      )}
    </div>
  );
};

export default Checkout;
