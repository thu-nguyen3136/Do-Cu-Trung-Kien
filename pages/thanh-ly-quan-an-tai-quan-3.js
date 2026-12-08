import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3';
const pageTitle = 'Thanh Lý Quán Ăn Tại Quận 3 Giá Cao – Thu Mua Tận Nơi';
const pageDescription = 'Trung Kiên nhận thanh lý quán ăn tại Quận 3, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát trọn gói giá cao. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.';
const pageImage = '/quan-an/thanh-ly-quan-an-6.jpg';

const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://thumuadocutrungkien.com/#organization",
      "name": "Đồ Cũ Trung Kiên",
      "url": "https://thumuadocutrungkien.com/",
      "telephone": "+84398771444"
    },
    {
      "@type": "Service",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#service",
      "name": "Dịch vụ thanh lý quán ăn tại Quận 3",
      "serviceType": "Thu mua và thanh lý quán ăn trọn gói",
      "description": "Dịch vụ thu mua bàn ghế, thiết bị bếp công nghiệp, đồ inox, tủ đông, tủ mát, nội thất và dụng cụ quán ăn tại Quận 3, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 3 cũ, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Bàn Cờ, Quận 3, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Xuân Hòa, Quận 3, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Nhiêu Lộc, Quận 3, TP.HCM"
        }
      ],
      "availableChannel": {
        "@type": "ServiceChannel",
        "servicePhone": {
          "@type": "ContactPoint",
          "telephone": "+84398771444",
          "contactType": "customer service",
          "availableLanguage": "Vietnamese"
        }
      },
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3",
      "name": "Thanh Lý Quán Ăn Tại Quận 3 – Thu Mua Trọn Gói Tận Nơi",
      "description": "Trung Kiên nhận thanh lý quán ăn tại Quận 3, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Trang chủ",
          "item": "https://thumuadocutrungkien.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Thanh lý quán ăn",
          "item": "https://thumuadocutrungkien.com/thanh-ly-quan-an"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Thanh lý quán ăn tại Quận 3",
          "item": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-3#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 3 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản trong quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và các vật dụng cần bán để trao đổi phương án thu mua."
          }
        },
        {
          "@type": "Question",
          "name": "Tôi chỉ muốn bán bàn ghế hoặc một vài thiết bị thì có được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn có thể gửi thông tin từng món cần thanh lý. Khả năng tiếp nhận phụ thuộc vào loại tài sản, số lượng, tình trạng và điều kiện thu mua thực tế."
          }
        },
        {
          "@type": "Question",
          "name": "Đồ quán ăn đã qua sử dụng lâu năm có được thu mua không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn vẫn có thể gửi hình ảnh để Trung Kiên xem xét. Nên mô tả đúng tình trạng, mức độ hư hỏng và khả năng sử dụng hiện tại của tài sản."
          }
        },
        {
          "@type": "Question",
          "name": "Thiết bị bếp công nghiệp bị hỏng có thanh lý được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tùy loại thiết bị và mức độ hư hỏng. Bạn nên cung cấp thương hiệu, model, hình ảnh và mô tả lỗi để được trao đổi trước về khả năng thu mua."
          }
        },
        {
          "@type": "Question",
          "name": "Tôi cần gửi những thông tin gì để được báo giá?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn nên gửi hình ảnh, số lượng, thương hiệu hoặc model, tình trạng sử dụng và địa chỉ cần thu mua. Nếu quán cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có hỗ trợ tháo dỡ và vận chuyển thiết bị không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận trước phạm vi công việc, lịch thực hiện và chi phí liên quan với nhân viên trước khi thống nhất giao dịch."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua tại phường Bàn Cờ, Xuân Hòa và Nhiêu Lộc không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đây là ba phường hiện thuộc địa bàn Quận 3 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp."
          }
        },
        {
          "@type": "Question",
          "name": "Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 3?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn có thể gọi hoặc nhắn Zalo qua số 0398.771.444, gửi hình ảnh và danh sách tài sản cần thanh lý để được tiếp nhận thông tin và tư vấn."
          }
        }
      ]
    }
  ]
};

// Icon Checkmark dạng tròn màu xanh thương hiệu
const CheckBadge = () => (
  <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 text-xs font-bold shadow-sm mt-0.5">
    <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  </span>
);

