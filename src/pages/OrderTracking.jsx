import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Clock, ChefHat, Bike, PackageCheck, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const statuses = [
  { id: 'payment_success', label: 'ชำระเงินสำเร็จ', icon: CheckCircle2, description: 'ระบบได้รับยอดเงินเรียบร้อยแล้ว' },
  { id: 'accepted', label: 'รับออเดอร์แล้ว', icon: ChefHat, description: 'ร้านอาหารกำลังเตรียมเมนูแสนอร่อยของคุณ' },
  { id: 'delivering', label: 'กำลังจัดส่ง', icon: Bike, description: 'ไรเดอร์กำลังนำส่งอาหารให้คุณ' },
  { id: 'completed', label: 'จัดส่งสำเร็จ', icon: PackageCheck, description: 'ขอให้อร่อยกับมื้ออาหารนะครับ' }
];

const OrderTracking = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate real-time progress
    if (currentStep < statuses.length - 1) {
      const timer = setTimeout(() => {
        setCurrentStep(prev => prev + 1);
      }, 3000); // Progress every 3 seconds for demo purposes
      return () => clearTimeout(timer);
    }
  }, [currentStep]);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/')} className="p-2 bg-white rounded-full shadow-sm hover:bg-gray-50 transition-colors">
          <ArrowLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">สถานะคำสั่งซื้อ</h1>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 md:p-10 mb-8 overflow-hidden">
        <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-6">
          <div>
            <p className="text-gray-500 text-sm mb-1">หมายเลขคำสั่งซื้อ</p>
            <p className="font-bold text-gray-900">#FB-{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}</p>
          </div>
          <div className="text-right">
            <p className="text-gray-500 text-sm mb-1">เวลาที่คาดว่าจะถึง</p>
            <p className="font-bold text-primary-600 flex items-center justify-end gap-1">
              <Clock size={16} /> 15-30 นาที
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="space-y-8 relative z-10">
            {statuses.map((status, index) => {
              const Icon = status.icon;
              const isCompleted = index <= currentStep;
              const isCurrent = index === currentStep;
              const isLast = index === statuses.length - 1;

              return (
                <div key={status.id} className="flex gap-4 sm:gap-6 relative">
                  {!isLast && (
                    <div className="absolute left-[21px] top-11 bottom-[-32px] w-0.5 bg-gray-100 z-[-1]">
                      {isCompleted && (
                        <motion.div 
                          className="absolute left-0 top-0 w-full bg-primary-500 origin-top"
                          initial={{ height: 0 }}
                          animate={{ height: '100%' }}
                          transition={{ duration: 0.5 }}
                        />
                      )}
                    </div>
                  )}
                  <div className="relative z-10 w-11 h-11 shrink-0">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: isCompleted ? 1 : 0.8, opacity: isCompleted ? 1 : 0.5 }}
                      transition={{ duration: 0.3 }}
                      className={`w-11 h-11 rounded-full flex items-center justify-center border-4 border-white shadow-sm
                        ${isCompleted ? 'bg-primary-500 text-white' : 'bg-gray-100 text-gray-400'}
                      `}
                    >
                      <Icon size={20} />
                    </motion.div>
                    {isCurrent && (
                      <motion.div 
                        className="absolute inset-0 rounded-full border-2 border-primary-500"
                        animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      />
                    )}
                  </div>
                  <div className={`pt-2 flex-grow ${isCompleted ? 'opacity-100' : 'opacity-40'}`}>
                    <h3 className={`font-bold text-lg ${isCompleted ? 'text-gray-900' : 'text-gray-500'}`}>
                      {status.label}
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">{status.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {currentStep === statuses.length - 1 && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <button 
            onClick={() => navigate('/')}
            className="px-8 py-3.5 bg-primary-50 text-primary-600 font-medium rounded-full hover:bg-primary-100 transition-colors"
          >
            สั่งอาหารเพิ่ม
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default OrderTracking;
