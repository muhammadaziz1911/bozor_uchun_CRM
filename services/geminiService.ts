import { GoogleGenAI } from "@google/genai";
import { Product, Sale } from "../types";

export const analyzeBusinessData = async (products: Product[], sales: Sale[]): Promise<string> => {
  if (!process.env.API_KEY) return "API Kaliti topilmadi. Iltimos, tizim administratoriga murojaat qiling.";

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Prepare data summary for AI (anonymized logic)
  const lowStock = products.filter(p => p.stock <= p.minLimit).map(p => p.name);
  const totalRevenue = sales.reduce((acc, s) => acc + s.totalAmount, 0);
  const totalProfit = sales.reduce((acc, s) => {
    const cost = s.items.reduce((c, i) => c + (i.costAtSale * i.quantity), 0);
    return acc + (s.totalAmount - cost);
  }, 0);

  const prompt = `
    Sen O'zbekistondagi yirik savdo korxonasining bosh tahlilchisisan (Business Analyst AI).
    Quyidagi ma'lumotlarga asoslanib, korxona rahbari uchun qisqa, aniq va strategik maslahatlar berishing kerak.
    Barcha javoblarni O'zbek tilida, professional uslubda yoz.

    MA'LUMOTLAR:
    - Jami Tushum: ${totalRevenue} so'm
    - Sof Foyda: ${totalProfit} so'm
    - Qoldig'i kam mahsulotlar (Buyurtma berish kerak): ${lowStock.join(', ')}
    - Jami mahsulot turlari: ${products.length}
    - Jami savdolar soni: ${sales.length}

    TALABLAR:
    1. Moliyaviy holatni bahola.
    2. Qaysi mahsulotlarga e'tibor qaratish kerakligini ayt.
    3. Foydani oshirish uchun bitta aniq taklif ber.
    4. Agar tushum 0 bo'lsa, savdoni jonlantirish uchun marketing maslahati ber.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Tahlil natijasi bo'sh.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Tahlil jarayonida xatolik yuz berdi. Keyinroq urinib ko'ring.";
  }
};