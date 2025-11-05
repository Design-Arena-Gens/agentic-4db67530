export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  purchaseSteps: string[];
  icon: string;
  color: string;
}

export const products: Product[] = [
  {
    id: 'chatgpt-pro',
    name: 'ChatGPT Pro',
    price: 20,
    description: 'Trải nghiệm AI mạnh mẽ nhất từ OpenAI với khả năng xử lý nâng cao và ưu tiên truy cập.',
    features: [
      'Truy cập không giới hạn GPT-4',
      'Tốc độ phản hồi nhanh nhất',
      'Ưu tiên khi có tính năng mới',
      'Hỗ trợ khách hàng ưu tiên',
    ],
    purchaseSteps: [
      'Truy cập trang chính thức của OpenAI tại https://openai.com',
      'Đăng nhập hoặc tạo tài khoản OpenAI của bạn',
      'Chọn gói ChatGPT Pro từ trang định giá',
      'Hoàn tất thanh toán qua phương thức được hỗ trợ (thẻ tín dụng/ghi nợ quốc tế)',
      'Tài khoản của bạn sẽ được nâng cấp ngay lập tức',
    ],
    icon: '🤖',
    color: 'from-green-400 to-emerald-600',
  },
  {
    id: 'gemini-ultra',
    name: 'Gemini Ultra',
    price: 20,
    description: 'Model AI tiên tiến nhất của Google với khả năng đa phương thức và hiểu biết sâu sắc.',
    features: [
      'Truy cập Gemini Ultra 1.0',
      'Xử lý văn bản, hình ảnh và code',
      'Tích hợp với Google Workspace',
      'Giới hạn sử dụng cao',
    ],
    purchaseSteps: [
      'Truy cập https://gemini.google.com',
      'Đăng nhập bằng tài khoản Google',
      'Chọn "Nâng cấp lên Gemini Advanced"',
      'Chọn gói Gemini Ultra và hoàn tất thanh toán',
      'Bắt đầu sử dụng ngay sau khi thanh toán thành công',
    ],
    icon: '✨',
    color: 'from-blue-400 to-indigo-600',
  },
  {
    id: 'gemini-pro-1year',
    name: 'Gemini Pro (1 năm)',
    price: 10,
    description: 'Gói đăng ký Gemini Pro 1 năm với mức giá ưu đãi, phù hợp cho nhu cầu dài hạn.',
    features: [
      'Truy cập Gemini Pro trong 12 tháng',
      'Tiết kiệm chi phí dài hạn',
      'Tích hợp Google AI',
      'Cập nhật tính năng liên tục',
    ],
    purchaseSteps: [
      'Truy cập trang chính thức của Google Gemini',
      'Đăng nhập tài khoản Google',
      'Chọn gói đăng ký 1 năm',
      'Thanh toán một lần cho cả năm',
      'Nhận email xác nhận và bắt đầu sử dụng',
    ],
    icon: '💎',
    color: 'from-purple-400 to-pink-600',
  },
  {
    id: 'colab-pro-plus',
    name: 'Colab Pro+',
    price: 15,
    description: 'Gói nâng cao nhất cho Google Colab với tài nguyên GPU/TPU mạnh mẽ và thời gian chạy dài.',
    features: [
      'RAM lên đến 52GB',
      'GPU cao cấp (V100/A100)',
      'Thời gian chạy nền lên đến 24 giờ',
      'Ưu tiên truy cập tài nguyên',
    ],
    purchaseSteps: [
      'Mở Google Colab tại https://colab.research.google.com',
      'Nhấp vào "Nâng cấp" ở góc trên bên phải',
      'Chọn gói Colab Pro+',
      'Hoàn tất thanh toán qua Google Pay hoặc thẻ',
      'Tài khoản được nâng cấp ngay lập tức',
    ],
    icon: '🚀',
    color: 'from-orange-400 to-red-600',
  },
  {
    id: 'colab-pro-1year',
    name: 'Colab Pro (1 năm)',
    price: 20,
    description: 'Đăng ký Colab Pro cả năm với mức giá tốt nhất cho các nhà phát triển và nhà nghiên cứu.',
    features: [
      'RAM lên đến 25GB',
      'GPU tiêu chuẩn (T4/P100)',
      'Thời gian chạy nền lên đến 12 giờ',
      'Tiết kiệm 20% so với đăng ký tháng',
    ],
    purchaseSteps: [
      'Truy cập Google Colab',
      'Đăng nhập tài khoản Google của bạn',
      'Chọn "Nâng cấp" và chọn gói Pro',
      'Chọn tùy chọn thanh toán 1 năm',
      'Xác nhận thanh toán và bắt đầu sử dụng',
    ],
    icon: '📊',
    color: 'from-yellow-400 to-orange-600',
  },
  {
    id: 'chatgpt-plus-1month',
    name: 'ChatGPT Plus (1 tháng)',
    price: 10,
    description: 'Gói đăng ký tháng ChatGPT Plus với truy cập GPT-4 và các tính năng nâng cao.',
    features: [
      'Truy cập GPT-4',
      'Thời gian phản hồi nhanh hơn',
      'Truy cập các tính năng mới trước',
      'Có thể hủy bất cứ lúc nào',
    ],
    purchaseSteps: [
      'Truy cập https://chat.openai.com',
      'Đăng nhập tài khoản OpenAI',
      'Nhấp "Nâng cấp lên Plus"',
      'Nhập thông tin thanh toán',
      'Xác nhận và bắt đầu sử dụng ngay',
    ],
    icon: '💬',
    color: 'from-teal-400 to-cyan-600',
  },
  {
    id: 'perplexity-pro-12months',
    name: 'Perplexity Pro (12 tháng)',
    price: 10,
    description: 'Gói đăng ký 1 năm Perplexity Pro - công cụ tìm kiếm AI với nguồn tham chiếu chính xác.',
    features: [
      'Truy vấn không giới hạn',
      'Truy cập GPT-4 và Claude',
      'Nguồn tham chiếu chi tiết',
      'Không quảng cáo',
    ],
    purchaseSteps: [
      'Truy cập https://perplexity.ai',
      'Đăng nhập hoặc tạo tài khoản',
      'Chọn "Nâng cấp lên Pro"',
      'Chọn gói đăng ký 12 tháng',
      'Hoàn tất thanh toán và kích hoạt',
    ],
    icon: '🔍',
    color: 'from-pink-400 to-rose-600',
  },
];
