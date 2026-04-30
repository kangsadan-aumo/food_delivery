import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      walletBalance: 0,
      trueMoneyLinked: false,
      trueMoneyPhone: '',
      savedAddresses: [
        { id: 1, label: 'บ้าน', detail: '123/45 คอนโดสุขสันต์ ชั้น 5 ซ.สุขุมวิท 101 กทม. 10260' },
        { id: 2, label: 'ที่ทำงาน', detail: '99 อาคารออฟฟิศทาวเวอร์ ชั้น 12 ถ.สีลม กทม. 10500' }
      ],
      savedCards: [
        { id: 1, last4: '4242', brand: 'Visa', name: 'นาย ทดสอบ ระบบ' }
      ],
      login: (userData) => set({ user: userData, isAuthenticated: true }),
      logout: () => set({ user: null, isAuthenticated: false }),
      addAddress: (address) => set((state) => ({ savedAddresses: [...state.savedAddresses, { id: Date.now(), ...address }] })),
      addCard: (card) => set((state) => ({ savedCards: [...state.savedCards, { id: Date.now(), ...card }] })),
      topUpWallet: (amount) => set((state) => ({ walletBalance: state.walletBalance + amount })),
      withdrawWallet: (amount) => set((state) => ({ walletBalance: Math.max(0, state.walletBalance - amount) })),
      linkTrueMoney: (phone) => set({ trueMoneyLinked: true, trueMoneyPhone: phone }),
    }),
    {
      name: 'food-delivery-user',
    }
  )
);
