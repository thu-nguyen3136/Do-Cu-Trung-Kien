import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10';
const pageTitle = 'Thanh Lý Quán Ăn Tại Quận 10 Giá Cao – Thu Mua Tận Nơi';
const pageDescription = 'Trung Kiên nhận thanh lý quán ăn tại Quận 10, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát, xe cơm xe phở trọn gói giá cao. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.';
const pageImage = '/quan-an/thanh-ly-quan-an-tphcm-tron-goi.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#service",
      "name": "Dịch vụ thanh lý quán ăn tại Quận 10",
      "serviceType": "Thu mua và thanh lý quán ăn trọn gói",
      "description": "Dịch vụ thu mua bàn ghế, thiết bị bếp công nghiệp, đồ inox, tủ đông, tủ mát, xe cơm xe phở, nội thất và dụng cụ quán ăn tại Quận 10, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 10 cũ, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Vườn Lài, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Diên Hồng, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Hòa Hưng, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Sư Vạn Hạnh, Thành Thái, Bắc Hải, Quận 10, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10",
      "name": "Thanh Lý Quán Ăn Tại Quận 10 – Thu Mua Trọn Gói Tận Nơi",
      "description": "Trung Kiên nhận thanh lý quán ăn tại Quận 10, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát, xe cơm xe phở. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#breadcrumb",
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
          "name": "Thanh lý quán ăn tại Quận 10",
          "item": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-10#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 10 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản trong quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và vật dụng cần bán để trao đổi phương án thu mua."
          }
        },
        {
          "@type": "Question",
          "name": "Tôi chỉ muốn bán một vài thiết bị trong quán ăn có được không?",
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
          "name": "Xe cơm, xe phở và xe đẩy bán đồ ăn có được thanh lý không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn có thể gửi hình ảnh và thông tin về xe cần bán để Trung Kiên xem xét. Nên cung cấp thêm kích thước, chất liệu, tình trạng khung xe, bánh xe và các thiết bị đi kèm nếu có."
          }
        },
        {
          "@type": "Question",
          "name": "Thiết bị bếp bị hỏng có thanh lý được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tùy loại thiết bị và mức độ hư hỏng. Bạn nên cung cấp thương hiệu, model, hình ảnh và mô tả lỗi để trao đổi trước về khả năng thu mua."
          }
        },
        {
          "@type": "Question",
          "name": "Cần cung cấp thông tin gì để được báo giá?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bạn nên gửi hình ảnh, số lượng, thương hiệu hoặc model, tình trạng sử dụng và địa chỉ cần thu mua. Nếu quán cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua tại phường Vườn Lài, Diên Hồng và Hòa Hưng không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đây là ba phường hiện thuộc địa bàn Quận 10 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có hỗ trợ tháo dỡ và vận chuyển không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận trước phạm vi công việc, lịch thực hiện và chi phí liên quan với nhân viên trước khi thống nhất giao dịch."
          }
        },
        {
          "@type": "Question",
          "name": "Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 10?",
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

export default function ThanhLyQuanAnTaiQuan10Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 10 không?',
      answer: 'Trung Kiên tiếp nhận yêu cầu thanh lý nhiều nhóm tài sản trong quán ăn. Bạn có thể gửi danh sách bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và vật dụng cần bán để trao đổi phương án thu mua.'
    },
    {
      question: '2. Tôi chỉ muốn bán một vài thiết bị trong quán ăn có được không?',
      answer: 'Bạn có thể gửi thông tin từng món cần thanh lý. Khả năng tiếp nhận phụ thuộc vào loại tài sản, số lượng, tình trạng và điều kiện thu mua thực tế.'
    },
    {
      question: '3. Đồ quán ăn đã qua sử dụng lâu năm có được thu mua không?',
      answer: 'Bạn vẫn có thể gửi hình ảnh để Trung Kiên xem xét. Nên mô tả đúng tình trạng, mức độ hư hỏng và khả năng sử dụng hiện tại của tài sản.'
    },
    {
      question: '4. Xe cơm, xe phở và xe đẩy bán đồ ăn có được thanh lý không?',
      answer: 'Bạn có thể gửi hình ảnh và thông tin về xe cần bán để Trung Kiên xem xét. Nên cung cấp thêm kích thước, chất liệu, tình trạng khung xe, bánh xe và các thiết bị đi kèm nếu có.'
    },
    {
      question: '5. Thiết bị bếp bị hỏng có thanh lý được không?',
      answer: 'Tùy loại thiết bị và mức độ hư hỏng. Bạn nên cung cấp thương hiệu, model, hình ảnh và mô tả lỗi để trao đổi trước về khả năng thu mua.'
    },
    {
      question: '6. Cần cung cấp thông tin gì để được báo giá?',
      answer: 'Bạn nên gửi hình ảnh, số lượng, thương hiệu hoặc model, tình trạng sử dụng và địa chỉ cần thu mua. Nếu quán cần trả mặt bằng, hãy cung cấp thêm thời hạn bàn giao.'
    },
    {
      question: '7. Trung Kiên có thu mua tại phường Vườn Lài, Diên Hồng và Hòa Hưng không?',
      answer: 'Đây là ba phường hiện thuộc địa bàn Quận 10 cũ. Bạn có thể gửi địa chỉ cụ thể và danh sách tài sản để Trung Kiên xác nhận khả năng tiếp nhận, khảo sát và sắp xếp phương án phù hợp.'
    },
    {
      question: '8. Trung Kiên có hỗ trợ tháo dỡ và vận chuyển không?',
      answer: 'Website Trung Kiên có giới thiệu dịch vụ hỗ trợ tháo dỡ và vận chuyển. Bạn nên xác nhận trước phạm vi công việc, lịch thực hiện và chi phí liên quan với nhân viên trước khi thống nhất giao dịch.'
    },
    {
      question: '9. Làm thế nào để liên hệ thanh lý đồ quán ăn tại Quận 10?',
      answer: 'Bạn có thể gọi hoặc nhắn Zalo qua số 0398.771.444, gửi hình ảnh và danh sách tài sản cần thanh lý để được tiếp nhận thông tin và tư vấn.'
    }
  ];

  const priceItems = [
    { name: 'Bàn ghế gỗ quán ăn, quán cơm (1 bàn + 4 ghế)', unit: 'Bộ', priceRange: '600.000 - 2.800.000 đ', note: 'Gỗ cao su, gỗ thông, chân sắt sơn tĩnh điện chắc chắn' },
    { name: 'Bàn ghế inox quán ăn, quán bún phở (1 bàn + 6 ghế đôn)', unit: 'Bộ', priceRange: '700.000 - 3.200.000 đ', note: 'Inox 201 hoặc 304, mặt sáng bóng không móp méo' },
    { name: 'Bếp gas công nghiệp, bếp khè đôi - ba họng', unit: 'Họng/Bếp', priceRange: '450.000 - 6.500.000 đ', note: 'Đánh giá lốc đánh lửa, van điều áp, kiềng gang chịu lực' },
    { name: 'Nồi phở điện, nồi hầm xương 30L - 100L', unit: 'Nồi', priceRange: '1.800.000 - 7.500.000 đ', note: 'Mâm nhiệt/thanh nhiệt tốt, vỏ cách nhiệt an toàn' },
    { name: 'Xe bán cơm, xe phở, xe đẩy inox có tủ kính', unit: 'Chiếc', priceRange: '1.500.000 - 8.500.000 đ', note: 'Khung inox chắc chắn, bánh xe di chuyển tốt, tủ kính nguyên vẹn' },
    { name: 'Tủ cơm công nghiệp 6 - 24 khay (điện/gas)', unit: 'Tủ', priceRange: '3.500.000 - 15.000.000 đ', note: 'Đầy đủ khay inox, gioăng cao su kín, van xả áp hoạt động tốt' },
    { name: 'Tủ đông, tủ mát trữ thực phẩm (Sanaky, Alaska, Berjaya)', unit: 'Chiếc', priceRange: '2.500.000 - 14.500.000 đ', note: 'Làm lạnh sâu, lốc máy chạy êm ái, khay kệ đầy đủ' },
    { name: 'Bàn sơ chế inox, kệ chén 304, bồn rửa 2-3 hộc', unit: 'Chiếc', priceRange: '800.000 - 4.500.000 đ', note: 'Inox 304 không gỉ sét, dày dặn, không cong vênh' },
    { name: 'Lô chén đĩa sứ/melamine, xoong nồi, muỗng đũa', unit: 'Lô/Trọn gói', priceRange: '1.000.000 - 12.000.000 đ', note: 'Định giá trọn gói theo khối lượng và độ nguyên vẹn' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý quán ăn tại quận 10, thanh lý quán ăn quận 10, thu mua quán ăn quận 10, thu mua đồ quán ăn quận 10, thanh lý đồ quán ăn quận 10, dịch vụ thanh lý quán ăn quận 10, dịch vụ thu mua quán ăn quận 10, thanh lý quán ăn tphcm, thu mua quán ăn tphcm, thanh lý quán ăn, thu mua quán ăn, dịch vụ thanh lý quán ăn, dịch vụ thu mua quán ăn, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý toàn bộ quán ăn, thu mua toàn bộ quán ăn, thanh lý đồ dùng quán ăn, thu mua đồ dùng quán ăn, thu mua đồ quán ăn cũ, thanh lý vật dụng quán ăn, thu mua vật dụng quán ăn, thanh lý quán ăn khi đóng cửa, thu mua quán ăn khi đóng cửa, thanh lý quán ăn khi trả mặt bằng, thu mua quán ăn khi trả mặt bằng, thanh lý quán ăn nhanh, thu mua đồ quán ăn tận nơi, thanh lý một phần đồ quán ăn, thanh lý quán cơm, thu mua quán cơm, thanh lý quán phở, thu mua quán phở, thanh lý quán bún, thu mua quán bún, thanh lý quán nhậu, thu mua quán nhậu, thanh lý quán lẩu, thu mua quán lẩu, thanh lý quán nướng, thu mua quán nướng, thanh lý quán ăn sáng, thu mua quán ăn sáng, thanh lý quán ăn gia đình, thu mua quán ăn gia đình, thanh lý quán hải sản, thu mua quán hải sản, thanh lý quán ăn nhanh, thu mua quán ăn nhanh, thu mua bàn ghế quán ăn, thanh lý bàn ghế quán ăn, thu mua bàn ghế gỗ cũ, thu mua bàn ghế inox cũ, thu mua ghế nhựa quán ăn, thu mua bàn ghế quán nhậu, thanh lý nội thất quán ăn, thu mua nội thất quán ăn, thu mua bàn ăn cũ, thu mua ghế quán ăn cũ, thanh lý bàn ghế quán ăn cũ, thu mua thiết bị bếp quán ăn, thanh lý thiết bị bếp quán ăn, thu mua bếp công nghiệp cũ, thanh lý bếp công nghiệp, thu mua bếp gas công nghiệp, thu mua bếp Á cũ, thu mua bếp Âu cũ, thu mua bếp khè công nghiệp, thu mua bếp chiên nhúng, thu mua bếp nướng công nghiệp, thu mua nồi phở điện cũ, thu mua nồi hầm xương, thu mua tủ cơm công nghiệp, thu mua máy thái thịt cũ, thu mua máy xay thịt cũ, thu mua máy rửa chén công nghiệp, thu mua lò nướng công nghiệp, thu mua thiết bị nhà bếp cũ, thu mua xe cơm inox, thu mua xe phở cũ, thu mua xe đẩy bán hàng cũ, thanh lý xe cơm, thanh lý xe phở, thu mua đồ inox quán ăn, thanh lý đồ inox quán ăn, thu mua bàn inox cũ, thu mua kệ inox cũ, thu mua chậu rửa inox, thu mua bồn rửa công nghiệp, thu mua xe đẩy inox, thu mua tủ inox cũ, thu mua bàn sơ chế inox, thu mua tum hút khói, thu mua hệ thống hút mùi, thanh lý thiết bị inox quán ăn, thu mua dụng cụ inox quán ăn, thu mua tủ đông cũ, thu mua tủ mát cũ, thanh lý tủ đông cũ, thanh lý tủ mát cũ, thu mua tủ lạnh công nghiệp, thu mua bàn đông cũ, thu mua bàn mát cũ, thu mua máy làm đá viên, thu mua máy lạnh cũ, thu mua thiết bị điện lạnh quán ăn, thanh lý thiết bị điện lạnh quán ăn, thu mua quầy thu ngân, thu mua quầy bán hàng, thu mua quầy pha chế, thu mua kệ trưng bày, thu mua tủ kính cũ, thu mua chén đĩa cũ, thu mua xoong nồi cũ, thu mua dụng cụ nhà bếp, thu mua dụng cụ quán ăn, thu mua ly tách cũ, thu mua khay inox, thu mua đồ dùng quán ăn cũ, thanh lý dụng cụ quán ăn, thanh lý vật dụng nhà bếp, thu mua quán ăn quận 10, thanh lý quán ăn quận 10, thu mua đồ quán ăn quận 10, thanh lý đồ quán ăn quận 10, thu mua quán ăn Vườn Lài, thanh lý quán ăn Vườn Lài, thu mua quán ăn Diên Hồng, thanh lý quán ăn Diên Hồng, thu mua quán ăn Hòa Hưng, thanh lý quán ăn Hòa Hưng, thu mua quán ăn Sư Vạn Hạnh, thanh lý quán ăn Sư Vạn Hạnh, thu mua quán ăn Tô Hiến Thành, thanh lý quán ăn Tô Hiến Thành, thu mua quán ăn Thành Thái, thanh lý quán ăn Thành Thái, thu mua quán ăn Bắc Hải, thu mua quán ăn Nhật Tảo, thu mua quán ăn khu vực Quận 10 cũ, thanh lý quán ăn khu vực Quận 10 cũ, đơn vị thu mua quán ăn tại quận 10, dịch vụ thu mua đồ quán ăn quận 10, thu mua quán ăn giá cao, thu mua đồ quán ăn tận nơi, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý quán ăn nhanh, thu mua quán ăn khi đóng cửa, thu mua quán ăn khi trả mặt bằng, thu mua toàn bộ đồ dùng quán ăn, thanh lý quán ăn không cần đăng bán, địa chỉ thu mua đồ quán ăn cũ, liên hệ thu mua quán ăn quận 10"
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
            <span className="text-gray-900 font-medium">Thanh lý quán ăn tại Quận 10</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Quán Ăn Tại Quận 10 – Thu Mua Đồ Quán Ăn Cũ Tận Nơi | Đồ Cũ Trung Kiên
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Bạn đang cần <strong>thanh lý quán ăn tại Quận 10</strong> vì đóng cửa kinh doanh, chuyển địa điểm, thay đổi mô hình hoặc chuẩn bị trả mặt bằng? Bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox và các vật dụng đã qua sử dụng nếu không còn nhu cầu tiếp tục sử dụng có thể được xem xét thu mua tùy theo tình trạng thực tế.
                </p>

                <p>
                  <strong>Đồ Cũ Trung Kiên</strong> – đơn vị có nhiều năm kinh nghiệm cung cấp dịch vụ <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link>, tiếp nhận nhu cầu <strong>thu mua quán ăn tại Quận 10</strong>, từ một số thiết bị riêng lẻ đến nhiều nhóm tài sản trong cùng địa điểm. Khách hàng có thể gửi hình ảnh, số lượng và tình trạng đồ cần thanh lý để trao đổi phương án phù hợp.
                </p>

                <p>
                  Dịch vụ hướng đến các chủ quán cơm, quán phở, quán bún, quán nhậu, quán lẩu, quán nướng, quán ăn sáng và các mô hình kinh doanh ăn uống khác tại khu vực Quận 10 cũ, TP.HCM.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Liên hệ Đồ Cũ Trung Kiên để nhận tư vấn và báo giá thu mua quán ăn tại Quận 10:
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
                      <span><strong>Hình thức thu mua:</strong> Mua lẻ thiết bị hoặc thanh lý trọn gói toàn bộ quán</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📍
                      </span>
                      <span><strong>Khu vực phục vụ:</strong> Quận 10 cũ (Vườn Lài, Diên Hồng, Hòa Hưng, Sư Vạn Hạnh, Tô Hiến Thành...) và toàn TP.HCM.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý quán ăn tại Quận 10 trọn gói tận nơi giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý quán ăn tại Quận 10 trọn gói giá tốt, khảo sát tận nơi và tháo dỡ nhanh
                  </figcaption>
                </figure>

                {/* H2: Dịch vụ thanh lý quán ăn tại Quận 10 của Đồ Cũ Trung Kiên */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Dịch Vụ Thanh Lý Quán Ăn Tại Quận 10 Của Đồ Cũ Trung Kiên
                </h2>
                <p>
                  Trong quá trình kinh doanh, chủ quán có thể cần thay mới bàn ghế, nâng cấp thiết bị bếp, chuyển địa điểm hoặc kết thúc hoạt động tại mặt bằng hiện tại. Khi đó, việc xử lý các tài sản đã qua sử dụng cần được thực hiện có kế hoạch để tránh mất nhiều thời gian.
                </p>
                <p>
                  Đặc biệt, những quán có nhiều thiết bị cồng kềnh như bếp công nghiệp, tủ đông, tủ mát, bàn inox và hệ thống hút khói thường gặp khó khăn khi tự đăng bán từng món. Dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> của Trung Kiên sẽ giúp bạn thu dọn và bàn giao mặt bằng nhanh chóng nhất.
                </p>
                <p>Đồ Cũ Trung Kiên tiếp nhận thông tin nhiều nhóm tài sản thường có trong quán ăn:</p>

                {/* LIST CÁC NHÓM VẬT DỤNG VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 my-5">
                  {[
                    'Bàn ghế gỗ, bàn ghế inox, ghế nhựa và nội thất khu vực phục vụ.',
                    'Bếp gas công nghiệp, bếp khè, bếp điện và thiết bị nấu nướng.',
                    'Nồi phở điện, nồi hầm xương, tủ cơm công nghiệp.',
                    'Tủ đông, tủ mát, tủ lạnh và thiết bị bảo quản thực phẩm.',
                    'Bàn sơ chế, kệ inox, chậu rửa và xe đẩy.',
                    'Quầy bán hàng, quầy thu ngân, tủ kính và kệ trưng bày.',
                    'Xe cơm, xe phở, xe đẩy bán đồ ăn.',
                    'Xoong nồi, chén đĩa, khay inox và dụng cụ phục vụ.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 hover:bg-brand-50/50 p-3.5 rounded-xl border border-gray-100 hover:border-brand-200 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-[15px] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Tùy vào chủng loại, số lượng, tình trạng và điều kiện tiếp nhận, Trung Kiên sẽ trao đổi khả năng thu mua và phương án phù hợp với tài sản thực tế.
                </p>

                {/* H2: Các hạng mục đồ quán ăn Trung Kiên nhận thu mua */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Các Hạng Mục Đồ Quán Ăn Trung Kiên Nhận Thu Mua
                </h2>

                {/* H3: 1. Thu mua bàn ghế và nội thất quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">1. Thu Mua Bàn Ghế Và Nội Thất Quán Ăn</h3>
                <p>
                  Bàn ghế là nhóm tài sản thường có số lượng lớn trong quán cơm, quán phở, quán bún và quán ăn gia đình. Khi cần thanh lý, chủ quán có thể bán từng bộ hoặc gửi danh sách toàn bộ bàn ghế đang sử dụng.
                </p>
                <p>Các loại bàn ghế có thể gửi thông tin gồm:</p>

                {/* LIST BÀN GHẾ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn ăn mặt gỗ, bàn inox, bàn sắt và bàn nhựa.',
                    'Ghế gỗ, ghế inox, ghế nhựa và ghế khung sắt.',
                    'Bàn ghế xếp, ghế đôn và ghế phục vụ.',
                    'Bộ bàn ghế quán cơm, quán bún và quán nhậu.',
                    'Tủ đựng vật dụng, kệ và nội thất khu vực phục vụ.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Để việc trao đổi thuận tiện, bạn nên chụp ảnh tổng thể số lượng bàn ghế, chất liệu và những vị trí bị hư hỏng. Nếu có nhiều mẫu khác nhau, hãy phân loại riêng từng nhóm.
                </p>

                {/* ẢNH 2: BÀN GHẾ */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-5.jpg"
                      alt="Thu mua bàn ghế quán ăn quán cơm quán nhậu cũ tại Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua trọn gói bàn ghế gỗ, bàn inox và nội thất quán ăn tại Quận 10
                  </figcaption>
                </figure>

                {/* H3: 2. Thu mua thiết bị bếp công nghiệp */}
                <h3 className="!text-xl font-bold text-gray-900">2. Thu Mua Thiết Bị Bếp Công Nghiệp</h3>
                <p>
                  Thiết bị bếp là nhóm tài sản quan trọng trong hoạt động chế biến và phục vụ món ăn. Một số thiết bị có kích thước lớn, kết nối điện, gas hoặc lắp cố định nên cần kiểm tra kỹ trước khi thanh lý.
                </p>
                <p>Trung Kiên tiếp nhận thông tin các loại thiết bị như:</p>

                {/* LIST THIẾT BỊ BẾP VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bếp gas công nghiệp, bếp khè và bếp nhiều họng.',
                    'Bếp Á, bếp Âu, bếp điện và bếp từ.',
                    'Bếp chiên nhúng, bếp nướng và lò nướng.',
                    'Nồi phở điện, nồi nấu nước lèo và nồi hầm xương.',
                    'Tủ nấu cơm công nghiệp.',
                    'Máy thái thịt, máy xay thịt và thiết bị sơ chế.',
                    'Máy rửa chén và các dụng cụ chế biến.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đối với máy móc, bạn nên cung cấp thương hiệu, model, công suất và tình trạng vận hành. Nếu thiết bị bị lỗi, thiếu phụ kiện hoặc cần sửa chữa, hãy mô tả rõ ngay từ đầu để hai bên trao đổi chính xác hơn.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP CÔNG NGHIỆP */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-9.jpg"
                      alt="Thu mua thiết bị bếp quán ăn bếp gas công nghiệp nồi phở điện tại Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Khảo sát và thu mua thiết bị bếp công nghiệp, bếp Á, bếp khè tại quán ăn Quận 10
                  </figcaption>
                </figure>

                {/* H3: 3. Thu mua đồ inox quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">3. Thu Mua Đồ Inox Quán Ăn</h3>
                <p>
                  Đồ inox thường được bố trí ở khu vực sơ chế, chế biến, rửa và lưu trữ dụng cụ. Đây là nhóm tài sản có nhiều kích thước và thiết kế khác nhau theo diện tích bếp. Để tìm hiểu thêm về thu mua vật dụng inox, bạn có thể xem trang <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> của Trung Kiên.
                </p>
                <p>Một số hạng mục thường gặp:</p>

                {/* LIST ĐỒ INOX VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn sơ chế inox.',
                    'Kệ inox nhiều tầng.',
                    'Chậu rửa và bồn rửa inox.',
                    'Tủ inox và kệ đựng dụng cụ.',
                    'Xe đẩy inox.',
                    'Bàn chia thức ăn, bàn ra món.',
                    'Chụp hút khói, tum hút mùi và hệ thống hút khói.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Với các thiết bị inox được gia công theo kích thước riêng, bạn nên cung cấp chiều dài, chiều rộng, chiều cao và ảnh vị trí lắp đặt. Nếu thiết bị được bắt vít, gắn tường hoặc kết nối với hệ thống kỹ thuật, hãy thông báo trước để thống nhất phương án thực hiện.
                </p>

                {/* H3: 4. Thu mua tủ đông, tủ mát và thiết bị điện lạnh */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thu Mua Tủ Đông, Tủ Mát Và Thiết Bị Điện Lạnh</h3>
                <p>
                  Tủ đông, tủ mát và tủ lạnh là những thiết bị thường được sử dụng để bảo quản nguyên liệu. Khi thanh lý, giá trị của từng thiết bị phụ thuộc vào dung tích, thương hiệu, khả năng làm lạnh và tình trạng vận hành. Xem thêm chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> để nắm rõ khung giá các dòng thiết bị điện lạnh.
                </p>
                <p>Các loại có thể gửi thông tin để Trung Kiên xem xét gồm:</p>

                {/* LIST ĐIỆN LẠNH VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Tủ đông nằm và tủ đông đứng.',
                    'Tủ mát trưng bày, tủ mát bảo quản.',
                    'Tủ lạnh dung tích lớn.',
                    'Bàn đông, bàn mát.',
                    'Máy làm đá viên.',
                    'Máy lạnh sử dụng trong quán.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Bạn nên chụp tem thông số kỹ thuật, mặt trước thiết bị và hình ảnh khi máy đang hoạt động nếu có thể. Với thiết bị đã từng sửa chữa hoặc không còn làm lạnh, hãy mô tả đúng tình trạng hiện tại.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG, TỦ MÁT */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-12.jpg"
                      alt="Thu mua tủ đông tủ mát thiết bị điện lạnh quán ăn tại Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông, tủ mát trưng bày và thiết bị bảo quản thực phẩm quán ăn Quận 10
                  </figcaption>
                </figure>

                {/* H3: 5. Thu mua xe cơm, xe phở và xe đẩy bán đồ ăn */}
                <h3 className="!text-xl font-bold text-gray-900">5. Thu Mua Xe Cơm, Xe Phở Và Xe Đẩy Bán Đồ Ăn</h3>
                <p>
                  Ngoài thiết bị trong khu vực bếp, xe bán đồ ăn cũng là nhóm tài sản có thể phát sinh nhu cầu thanh lý khi chủ quán đổi mô hình hoặc không tiếp tục kinh doanh.
                </p>
                <p>Một số loại có thể gửi thông tin gồm:</p>

                {/* LIST XE CƠM, XE PHỞ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Xe bán cơm inox.',
                    'Xe bán phở và xe bán hủ tiếu.',
                    'Xe đẩy bán đồ ăn sáng.',
                    'Xe bán thức ăn lưu động.',
                    'Xe đẩy inox có kệ và ngăn chứa.',
                    'Xe bán hàng có mái che hoặc tủ kính.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khi gửi thông tin, bạn nên chụp toàn bộ xe, khu vực bếp hoặc ngăn chứa bên trong, bánh xe, kết cấu khung và những bộ phận bị hư hỏng nếu có. Với xe có kích thước lớn, hãy cung cấp thêm kích thước và địa chỉ để trao đổi phương án vận chuyển.
                </p>

                {/* ẢNH 5: XE CƠM, XE PHỞ, THIẾT BỊ INOX */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-10.jpg"
                      alt="Thu mua xe cơm xe phở xe đẩy inox bán đồ ăn tại Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua xe bán cơm inox, xe bán phở và thiết bị inox quán ăn tại Quận 10
                  </figcaption>
                </figure>

                {/* H3: 6. Thu mua quầy bán hàng và dụng cụ quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">6. Thu Mua Quầy Bán Hàng Và Dụng Cụ Quán Ăn</h3>
                <p>
                  Ngoài các thiết bị lớn, quán ăn còn có nhiều vật dụng phục vụ khách và hỗ trợ vận hành. Quy trình tương tự như khi triển khai gói <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> hay tiệm cafe, bạn có thể gửi danh sách những món cần thanh lý để Trung Kiên xem xét theo từng nhóm:
                </p>

                {/* LIST QUẦY KỆ VÀ DỤNG CỤ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy thu ngân, quầy bán hàng.',
                    'Tủ kính và kệ trưng bày.',
                    'Kệ để gia vị, vật dụng.',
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
                  Nếu số lượng nhiều, bạn nên chụp ảnh theo từng nhóm sản phẩm và ghi chú số lượng tương đối để tránh bỏ sót khi kiểm tra.
                </p>

                {/* H2: Nhận thanh lý quán ăn theo từng nhu cầu tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nhận Thanh Lý Quán Ăn Theo Từng Nhu Cầu Tại Quận 10
                </h2>
                <p>
                  Không phải chủ quán nào cũng cần thanh lý toàn bộ tài sản. Có người chỉ muốn thay một số thiết bị cũ, có người cần giải phóng toàn bộ mặt bằng để chuyển sang địa điểm khác. Đồ Cũ Trung Kiên tiếp nhận thông tin theo các nhu cầu cụ thể sau:
                </p>

                {/* H3: Thanh lý toàn bộ quán ăn */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Toàn Bộ Quán Ăn</h3>
                <p>
                  Khi kết thúc kinh doanh tại địa điểm hiện tại, bạn có thể lập danh sách toàn bộ tài sản cần thanh lý. Danh sách có thể bao gồm bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox, xe bán hàng, quầy kệ và dụng cụ phục vụ. Với nhà hàng quy mô lớn, chúng tôi còn có gói <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> giúp xử lý mặt bằng trong ngày.
                </p>
                <p>
                  Việc tổng hợp theo nhóm giúp hai bên dễ kiểm tra số lượng, tình trạng và trao đổi phương án thu mua theo lô.
                </p>

                {/* H3: Thanh lý một phần bàn ghế và thiết bị */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Một Phần Bàn Ghế Và Thiết Bị</h3>
                <p>
                  Nếu bạn chỉ cần thay mới khu vực bếp, tủ lạnh hoặc bàn ghế, không nhất thiết phải thanh lý toàn bộ quán. Hãy tách riêng những món cần bán, ghi rõ số lượng và tình trạng sử dụng. Trung Kiên sẽ tiếp nhận thông tin để trao đổi khả năng thu mua từng hạng mục.
                </p>

                {/* H3: Thanh lý khi đóng cửa hoặc trả mặt bằng */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Đóng Cửa Hoặc Trả Mặt Bằng</h3>
                <p>
                  Khi cần trả mặt bằng, chủ quán thường phải xử lý nhiều tài sản trong một khoảng thời gian nhất định. Bạn nên chủ động thống kê đồ cần thanh lý và thông báo ngày dự kiến bàn giao.
                </p>
                <p>Một số thông tin cần chuẩn bị:</p>

                <ul className="not-prose space-y-2.5 my-4 list-none p-0">
                  {[
                    'Địa chỉ cụ thể của quán ăn.',
                    'Ngày dự kiến bàn giao mặt bằng.',
                    'Danh sách tài sản cần thanh lý.',
                    'Hình ảnh tổng thể và ảnh từng thiết bị.',
                    'Tầng lầu, thang máy và lối vận chuyển.',
                    'Các thiết bị cần tháo khỏi tường, sàn hoặc hệ thống kỹ thuật.'
                  ].map((info, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/80 p-2.5 px-3.5 rounded-lg border border-gray-100">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px]">{info}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đặc biệt, đối với hệ thống bếp, hút khói, đường gas và thiết bị điện, cần thống nhất rõ phạm vi tháo dỡ và trách nhiệm thực hiện trước khi tiến hành.
                </p>

                {/* H3: Thanh lý khi chuyển địa điểm hoặc đổi mô hình kinh doanh */}
                <h3 className="!text-xl font-bold text-gray-900">Thanh Lý Khi Chuyển Địa Điểm Hoặc Đổi Mô Hình Kinh Doanh</h3>
                <p>
                  Khi chuyển sang mặt bằng mới hoặc muốn chuyển đổi sang mô hình <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link>, lẩu nướng, một số thiết bị có thể không còn phù hợp về kích thước, công suất hoặc cách bố trí. Bạn có thể thanh lý những tài sản không tiếp tục sử dụng để giảm bớt đồ cần vận chuyển. Trung Kiên tiếp nhận thông tin theo từng món hoặc danh sách nhiều nhóm tài sản để trao đổi phương án thu mua.
                </p>

                {/* H2: Những yếu tố ảnh hưởng đến giá thu mua đồ quán ăn cũ */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Những Yếu Tố Ảnh Hưởng Đến Giá Thu Mua Đồ Quán Ăn Cũ
                </h2>
                <p>
                  Giá thu mua đồ quán ăn không có một mức cố định áp dụng cho tất cả sản phẩm. Mỗi tài sản cần được xem xét dựa trên tình trạng, chủng loại và giá trị sử dụng thực tế.
                </p>

                {/* LIST 5 YẾU TỐ VỚI ICON CHECK */}
                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Tình trạng sử dụng:', desc: 'Thiết bị còn hoạt động ổn định, ít hư hỏng và đầy đủ phụ kiện thường có giá trị khác với thiết bị bị lỗi hoặc xuống cấp.' },
                    { title: 'Thương hiệu và model:', desc: 'Với thiết bị bếp, điện lạnh và máy móc, thương hiệu, model, công suất và dung tích là những thông tin quan trọng khi đánh giá.' },
                    { title: 'Chất liệu và kết cấu:', desc: 'Bàn ghế gỗ, inox, sắt hoặc nhựa có giá trị khác nhau tùy độ bền, chất lượng vật liệu và tình trạng.' },
                    { title: 'Số lượng và độ đồng bộ:', desc: 'Một nhóm bàn ghế cùng mẫu hoặc nhiều thiết bị cùng loại có thể thuận tiện hơn khi kiểm tra và thu mua theo lô.' },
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
                  Để việc trao đổi giá sát với tài sản thực tế, bạn nên gửi ảnh rõ nét, danh sách, số lượng và địa chỉ cần thu mua. Giá cuối cùng cần được thống nhất giữa hai bên trước khi giao dịch.
                </p>

                {/* BẢNG GIÁ THAM KHẢO */}
                <PriceTable
                  title="Bảng Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 10 Tham Khảo"
                  subtitle="Giá thực tế phụ thuộc thương hiệu, tình trạng máy móc, độ mới và khối lượng trọn gói cần thanh lý."
                  items={priceItems}
                />

                {/* H2: Quy trình thu mua quán ăn tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình Thu Mua Quán Ăn Tại Quận 10
                </h2>
                <p>
                  Để việc thanh lý thuận tiện, bạn có thể thực hiện theo các bước sau:
                </p>

                <div className="not-prose space-y-4 my-6">
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">1</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 1: Gửi hình ảnh và danh sách tài sản</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Liên hệ Đồ Cũ Trung Kiên qua hotline hoặc Zalo <strong>0398.771.444</strong>. Cung cấp hình ảnh tổng thể, danh sách tài sản, số lượng và tình trạng sử dụng.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">2</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 2: Tiếp nhận và kiểm tra thông tin</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trung Kiên tiếp nhận yêu cầu, xem xét các nhóm tài sản và trao đổi thêm nếu cần thông tin về thương hiệu, kích thước, model hoặc tình trạng hoạt động.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">3</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 3: Trao đổi giá và phương án khảo sát</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Tùy danh mục hàng hóa và thông tin được cung cấp, hai bên trao đổi phương án báo giá qua hình ảnh hoặc thống nhất việc khảo sát thực tế.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">4</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 4: Thống nhất nội dung giao dịch</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Trước khi thực hiện, hai bên cần thống nhất danh sách tài sản, giá thu mua, thời gian lấy hàng, phương thức thanh toán và trách nhiệm tháo dỡ, vận chuyển nếu có.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">5</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 5: Tiến hành thu mua và bàn giao</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Hai bên thực hiện theo nội dung đã thống nhất. Khách hàng nên kiểm tra lại danh sách tài sản, việc thanh toán và hiện trạng mặt bằng sau khi hoàn tất.</p>
                    </div>
                  </div>
                </div>

                {/* H2: Khu vực hỗ trợ thu mua quán ăn tại Quận 10 cũ */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Khu Vực Hỗ Trợ Thu Mua Quán Ăn Tại Quận 10 Cũ
                </h2>
                <p>
                  Đồ Cũ Trung Kiên tiếp nhận nhu cầu thanh lý đồ quán ăn tại khu vực Quận 10 cũ và các khu vực khác thuộc TP.HCM theo phạm vi phục vụ thực tế.
                </p>
                <p>Các phường hiện nay thuộc địa bàn Quận 10 cũ gồm:</p>

                <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
                  {[
                    'Phường Vườn Lài',
                    'Phường Diên Hồng',
                    'Phường Hòa Hưng'
                  ].map((ward, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-white border border-gray-200 hover:border-brand-500 rounded-lg text-sm font-semibold text-gray-900 shadow-sm transition-colors">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      <span>{ward}</span>
                    </div>
                  ))}
                </div>

                <p>Ngoài tên phường mới, khách hàng có thể cung cấp địa chỉ theo những khu vực quen thuộc như:</p>

                <div className="not-prose grid grid-cols-2 sm:grid-cols-3 gap-3 my-4">
                  {[
                    'Khu vực Nhật Tảo',
                    'Khu vực Bắc Hải',
                    'Khu vực Sư Vạn Hạnh',
                    'Khu vực Thành Thái',
                    'Khu vực Lý Thường Kiệt',
                    'Khu vực quanh Vạn Hạnh Mall'
                  ].map((place, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm font-medium text-gray-800 hover:border-brand-500 transition-colors">
                      <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                      <span>Thanh lý quán ăn {place}</span>
                    </div>
                  ))}
                </div>

                <p>
                  Nếu bạn vẫn quen sử dụng tên phường hoặc địa chỉ cũ, có thể cung cấp địa chỉ cụ thể để Trung Kiên xác định vị trí thuận tiện hơn. Ngoài Quận 10, khách hàng có thể trao đổi nhu cầu thu mua tại các khu vực khác của TP.HCM như <Link href="/thanh-ly-quan-an-tai-quan-1" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 1</Link>, <Link href="/thanh-ly-quan-an-tai-quan-3" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 3</Link>, <Link href="/thanh-ly-quan-an-tai-quan-5" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 5</Link>...
                </p>

                {/* H2: Vì sao nên liên hệ Đồ Cũ Trung Kiên khi cần thanh lý quán ăn? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Nên Liên Hệ Đồ Cũ Trung Kiên Khi Cần Thanh Lý Quán Ăn?
                </h2>
                <p>
                  Khi lựa chọn đơn vị thu mua, chủ quán nên quan tâm đến danh mục hàng hóa tiếp nhận, cách kiểm tra tài sản và sự rõ ràng trong thỏa thuận. Đồ Cũ Trung Kiên cung cấp dịch vụ thu mua đồ cũ và thanh lý quán ăn tại TP.HCM:
                </p>

                {/* LIST VÌ SAO CHỌN TRUNG KIÊN VỚI BADGE VÀ ICON */}
                <ul className="not-prose space-y-3.5 my-6 list-none p-0">
                  {[
                    { title: 'Tiếp nhận linh hoạt:', desc: 'Gửi danh sách để xem xét từng món hoặc nhiều nhóm tài sản toàn bộ quán ăn.' },
                    { title: 'Tư vấn nhanh chóng qua Zalo:', desc: 'Gửi hình ảnh qua Zalo 0398.771.444 để trao đổi thông tin ban đầu nhanh chóng.' },
                    { title: 'Kiểm tra trung thực:', desc: 'Kiểm tra và thống nhất tình trạng thiết bị rõ ràng trước khi giao dịch.' },
                    { title: 'Thỏa thuận minh bạch:', desc: 'Thỏa thuận giá, lịch lấy hàng và phương án thực hiện cụ thể.' },
                    { title: 'Hỗ trợ tháo dỡ trọn gói:', desc: 'Xác nhận rõ phạm vi tháo dỡ, vận chuyển và chi phí liên quan nếu có trước khi triển khai.' }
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

                {/* H2: Cần thanh lý quán ăn tại Quận 10? Liên hệ Trung Kiên */}
                <section className="not-prose mt-10 bg-gray-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-2xl font-bold !text-white border-b border-gray-700 pb-3 flex items-center gap-2.5">
                    <span className="text-brand-400">🤝</span>
                    Cần Thanh Lý Quán Ăn Tại Quận 10? Liên Hệ Trung Kiên
                  </h2>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    Nếu bạn đang có bàn ghế, bếp công nghiệp, nồi phở điện, tủ đông, tủ mát, xe cơm, xe phở, đồ inox hoặc toàn bộ vật dụng quán ăn cần thanh lý, hãy gửi thông tin để Đồ Cũ Trung Kiên tiếp nhận và trao đổi phương án thu mua.
                  </p>
                  
                  <div className="my-4 bg-gray-800/80 p-4 rounded-xl border border-gray-700">
                    <p className="text-sm font-semibold text-gray-200 mb-2">Để việc tư vấn thuận tiện hơn, bạn nên chuẩn bị:</p>
                    <ul className="text-sm text-gray-300 space-y-1.5 list-disc pl-5 m-0">
                      <li>Ảnh tổng thể khu vực quán ăn.</li>
                      <li>Ảnh chi tiết từng nhóm thiết bị.</li>
                      <li>Danh sách và số lượng tài sản.</li>
                      <li>Tình trạng sử dụng hiện tại.</li>
                      <li>Địa chỉ và thời gian cần hoàn tất việc thanh lý.</li>
                    </ul>
                  </div>

                  <div className="mt-5 space-y-2.5 text-gray-200">
                    <p className="font-bold text-lg text-brand-400">ĐỒ CŨ TRUNG KIÊN</p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">✦</span>
                      <span><strong>Dịch vụ:</strong> Thu mua và thanh lý đồ quán ăn.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📍</span>
                      <span><strong>Khu vực:</strong> Quận 10 cũ và các khu vực thuộc TP.HCM.</span>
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
                    Liên hệ để trao đổi nhu cầu thanh lý và nhận tư vấn theo danh sách tài sản thực tế tại Quận 10!
                  </div>
                </section>

                <DistrictLinks type="quan-an" current="10" />

                {/* H2: Câu hỏi thường gặp về thanh lý quán ăn tại Quận 10 */}
                <FAQAccordion
                  title="Câu Hỏi Thường Gặp Về Thanh Lý Quán Ăn Tại Quận 10"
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
