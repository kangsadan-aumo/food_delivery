import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { useUserStore } from '../store/useUserStore';
import { Package, Clock, CheckCircle2, XCircle, ArrowRight, User, Wallet } from 'lucide-react';

const mockOrders = [
  {
    id: 'FB-8829',
    date: '2026-04-30 12:30',
    status: 'completed',
    total: 350,
    items: [
      { name: 'ผัดไทยกุ้งสด', quantity: 2 },
      { name: 'ซูชิเซ็ตรวม', quantity: 1 }
    ]
  },
  {
    id: 'FB-7451',
    date: '2026-04-28 18:45',
    status: 'cancelled',
    total: 120,
    items: [
      { name: 'ข้าวกะเพราหมูสับไข่ดาว', quantity: 1 },
      { name: 'ชาเย็น', quantity: 1 }
    ]
  },
  {
    id: 'FB-6320',
    date: '2026-04-15 11:15',
    status: 'completed',
    total: 450,
    items: [
      { name: 'สลัดอกไก่คลีน', quantity: 1 },
      { name: 'ซูชิเซ็ตรวม', quantity: 1 },
      { name: 'ชาเขียวเย็น', quantity: 1 }
    ]
  }
];

const OrderHistory = () => {
  const { isAuthenticated, user, logout } = useUserStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700"><CheckCircle2 size={14} /> จัดส่งสำเร็จ</span>;
      case 'cancelled':
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-700"><XCircle size={14} /> ยกเลิกแล้ว</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700"><Clock size={14} /> กำลังดำเนินการ</span>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-[80vh]">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-6 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
            <User size={32} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">สวัสดี, คุณ {user?.name || 'ลูกค้า'}</h1>
            <p className="text-gray-500 text-sm">จัดการข้อมูลส่วนตัวและการสั่งซื้อของคุณ</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="w-full md:w-auto px-6 py-2.5 border-2 border-red-100 text-red-600 rounded-xl hover:bg-red-50 font-bold transition-colors"
        >
          ออกจากระบบ
        </button>
      </div>

      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-3xl p-6 mb-10 text-white shadow-lg shadow-primary-500/20 flex flex-col md:flex-row justify-between items-center gap-6 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-48 h-48 bg-white opacity-10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
        <div className="flex items-center gap-4 relative z-10 w-full md:w-auto">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm shrink-0">
            <Wallet size={28} />
          </div>
          <div>
            <p className="text-primary-100 font-medium mb-1 text-sm">ยอดเงินในกระเป๋า (FreshWallet)</p>
            <p className="text-3xl font-bold tracking-tight">฿{useUserStore((state) => state.walletBalance).toLocaleString('th-TH', { minimumFractionDigits: 2 })}</p>
          </div>
        </div>
        <Link 
          to="/wallet" 
          className="w-full md:w-auto px-8 py-3.5 bg-white text-primary-600 rounded-xl font-bold hover:bg-primary-50 transition-colors shadow-sm text-center relative z-10"
        >
          จัดการกระเป๋าเงิน
        </Link>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
        <Package className="text-primary-500" />
        รายการสั่งซื้อล่าสุด
      </h2>

      <div className="space-y-6">
        {mockOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start border-b border-gray-100 pb-4 mb-4">
              <div>
                <p className="font-bold text-lg text-gray-900">ออเดอร์ #{order.id}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  <Clock size={14} /> {order.date}
                </p>
              </div>
              <div>
                {getStatusBadge(order.status)}
              </div>
            </div>
            
            <div className="space-y-3 mb-6">
              {order.items.map((item, index) => (
                <div key={index} className="flex items-center text-sm">
                  <span className="w-8 h-8 rounded-full bg-primary-50 text-primary-600 font-bold flex items-center justify-center mr-3 shrink-0">
                    {item.quantity}
                  </span>
                  <span className="text-gray-700 font-medium">{item.name}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-500 mb-1">ยอดรวมสุทธิ</p>
                <span className="font-bold text-primary-600 text-xl">฿{order.total}</span>
              </div>
              <Link to="/tracking" className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-white bg-gray-900 hover:bg-gray-800 px-6 py-3 rounded-xl transition-colors shadow-sm">
                ดูรายละเอียด <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistory;
