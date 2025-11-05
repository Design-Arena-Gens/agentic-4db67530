'use client';

import Link from 'next/link';
import { products } from './data/products';
import { ArrowRight, ShoppingCart } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Cửa Hàng Gói Số
              </h1>
            </div>
            <Link
              href="/contact"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Liên hệ
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Các Gói Đăng Ký AI & Công Cụ Số
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Khám phá và mua các gói đăng ký chính hãng cho ChatGPT, Gemini, Colab và Perplexity
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.id}`}
              className="group"
            >
              <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden h-full flex flex-col transform hover:-translate-y-2">
                {/* Product Icon & Gradient Header */}
                <div className={`bg-gradient-to-r ${product.color} p-8 text-center`}>
                  <div className="text-6xl mb-2">{product.icon}</div>
                  <h3 className="text-2xl font-bold text-white">{product.name}</h3>
                </div>

                {/* Product Info */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex-1">
                    {product.description}
                  </p>

                  {/* Price */}
                  <div className="mb-4">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">
                        ${product.price}
                      </span>
                      <span className="text-gray-500 dark:text-gray-400 ml-2">
                        USD
                      </span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg font-semibold group-hover:from-blue-700 group-hover:to-indigo-700 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>Xem chi tiết</span>
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p className="mb-2">
              Tất cả sản phẩm được mua qua kênh chính thức và đại lý được ủy quyền
            </p>
            <p className="text-sm">
              © 2024 Cửa Hàng Gói Số. Mọi quyền được bảo lưu.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
