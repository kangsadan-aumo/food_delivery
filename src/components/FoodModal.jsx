import React, { useState } from 'react';
import { X, Minus, Plus, ShoppingCart, Flame, Beef } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const meatOptions = ['หมู', 'ไก่', 'เนื้อ', 'กุ้ง', 'หมึก', 'ทะเลรวม'];
const spiceOptions = ['ไม่ใส่พริก', 'เผ็ดน้อย', 'เผ็ดกลาง', 'เผ็ดมาก'];
const additionOptions = [
  { name: 'ไข่ดาว', price: 10 },
  { name: 'ไข่เจียว', price: 15 },
  { name: 'เพิ่มข้าว', price: 10 },
  { name: 'พิเศษ (เพิ่มเนื้อสัตว์)', price: 20 },
];

const FoodModal = ({ product, isOpen, onClose, onAddToCart }) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedMeats, setSelectedMeats] = useState(['หมู']); // Default to หมู
  const [selectedSpice, setSelectedSpice] = useState('เผ็ดกลาง');
  const [selectedAdditions, setSelectedAdditions] = useState([]);
  const [note, setNote] = useState('');

  // Reset state when product changes
  React.useEffect(() => {
    if (isOpen) {
      setQuantity(1);
      setSelectedMeats(product.hasMeatOptions ? ['หมู'] : []);
      setSelectedSpice(product.hasSpicyOptions ? 'เผ็ดกลาง' : '');
      setSelectedAdditions([]);
      setNote('');
    }
  }, [isOpen, product]);

  const toggleMeat = (meat) => {
    if (selectedMeats.includes(meat)) {
      if (selectedMeats.length > 1) {
        setSelectedMeats(selectedMeats.filter((m) => m !== meat));
      }
    } else {
      setSelectedMeats([...selectedMeats, meat]);
    }
  };

  const toggleAddition = (add) => {
    const exists = selectedAdditions.find((a) => a.name === add.name);
    if (exists) {
      setSelectedAdditions(selectedAdditions.filter((a) => a.name !== add.name));
    } else {
      setSelectedAdditions([...selectedAdditions, add]);
    }
  };

  const getAdditionsPrice = () => {
    return selectedAdditions.reduce((total, add) => total + add.price, 0);
  };

  // Some meats might cost more (e.g. Seafood usually +20, Beef +10). Let's simulate that if needed.
  const getMeatExtraPrice = () => {
    let extra = 0;
    if (selectedMeats.includes('เนื้อ')) extra += 10;
    if (selectedMeats.includes('กุ้ง') || selectedMeats.includes('หมึก') || selectedMeats.includes('ทะเลรวม')) extra += 20;
    return extra;
  };

  const unitPrice = product.price + getAdditionsPrice() + getMeatExtraPrice();
  const totalPrice = unitPrice * quantity;

  const handleAddToCart = () => {
    const finalOptions = {
      meats: product.hasMeatOptions ? selectedMeats : undefined,
      spice: product.hasSpicyOptions ? selectedSpice : undefined,
      additions: selectedAdditions,
      note: note.trim()
    };
    
    // Create a modified product with customizations
    let optionLabels = [];
    if (finalOptions.meats?.length) optionLabels.push(`[${finalOptions.meats.join(', ')}]`);
    if (finalOptions.spice) optionLabels.push(`[${finalOptions.spice}]`);
    if (finalOptions.additions?.length) optionLabels.push(`[${finalOptions.additions.map(a => a.name).join(', ')}]`);
    
    const customizedName = `${product.name} ${optionLabels.join(' ')}`.trim();
    const optionsHash = JSON.stringify(finalOptions);
    
    const customizedProduct = {
      ...product,
      originalId: product.id,
      id: `${product.id}-${optionsHash}`,
      name: customizedName,
      price: unitPrice,
      customOptions: finalOptions,
      originalImage: product.image
    };

    onAddToCart(customizedProduct, quantity);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          
          {/* Modal */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-x-0 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-xl w-full bg-white md:rounded-3xl rounded-t-3xl z-[101] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header / Image */}
            <div className="relative h-48 sm:h-64 shrink-0 bg-gray-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              <button 
                onClick={onClose}
                className="absolute top-4 right-4 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-gray-800 hover:bg-white transition-colors shadow-sm"
              >
                <X size={20} />
              </button>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4 sm:p-6 pb-4 pt-16">
                <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight drop-shadow-md">{product.name}</h2>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-grow p-4 sm:p-6 space-y-6">
              
              {/* Meats */}
              {product.hasMeatOptions && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                      <Beef size={20} className="text-red-500" />
                      เนื้อสัตว์
                    </h3>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">เลือกได้มากกว่า 1</span>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:gap-3">
                    {meatOptions.map(meat => (
                      <button
                        key={meat}
                        onClick={() => toggleMeat(meat)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${selectedMeats.includes(meat) ? 'bg-primary-50 border-primary-500 text-primary-700' : 'bg-white border-gray-200 text-gray-700 hover:border-primary-300'}`}
                      >
                        {meat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Spice */}
              {product.hasSpicyOptions && (
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h3 className="font-bold text-gray-900 text-lg flex items-center gap-2">
                      <Flame size={20} className="text-orange-500" />
                      ความเผ็ด
                    </h3>
                    <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">เลือกได้ 1</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {spiceOptions.map(spice => (
                      <label key={spice} className={`flex items-center justify-center p-3 rounded-xl border cursor-pointer transition-colors ${selectedSpice === spice ? 'bg-orange-50 border-orange-500 text-orange-700 font-bold' : 'bg-white border-gray-200 text-gray-700 hover:border-orange-300'}`}>
                        <input type="radio" name="spice" value={spice} checked={selectedSpice === spice} onChange={() => setSelectedSpice(spice)} className="hidden" />
                        <span className="text-sm">{spice}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Additions */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">เพิ่มท็อปปิ้ง (Additions)</h3>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">เลือกได้มากกว่า 1</span>
                </div>
                <div className="space-y-2">
                  {additionOptions.map(add => {
                    const isSelected = selectedAdditions.some(a => a.name === add.name);
                    return (
                      <label key={add.name} className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors ${isSelected ? 'bg-primary-50 border-primary-500' : 'bg-white border-gray-200 hover:border-primary-300'}`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="checkbox" 
                            checked={isSelected}
                            onChange={() => toggleAddition(add)}
                            className="w-5 h-5 text-primary-600 rounded focus:ring-primary-500 border-gray-300"
                          />
                          <span className={`font-medium text-sm ${isSelected ? 'text-primary-700' : 'text-gray-700'}`}>{add.name}</span>
                        </div>
                        <span className="text-sm font-medium text-gray-500">+฿{add.price}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Note */}
              <div>
                <h3 className="font-bold text-gray-900 text-lg mb-3">หมายเหตุ (Note)</h3>
                <textarea 
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="เช่น ไม่ใส่ผักชี, ขอช้อนส้อม..."
                  rows={2}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none resize-none text-sm"
                />
              </div>

            </div>

            {/* Footer / Add to Cart */}
            <div className="p-4 sm:p-6 border-t border-gray-100 bg-white shrink-0 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 bg-gray-100 rounded-2xl p-2 shrink-0">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-gray-600 hover:text-primary-600 disabled:opacity-50"
                  disabled={quantity <= 1}
                >
                  <Minus size={18} />
                </button>
                <span className="w-6 text-center font-bold text-lg">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-gray-600 hover:text-primary-600"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button 
                onClick={handleAddToCart}
                className="flex-1 py-3.5 bg-primary-500 text-white rounded-2xl font-bold text-lg hover:bg-primary-600 transition-colors shadow-lg shadow-primary-500/30 flex items-center justify-center gap-2"
              >
                <ShoppingCart size={20} />
                เพิ่มลงตะกร้า • ฿{totalPrice}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default FoodModal;
