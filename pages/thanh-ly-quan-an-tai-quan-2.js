import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2';
const pageTitle = 'Thanh Lý Quán Ăn Tại Quận 2 Giá Cao – Thu Mua Tận Nơi';
const pageDescription = 'Trung Kiên nhận thanh lý quán ăn tại Quận 2 (TP. Thủ Đức), thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát trọn gói giá cao. Khảo sát tận nơi, tháo dỡ nhanh.';
const pageImage = '/quan-an/thanh-ly-quan-an-1.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#service",
      "name": "Dịch vụ thanh lý quán ăn tại Quận 2",
      "serviceType": "Thu mua và thanh lý quán ăn trọn gói",
      "description": "Dịch vụ thu mua bàn ghế, thiết bị bếp công nghiệp, đồ inox, tủ đông, tủ mát, nội thất và dụng cụ quán ăn tại Quận 2 cũ (TP. Thủ Đức), TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 2 cũ, Thành phố Thủ Đức, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Thảo Điền, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường An Phú, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Bình An, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Bình Trưng, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Thạnh Mỹ Lợi, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Cát Lái, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2",
      "name": "Thanh Lý Quán Ăn Tại Quận 2 – Thu Mua Trọn Gói Tận Nơi",
      "description": "Trung Kiên nhận thanh lý quán ăn tại Quận 2, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#breadcrumb",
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
          "name": "Thanh lý quán ăn tại Quận 2",
          "item": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-2#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 2 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, đồ inox, tủ đông, tủ mát và các vật dụng hiện có để trao đổi phương án thu mua theo tình trạng thực tế."
          }
        },
        {
          "@type": "Question",
          "name": "Tôi chỉ muốn bán một vài thiết bị trong quán ăn có được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn có thể gửi thông tin từng món cần thanh lý. Khả năng thu mua sẽ được xem xét dựa trên loại thiết bị, tình trạng, số lượng và điều kiện tiếp nhận."
          }
        },
        {
          "@type": "Question",
          "name": "Đồ quán ăn đã qua sử dụng lâu năm có được thu mua không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đồ đã sử dụng lâu năm vẫn có thể gửi thông tin để Trung Kiên xem xét. Bạn nên mô tả đúng tình trạng, hình ảnh và các lỗi đang gặp phải để hai bên trao đổi khả năng thu mua."
          }
        },
        {
          "@type": "Question",
          "name": "Thiết bị bếp bị hỏng có thanh lý được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tùy loại thiết bị và mức độ hư hỏng. Bạn nên gửi ảnh, thương hiệu, model và mô tả lỗi. Không phải mọi thiết bị hỏng đều có thể được tiếp nhận, vì vậy cần kiểm tra trước khi thống nhất."
          }
        },
        {
          "@type": "Question",
          "name": "Cần cung cấp những thông tin gì để được báo giá?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn nên chuẩn bị ảnh tổng thể, ảnh chi tiết, số lượng, thương hiệu hoặc model nếu có, tình trạng sử dụng và địa chỉ cần thu mua. Nếu cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có hỗ trợ tháo dỡ và vận chuyển không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận phạm vi hỗ trợ, lịch thực hiện và chi phí liên quan với nhân viên trước khi chốt giao dịch."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua quán ăn tại Thảo Điền, An Phú và Cát Lái không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đây là những khu vực thuộc địa bàn Quận 2 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp."
          }
        },
        {
          "@type": "Question",
          "name": "Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 2?",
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

export default function ThanhLyQuanAnTaiQuan2Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: 'Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 2 không?',
      answer: 'Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, đồ inox, tủ đông, tủ mát và các vật dụng hiện có để trao đổi phương án thu mua theo tình trạng thực tế.'
    },
    {
      question: 'Tôi chỉ muốn bán một vài thiết bị trong quán ăn có được không?',
      answer: 'Bạn có thể gửi thông tin từng món cần thanh lý. Khả năng thu mua sẽ được xem xét dựa trên loại thiết bị, tình trạng, số lượng và điều kiện tiếp nhận.'
    },
    {
      question: 'Đồ quán ăn đã qua sử dụng lâu năm có được thu mua không?',
      answer: 'Đồ đã sử dụng lâu năm vẫn có thể gửi thông tin để Trung Kiên xem xét. Bạn nên mô tả đúng tình trạng, hình ảnh và các lỗi đang gặp phải để hai bên trao đổi khả năng thu mua.'
    },
    {
      question: 'Thiết bị bếp bị hỏng có thanh lý được không?',
      answer: 'Tùy loại thiết bị và mức độ hư hỏng. Bạn nên gửi ảnh, thương hiệu, model và mô tả lỗi. Không phải mọi thiết bị hỏng đều có thể được tiếp nhận, vì vậy cần kiểm tra trước khi thống nhất.'
    },
    {
      question: 'Cần cung cấp những thông tin gì để được báo giá?',
      answer: 'Bạn nên chuẩn bị ảnh tổng thể, ảnh chi tiết, số lượng, thương hiệu hoặc model nếu có, tình trạng sử dụng và địa chỉ cần thu mua. Nếu cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao.'
    },
    {
      question: 'Trung Kiên có hỗ trợ tháo dỡ và vận chuyển không?',
      answer: 'Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận phạm vi hỗ trợ, lịch thực hiện và chi phí liên quan với nhân viên trước khi chốt giao dịch.'
    },
    {
      question: 'Trung Kiên có thu mua quán ăn tại Thảo Điền, An Phú và Cát Lái không?',
      answer: 'Đây là những khu vực thuộc địa bàn Quận 2 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp.'
    },
    {
      question: 'Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 2?',
      answer: 'Bạn có thể gọi hoặc nhắn Zalo qua số 0398.771.444, gửi hình ảnh và danh sách tài sản cần thanh lý để được tiếp nhận thông tin và tư vấn.'
    }
  ];

  const priceItems = [
    { name: 'Bàn ghế gỗ quán ăn, quán cafe (1 bàn + 4 ghế)', unit: 'Bộ', priceRange: '600.000 - 2.800.000 đ', note: 'Gỗ cao su, gỗ thông, bàn chân sắt hộp' },
    { name: 'Bàn ghế inox quán ăn, quán bún (1 bàn + 6 ghế đôn)', unit: 'Bộ', priceRange: '700.000 - 3.200.000 đ', note: 'Inox 201 hoặc 304, sáng bóng, không cong vênh' },
    { name: 'Bếp gas công nghiệp, bếp khè đôi - ba họng', unit: 'Họng/Bếp', priceRange: '450.000 - 6.500.000 đ', note: 'Kiểm tra lốc đánh lửa, kiềng đúc gang và dây van gas' },
    { name: 'Nồi phở điện, nồi hầm xương 30L - 100L', unit: 'Nồi', priceRange: '1.800.000 - 7.500.000 đ', note: 'Thanh nhiệt/mâm nhiệt hoạt động tốt, vỏ inox cách nhiệt' },
    { name: 'Tủ cơm công nghiệp 6 - 24 khay (điện/gas)', unit: 'Tủ', priceRange: '3.500.000 - 15.000.000 đ', note: 'Đầy đủ khay cơm, gioăng cao su khít, van xả áp an toàn' },
    { name: 'Tủ đông, tủ mát trữ thực phẩm (Sanaky, Alaska, Berjaya)', unit: 'Chiếc', priceRange: '2.500.000 - 14.500.000 đ', note: 'Lốc máy chạy êm, độ lạnh sâu, khay kệ còn nguyên' },
    { name: 'Bàn mát, bàn đông inox công nghiệp 1.2m - 1.8m', unit: 'Chiếc', priceRange: '4.500.000 - 17.500.000 đ', note: 'Berjaya, Hoshizaki, bề mặt inox sơ chế tiện dụng' },
    { name: 'Chậu rửa inox 2-3 hộc, bàn sơ chế, kệ chén 304', unit: 'Chiếc', priceRange: '800.000 - 4.500.000 đ', note: 'Chất liệu inox 304 dày dặn, không gỉ sét móp méo' },
    { name: 'Lô chén đĩa sứ/melamine, xoong nồi, muỗng đũa', unit: 'Lô/Trọn gói', priceRange: '1.000.000 - 12.000.000 đ', note: 'Định giá theo số lượng và giá trị sử dụng còn lại' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý quán ăn tại quận 2, thanh lý quán ăn quận 2, thu mua quán ăn quận 2, thu mua đồ quán ăn quận 2, thanh lý đồ quán ăn quận 2, dịch vụ thanh lý quán ăn quận 2, dịch vụ thu mua quán ăn quận 2, thanh lý quán ăn tphcm, thu mua quán ăn tphcm, thanh lý quán ăn, thu mua quán ăn, dịch vụ thanh lý quán ăn, dịch vụ thu mua quán ăn, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý toàn bộ quán ăn, thu mua toàn bộ quán ăn, thanh lý đồ dùng quán ăn, thu mua đồ dùng quán ăn, thu mua đồ quán ăn cũ, thanh lý vật dụng quán ăn, thu mua vật dụng quán ăn, thanh lý quán ăn khi đóng cửa, thu mua quán ăn khi đóng cửa, thanh lý quán ăn khi trả mặt bằng, thu mua quán ăn khi trả mặt bằng, thanh lý quán ăn nhanh, thu mua đồ quán ăn tận nơi, thanh lý một phần đồ quán ăn, thanh lý quán cơm, thu mua quán cơm, thanh lý quán phở, thu mua quán phở, thanh lý quán bún, thu mua quán bún, thanh lý quán nhậu, thu mua quán nhậu, thanh lý quán lẩu, thu mua quán lẩu, thanh lý quán nướng, thu mua quán nướng, thanh lý quán ăn sáng, thu mua quán ăn sáng, thanh lý quán ăn gia đình, thu mua quán ăn gia đình, thanh lý quán hải sản, thu mua quán hải sản, thanh lý quán ăn nhanh, thu mua quán ăn nhanh, thu mua bàn ghế quán ăn, thanh lý bàn ghế quán ăn, thu mua bàn ghế gỗ cũ, thu mua bàn ghế inox cũ, thu mua ghế nhựa quán ăn, thu mua bàn ghế quán nhậu, thanh lý nội thất quán ăn, thu mua nội thất quán ăn, thu mua bàn ăn cũ, thu mua ghế quán ăn cũ, thanh lý bàn ghế quán ăn cũ, thu mua thiết bị bếp quán ăn, thanh lý thiết bị bếp quán ăn, thu mua bếp công nghiệp cũ, thanh lý bếp công nghiệp, thu mua bếp gas công nghiệp, thu mua bếp Á cũ, thu mua bếp Âu cũ, thu mua bếp khè công nghiệp, thu mua bếp chiên nhúng, thu mua bếp nướng công nghiệp, thu mua nồi phở điện cũ, thu mua nồi hầm xương, thu mua tủ cơm công nghiệp, thu mua máy thái thịt cũ, thu mua máy xay thịt cũ, thu mua máy rửa chén công nghiệp, thu mua lò nướng công nghiệp, thu mua thiết bị nhà bếp cũ, thu mua đồ inox quán ăn, thanh lý đồ inox quán ăn, thu mua bàn inox cũ, thu mua kệ inox cũ, thu mua chậu rửa inox, thu mua bồn rửa công nghiệp, thu mua xe đẩy inox, thu mua tủ inox cũ, thu mua bàn sơ chế inox, thu mua tum hút khói, thu mua hệ thống hút mùi, thanh lý thiết bị inox quán ăn, thu mua dụng cụ inox quán ăn, thu mua tủ đông cũ, thu mua tủ mát cũ, thanh lý tủ đông cũ, thanh lý tủ mát cũ, thu mua tủ lạnh công nghiệp, thu mua bàn đông cũ, thu mua bàn mát cũ, thu mua máy làm đá viên, thu mua máy lạnh cũ, thu mua thiết bị điện lạnh quán ăn, thanh lý thiết bị điện lạnh quán ăn, thu mua quầy thu ngân, thu mua quầy bán hàng, thu mua quầy pha chế, thu mua kệ trưng bày, thu mua tủ kính cũ, thu mua chén đĩa cũ, thu mua xoong nồi cũ, thu mua dụng cụ nhà bếp, thu mua dụng cụ quán ăn, thu mua ly tách cũ, thu mua khay inox, thu mua đồ dùng quán ăn cũ, thanh lý dụng cụ quán ăn, thanh lý vật dụng nhà bếp, thu mua quán ăn quận 2, thanh lý quán ăn quận 2, thu mua đồ quán ăn quận 2, thanh lý đồ quán ăn quận 2, thu mua quán ăn Thảo Điền, thanh lý quán ăn Thảo Điền, thu mua quán ăn An Phú, thanh lý quán ăn An Phú, thu mua quán ăn Bình An, thanh lý quán ăn Bình An, thu mua quán ăn Bình Trưng, thanh lý quán ăn Bình Trưng, thu mua quán ăn Cát Lái, thanh lý quán ăn Cát Lái, thu mua quán ăn Thạnh Mỹ Lợi, thanh lý quán ăn Thạnh Mỹ Lợi, thu mua quán ăn khu vực Quận 2 cũ, thanh lý quán ăn khu vực Quận 2 cũ, đơn vị thu mua quán ăn tại quận 2, dịch vụ thu mua đồ quán ăn quận 2, thu mua quán ăn giá cao, thu mua đồ quán ăn tận nơi, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý quán ăn nhanh, thu mua quán ăn khi đóng cửa, thu mua quán ăn khi trả mặt bằng, thu mua toàn bộ đồ dùng quán ăn, thanh lý quán ăn không cần đăng bán, địa chỉ thu mua đồ quán ăn cũ, liên hệ thu mua quán ăn quận 2"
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
            <span className="text-gray-900 font-medium">Thanh lý quán ăn tại Quận 2</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Quán Ăn Tại Quận 2 – Thu Mua Đồ Quán Ăn Cũ Tận Nơi | Đồ Cũ Trung Kiên
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Bạn đang cần <strong>thanh lý quán ăn tại Quận 2</strong> vì đóng cửa kinh doanh, chuyển địa điểm, thay đổi mô hình hoặc cần trả mặt bằng? Việc xử lý bàn ghế, thiết bị bếp, tủ đông, tủ mát và các vật dụng đã qua sử dụng thường mất khá nhiều thời gian nếu phải tự đăng bán từng món.
                </p>

                <p>
                  <strong>Đồ Cũ Trung Kiên</strong> – đơn vị uy tín lâu năm chuyên <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link>, nhận thu mua đồ quán ăn tại khu vực Quận 2 cũ, TP.HCM, với nhiều nhóm tài sản như bàn ghế, thiết bị bếp, đồ inox, thiết bị điện lạnh, quầy kệ và dụng cụ phục vụ. Khách hàng có thể trao đổi nhu cầu thanh lý từng món hoặc nhiều hạng mục cùng lúc để được tư vấn phương án phù hợp.
                </p>

                <p>
                  Bạn có thể gửi hình ảnh, số lượng và tình trạng đồ cần bán để Trung Kiên tiếp nhận thông tin, trao đổi phương án khảo sát và báo giá nhanh chóng nhất.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Liên hệ Đồ Cũ Trung Kiên để nhận tư vấn và báo giá thu mua quán ăn tại Quận 2:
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
                      <span><strong>Hình thức thu mua:</strong> Bán lẻ từng món hoặc trọn gói toàn bộ quán</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📍
                      </span>
                      <span><strong>Khu vực phục vụ:</strong> Quận 2 cũ (TP. Thủ Đức) và tất cả các quận huyện tại TP.HCM.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý quán ăn tại Quận 2 tận nơi giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý quán ăn tại Quận 2 trọn gói giá tốt, khảo sát tận nơi và tháo dỡ nhanh
                  </figcaption>
                </figure>

                {/* H2: Dịch vụ thanh lý quán ăn tại Quận 2 của Đồ Cũ Trung Kiên */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Dịch Vụ Thanh Lý Quán Ăn Tại Quận 2 Của Đồ Cũ Trung Kiên
                </h2>
                <p>
                  Trong quá trình kinh doanh tại khu vực Quận 2 (nay thuộc TP. Thủ Đức), chủ quán có thể cần thay mới thiết bị, thu hẹp hoạt động hoặc chuyển sang địa điểm khác. Khi đó, nhiều tài sản vẫn còn khả năng sử dụng nhưng không còn phù hợp với nhu cầu hiện tại.
                </p>
                <p>
                  Thay vì tự tìm người mua cho từng món, bạn có thể liên hệ đơn vị thu mua đồ cũ để trao đổi phương án xử lý theo danh sách tài sản đang có. Là đơn vị chuyên trách giải pháp <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link>, Trung Kiên đảm bảo giải phóng mặt bằng nhanh chóng trong ngày.
                </p>
                <p>Đồ Cũ Trung Kiên tiếp nhận nhu cầu thanh lý các nhóm vật dụng thường gặp trong quán ăn, bao gồm:</p>

                {/* LIST CÁC NHÓM VẬT DỤNG VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 my-5">
                  {[
                    'Bàn ghế gỗ, bàn ghế inox, ghế nhựa và nội thất phục vụ khách.',
                    'Bếp gas công nghiệp, bếp khè, bếp điện và dụng cụ nấu nướng.',
                    'Nồi phở điện, nồi hầm, tủ cơm và thiết bị chế biến thực phẩm.',
                    'Tủ đông, tủ mát, tủ lạnh và thiết bị bảo quản.',
                    'Bàn sơ chế, kệ inox, chậu rửa, bồn rửa và xe đẩy.',
                    'Quầy bán hàng, quầy thu ngân, tủ kính và kệ trưng bày.',
                    'Xoong nồi, khay inox và các dụng cụ phục vụ ăn uống.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 hover:bg-brand-50/50 p-3.5 rounded-xl border border-gray-100 hover:border-brand-200 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-[15px] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Tùy theo loại tài sản, số lượng và tình trạng thực tế, Trung Kiên sẽ trao đổi khả năng tiếp nhận và phương án thu mua phù hợp.
                </p>

                {/* H2: Các hạng mục đồ quán ăn Trung Kiên nhận thu mua */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Các Hạng Mục Đồ Quán Ăn Trung Kiên Nhận Thu Mua
                </h2>

                {/* H3: 1. Thu mua bàn ghế và nội thất quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">1. Thu Mua Bàn Ghế Và Nội Thất Quán Ăn</h3>
                <p>
                  Bàn ghế là nhóm tài sản thường có số lượng lớn trong các quán cơm, quán phở, quán nhậu và quán ăn gia đình. Khi cần đóng cửa hoặc thay đổi không gian kinh doanh, chủ quán có thể phát sinh nhu cầu thanh lý toàn bộ hoặc một phần nội thất.
                </p>
                <p>Trung Kiên tiếp nhận thông tin các loại:</p>

                {/* LIST BÀN GHẾ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn ăn mặt gỗ, bàn inox, bàn sắt và bàn nhựa.',
                    'Ghế gỗ, ghế inox, ghế nhựa và ghế khung sắt.',
                    'Bộ bàn ghế quán ăn, bàn ghế quán nhậu.',
                    'Tủ đựng vật dụng, kệ để đồ và nội thất khu vực phục vụ.',
                    'Một số loại quầy và vật dụng trang trí đang sử dụng trong quán.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khi gửi thông tin, bạn nên chụp ảnh tổng thể số lượng bàn ghế, chất liệu và những vị trí bị hư hỏng nếu có. Điều này giúp quá trình trao đổi tình trạng tài sản thuận tiện hơn.
                </p>

                {/* ẢNH 2: BÀN GHẾ */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-7.jpg"
                      alt="Thu mua bàn ghế gỗ inox quán ăn cũ tại Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua trọn gói bàn ghế gỗ, bàn inox và nội thất quán ăn tại Quận 2
                  </figcaption>
                </figure>

                {/* H3: 2. Thu mua thiết bị bếp quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">2. Thu Mua Thiết Bị Bếp Quán Ăn</h3>
                <p>
                  Khu vực bếp thường có nhiều thiết bị chuyên dụng, kích thước lớn và khó tự vận chuyển. Nếu cần thanh lý quán ăn, bạn nên lập danh sách riêng cho nhóm thiết bị này để thuận tiện kiểm tra và báo giá.
                </p>
                <p>Các loại thiết bị có thể gửi thông tin để Trung Kiên xem xét gồm:</p>

                {/* LIST THIẾT BỊ BẾP VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bếp gas công nghiệp, bếp khè và bếp nấu nhiều họng.',
                    'Bếp điện, bếp từ và bếp chiên nhúng.',
                    'Nồi phở điện, nồi nấu nước lèo và nồi hầm xương.',
                    'Tủ cơm công nghiệp, nồi cơm dung tích lớn.',
                    'Máy thái thịt, máy xay thịt và thiết bị sơ chế.',
                    'Lò nướng và một số dụng cụ chế biến khác.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đối với thiết bị điện, gas hoặc máy móc, bạn nên cung cấp thương hiệu, model và tình trạng hoạt động. Nếu máy có lỗi hoặc thiếu phụ kiện, hãy thông báo ngay từ đầu để hai bên trao đổi chính xác hơn.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-8.jpg"
                      alt="Thu mua thiết bị bếp quán ăn bếp gas công nghiệp nồi phở điện tại Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Khảo sát và thu mua thiết bị bếp quán ăn, bếp khè công nghiệp tại Quận 2
                  </figcaption>
                </figure>

                {/* H3: 3. Thu mua bàn, kệ và thiết bị inox */}
                <h3 className="!text-xl font-bold text-gray-900">3. Thu Mua Bàn, Kệ Và Thiết Bị Inox</h3>
                <p>
                  Đồ inox được sử dụng phổ biến trong khu vực bếp nhờ khả năng vệ sinh và bố trí linh hoạt. Khi thanh lý quán ăn, nhóm tài sản này thường gồm nhiều kích thước và công năng khác nhau. Quý khách có thể xem thêm chi tiết tại chuyên mục <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> của Trung Kiên.
                </p>
                <p>Một số hạng mục có thể gửi thông tin:</p>

                {/* LIST THIẾT BỊ INOX VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn inox sơ chế thực phẩm.',
                    'Kệ inox nhiều tầng.',
                    'Chậu rửa, bồn rửa inox.',
                    'Tủ inox, kệ đựng dụng cụ.',
                    'Xe đẩy inox.',
                    'Bàn tiếp nhận và khu vực ra món.',
                    'Hệ thống hút khói, hút mùi và chụp hút bếp.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Với các thiết bị lắp cố định, bạn nên chụp thêm vị trí lắp đặt, kích thước tương đối và lối di chuyển để việc trao đổi phương án tháo dỡ thuận tiện hơn.
                </p>

                {/* ẢNH 4: THIẾT BỊ INOX */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-10.jpg"
                      alt="Thu mua bàn kệ inox bồn rửa công nghiệp quán ăn tại Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua hệ thống bàn sơ chế, kệ inox nhiều tầng và bồn rửa công nghiệp quán ăn Quận 2
                  </figcaption>
                </figure>

                {/* H3: 4. Thu mua tủ đông, tủ mát và thiết bị điện lạnh */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thu Mua Tủ Đông, Tủ Mát Và Thiết Bị Điện Lạnh</h3>
                <p>
                  Tủ đông và tủ mát là thiết bị quan trọng trong việc bảo quản nguyên liệu. Đây cũng là nhóm tài sản cần kiểm tra kỹ về khả năng làm lạnh, dung tích và tình trạng vận hành. Tham khảo thêm dịch vụ <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> để nắm rõ tiêu chí định giá điện lạnh kinh doanh.
                </p>
                <p>Trung Kiên tiếp nhận thông tin các loại:</p>

                {/* LIST ĐIỆN LẠNH VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Tủ đông đứng và tủ đông nằm.',
                    'Tủ mát trưng bày, tủ mát bảo quản.',
                    'Tủ lạnh dung tích lớn.',
                    'Bàn đông, bàn mát.',
                    'Máy làm đá và một số thiết bị điện lạnh khác.',
                    'Máy lạnh sử dụng tại khu vực kinh doanh.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khi gửi ảnh, bạn nên chụp mặt trước, tem thông số kỹ thuật và tình trạng thiết bị đang hoạt động nếu có thể. Đối với máy không còn hoạt động, hãy mô tả rõ lỗi đã biết.
                </p>

                {/* ẢNH 5: TỦ ĐÔNG, TỦ MÁT */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-12.jpg"
                      alt="Thu mua tủ đông tủ mát và thiết bị điện lạnh quán ăn Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông, tủ mát trưng bày và thiết bị bảo quản thực phẩm quán ăn Quận 2
                  </figcaption>
                </figure>

                {/* H3: 5. Thu mua quầy bán hàng và dụng cụ quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">5. Thu Mua Quầy Bán Hàng Và Dụng Cụ Quán Ăn</h3>
                <p>
                  Ngoài các thiết bị lớn, quán ăn còn có nhiều vật dụng phục vụ khách và hỗ trợ vận hành. Quy trình tiếp nhận tương tự như khi <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> hay quán cà phê, bạn có thể gửi danh sách những món cần thanh lý để Trung Kiên xem xét theo từng nhóm:
                </p>

                {/* LIST QUẦY KỆ VÀ DỤNG CỤ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy thu ngân, quầy bán hàng.',
                    'Tủ kính, kệ trưng bày.',
                    'Kệ để gia vị và vật dụng.',
                    'Xoong, nồi, chảo và khay inox.',
                    'Chén, đĩa, ly và các dụng cụ phục vụ.',
                    'Xe đẩy, thùng chứa và vật dụng hỗ trợ chế biến.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Với số lượng lớn, bạn nên chụp ảnh từng nhóm thay vì chụp chung quá xa khiến khó nhận diện sản phẩm.
                </p>

                {/* H2: Nhận thanh lý quán ăn theo từng nhu cầu */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nhận Thanh Lý Quán Ăn Theo Từng Nhu Cầu
                </h2>
                <p>
                  Không phải chủ quán nào cũng cần bán toàn bộ tài sản. Có người chỉ cần thanh lý một số thiết bị cũ, có người cần giải phóng toàn bộ mặt bằng để chuyển sang địa điểm mới. Đồ Cũ Trung Kiên tiếp nhận thông tin theo các nhu cầu sau:
                </p>

                {/* H3: Thanh lý toàn bộ quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Toàn Bộ Quán Ăn</h3>
                <p>
                  Nếu bạn cần đóng cửa và không tiếp tục kinh doanh tại địa điểm hiện tại, có thể lập danh sách toàn bộ tài sản cần thanh lý. Danh sách có thể bao gồm bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox, quầy kệ và dụng cụ phục vụ. Với các mô hình quy mô lớn hơn, chúng tôi còn triển khai gói <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> xử lý nhanh trong 24 giờ.
                </p>
                <p>
                  Việc gửi thông tin theo từng nhóm giúp hai bên dễ kiểm tra số lượng, tình trạng và trao đổi phương án thu mua tổng thể.
                </p>

                {/* H3: Thanh lý một phần đồ dùng, thiết bị */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Một Phần Đồ Dùng, Thiết Bị</h3>
                <p>
                  Trong trường hợp chỉ nâng cấp khu vực bếp, thay bàn ghế hoặc đổi thiết bị bảo quản, bạn không nhất thiết phải thanh lý toàn bộ quán. Hãy tách riêng những món cần bán, ghi rõ số lượng và tình trạng sử dụng. Trung Kiên sẽ tiếp nhận danh sách để trao đổi khả năng thu mua từng hạng mục.
                </p>

                {/* H3: Thanh lý khi đóng cửa hoặc trả mặt bằng */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Đóng Cửa Hoặc Trả Mặt Bằng</h3>
                <p>
                  Khi cần bàn giao mặt bằng, thời gian thường là yếu tố quan trọng. Chủ quán nên chủ động thống kê tài sản cần thanh lý và thông báo ngày dự kiến bàn giao.
                </p>
                <p>Bạn nên gửi trước các thông tin:</p>

                <ul className="not-prose space-y-2.5 my-4 list-none p-0">
                  {[
                    'Địa chỉ quán ăn tại Quận 2 cũ (TP. Thủ Đức).',
                    'Ngày cần hoàn tất việc bàn giao mặt bằng.',
                    'Hình ảnh tổng thể các tài sản cần thanh lý.',
                    'Danh sách thiết bị và số lượng dự kiến.',
                    'Thông tin về tầng lầu, lối đi, thang máy và khu vực đậu xe tải.'
                  ].map((info, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/80 p-2.5 px-3.5 rounded-lg border border-gray-100">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px]">{info}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Những thông tin này giúp việc trao đổi phương án khảo sát, tháo dỡ và vận chuyển rõ ràng hơn.
                </p>

                {/* H3: Thanh lý khi chuyển địa điểm hoặc đổi mô hình kinh doanh */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Chuyển Địa Điểm Hoặc Đổi Mô Hình Kinh Doanh</h3>
                <p>
                  Khi chuyển sang địa điểm mới hoặc muốn chuyển đổi sang mô hình <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link>, quán lẩu nướng, một số thiết bị có thể không còn phù hợp về kích thước, công suất hoặc cách bố trí. Bạn có thể thanh lý những món không tiếp tục sử dụng để giảm bớt tài sản cần di chuyển. Trung Kiên tiếp nhận thông tin theo danh sách từng món hoặc nhiều nhóm tài sản cùng lúc.
                </p>

                {/* H2: Những yếu tố ảnh hưởng đến giá thu mua đồ quán ăn */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Những Yếu Tố Ảnh Hưởng Đến Giá Thu Mua Đồ Quán Ăn
                </h2>
                <p>
                  Không có một mức giá chung áp dụng cho tất cả đồ dùng quán ăn đã qua sử dụng. Giá trị thu mua phụ thuộc vào tình trạng thực tế, chủng loại, số lượng và chi phí liên quan đến việc tiếp nhận tài sản.
                </p>

                {/* LIST YẾU TỐ ĐỊNH GIÁ VỚI ICON */}
                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Tình trạng sử dụng:', desc: 'Thiết bị còn hoạt động ổn định, ít hư hỏng và có thể tiếp tục sử dụng thường có giá trị khác với sản phẩm bị lỗi hoặc xuống cấp.' },
                    { title: 'Thương hiệu và model:', desc: 'Với các thiết bị điện lạnh, thiết bị bếp hoặc máy móc, thương hiệu, model và thông số kỹ thuật là thông tin quan trọng để đánh giá.' },
                    { title: 'Số lượng và tính đồng bộ:', desc: 'Một nhóm bàn ghế đồng bộ hoặc nhiều thiết bị cùng loại có thể thuận tiện hơn trong việc kiểm tra và thu mua theo lô.' },
                    { title: 'Chất liệu và kết cấu:', desc: 'Bàn ghế gỗ, inox, sắt hoặc nhựa có giá trị khác nhau tùy chất lượng, độ bền và tình trạng.' },
                    { title: 'Điều kiện tháo dỡ, vận chuyển:', desc: 'Vị trí lắp đặt, tầng cao, lối đi, thang máy và khoảng cách vận chuyển có thể ảnh hưởng đến phương án thực hiện.' }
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
                  Để được trao đổi sát với tài sản thực tế, bạn nên gửi ảnh rõ nét, số lượng, thông tin thiết bị và địa chỉ cần thu mua. Mức giá cuối cùng cần được thống nhất giữa hai bên trước khi tiến hành giao dịch.
                </p>

                {/* BẢNG GIÁ THAM KHẢO */}
                <PriceTable
                  title="Bảng Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 2 Tham Khảo"
                  subtitle="Giá thực tế phụ thuộc thương hiệu, tình trạng máy móc, độ mới và khối lượng trọn gói cần thanh lý."
                  items={priceItems}
                />

                {/* H2: Quy trình thu mua quán ăn tại Quận 2 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình Thu Mua Quán Ăn Tại Quận 2
                </h2>
                <p>
                  Để việc thanh lý diễn ra thuận tiện, Trung Kiên triển khai quy trình gồm 5 bước cụ thể:
                </p>

                <div className="not-prose space-y-4 my-6">
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">1</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 1: Gửi thông tin tài sản cần thanh lý</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Liên hệ Đồ Cũ Trung Kiên qua hotline hoặc Zalo <strong>0398.771.444</strong>. Cung cấp hình ảnh, danh sách tài sản, số lượng và tình trạng sử dụng.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">2</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 2: Tiếp nhận và kiểm tra thông tin</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trung Kiên tiếp nhận yêu cầu, xem xét các nhóm tài sản và trao đổi thêm nếu cần thông tin về thương hiệu, kích thước hoặc tình trạng hoạt động.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">3</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 3: Khảo sát và trao đổi giá</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Tùy danh mục hàng hóa và thông tin được cung cấp, hai bên trao đổi phương án báo giá qua hình ảnh hoặc khảo sát thực tế. Những hạng mục cần kiểm tra trực tiếp sẽ được thống nhất lịch phù hợp.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">4</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 4: Thống nhất giao dịch</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Sau khi kiểm tra, hai bên thống nhất danh sách tài sản, giá thu mua, thời gian thực hiện, cách thanh toán và trách nhiệm tháo dỡ, vận chuyển nếu có.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">5</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 5: Tiến hành thu mua và bàn giao</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trung Kiên thực hiện theo nội dung đã thống nhất. Khách hàng nên kiểm tra lại danh sách tài sản, tiền thanh toán và tình trạng mặt bằng sau khi hoàn tất.</p>
                    </div>
                  </div>
                </div>

                {/* H2: Khu vực hỗ trợ thu mua quán ăn tại Quận 2 cũ */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Khu Vực Hỗ Trợ Thu Mua Quán Ăn Tại Quận 2 Cũ
                </h2>
                <p>
                  Đồ Cũ Trung Kiên có thông tin phục vụ khu vực phía Đông TP.HCM, trong đó có địa bàn Quận 2 cũ thuộc TP. Thủ Đức trước đây. Khách hàng có nhu cầu thanh lý đồ quán ăn có thể liên hệ từ các khu vực như:
                </p>

                <div className="not-prose grid grid-cols-2 sm:grid-cols-3 gap-3 my-5">
                  {[
                    'Thảo Điền',
                    'An Phú',
                    'Bình An',
                    'Bình Trưng Đông',
                    'Bình Trưng Tây',
                    'Thạnh Mỹ Lợi',
                    'Cát Lái',
                    'An Khánh',
                    'Thủ Thiêm'
                  ].map((place, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 hover:border-brand-500 transition-colors">
                      <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                      <span>Thanh lý quán ăn {place}</span>
                    </div>
                  ))}
                </div>

                <p>
                  Ngoài ra, Trung Kiên còn tiếp nhận nhu cầu thu mua tại các khu vực khác của TP.HCM theo phạm vi phục vụ thực tế (như <Link href="/thanh-ly-quan-an-tai-quan-1" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 1</Link>, Quận 3, Bình Thạnh...).
                </p>
                <p>
                  Do địa giới hành chính đã được sắp xếp, khi liên hệ bạn nên cung cấp địa chỉ cụ thể hoặc gửi vị trí để việc xác định khu vực thuận tiện hơn.
                </p>

                {/* H2: Vì sao nên liên hệ Đồ Cũ Trung Kiên khi cần thanh lý quán ăn? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Nên Liên Hệ Đồ Cũ Trung Kiên Khi Cần Thanh Lý Quán Ăn?
                </h2>
                <p>
                  Khi lựa chọn đơn vị thu mua, chủ quán nên ưu tiên nơi có thông tin rõ ràng, trao đổi minh bạch và có khả năng xử lý các nhóm tài sản phù hợp. Đồ Cũ Trung Kiên hiện giới thiệu dịch vụ thu mua đồ cũ, thanh lý quán ăn và nhiều nhóm tài sản kinh doanh tại TP.HCM.
                </p>

                {/* LIST VÌ SAO CHỌN TRUNG KIÊN VỚI BADGE VÀ ICON */}
                <ul className="not-prose space-y-3.5 my-6 list-none p-0">
                  {[
                    { title: 'Tiếp nhận linh hoạt:', desc: 'Tiếp nhận danh sách đồ cần thanh lý theo từng món hoặc theo lô trọn gói toàn bộ quán.' },
                    { title: 'Trao đổi ban đầu tiện lợi:', desc: 'Hỗ trợ tư vấn, định giá sơ bộ qua hình ảnh và video gửi qua Zalo 0398.771.444.' },
                    { title: 'Danh mục thu mua đa dạng:', desc: 'Xem xét nhiều nhóm tài sản từ bàn ghế, thiết bị bếp, đồ inox đến điện lạnh và dụng cụ ăn uống.' },
                    { title: 'Minh bạch trong định giá:', desc: 'Thống nhất giá và phương án thực hiện rõ ràng trước khi triển khai thu mua.' },
                    { title: 'Hỗ trợ tháo dỡ trọn gói:', desc: 'Có đội ngũ nhân công và xe tải chuyên dụng hỗ trợ tháo dỡ, bốc xếp và vận chuyển nhanh gọn.' }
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
                  Để tránh phát sinh hiểu nhầm, khách hàng nên xác nhận trước các nội dung về giá, lịch thực hiện, chi phí phát sinh và phạm vi công việc trước khi chốt giao dịch.
                </p>

                {/* H2: Cần thanh lý quán ăn tại Quận 2? Liên hệ Trung Kiên */}
                <section className="not-prose mt-10 bg-gray-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-2xl font-bold !text-white border-b border-gray-700 pb-3 flex items-center gap-2.5">
                    <span className="text-brand-400">🤝</span>
                    Cần Thanh Lý Quán Ăn Tại Quận 2? Liên Hệ Trung Kiên
                  </h2>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    Nếu bạn đang có bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox hoặc toàn bộ vật dụng quán ăn cần thanh lý, hãy gửi thông tin để Đồ Cũ Trung Kiên tiếp nhận và trao đổi phương án thu mua. Bạn nên chuẩn bị một vài hình ảnh tổng thể, danh sách tài sản, số lượng và địa chỉ cần thu mua.
                  </p>
                  <div className="mt-5 space-y-2.5 text-gray-200">
                    <p className="font-bold text-lg text-brand-400">ĐỒ CŨ TRUNG KIÊN</p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">✦</span>
                      <span><strong>Dịch vụ:</strong> Thu mua và thanh lý đồ quán ăn, nhà hàng, quán nhậu.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📍</span>
                      <span><strong>Khu vực:</strong> Quận 2 cũ và các khu vực thuộc TP.HCM.</span>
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
                    Liên hệ ngay với Trung Kiên để trao đổi nhu cầu thanh lý và nhận tư vấn theo danh sách tài sản thực tế tại Quận 2!
                  </div>
                </section>

                <DistrictLinks type="quan-an" current="2" />

                {/* H2: Câu hỏi thường gặp về thanh lý quán ăn tại Quận 2 */}
                <FAQAccordion
                  title="Câu Hỏi Thường Gặp Về Thanh Lý Quán Ăn Tại Quận 2"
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
