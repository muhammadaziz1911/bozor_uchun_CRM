import React, { createContext, useContext, useState, useEffect } from 'react';
import { AppStrings, Product, Sale, User, UserRole, SaleItem, PaymentMethod } from '../types';
import { INITIAL_STRINGS, MOCK_PRODUCTS, MOCK_USERS } from '../constants';

interface AppContextType {
  user: User | null;
  login: (u: string, p: string) => boolean;
  logout: () => void;
  strings: AppStrings;
  updateString: (key: string, value: string) => void;
  resetStrings: () => void;
  products: Product[];
  updateProduct: (p: Product) => void;
  sales: Sale[];
  processSale: (items: SaleItem[], method: PaymentMethod) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // --- State ---
  const [user, setUser] = useState<User | null>(null);
  const [strings, setStrings] = useState<AppStrings>(INITIAL_STRINGS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [sales, setSales] = useState<Sale[]>([]);

  // --- Simulation of Persistence ---
  useEffect(() => {
    const savedStrings = localStorage.getItem('app_strings');
    if (savedStrings) setStrings(JSON.parse(savedStrings));

    const savedProducts = localStorage.getItem('app_products');
    if (savedProducts) setProducts(JSON.parse(savedProducts));

    const savedSales = localStorage.getItem('app_sales');
    if (savedSales) setSales(JSON.parse(savedSales));
  }, []);

  useEffect(() => {
    localStorage.setItem('app_strings', JSON.stringify(strings));
  }, [strings]);

  useEffect(() => {
    localStorage.setItem('app_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('app_sales', JSON.stringify(sales));
  }, [sales]);

  // --- Auth Logic ---
  const login = (u: string, p: string) => {
    // In real app: Verify hash (bcrypt). Here: Simple mock check
    const found = MOCK_USERS.find(usr => usr.username === u);
    if (found && p === '123') { // Mock password for demo
      setUser(found);
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  // --- String/Settings Logic ---
  const updateString = (key: string, value: string) => {
    setStrings(prev => ({ ...prev, [key]: value }));
  };

  const resetStrings = () => setStrings(INITIAL_STRINGS);

  // --- Product Logic ---
  const updateProduct = (p: Product) => {
    setProducts(prev => {
      const exists = prev.find(prod => prod.id === p.id);
      if (exists) {
        return prev.map(prod => prod.id === p.id ? p : prod);
      }
      return [...prev, p];
    });
  };

  // --- Sales Logic ---
  const processSale = (items: SaleItem[], method: PaymentMethod) => {
    const totalAmount = items.reduce((sum, item) => sum + (item.priceAtSale * item.quantity), 0);
    
    const newSale: Sale = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      cashierId: user?.id || 'unknown',
      totalAmount,
      paymentMethod: method,
      items
    };

    // Update Stock
    const newProducts = products.map(p => {
      const soldItem = items.find(i => i.productId === p.id);
      if (soldItem) {
        return { ...p, stock: p.stock - soldItem.quantity };
      }
      return p;
    });

    setProducts(newProducts);
    setSales(prev => [newSale, ...prev]);
  };

  return (
    <AppContext.Provider value={{ 
      user, login, logout, 
      strings, updateString, resetStrings,
      products, updateProduct, 
      sales, processSale 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};