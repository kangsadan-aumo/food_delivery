import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/useUserStore';
import toast from 'react-hot-toast';
import { Wallet as WalletIcon, ArrowLeft, ArrowUpRight, ArrowDownLeft, Landmark, History, CheckCircle2, QrCode, Download, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Wallet = () => {
  const { walletBalance, topUpWallet, withdrawWallet } = useUserStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('topup'); // topup, withdraw
  
  // Withdraw State
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [bankAccount, setBankAccount] = useState('');

  // Top-Up State
  const [topUpStep, setTopUpStep] = useState(1); // 1 = amount, 2 = method, 3 = payment
  const [topUpAmount, setTopUpAmount] = useState('');
  const [topUpMethod, setTopUpMethod] = useState(''); // 'qr' or 'bank'
  
  const mockHistory = [
    { id: 1, type: 'refund', title: 'คืนเงินออเดอร์ #FB-7451', amount: 120, date: '28 เม.ย. 2026 19:10' },
    { id: 2, type: 'topup', title: 'เติมเงินผ่าน PromptPay', amount: 500, date: '25 เม.ย. 2026 10:30' },
    { id: 3, type: 'payment', title: 'ชำระค่าอาหารออเดอร์ #FB-6320', amount: -450, date: '15 เม.ย. 2026 11:15' },
  ];

  const handleTopUpStep1 = (e) => {
    e.preventDefault();
    if (!topUpAmount || isNaN(topUpAmount) || topUpAmount <= 0) {
      toast.error('กรุณาระบุจำนวนเงินที่ถูกต้อง');
      return;
    }
    setTopUpStep(2);
  };

  const handleTopUpStep2 = (method) => {
    setTopUpMethod(method);
    setTopUpStep(3);
  };

  const handleConfirmTopUp = () => {
    topUpWallet(Number(topUpAmount));
    toast.success(`เติมเงิน ${topUpAmount} บาท สำเร็จแล้ว!`, { icon: '💰' });
    setTopUpAmount('');
    setTopUpMethod('');
    setTopUpStep(1);
    setActiveTab('topup');
  };

  const handleWithdraw = (e) => {
    e.preventDefault();
    if (!withdrawAmount || isNaN(withdrawAmount) || withdrawAmount <= 0) {
      toast.error('กรุณาระบุจำนวนเงินที่ถูกต้อง');
      return;
    }
    if (withdrawAmount > walletBalance) {
      toast.error('ยอดเงินในกระเป๋าไม่เพียงพอ');
      return;
    }
    if (!bankAccount || bankAccount.length < 10) {
      toast.error('กรุณาระบุเลขบัญชีให้ครบถ้วน');
      return;
    }
    withdrawWallet(Number(withdrawAmount));
    toast.success(`โอนเงิน ${withdrawAmount} บาท เข้าบัญชี ${bankAccount} สำเร็จแล้ว (ฟรีค่าธรรมเนียม)`);
    setWithdrawAmount('');
    setBankAccount('');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh]">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/profile')} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">กระเป๋าเงินของฉัน (FreshWallet)</h1>
      </div>

      <div className="bg-gradient-to-br from-primary-500 to-primary-700 rounded-3xl p-8 text-white shadow-lg shadow-primary-500/20 mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none"></div>
        <div className="flex items-center gap-2 text-primary-100 mb-2 relative z-10">
          <WalletIcon size={20} />
          <span>ยอดเงินคงเหลือ</span>
        </div>
        <div className="text-5xl font-bold mb-6 relative z-10 tracking-tight">
          ฿{walletBalance.toLocaleString('th-TH', { minimumFractionDigits: 2 })}
        </div>
        
        <div className="flex gap-4 relative z-10">
          <button 
            onClick={() => { setActiveTab('topup'); setTopUpStep(1); }}
            className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${activeTab === 'topup' ? 'bg-white text-primary-600 shadow-md' : 'bg-primary-600/50 hover:bg-primary-600 text-white'}`}
          >
            <ArrowDownLeft size={20} /> เติมเงิน
          </button>
          <button 
            onClick={() => { setActiveTab('withdraw'); setTopUpStep(1); }}
            className={`flex-1 py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold transition-all ${activeTab === 'withdraw' ? 'bg-white text-primary-600 shadow-md' : 'bg-primary-600/50 hover:bg-primary-600 text-white'}`}
          >
            <ArrowUpRight size={20} /> โอนเงินออก
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-gray-100 mb-8">
        <AnimatePresence mode="wait">
          {activeTab === 'topup' ? (
            <motion.div 
              key="topup"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              {topUpStep === 1 && (
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <ArrowDownLeft className="text-primary-500" />
                    เติมเงินเข้ากระเป๋า
                  </h2>
                  <form onSubmit={handleTopUpStep1} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">จำนวนเงิน (บาท)</label>
                      <div className="relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">฿</span>
                        <input 
                          type="number" 
                          value={topUpAmount}
                          onChange={(e) => setTopUpAmount(e.target.value)}
                          placeholder="0.00"
                          className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-xl font-bold text-gray-900"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-4 gap-3 mb-6">
                      {[100, 300, 500, 1000].map((val) => (
                        <button 
                          key={val}
                          type="button"
                          onClick={() => setTopUpAmount(val)}
                          className="py-2 border border-gray-200 rounded-xl text-gray-700 font-medium hover:border-primary-500 hover:text-primary-600 hover:bg-primary-50 transition-colors"
                        >
                          +{val}
                        </button>
                      ))}
                    </div>

                    <button type="submit" className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg">
                      ดำเนินการต่อ
                    </button>
                  </form>
                </div>
              )}

              {topUpStep === 2 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => setTopUpStep(1)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
                    <h2 className="text-xl font-bold text-gray-900">เลือกช่องทางการเติมเงิน</h2>
                  </div>
                  
                  <div className="mb-6 p-4 bg-primary-50 rounded-2xl flex justify-between items-center">
                    <span className="text-primary-700 font-medium">ยอดที่ต้องการเติม:</span>
                    <span className="text-2xl font-bold text-primary-600">฿{Number(topUpAmount).toLocaleString()}</span>
                  </div>

                  <div className="space-y-4">
                    <button onClick={() => handleTopUpStep2('qr')} className="w-full p-4 border border-gray-200 hover:border-primary-500 hover:bg-primary-50 rounded-2xl flex items-center justify-between transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><QrCode size={24} /></div>
                        <div className="text-left">
                          <p className="font-bold text-gray-900 text-lg">QR Code พร้อมเพย์</p>
                          <p className="text-sm text-gray-500">สแกนจ่ายผ่านแอปธนาคารใดก็ได้</p>
                        </div>
                      </div>
                    </button>
                    <button onClick={() => handleTopUpStep2('bank')} className="w-full p-4 border border-gray-200 hover:border-primary-500 hover:bg-primary-50 rounded-2xl flex items-center justify-between transition-colors group">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Building size={24} /></div>
                        <div className="text-left">
                          <p className="font-bold text-gray-900 text-lg">ตัดผ่านบัญชีธนาคาร</p>
                          <p className="text-sm text-gray-500">ผูกบัญชีหรือตัดผ่านแอปธนาคารโดยตรง</p>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
              )}

              {topUpStep === 3 && (
                <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                  <div className="flex items-center gap-3 mb-6">
                    <button onClick={() => setTopUpStep(2)} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-colors"><ArrowLeft size={20} /></button>
                    <h2 className="text-xl font-bold text-gray-900">
                      {topUpMethod === 'qr' ? 'สแกน QR Code' : 'ตัดผ่านบัญชีธนาคาร'}
                    </h2>
                  </div>

                  {topUpMethod === 'qr' ? (
                    <div className="flex flex-col items-center">
                      <p className="text-gray-600 mb-6 text-center">ยอดเติมเงิน: <strong className="text-primary-600 text-xl">฿{Number(topUpAmount).toLocaleString()}</strong></p>
                      <div className="bg-white p-6 border-2 border-gray-200 rounded-3xl shadow-sm mb-6 inline-block">
                        <img 
                          src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                          alt="PromptPay QR Code" 
                          className="w-48 h-48 md:w-56 md:h-56 object-contain opacity-90"
                        />
                      </div>
                      
                      <div className="flex gap-4 w-full max-w-sm mb-8">
                        <a 
                          href="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg"
                          download="freshbite_topup_qr.svg"
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors"
                        >
                          <Download size={18} /> บันทึกรูปภาพ
                        </a>
                      </div>

                      <button onClick={handleConfirmTopUp} className="w-full max-w-sm py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1">
                        ตรวจสอบการโอนเงิน (จำลอง)
                      </button>
                    </div>
                  ) : (
                    <div className="max-w-sm mx-auto">
                      <div className="mb-6 p-4 bg-gray-50 border border-gray-100 rounded-2xl">
                        <p className="text-sm text-gray-500 mb-1">ยอดที่ต้องการเติม</p>
                        <p className="text-2xl font-bold text-primary-600">฿{Number(topUpAmount).toLocaleString()}</p>
                      </div>

                      <div className="space-y-4 mb-8">
                        <label className="block">
                          <span className="block text-sm font-medium text-gray-700 mb-2">เลือกธนาคารของคุณ</span>
                          <select className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-900 appearance-none font-medium">
                            <option>ธนาคารกสิกรไทย (KBank)</option>
                            <option>ธนาคารไทยพาณิชย์ (SCB)</option>
                            <option>ธนาคารกรุงเทพ (BBL)</option>
                            <option>ธนาคารกรุงไทย (KTB)</option>
                          </select>
                        </label>
                        <label className="block">
                          <span className="block text-sm font-medium text-gray-700 mb-2">เลขบัญชีที่ผูกไว้ (ถ้ามี) หรือเข้าสู่ระบบแอปธนาคาร</span>
                          <input type="text" placeholder="XXXXXXXXXX" className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none tracking-widest text-center" />
                        </label>
                      </div>

                      <button onClick={handleConfirmTopUp} className="w-full py-4 bg-primary-500 text-white rounded-xl font-bold text-lg hover:bg-primary-600 shadow-lg shadow-primary-500/30 transition-transform hover:-translate-y-1">
                        ยืนยันการตัดบัญชี (จำลอง)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div 
              key="withdraw"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h2 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                <ArrowUpRight className="text-primary-500" />
                โอนเงินเข้าบัญชีธนาคาร
              </h2>
              <p className="text-gray-500 text-sm mb-6 flex items-center gap-1">
                <CheckCircle2 size={14} className="text-green-500" /> ฟรีค่าธรรมเนียมการโอนทุกธนาคาร
              </p>
              
              <form onSubmit={handleWithdraw} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ธนาคารปลายทาง</label>
                  <div className="relative">
                    <Landmark size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <select className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-900 appearance-none font-medium">
                      <option>ธนาคารกสิกรไทย (KBank)</option>
                      <option>ธนาคารไทยพาณิชย์ (SCB)</option>
                      <option>ธนาคารกรุงเทพ (BBL)</option>
                      <option>ธนาคารกรุงไทย (KTB)</option>
                      <option>ธนาคารกรุงศรีอยุธยา (BAY)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">เลขบัญชี (10 หลัก)</label>
                  <input 
                    type="text" 
                    maxLength="10"
                    value={bankAccount}
                    onChange={(e) => setBankAccount(e.target.value.replace(/\D/g, ''))}
                    placeholder="0000000000"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none text-gray-900 font-medium tracking-widest"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">จำนวนเงินที่ต้องการโอน (บาท)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">฿</span>
                    <input 
                      type="number" 
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full pl-10 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none text-xl font-bold text-gray-900"
                    />
                    <button 
                      type="button" 
                      onClick={() => setWithdrawAmount(walletBalance)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg hover:bg-primary-100 transition-colors"
                    >
                      ทั้งหมด
                    </button>
                  </div>
                </div>

                <button type="submit" className="w-full py-4 mt-2 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 transition-colors shadow-lg">
                  ยืนยันการโอนเงิน
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div>
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <History size={20} className="text-gray-400" />
          ประวัติการทำรายการล่าสุด
        </h3>
        <div className="space-y-3">
          {mockHistory.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  item.type === 'refund' ? 'bg-green-100 text-green-600' :
                  item.type === 'topup' ? 'bg-primary-100 text-primary-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {item.type === 'refund' ? <ArrowDownLeft size={20} /> :
                   item.type === 'topup' ? <ArrowDownLeft size={20} /> :
                   <ArrowUpRight size={20} />}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{item.date}</p>
                </div>
              </div>
              <div className={`font-bold ${item.amount > 0 ? 'text-green-600' : 'text-gray-900'}`}>
                {item.amount > 0 ? '+' : ''}{item.amount}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Wallet;
