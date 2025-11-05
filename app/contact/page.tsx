'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mail, Send, ShoppingCart, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    product: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', product: '', message: '' });
      setSubmitted(false);
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <Mail className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Liên hệ với chúng tôi
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Gửi yêu cầu của bạn và chúng tôi sẽ phản hồi sớm nhất
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 md:p-12">
          {submitted ? (
            <div className="text-center py-12">
              <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Đã gửi thành công!
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8">
                Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong vòng 24 giờ.
              </p>
              <Link
                href="/"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Quay lại trang chủ</span>
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="Nguyễn Văn A"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="email@example.com"
                />
              </div>

              {/* Product Selection */}
              <div>
                <label htmlFor="product" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Sản phẩm quan tâm
                </label>
                <select
                  id="product"
                  name="product"
                  value={formData.product}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                >
                  <option value="">-- Chọn sản phẩm --</option>
                  <option value="chatgpt-pro">ChatGPT Pro - $20</option>
                  <option value="gemini-ultra">Gemini Ultra - $20</option>
                  <option value="gemini-pro-1year">Gemini Pro (1 năm) - $10</option>
                  <option value="colab-pro-plus">Colab Pro+ - $15</option>
                  <option value="colab-pro-1year">Colab Pro (1 năm) - $20</option>
                  <option value="chatgpt-plus-1month">ChatGPT Plus (1 tháng) - $10</option>
                  <option value="perplexity-pro-12months">Perplexity Pro (12 tháng) - $10</option>
                  <option value="other">Khác</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Nội dung *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Mô tả yêu cầu hoặc câu hỏi của bạn..."
                />
              </div>

              {/* Info Notice */}
              <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-4 rounded">
                <p className="text-sm text-amber-800 dark:text-amber-300">
                  <strong>Lưu ý:</strong> Chúng tôi chỉ cung cấp hỗ trợ và hướng dẫn mua hàng qua các kênh chính thức.
                  Vui lòng không chia sẻ thông tin thanh toán hoặc mật khẩu qua form này.
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold text-lg flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                <Send className="w-5 h-5" />
                <span>Gửi yêu cầu</span>
              </button>
            </form>
          )}
        </div>

        {/* Additional Info */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">📧</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email hỗ trợ</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              support@example.com
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">⏰</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Giờ làm việc</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              T2 - T6: 9:00 - 18:00
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Phản hồi</h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Trong vòng 24 giờ
            </p>
          </div>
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
