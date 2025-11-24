import { AppStrings, Product, User, UserRole } from "./types";

export const INITIAL_STRINGS: AppStrings = {
  // Auth
  login_title: "Tizimga Kirish",
  login_username: "Foydalanuvchi nomi",
  login_password: "Parol",
  login_btn: "Kirish",
  login_error: "Login yoki parol noto'g'ri",

  // Sidebar
  nav_pos: "Savdo Terminali",
  nav_dashboard: "Boshqaruv Paneli",
  nav_products: "Mahsulotlar",
  nav_settings: "Sozlamalar",
  nav_logout: "Chiqish",
  nav_ai: "AI Tahlilchi",

  // POS
  pos_search_placeholder: "Shtrix-kod yoki nom bo'yicha qidiruv...",
  pos_cart_title: "Joriy Savdo",
  pos_total: "Jami summa",
  pos_pay_btn: "To'lash",
  pos_empty_cart: "Savatcha bo'sh",
  pos_checkout_title: "To'lov turini tanlang",
  pos_pay_cash: "Naqd",
  pos_pay_card: "Plastik",
  pos_pay_click: "Click/Payme",
  pos_pay_debt: "Nasiya (Qarz)",
  pos_success: "Savdo muvaffaqiyatli amalga oshirildi!",
  pos_stock_error: "Omborda yetarli mahsulot yo'q!",

  // Dashboard
  dash_revenue: "Tushum",
  dash_profit: "Sof Foyda",
  dash_low_stock: "Kam qolgan mahsulotlar",
  dash_chart_title: "Savdo Dinamikasi (7 kun)",
  
  // Settings
  set_title: "Tizim Sozlamalari",
  set_desc: "Interfeys matnlarini shu yerdan o'zgartirishingiz mumkin.",
  set_save: "Saqlash",
  set_reset: "Asliga qaytarish",
  set_saved_msg: "Sozlamalar saqlandi",

  // Products
  prod_name: "Nom",
  prod_price: "Narx",
  prod_cost: "Tannarx",
  prod_stock: "Qoldiq",
  prod_action: "Amallar",
  prod_add: "Yangi mahsulot",
  
  // AI
  ai_title: "Sun'iy Intellekt Tahlili",
  ai_desc: "Gemini yordamida savdo, tannarx va strategiya bo'yicha maslahatlar.",
  ai_btn_analyze: "Tahlil qilish",
  ai_loading: "AI o'ylamoqda...",
};

export const MOCK_USERS: User[] = [
  { id: '1', username: 'admin', role: UserRole.ADMIN, fullName: 'Bosh Administrator' },
  { id: '2', username: 'kassir', role: UserRole.CASHIER, fullName: 'Kassir 1' },
  { id: '3', username: 'ombor', role: UserRole.OPERATOR, fullName: 'Omborchi' },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Coca Cola 1.5L', barcode: '478001', cost: 8000, price: 11000, stock: 150, minLimit: 20, category: 'Ichimliklar' },
  { id: '2', name: 'Nestle Sut 1L', barcode: '478002', cost: 9500, price: 12500, stock: 8, minLimit: 10, category: 'Sut mahsulotlari' },
  { id: '3', name: 'Snickers Super', barcode: '478003', cost: 6000, price: 8500, stock: 200, minLimit: 50, category: 'Shirinliklar' },
  { id: '4', name: 'Non (Buxanka)', barcode: '478004', cost: 2500, price: 3000, stock: 5, minLimit: 30, category: 'Non' },
];