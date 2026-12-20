import React from 'react';
import { Link } from 'wouter';

/** Marketplace is paused until stock, prices and suppliers are verified. */
export const MarketplaceHub: React.FC<Record<string, unknown>> = () => (
  <main dir="rtl" className="min-h-screen flex items-center justify-center bg-[#071A2D] px-4 text-center text-white">
    <div className="max-w-md space-y-4">
      <h1 className="text-3xl font-black">سوق مِحور قريبًا</h1>
      <p className="leading-8 text-[#8AEAF1]">بنجهّز المنتجات ونراجع الموردين والأسعار قبل فتح الطلب.</p>
      <Link href="/" className="inline-block rounded-xl bg-[#0B6E7A] px-6 py-3 font-extrabold text-white">
        الرجوع للرئيسية
      </Link>
    </div>
  </main>
);
