'use client';

import { use } from 'react';
import Link from 'next/link';
import { products } from '@/app/data/products';
import { ArrowLeft, Check, ShoppingCart, Mail } from 'lucide-react';
import { notFound } from 'next/navigation';

export default function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const product = products.find(p => p.id === id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Quay lại</span>
            </Link>
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-8 h-8 text-blue-600" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Cửa Hàng Gói Số
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Product Header */}
        <div className={`bg-gradient-to-r ${product.color} rounded-3xl p-8 md:p-12 mb-8 text-center shadow-xl`}>
          <div className="text-8xl mb-4">{product.icon}</div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {product.name}
          </h2>
          <div className="flex items-baseline justify-center">
            <span className="text-6xl font-bold text-white">${product.price}</span>
            <span className="text-2xl text-white/90 ml-3">USD</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Description & Features */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Mô tả sản phẩm
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              {product.description}
            </p>

            <h4 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Tính năng nổi bật
            </h4>
            <ul className="space-y-3">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Purchase Guide */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Hướng dẫn mua hàng
            </h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600 p-4 mb-6 rounded">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Lưu ý:</strong> Để đảm bảo quyền lợi, vui lòng mua sản phẩm qua kênh chính thức hoặc đại lý được ủy quyền.
              </p>
            </div>

            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Các bước mua hàng:
            </h4>
            <ol className="space-y-4">
              {product.purchaseSteps.map((step, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <span className="text-gray-700 dark:text-gray-300 pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Contact Support Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 shadow-lg">
          <div className="text-center max-w-2xl mx-auto">
            <Mail className="w-16 h-16 text-purple-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
              Cần hỗ trợ thêm?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Nếu bạn có bất kỳ câu hỏi nào hoặc cần hỗ trợ trong quá trình mua hàng, vui lòng liên hệ với chúng tôi.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Mail className="w-5 h-5" />
              <span>Liên hệ hỗ trợ</span>
            </Link>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-medium">Quay lại trang chủ</span>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-gray-700 mt-12">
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