export default function ThanhLyQuanAnTaiQuan3Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: 'Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 3 không?',
      answer: 'Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản trong quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và các vật dụng cần bán để trao đổi phương án thu mua.'
    },
    {
      question: 'Tôi chỉ muốn bán bàn ghế hoặc một vài thiết bị thì có được không?',
      answer: 'Bạn có thể gửi thông tin từng món cần thanh lý. Khả năng tiếp nhận phụ thuộc vào loại tài sản, số lượng, tình trạng và điều kiện thu mua thực tế.'
    },
    {
      question: 'Đồ quán ăn đã qua sử dụng lâu năm có được thu mua không?',
      answer: 'Bạn vẫn có thể gửi hình ảnh để Trung Kiên xem xét. Nên mô tả đúng tình trạng, mức độ hư hỏng và khả năng sử dụng hiện tại của tài sản.'
    },
    {
      question: 'Thiết bị bếp công nghiệp bị hỏng có thanh lý được không?',
      answer: 'Tùy loại thiết bị và mức độ hư hỏng. Bạn nên cung cấp thương hiệu, model, hình ảnh và mô tả lỗi để được trao đổi trước về khả năng thu mua.'
    },
    {
      question: 'Tôi cần gửi những thông tin gì để được báo giá?',
      answer: 'Bạn nên gửi hình ảnh, số lượng, thương hiệu hoặc model, tình trạng sử dụng và địa chỉ cần thu mua. Nếu quán cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao.'
    },
    {
      question: 'Trung Kiên có hỗ trợ tháo dỡ và vận chuyển thiết bị không?',
      answer: 'Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận trước phạm vi công việc, lịch thực hiện và chi phí liên quan với nhân viên trước khi thống nhất giao dịch.'
    },
    {
      question: 'Trung Kiên có thu mua tại phường Bàn Cờ, Xuân Hòa và Nhiêu Lộc không?',
      answer: 'Đây là ba phường hiện thuộc địa bàn Quận 3 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp.'
    },
    {
      question: 'Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 3?',
      answer: 'Bạn có thể gọi hoặc nhắn Zalo qua số 0398.771.444, gửi hình ảnh và danh sách tài sản cần thanh lý để được tiếp nhận thông tin và tư vấn.'
    }
  ];

  const priceItems = [
    { name: 'Bàn ghế gỗ quán ăn, quán cơm (1 bàn + 4 ghế)', unit: 'Bộ', priceRange: '600.000 - 2.800.000 đ', note: 'Gỗ cao su, gỗ thông, khung chân sắt hộp sơn tĩnh điện' },
    { name: 'Bàn ghế inox quán ăn, quán phở (1 bàn + 6 ghế đôn)', unit: 'Bộ', priceRange: '700.000 - 3.200.000 đ', note: 'Inox 201 hoặc 304, mặt bàn sáng bóng' },
    { name: 'Bếp gas công nghiệp, bếp khè đôi - ba họng', unit: 'Họng/Bếp', priceRange: '450.000 - 6.500.000 đ', note: 'Kiểm tra van gas điều áp, cụm đánh lửa, kiềng gang' },
    { name: 'Nồi phở điện, nồi hầm xương 30L - 100L', unit: 'Nồi', priceRange: '1.800.000 - 7.500.000 đ', note: 'Thanh nhiệt/mâm nhiệt còn tốt, vỏ inox cách nhiệt' },
    { name: 'Tủ cơm công nghiệp 6 - 24 khay (điện/gas)', unit: 'Tủ', priceRange: '3.500.000 - 15.000.000 đ', note: 'Đầy đủ khay inox, gioăng cao su khít, van xả hơi an toàn' },
    { name: 'Tủ đông, tủ mát trữ thực phẩm (Sanaky, Alaska, Berjaya)', unit: 'Chiếc', priceRange: '2.500.000 - 14.500.000 đ', note: 'Lốc máy chạy êm, làm lạnh sâu, khay kính nguyên vẹn' },
    { name: 'Bàn mát, bàn đông inox công nghiệp 1.2m - 1.8m', unit: 'Chiếc', priceRange: '4.500.000 - 17.500.000 đ', note: 'Berjaya, Hoshizaki, bàn inox mặt thớt tiện sơ chế' },
    { name: 'Chậu rửa inox 2-3 hộc, bàn sơ chế, kệ chén 304', unit: 'Chiếc', priceRange: '800.000 - 4.500.000 đ', note: 'Chất liệu inox dày dặn, không cong vênh gỉ sét' },
    { name: 'Lô chén đĩa sứ/melamine, xoong nồi, muỗng đũa', unit: 'Lô/Trọn gói', priceRange: '1.000.000 - 12.000.000 đ', note: 'Định giá theo số lượng và giá trị sử dụng thực tế' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý quán ăn tại quận 3, thanh lý quán ăn quận 3, thu mua quán ăn quận 3, thu mua đồ quán ăn quận 3, thanh lý đồ quán ăn quận 3, dịch vụ thanh lý quán ăn quận 3, dịch vụ thu mua quán ăn quận 3, thanh lý quán ăn tphcm, thu mua quán ăn tphcm, thanh lý quán ăn, thu mua quán ăn, dịch vụ thanh lý quán ăn, dịch vụ thu mua quán ăn, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý toàn bộ quán ăn, thu mua toàn bộ quán ăn, thanh lý đồ dùng quán ăn, thu mua đồ dùng quán ăn, thu mua đồ quán ăn cũ, thanh lý vật dụng quán ăn, thu mua vật dụng quán ăn, thanh lý quán ăn khi đóng cửa, thu mua quán ăn khi đóng cửa, thanh lý quán ăn khi trả mặt bằng, thu mua quán ăn khi trả mặt bằng, thanh lý quán ăn nhanh, thu mua đồ quán ăn tận nơi, thanh lý một phần đồ quán ăn, thanh lý quán cơm, thu mua quán cơm, thanh lý quán phở, thu mua quán phở, thanh lý quán bún, thu mua quán bún, thanh lý quán nhậu, thu mua quán nhậu, thanh lý quán lẩu, thu mua quán lẩu, thanh lý quán nướng, thu mua quán nướng, thanh lý quán ăn sáng, thu mua quán ăn sáng, thanh lý quán ăn gia đình, thu mua quán ăn gia đình, thanh lý quán hải sản, thu mua quán hải sản, thanh lý quán ăn nhanh, thu mua quán ăn nhanh, thu mua bàn ghế quán ăn, thanh lý bàn ghế quán ăn, thu mua bàn ghế gỗ cũ, thu mua bàn ghế inox cũ, thu mua ghế nhựa quán ăn, thu mua bàn ghế quán nhậu, thanh lý nội thất quán ăn, thu mua nội thất quán ăn, thu mua bàn ăn cũ, thu mua ghế quán ăn cũ, thanh lý bàn ghế quán ăn cũ, thu mua thiết bị bếp quán ăn, thanh lý thiết bị bếp quán ăn, thu mua bếp công nghiệp cũ, thanh lý bếp công nghiệp, thu mua bếp gas công nghiệp, thu mua bếp Á cũ, thu mua bếp Âu cũ, thu mua bếp khè công nghiệp, thu mua bếp chiên nhúng, thu mua bếp nướng công nghiệp, thu mua nồi phở điện cũ, thu mua nồi hầm xương, thu mua tủ cơm công nghiệp, thu mua máy thái thịt cũ, thu mua máy xay thịt cũ, thu mua máy rửa chén công nghiệp, thu mua lò nướng công nghiệp, thu mua thiết bị nhà bếp cũ, thu mua đồ inox quán ăn, thanh lý đồ inox quán ăn, thu mua bàn inox cũ, thu mua kệ inox cũ, thu mua chậu rửa inox, thu mua bồn rửa công nghiệp, thu mua xe đẩy inox, thu mua tủ inox cũ, thu mua bàn sơ chế inox, thu mua tum hút khói, thu mua hệ thống hút mùi, thanh lý thiết bị inox quán ăn, thu mua dụng cụ inox quán ăn, thu mua tủ đông cũ, thu mua tủ mát cũ, thanh lý tủ đông cũ, thanh lý tủ mát cũ, thu mua tủ lạnh công nghiệp, thu mua bàn đông cũ, thu mua bàn mát cũ, thu mua máy làm đá viên, thu mua máy lạnh cũ, thu mua thiết bị điện lạnh quán ăn, thanh lý thiết bị điện lạnh quán ăn, thu mua quầy thu ngân, thu mua quầy bán hàng, thu mua quầy pha chế, thu mua kệ trưng bày, thu mua tủ kính cũ, thu mua chén đĩa cũ, thu mua xoong nồi cũ, thu mua dụng cụ nhà bếp, thu mua dụng cụ quán ăn, thu mua ly tách cũ, thu mua khay inox, thu mua đồ dùng quán ăn cũ, thanh lý dụng cụ quán ăn, thanh lý vật dụng nhà bếp, thu mua quán ăn quận 3, thanh lý quán ăn quận 3, thu mua đồ quán ăn quận 3, thanh lý đồ quán ăn quận 3, thu mua quán ăn Bàn Cờ, thanh lý quán ăn Bàn Cờ, thu mua quán ăn Xuân Hòa, thanh lý quán ăn Xuân Hòa, thu mua quán ăn Nhiêu Lộc, thanh lý quán ăn Nhiêu Lộc, thu mua quán ăn khu vực Quận 3 cũ, thanh lý quán ăn khu vực Quận 3 cũ, đơn vị thu mua quán ăn tại quận 3, dịch vụ thu mua đồ quán ăn quận 3, thu mua quán ăn giá cao, thu mua đồ quán ăn tận nơi, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý quán ăn nhanh, thu mua quán ăn khi đóng cửa, thu mua quán ăn khi trả mặt bằng, thu mua toàn bộ đồ dùng quán ăn, thanh lý quán ăn không cần đăng bán, địa chỉ thu mua đồ quán ăn cũ, liên hệ thu mua quán ăn quận 3"
        canonical={pageUrl}
        ogImage={pageImage}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </Head>

      <main className="flex-grow pb-12">
        {/* Navigation Breadcrumb */}
        <nav className="bg-white border-b border-gray-100 py-3 shadow-sm" aria-label="Breadcrumb">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10 text-sm text-gray-500 flex flex-wrap items-center gap-2">
            <Link href="/" className="hover:text-brand-600 transition-colors">Trang chủ</Link>
            <span>/</span>
            <Link href="/thanh-ly-quan-an" className="hover:text-brand-600 transition-colors">Thanh lý quán ăn</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Thanh lý quán ăn tại Quận 3</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Quán Ăn Tại Quận 3 – Thu Mua Đồ Quán Ăn Cũ Tận Nơi | Đồ Cũ Trung Kiên
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Bạn đang cần <strong>thanh lý quán ăn tại Quận 3</strong> vì đóng cửa kinh doanh, chuyển địa điểm, thay đổi mô hình hoặc chuẩn bị trả mặt bằng? Bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và các vật dụng đã qua sử dụng nếu không còn nhu cầu tiếp tục sử dụng có thể được xem xét thu mua tùy theo tình trạng thực tế.
                </p>

                <p>
                  <strong>Đồ Cũ Trung Kiên</strong> – đơn vị có nhiều năm kinh nghiệm cung cấp dịch vụ <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link>, tiếp nhận nhu cầu <strong>thu mua quán ăn tại Quận 3</strong>, từ một vài thiết bị riêng lẻ đến nhiều nhóm tài sản trong cùng địa điểm. Khách hàng có thể gửi hình ảnh, số lượng và tình trạng đồ cần thanh lý để trao đổi phương án phù hợp.
                </p>

                <p>
                  Dịch vụ hướng đến các chủ quán cơm, quán phở, quán bún, quán nhậu, quán lẩu, quán nướng và các mô hình kinh doanh ăn uống khác tại khu vực Quận 3 cũ, TP.HCM.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Liên hệ Đồ Cũ Trung Kiên để nhận tư vấn và báo giá thu mua quán ăn tại Quận 3:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📞
                      </span>
                      <span><strong>Hotline:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        💬
                      </span>
                      <span><strong>Zalo:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📦
                      </span>
                      <span><strong>Hình thức thu mua:</strong> Mua lẻ từng món hoặc trọn gói toàn bộ cơ sở</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📍
                      </span>
                      <span><strong>Khu vực phục vụ:</strong> Quận 3 cũ, các quận lân cận và toàn TP.HCM.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý quán ăn tại Quận 3 tận nơi giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý quán ăn tại Quận 3 trọn gói giá tốt, khảo sát tận nơi và tháo dỡ nhanh
                  </figcaption>
                </figure>

                {/* H2: Dịch vụ thanh lý quán ăn tại Quận 3 của Đồ Cũ Trung Kiên */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Dịch Vụ Thanh Lý Quán Ăn Tại Quận 3 Của Đồ Cũ Trung Kiên
                </h2>
                <p>
                  Quận 3 là khu vực có nhiều tuyến đường kinh doanh sầm uất, mặt bằng dịch vụ ăn uống và khu dân cư lâu năm. Trong quá trình hoạt động, chủ quán có thể cần thay mới thiết bị, thu hẹp quy mô, chuyển địa điểm hoặc kết thúc việc kinh doanh.
                </p>
                <p>
                  Khi phát sinh nhu cầu thanh lý, việc tự đăng bán từng món có thể mất thời gian, đặc biệt với những tài sản cồng kềnh như bếp công nghiệp, tủ đông, bàn inox, kệ bếp và bàn ghế số lượng lớn. Lựa chọn dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> của Trung Kiên sẽ giúp bạn giải tỏa mặt bằng nhanh chóng chỉ trong một lần giao dịch.
                </p>
                <p>Đồ Cũ Trung Kiên tiếp nhận thông tin các nhóm tài sản thường có trong quán ăn:</p>

                {/* LIST CÁC NHÓM TÀI SẢN VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 my-5">
                  {[
                    'Bàn ghế gỗ, bàn ghế inox, ghế nhựa và nội thất khu vực khách ngồi.',
                    'Bếp gas công nghiệp, bếp khè, bếp điện và dụng cụ nấu nướng.',
                    'Nồi phở điện, nồi hầm xương, tủ cơm công nghiệp.',
                    'Tủ đông, tủ mát, tủ lạnh và thiết bị bảo quản thực phẩm.',
                    'Bàn sơ chế, kệ inox, chậu rửa và xe đẩy.',
                    'Quầy thu ngân, quầy bán hàng, tủ kính và kệ trưng bày.',
                    'Xoong nồi, chén đĩa, khay inox và dụng cụ phục vụ.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 hover:bg-brand-50/50 p-3.5 rounded-xl border border-gray-100 hover:border-brand-200 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-[15px] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Tùy loại hàng, số lượng và tình trạng thực tế, Trung Kiên sẽ trao đổi khả năng tiếp nhận và phương án thu mua phù hợp.
                </p>

                {/* H2: Các hạng mục đồ quán ăn Trung Kiên nhận thu mua */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Các Hạng Mục Đồ Quán Ăn Trung Kiên Nhận Thu Mua
                </h2>

                {/* H3: 1. Thu mua bàn ghế quán ăn và nội thất */}
                <h3 className="!text-xl font-bold text-gray-900">1. Thu Mua Bàn Ghế Quán Ăn Và Nội Thất</h3>
                <p>
                  Bàn ghế thường chiếm số lượng lớn trong quán cơm, quán phở, quán nhậu và quán ăn gia đình. Khi cần thanh lý, chủ quán có thể bán từng bộ hoặc gửi danh sách toàn bộ bàn ghế đang sử dụng.
                </p>
                <p>Các loại bàn ghế có thể gửi thông tin gồm:</p>

                {/* LIST BÀN GHẾ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn gỗ, bàn inox, bàn sắt và bàn nhựa.',
                    'Ghế gỗ, ghế inox, ghế nhựa và ghế khung sắt.',
                    'Bàn ghế xếp, ghế đôn và ghế phục vụ.',
                    'Bộ bàn ghế quán cơm, quán bún, quán nhậu.',
                    'Tủ đựng vật dụng, kệ và nội thất khu vực phục vụ.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khi liên hệ, bạn nên cung cấp số lượng bàn, ghế, chất liệu và ảnh tổng thể. Với những bộ bàn ghế đã hư hỏng, nên chụp rõ phần chân, mặt bàn và kết cấu để việc đánh giá được sát hơn.
                </p>

                {/* ẢNH 2: BÀN GHẾ */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-9.jpg"
                      alt="Thu mua bàn ghế quán ăn quán cơm quán nhậu cũ tại Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua đa dạng bàn ghế gỗ, bàn inox và nội thất quán ăn tại Quận 3
                  </figcaption>
                </figure>

                {/* H3: 2. Thu mua thiết bị bếp công nghiệp */}
                <h3 className="!text-xl font-bold text-gray-900">2. Thu Mua Thiết Bị Bếp Công Nghiệp</h3>
                <p>
                  Khu vực bếp có nhiều thiết bị chuyên dụng, một số loại được lắp đặt cố định hoặc kết nối với hệ thống điện, gas và hút khói. Đây là nhóm cần mô tả rõ tình trạng khi thanh lý.
                </p>
                <p>Trung Kiên tiếp nhận thông tin các loại thiết bị như:</p>

                {/* LIST BẾP CÔNG NGHIỆP VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bếp gas công nghiệp, bếp khè và bếp nhiều họng.',
                    'Bếp Á, bếp Âu, bếp điện và bếp từ.',
                    'Bếp chiên nhúng, bếp nướng và lò nướng.',
                    'Nồi phở điện, nồi nấu nước lèo và nồi hầm xương.',
                    'Tủ nấu cơm công nghiệp.',
                    'Máy thái thịt, máy xay thịt và thiết bị sơ chế.',
                    'Máy rửa chén và dụng cụ chế biến.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đối với máy móc, bạn nên gửi thêm thương hiệu, model, công suất và tình trạng vận hành. Nếu thiết bị đã hỏng, thiếu phụ kiện hoặc cần sửa chữa, hãy thông báo ngay để hai bên trao đổi trước.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP CÔNG NGHIỆP */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-11.jpg"
                      alt="Thu mua thiết bị bếp quán ăn bếp gas công nghiệp nồi phở điện tại Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Khảo sát và thu mua thiết bị bếp công nghiệp, bếp khè, nồi nấu phở tại Quận 3
                  </figcaption>
                </figure>

                {/* H3: 3. Thu mua đồ inox quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">3. Thu Mua Đồ Inox Quán Ăn</h3>
                <p>
                  Đồ inox được sử dụng nhiều trong khu vực sơ chế, chế biến và vệ sinh của quán ăn. Nhóm tài sản này thường có nhiều kích thước và thiết kế riêng theo mặt bằng. Quý khách có thể xem thêm dịch vụ <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> của Trung Kiên để được thẩm định chuyên sâu.
                </p>
                <p>Các hạng mục thường gặp:</p>

                {/* LIST ĐỒ INOX VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn sơ chế inox.',
                    'Kệ inox nhiều tầng.',
                    'Chậu rửa, bồn rửa inox.',
                    'Tủ inox và kệ đựng dụng cụ.',
                    'Xe đẩy inox.',
                    'Bàn ra món và bàn chia thức ăn.',
                    'Chụp hút khói, tum hút mùi và hệ thống hút khói.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Với bàn, kệ hoặc chậu rửa được gia công theo kích thước riêng, bạn nên cung cấp chiều dài, chiều rộng, chiều cao và ảnh vị trí lắp đặt. Nếu cần tháo thiết bị khỏi tường hoặc hệ thống kỹ thuật, hãy thông báo trước để thống nhất phương án thực hiện.
                </p>

                {/* ẢNH 4: ĐỒ INOX QUÁN ĂN */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-13.jpg"
                      alt="Thu mua đồ inox quán ăn bàn sơ chế chậu rửa inox tại Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua trọn gói bàn sơ chế, chậu rửa và kệ inox nhiều tầng tại quán ăn Quận 3
                  </figcaption>
                </figure>

                {/* H3: 4. Thu mua tủ đông, tủ mát và thiết bị điện lạnh */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thu Mua Tủ Đông, Tủ Mát Và Thiết Bị Điện Lạnh</h3>
                <p>
                  Thiết bị bảo quản thực phẩm là tài sản quan trọng đối với các quán ăn. Giá trị của mỗi thiết bị phụ thuộc vào dung tích, thương hiệu, tình trạng làm lạnh và khả năng vận hành. Xem thêm chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> để nắm rõ cách thức định giá thiết bị lạnh kinh doanh.
                </p>
                <p>Những loại có thể gửi thông tin để Trung Kiên xem xét gồm:</p>

                {/* LIST ĐIỆN LẠNH VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Tủ đông nằm và tủ đông đứng.',
                    'Tủ mát trưng bày, tủ mát bảo quản.',
                    'Tủ lạnh dung tích lớn.',
                    'Bàn đông, bàn mát.',
                    'Máy làm đá viên.',
                    'Máy lạnh sử dụng tại quán.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Để việc trao đổi thuận tiện, bạn nên chụp tem thông số kỹ thuật, mặt trước thiết bị và hình ảnh khi máy đang vận hành nếu có thể. Với thiết bị không còn làm lạnh hoặc từng sửa chữa, hãy mô tả đúng tình trạng hiện tại.
                </p>

                {/* ẢNH 5: TỦ ĐÔNG, TỦ MÁT */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-15.jpg"
                      alt="Thu mua tủ đông tủ mát thiết bị điện lạnh quán ăn tại Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông, tủ mát trưng bày và thiết bị bảo quản thực phẩm quán ăn Quận 3
                  </figcaption>
                </figure>

                {/* H3: 5. Thu mua quầy kệ và dụng cụ phục vụ */}
                <h3 className="!text-xl font-bold text-gray-900">5. Thu Mua Quầy Kệ Và Dụng Cụ Phục Vụ</h3>
                <p>
                  Ngoài bàn ghế và thiết bị bếp, quán ăn còn có nhiều tài sản phụ trợ khác. Tương tự như các gói <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> hay quán cà phê, bạn có thể gửi danh sách theo từng nhóm để được xem xét:
                </p>

                {/* LIST QUẦY KỆ VÀ DỤNG CỤ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy thu ngân, quầy bán hàng.',
                    'Tủ kính và kệ trưng bày.',
                    'Kệ để gia vị và vật dụng.',
                    'Xoong, nồi, chảo và khay inox.',
                    'Chén, đĩa, ly và dụng cụ phục vụ.',
                    'Xe đẩy và thùng chứa.',
                    'Các vật dụng hỗ trợ chế biến, bảo quản.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Nếu số lượng nhiều, nên chụp ảnh theo từng nhóm sản phẩm và ghi chú số lượng tương đối để tránh bỏ sót tài sản khi kiểm tra.
                </p>

                {/* H2: Nhận thanh lý quán ăn theo từng nhu cầu */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nhận Thanh Lý Quán Ăn Theo Từng Nhu Cầu
                </h2>
                <p>
                  Mỗi chủ quán có một kế hoạch kinh doanh khác nhau. Có người cần bán một số thiết bị cũ, có người cần xử lý toàn bộ đồ dùng để bàn giao mặt bằng. Trung Kiên tiếp nhận thông tin theo từng nhu cầu cụ thể:
                </p>

                {/* H3: Thanh lý toàn bộ quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Toàn Bộ Quán Ăn</h3>
                <p>
                  Khi kết thúc kinh doanh tại địa điểm hiện tại, bạn có thể lập danh sách toàn bộ tài sản cần thanh lý. Danh sách có thể bao gồm bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox, quầy kệ và các vật dụng phục vụ. Với nhà hàng quy mô lớn, tham khảo thêm gói <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> để nhận giải pháp tháo dỡ cấp tốc.
                </p>
                <p>
                  Việc tổng hợp theo nhóm giúp hai bên dễ kiểm tra số lượng, tình trạng và trao đổi phương án thu mua theo lô.
                </p>

                {/* H3: Thanh lý một phần thiết bị, vật dụng */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Một Phần Thiết Bị, Vật Dụng</h3>
                <p>
                  Nếu bạn chỉ cần thay mới bếp, tủ lạnh hoặc bàn ghế, không nhất thiết phải thanh lý toàn bộ quán. Hãy tách riêng các món cần bán và cung cấp hình ảnh, số lượng, tình trạng sử dụng. Trung Kiên sẽ tiếp nhận thông tin để xem xét khả năng thu mua từng hạng mục.
                </p>

                {/* H3: Thanh lý khi đóng cửa hoặc trả mặt bằng */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Đóng Cửa Hoặc Trả Mặt Bằng</h3>
                <p>
                  Khi cần trả mặt bằng, chủ quán thường phải xử lý nhiều tài sản trong thời gian giới hạn. Bạn nên chủ động liên hệ trước ngày bàn giao để có thời gian kiểm kê, trao đổi giá và sắp xếp lịch thực hiện.
                </p>
                <p>Một số thông tin nên chuẩn bị:</p>

                <ul className="not-prose space-y-2.5 my-4 list-none p-0">
                  {[
                    'Địa chỉ cụ thể của quán tại Quận 3.',
                    'Ngày dự kiến bàn giao mặt bằng.',
                    'Danh sách tài sản cần thanh lý.',
                    'Hình ảnh tổng thể và ảnh từng thiết bị.',
                    'Tầng lầu, thang máy, lối vận chuyển và khu vực đỗ xe.',
                    'Các thiết bị cần tháo khỏi tường, sàn hoặc hệ thống kỹ thuật.'
                  ].map((info, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/80 p-2.5 px-3.5 rounded-lg border border-gray-100">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px]">{info}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đặc biệt, với hệ thống bếp, hút khói, đường gas và thiết bị điện, cần thống nhất rõ phạm vi tháo dỡ và trách nhiệm thực hiện trước khi tiến hành.
                </p>

                {/* H3: Thanh lý khi chuyển địa điểm hoặc thay đổi mô hình */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Chuyển Địa Điểm Hoặc Thay Đổi Mô Hình</h3>
                <p>
                  Khi chuyển sang địa điểm mới hoặc muốn mở rộng sang mô hình <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link>, quán nướng lẩu, một số thiết bị có thể không còn phù hợp về kích thước, công suất hoặc cách bố trí. Bạn có thể thanh lý những tài sản không tiếp tục sử dụng để giảm số lượng đồ cần vận chuyển. Trung Kiên tiếp nhận thông tin từng món hoặc danh sách nhiều nhóm tài sản để trao đổi phương án thu mua.
                </p>

                {/* H2: Những yếu tố ảnh hưởng đến giá thu mua đồ quán ăn */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Những Yếu Tố Ảnh Hưởng Đến Giá Thu Mua Đồ Quán Ăn
                </h2>
                <p>
                  Giá thu mua đồ quán ăn cũ không có một mức cố định cho tất cả sản phẩm. Mỗi tài sản cần được xem xét dựa trên tình trạng và giá trị sử dụng thực tế:
                </p>

                {/* LIST 5 YẾU TỐ VỚI ICON CHECK */}
                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: '1. Tình trạng hoạt động:', desc: 'Thiết bị còn hoạt động, ít hư hỏng và đầy đủ phụ kiện thường có giá trị khác với thiết bị đã lỗi hoặc xuống cấp.' },
                    { title: '2. Thương hiệu và thông số kỹ thuật:', desc: 'Với bếp công nghiệp, tủ đông, tủ mát và máy móc, thương hiệu, model, công suất và dung tích là những thông tin quan trọng khi đánh giá.' },
                    { title: '3. Chất liệu và kết cấu:', desc: 'Bàn ghế gỗ, inox, sắt hoặc nhựa có mức giá trị khác nhau tùy độ bền, chất lượng vật liệu và tình trạng sử dụng.' },
                    { title: '4. Số lượng và khả năng thu mua theo lô:', desc: 'Một nhóm thiết bị đồng bộ hoặc nhiều món cùng loại có thể thuận tiện hơn khi kiểm tra và thu mua theo lô.' },
                    { title: '5. Vị trí và điều kiện vận chuyển:', desc: 'Mặt bằng ở tầng cao, lối đi nhỏ, thiết bị lắp cố định hoặc cần tháo rời có thể ảnh hưởng đến phương án thực hiện và chi phí liên quan.' }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 p-3.5 rounded-xl border border-gray-100">
                      <CheckBadge />
                      <div>
                        <strong className="text-gray-900">{item.title}</strong>{' '}
                        <span className="text-gray-700">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p>
                  Để được trao đổi sát với tài sản thực tế, bạn nên gửi hình ảnh rõ nét, danh sách, số lượng và địa chỉ cần thu mua. Mức giá cuối cùng cần được thống nhất trước khi giao dịch.
                </p>

                {/* BẢNG GIÁ THAM KHẢO */}
                <PriceTable
                  title="Bảng Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 3 Tham Khảo"
                  subtitle="Giá thực tế phụ thuộc thương hiệu, tình trạng máy móc, độ mới và khối lượng trọn gói cần thanh lý."
                  items={priceItems}
                />

                {/* H2: Quy trình thu mua quán ăn tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình Thu Mua Quán Ăn Tại Quận 3
                </h2>
                <p>
                  Để tiết kiệm thời gian khi thanh lý, bạn có thể thực hiện theo các bước sau:
                </p>

                <div className="not-prose space-y-4 my-6">
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">1</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 1: Liên hệ và gửi hình ảnh</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Gọi hoặc nhắn Zalo Đồ Cũ Trung Kiên qua số <strong>0398.771.444</strong>. Gửi hình ảnh tổng thể quán, các nhóm tài sản, số lượng và tình trạng sử dụng.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">2</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 2: Tiếp nhận danh sách tài sản</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trung Kiên xem xét thông tin, hỏi thêm về thương hiệu, model, kích thước hoặc tình trạng hoạt động của những thiết bị cần kiểm tra.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">3</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 3: Trao đổi giá và phương án khảo sát</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Tùy loại tài sản và thông tin được cung cấp, hai bên trao đổi phương án báo giá qua hình ảnh hoặc thống nhất việc khảo sát thực tế.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">4</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 4: Thống nhất nội dung giao dịch</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trước khi thực hiện, cần thống nhất danh sách tài sản, giá thu mua, thời gian lấy hàng, phương thức thanh toán và trách nhiệm tháo dỡ, vận chuyển nếu có.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">5</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 5: Thu mua và bàn giao</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Hai bên tiến hành theo nội dung đã thống nhất. Chủ quán nên kiểm tra lại danh sách tài sản, việc thanh toán và hiện trạng mặt bằng sau khi hoàn tất.</p>
                    </div>
                  </div>
                </div>

                {/* H2: Khu vực hỗ trợ thu mua quán ăn tại Quận 3 cũ */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Khu Vực Hỗ Trợ Thu Mua Quán Ăn Tại Quận 3 Cũ
                </h2>
                <p>
                  Đồ Cũ Trung Kiên tiếp nhận nhu cầu thanh lý đồ quán ăn tại khu vực Quận 3 cũ và các khu vực khác thuộc TP.HCM theo phạm vi phục vụ thực tế. Các khu vực địa phương có thể liên hệ gồm:
                </p>

                <div className="not-prose grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
                  {[
                    'Phường Bàn Cờ',
                    'Phường Xuân Hòa',
                    'Phường Nhiêu Lộc',
                    'Khu vực Võ Văn Tần',
                    'Khu vực Nguyễn Đình Chiểu',
                    'Khu vực Lê Văn Sỹ',
                    'Khu vực Cách Mạng Tháng 8',
                    'Khu vực Nam Kỳ Khởi Nghĩa',
                    'Khu vực Hai Bà Trưng'
                  ].map((place, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 hover:border-brand-500 transition-colors">
                      <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                      <span>Thanh lý quán ăn {place}</span>
                    </div>
                  ))}
                </div>

                <p>
                  Nếu bạn vẫn quen gọi theo tên phường cũ hoặc tên tuyến đường trước khi sắp xếp hành chính, có thể cung cấp địa chỉ cụ thể để Trung Kiên xác định vị trí thuận tiện hơn. Ngoài khu vực Quận 3, khách hàng có thể trao đổi nhu cầu thu mua tại các quận lân cận như <Link href="/thanh-ly-quan-an-tai-quan-1" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 1</Link>, <Link href="/thanh-ly-quan-an-tai-quan-2" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 2</Link>, Quận 10, Phú Nhuận...
                </p>

                {/* H2: Vì sao nên liên hệ Đồ Cũ Trung Kiên khi cần thanh lý quán ăn? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Nên Liên Hệ Đồ Cũ Trung Kiên Khi Cần Thanh Lý Quán Ăn?
                </h2>
                <p>
                  Khi lựa chọn đơn vị thu mua, chủ quán nên quan tâm đến phạm vi hàng hóa tiếp nhận, cách kiểm tra tài sản và sự rõ ràng trong thỏa thuận. Đồ Cũ Trung Kiên đang cung cấp dịch vụ thu mua đồ cũ và thanh lý quán ăn tại TP.HCM:
                </p>

                {/* LIST VÌ SAO CHỌN TRUNG KIÊN VỚI BADGE VÀ ICON */}
                <ul className="not-prose space-y-3.5 my-6 list-none p-0">
                  {[
                    { title: 'Tiếp nhận đa dạng quy mô:', desc: 'Gửi danh sách để xem xét từng món hoặc nhiều nhóm tài sản toàn bộ quán ăn.' },
                    { title: 'Tư vấn ban đầu nhanh chóng:', desc: 'Gửi hình ảnh và video qua Zalo 0398.771.444 để nhận phản hồi và định giá sơ bộ ngay.' },
                    { title: 'Định giá chuẩn xác và minh bạch:', desc: 'Kiểm tra và thống nhất tình trạng thiết bị rõ ràng trước khi giao dịch.' },
                    { title: 'Thỏa thuận lịch thi công linh hoạt:', desc: 'Thỏa thuận giá, lịch lấy hàng và phương án thực hiện phù hợp quy định tòa nhà hay tuyến đường.' },
                    { title: 'Hỗ trợ tháo dỡ trọn gói:', desc: 'Xác nhận rõ phạm vi tháo dỡ, bốc xếp, vận chuyển và chi phí liên quan trước khi triển khai.' }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3.5 bg-white p-4 rounded-xl border border-gray-200 hover:border-brand-300 transition-colors shadow-sm">
                      <span className="w-7 h-7 rounded-full bg-brand-600 text-white flex items-center justify-center shrink-0 font-bold text-sm shadow-sm mt-0.5">
                        ✓
                      </span>
                      <div>
                        <strong className="text-gray-900 text-base md:text-lg block mb-0.5">{item.title}</strong>
                        <span className="text-gray-700 text-sm md:text-base leading-relaxed">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p>
                  Mỗi giao dịch nên được thống nhất cụ thể trước khi thực hiện để hạn chế phát sinh và giúp quá trình thanh lý thuận tiện hơn.
                </p>

                {/* H2: Cần thanh lý quán ăn tại Quận 3? Liên hệ Trung Kiên */}
                <section className="not-prose mt-10 bg-gray-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-2xl font-bold !text-white border-b border-gray-700 pb-3 flex items-center gap-2.5">
                    <span className="text-brand-400">🤝</span>
                    Cần Thanh Lý Quán Ăn Tại Quận 3? Liên Hệ Trung Kiên
                  </h2>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    Nếu bạn đang có bàn ghế, bếp công nghiệp, nồi phở điện, tủ đông, tủ mát, đồ inox hoặc toàn bộ vật dụng quán ăn cần thanh lý, hãy gửi thông tin để Đồ Cũ Trung Kiên tiếp nhận và trao đổi phương án thu mua.
                  </p>
                  <div className="mt-5 space-y-2.5 text-gray-200">
                    <p className="font-bold text-lg text-brand-400">ĐỒ CŨ TRUNG KIÊN</p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">✦</span>
                      <span><strong>Dịch vụ:</strong> Thu mua và thanh lý đồ quán ăn, nhà hàng, quán nhậu.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📍</span>
                      <span><strong>Khu vực:</strong> Quận 3 cũ và các khu vực thuộc TP.HCM.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📞</span>
                      <span><strong>Hotline / Zalo:</strong> <a className="text-brand-400 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">🌐</span>
                      <span><strong>Website:</strong> <a className="underline hover:text-white" href="https://thumuadocutrungkien.com/">https://thumuadocutrungkien.com/</a></span>
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-gray-800 text-sm text-gray-400 italic">
                    Liên hệ ngay với Trung Kiên để trao đổi nhu cầu thanh lý và nhận tư vấn theo danh sách tài sản thực tế tại Quận 3!
                  </div>
                </section>

                <DistrictLinks type="quan-an" current="3" />

                {/* H2: Câu hỏi thường gặp về thanh lý quán ăn tại Quận 3 */}
                <FAQAccordion
                  title="Câu Hỏi Thường Gặp Về Thanh Lý Quán Ăn Tại Quận 3"
                  faqs={faqs}
                />
              </div>
            </article>

            {/* --- CỘT PHẢI: SIDEBAR DỊCH VỤ LIÊN QUAN --- */}
            <aside className="lg:col-span-1 min-w-0 h-fit sticky top-24">
              <Sidebar />
            </aside>
          </div>
        </section>
      </main>
    </div>
  );
}
