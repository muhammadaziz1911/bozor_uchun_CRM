import React, { useState, useMemo } from 'react';
import { useApp } from '../contexts/AppContext';
import { Product, CartItem, PaymentMethod } from '../types';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Smartphone, FileText, ShoppingCart } from 'lucide-react';

export const POS: React.FC = () => {
  const { products, strings, processSale } = useApp();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState('');
  const [isPayModalOpen, setPayModalOpen] = useState(false);

  const addToCart = (product: Product) => {
    if (product.stock <= 0) {
      alert(strings['pos_stock_error']);
      return;
    }
    
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        if (existing.quantity >= product.stock) {
          alert(strings['pos_stock_error']);
          return prev;
        }
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const total = useMemo(() => cart.reduce((sum, item) => sum + (item.price * item.quantity), 0), [cart]);

  const handlePayment = (method: PaymentMethod) => {
    const saleItems = cart.map(item => ({
      productId: item.id,
      productName: item.name,
      quantity: item.quantity,
      priceAtSale: item.price,
      costAtSale: item.cost
    }));
    
    processSale(saleItems, method);
    setCart([]);
    setPayModalOpen(false);
    // Simple toast replacement
    const toast = document.createElement('div');
    toast.className = "fixed top-4 right-4 bg-emerald-600 text-white px-6 py-3 rounded shadow-xl z-50 animate-pulse";
    toast.innerText = strings['pos_success'];
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.barcode.includes(search)
  );

  const formatMoney = (amount: number) => {
    return new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="flex h-full gap-6">
      {/* Product Grid */}
      <div className="flex-1 flex flex-col gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex gap-3 items-center sticky top-0 z-10">
          <Search className="text-slate-400" />
          <input 
            type="text"
            placeholder={strings['pos_search_placeholder']}
            className="flex-1 outline-none text-lg bg-transparent"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 overflow-y-auto pb-20">
          {filteredProducts.map(product => (
            <button 
              key={product.id}
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className={`bg-white p-4 rounded-xl shadow-sm border hover:shadow-md transition-all text-left flex flex-col justify-between h-32 ${product.stock === 0 ? 'opacity-50 grayscale border-slate-100' : 'border-slate-200 hover:border-emerald-300'}`}
            >
              <div>
                <h3 className="font-bold text-slate-800 line-clamp-2 leading-tight">{product.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{product.barcode}</p>
              </div>
              <div className="flex justify-between items-end mt-2">
                <span className="font-bold text-emerald-600">{formatMoney(product.price)}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${product.stock < product.minLimit ? 'bg-red-100 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                  {product.stock} dona
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Cart */}
      <div className="w-96 bg-white rounded-xl shadow-lg border border-slate-200 flex flex-col h-full">
        <div className="p-4 border-b border-slate-100 bg-slate-50 rounded-t-xl">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <ShoppingCart size={18} />
            {strings['pos_cart_title']}
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center text-slate-400 mt-10">
              <p>{strings['pos_empty_cart']}</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex justify-between items-center group">
                <div className="flex-1">
                  <h4 className="font-medium text-slate-800 text-sm">{item.name}</h4>
                  <p className="text-xs text-emerald-600 font-mono">{formatMoney(item.price)}</p>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 rounded-lg p-1">
                  <button onClick={() => updateQty(item.id, -1)} className="p-1 hover:bg-white hover:shadow rounded text-slate-600"><Minus size={14} /></button>
                  <span className="font-bold text-sm w-6 text-center">{item.quantity}</span>
                  <button onClick={() => updateQty(item.id, 1)} className="p-1 hover:bg-white hover:shadow rounded text-emerald-600"><Plus size={14} /></button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="ml-2 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-xl">
          <div className="flex justify-between items-center mb-4">
            <span className="text-slate-500">{strings['pos_total']}</span>
            <span className="text-2xl font-bold text-slate-900">{formatMoney(total)}</span>
          </div>
          <button 
            onClick={() => setPayModalOpen(true)}
            disabled={cart.length === 0}
            className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 text-white py-3 rounded-lg font-bold text-lg shadow-lg shadow-emerald-200 transition-all active:scale-95 flex justify-center items-center gap-2"
          >
            {strings['pos_pay_btn']}
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      {isPayModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-[480px] shadow-2xl animate-in fade-in zoom-in duration-200">
            <h2 className="text-xl font-bold mb-6 text-center">{strings['pos_checkout_title']}</h2>
            <div className="text-center mb-8">
               <span className="text-4xl font-bold text-emerald-600">{formatMoney(total)}</span>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => handlePayment(PaymentMethod.CASH)} className="flex flex-col items-center gap-2 p-4 border rounded-xl hover:bg-emerald-50 hover:border-emerald-500 transition-colors">
                <Banknote size={32} className="text-emerald-600" />
                <span className="font-medium">{strings['pos_pay_cash']}</span>
              </button>
              <button onClick={() => handlePayment(PaymentMethod.CARD)} className="flex flex-col items-center gap-2 p-4 border rounded-xl hover:bg-blue-50 hover:border-blue-500 transition-colors">
                <CreditCard size={32} className="text-blue-600" />
                <span className="font-medium">{strings['pos_pay_card']}</span>
              </button>
              <button onClick={() => handlePayment(PaymentMethod.CLICK)} className="flex flex-col items-center gap-2 p-4 border rounded-xl hover:bg-sky-50 hover:border-sky-500 transition-colors">
                <Smartphone size={32} className="text-sky-500" />
                <span className="font-medium">{strings['pos_pay_click']}</span>
              </button>
              <button onClick={() => handlePayment(PaymentMethod.DEBT)} className="flex flex-col items-center gap-2 p-4 border rounded-xl hover:bg-orange-50 hover:border-orange-500 transition-colors">
                <FileText size={32} className="text-orange-500" />
                <span className="font-medium">{strings['pos_pay_debt']}</span>
              </button>
            </div>
            
            <button onClick={() => setPayModalOpen(false)} className="w-full mt-6 text-slate-400 hover:text-slate-600">
              Bekor qilish
            </button>
          </div>
        </div>
      )}
    </div>
  );
};