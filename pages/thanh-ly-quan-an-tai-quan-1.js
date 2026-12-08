import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1';
const pageTitle = 'Thanh Lý Quán Ăn Tại Quận 1 Giá Cao – Thu Mua Trọn Gói';
const pageDescription = 'Trung Kiên nhận thanh lý quán ăn tại Quận 1, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát. Khảo sát tận nơi, tháo dỡ và vận chuyển nhanh.';
const pageImage = '/quan-an/thanh-ly-quan-an-tron-goi.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#service",
      "name": "Dịch vụ thanh lý quán ăn tại Quận 1",
      "serviceType": "Thu mua và thanh lý quán ăn trọn gói",
      "description": "Dịch vụ thu mua bàn ghế, thiết bị bếp công nghiệp, đồ inox, tủ đông, tủ mát, nội thất và dụng cụ quán ăn tại Quận 1, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 1 cũ, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Sài Gòn, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Tân Định, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Bến Thành, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Cầu Ông Lãnh, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1",
      "name": "Thanh Lý Quán Ăn Tại Quận 1 – Thu Mua Trọn Gói",
      "description": "Trung Kiên nhận thanh lý quán ăn tại Quận 1, thu mua bàn ghế, thiết bị bếp, đồ inox, tủ đông tủ mát. Khảo sát tận nơi, tháo dỡ và vận chuyển.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#breadcrumb",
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
          "name": "Thanh lý quán ăn tại Quận 1",
          "item": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-quan-an-tai-quan-1#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 1 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Trung Kiên tiếp nhận nhu cầu thanh lý toàn bộ quán ăn, bao gồm bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox, quầy kệ và dụng cụ nhà bếp."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua từng món đồ của quán ăn không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Trung Kiên nhận thu mua riêng từng hạng mục như bàn ghế, bếp công nghiệp, tủ đông, tủ mát, thiết bị inox và máy móc."
          }
        },
        {
          "@type": "Question",
          "name": "Đồ dùng quán ăn đã qua sử dụng có được thu mua không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Thiết bị đã qua sử dụng được xem xét thu mua dựa trên tình trạng thực tế, khả năng hoạt động, thương hiệu và giá trị sử dụng còn lại."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thu mua quán ăn trong hẻm tại Quận 1 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Khách hàng có thể gửi địa chỉ và hình ảnh mặt bằng để Trung Kiên kiểm tra điều kiện tiếp cận, bốc xếp và vận chuyển."
          }
        },
        {
          "@type": "Question",
          "name": "Có hỗ trợ tháo dỡ thiết bị bếp và vận chuyển không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có hỗ trợ tháo dỡ và vận chuyển theo phương án đã thống nhất. Các hạng mục công việc và chi phí cần được trao đổi trước khi tiến hành."
          }
        },
        {
          "@type": "Question",
          "name": "Làm thế nào để nhận báo giá thanh lý quán ăn nhanh chóng?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Khách hàng có thể chụp hình hoặc quay video tài sản và gửi qua Zalo 0398.771.444 để Trung Kiên tư vấn."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thanh lý nhà hàng, quán nhậu và quán phở không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Ngoài quán ăn thông thường, Trung Kiên còn tiếp nhận nhu cầu thanh lý nhà hàng, quán nhậu, quán phở, quán cơm, quán nướng, quán lẩu và các mô hình kinh doanh ăn uống khác."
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

export default function ThanhLyQuanAnTaiQuan1Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: 'Trung Kiên có nhận thanh lý toàn bộ quán ăn tại Quận 1 không?',
      answer: 'Có. Trung Kiên tiếp nhận nhu cầu thanh lý toàn bộ quán ăn, bao gồm bàn ghế, thiết bị bếp, tủ đông, tủ mát, đồ inox, quầy kệ, dụng cụ nhà bếp và các tài sản có giá trị sử dụng. Khách hàng có thể gửi hình ảnh để được tư vấn phương án thu mua.'
    },
    {
      question: 'Trung Kiên có thu mua từng món đồ của quán ăn không?',
      answer: 'Có. Không bắt buộc khách hàng phải thanh lý toàn bộ quán. Trung Kiên tiếp nhận yêu cầu thu mua riêng bàn ghế, bếp gas công nghiệp, tủ đông, tủ mát, thiết bị inox, máy móc và nhiều loại đồ dùng khác.'
    },
    {
      question: 'Đồ dùng quán ăn đã qua sử dụng có được thu mua không?',
      answer: 'Có. Các thiết bị đã qua sử dụng vẫn có thể được xem xét thu mua dựa trên tình trạng thực tế, khả năng hoạt động, thương hiệu và giá trị sử dụng còn lại.'
    },
    {
      question: 'Trung Kiên có nhận thu mua quán ăn trong hẻm tại Quận 1 không?',
      answer: 'Khách hàng có thể gửi địa chỉ và hình ảnh mặt bằng để Trung Kiên kiểm tra điều kiện tiếp cận, phương án bốc xếp và vận chuyển. Tùy điều kiện thực tế, hai bên sẽ thống nhất phương án phù hợp.'
    },
    {
      question: 'Có hỗ trợ tháo dỡ thiết bị bếp và vận chuyển không?',
      answer: 'Có hỗ trợ tháo dỡ và vận chuyển theo phương án đã thống nhất. Các hạng mục công việc và chi phí phát sinh (nếu có) cần được trao đổi trước khi tiến hành.'
    },
    {
      question: 'Làm thế nào để nhận báo giá thanh lý quán ăn nhanh chóng?',
      answer: 'Bạn chỉ cần chụp hình hoặc quay video các tài sản cần thanh lý, gửi qua Zalo 0398.771.444. Nên cung cấp thêm số lượng, thương hiệu và tình trạng thiết bị để Trung Kiên tư vấn sát với thực tế hơn.'
    },
    {
      question: 'Trung Kiên có nhận thanh lý nhà hàng, quán nhậu và quán phở không?',
      answer: 'Có. Ngoài quán ăn thông thường, Trung Kiên còn tiếp nhận nhu cầu thanh lý nhà hàng, quán nhậu, quán phở, quán cơm, quán nướng, quán lẩu và các mô hình kinh doanh ăn uống khác.'
    }
  ];

  const priceItems = [
    { name: 'Bàn ghế gỗ quán ăn, quán cơm (1 bàn + 4 ghế)', unit: 'Bộ', priceRange: '600.000 - 2.800.000 đ', note: 'Gỗ cao su, gỗ thông, chân sắt hộp chắc chắn' },
    { name: 'Bàn ghế inox quán ăn, quán bún (1 bàn + 6 ghế đôn)', unit: 'Bộ', priceRange: '700.000 - 3.200.000 đ', note: 'Inox 201 hoặc 304, mặt bàn sáng đẹp' },
    { name: 'Bếp khè gas công nghiệp, bếp Á đôi - ba họng', unit: 'Họng/Bếp', priceRange: '450.000 - 6.500.000 đ', note: 'Đánh giá lốc đánh lửa, van điều áp và kiềng bếp' },
    { name: 'Nồi phở điện, nồi hầm xương 30L - 100L', unit: 'Nồi', priceRange: '1.800.000 - 7.500.000 đ', note: 'Kiểm tra mâm nhiệt/thanh nhiệt, vỏ cách nhiệt' },
    { name: 'Tủ cơm công nghiệp 6 - 24 khay (điện/gas)', unit: 'Tủ', priceRange: '3.500.000 - 15.000.000 đ', note: 'Tùy dung tích khay, tình trạng gioăng cửa và van xả' },
    { name: 'Tủ đông, tủ mát trữ thực phẩm (Sanaky, Alaska, Berjaya)', unit: 'Chiếc', priceRange: '2.500.000 - 14.500.000 đ', note: 'Kiểm tra độ lạnh sâu, máy nén (lốc) vận hành êm' },
    { name: 'Bàn mát, bàn đông inox công nghiệp 1.2m - 1.8m', unit: 'Chiếc', priceRange: '4.500.000 - 17.500.000 đ', note: 'Thương hiệu Berjaya, Hoshizaki, bàn inox mặt chặt' },
    { name: 'Chậu rửa inox 2-3 hộc, bàn sơ chế, kệ chén 304', unit: 'Chiếc', priceRange: '800.000 - 4.500.000 đ', note: 'Chất liệu inox dày dặn, không móp méo gỉ sét' },
    { name: 'Lô chén đĩa sứ/melamine, xoong nồi, muỗng đũa', unit: 'Lô/Trọn gói', priceRange: '1.000.000 - 12.000.000 đ', note: 'Định giá theo khối lượng thực tế và độ nguyên vẹn' }
  ];

  const businessTypes = [
    { type: 'Quán cơm, quán ăn gia đình', items: 'Bàn ghế, bếp, nồi cơm, tủ đông, dụng cụ' },
    { type: 'Quán phở, quán bún', items: 'Nồi phở điện, nồi hầm xương, bàn ghế, kệ inox' },
    { type: 'Quán nhậu, quán nướng', items: 'Bàn ghế, bếp nướng, bếp khè, tủ mát' },
    { type: 'Nhà hàng', items: 'Nội thất, thiết bị bếp, hệ thống hút mùi' },
    { type: 'Quán ăn sáng', items: 'Tủ trưng bày, bàn ghế, bếp và dụng cụ' },
    { type: 'Quán lẩu, quán BBQ', items: 'Bếp lẩu, bếp nướng, hút khói, bàn ghế' },
    { type: 'Quán ăn nhanh', items: 'Quầy bán hàng, bếp chiên, tủ bảo quản' },
    { type: 'Bếp ăn tập thể', items: 'Bếp công nghiệp, tủ cơm, xe đẩy, bàn inox' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý quán ăn tại quận 1, thanh lý quán ăn quận 1, thu mua quán ăn quận 1, thu mua đồ quán ăn quận 1, thanh lý quán ăn tphcm, thu mua quán ăn tphcm, thu mua đồ cũ trung kiên, thanh lý quán ăn trung kien, thanh lý quán ăn, thu mua quán ăn, dịch vụ thanh lý quán ăn, dịch vụ thu mua quán ăn, thanh lý quán ăn trọn gói, thu mua quán ăn trọn gói, thanh lý toàn bộ quán ăn, thu mua toàn bộ quán ăn, thanh lý đồ dùng quán ăn, thu mua đồ dùng quán ăn, thu mua đồ quán ăn cũ, thanh lý quán ăn giá cao, thu mua quán ăn tận nơi, thanh lý quán ăn khi đóng cửa, thanh lý quán ăn khi trả mặt bằng, thanh lý quán cơm, thu mua quán cơm, thanh lý quán phở, thu mua quán phở, thanh lý quán bún, thu mua quán bún, thanh lý quán nhậu, thu mua quán nhậu, thanh lý quán lẩu, thu mua quán lẩu, thanh lý quán nướng, thu mua quán nướng, thanh lý quán ăn sáng, thu mua quán ăn sáng, thanh lý quán ăn gia đình, thu mua quán ăn gia đình, thanh lý quán hải sản, thu mua quán hải sản, thanh lý quán ăn nhanh, thu mua quán ăn nhanh, thu mua bàn ghế quán ăn, thanh lý bàn ghế quán ăn, thu mua bàn ghế gỗ cũ, thu mua bàn ghế inox cũ, thu mua ghế nhựa quán ăn, thu mua bàn ghế quán nhậu, thanh lý nội thất quán ăn, thu mua nội thất quán ăn, thu mua thiết bị bếp quán ăn, thanh lý thiết bị bếp quán ăn, thu mua bếp công nghiệp cũ, thanh lý bếp công nghiệp, thu mua bếp gas công nghiệp, thu mua bếp Á cũ, thu mua bếp Âu cũ, thu mua bếp khè công nghiệp, thu mua bếp chiên nhúng, thu mua bếp nướng công nghiệp, thu mua nồi phở điện cũ, thu mua nồi hầm xương, thu mua tủ cơm công nghiệp, thu mua máy thái thịt cũ, thu mua máy xay thịt cũ, thu mua máy rửa chén công nghiệp, thu mua lò nướng công nghiệp, thu mua đồ inox quán ăn, thanh lý đồ inox quán ăn, thu mua bàn inox cũ, thu mua kệ inox cũ, thu mua chậu rửa inox, thu mua bồn rửa công nghiệp, thu mua xe đẩy inox, thu mua tủ inox cũ, thu mua bàn sơ chế inox, thu mua tum hút khói, thu mua hệ thống hút mùi, thu mua tủ đông cũ, thu mua tủ mát cũ, thanh lý tủ đông cũ, thanh lý tủ mát cũ, thu mua tủ lạnh công nghiệp, thu mua bàn đông cũ, thu mua bàn mát cũ, thu mua máy làm đá viên, thu mua máy lạnh cũ, thu mua thiết bị điện lạnh quán ăn, thu mua quầy thu ngân, thu mua quầy bán hàng, thu mua quầy pha chế, thu mua kệ trưng bày, thu mua tủ kính cũ, thu mua chén đĩa cũ, thu mua xoong nồi cũ, thu mua dụng cụ nhà bếp, thu mua dụng cụ quán ăn, thu mua ly tách cũ, thu mua khay inox, thu mua đồ dùng quán ăn cũ, thu mua quán ăn phường Sài Gòn, thanh lý quán ăn phường Sài Gòn, thu mua quán ăn phường Tân Định, thanh lý quán ăn Tân Định, thu mua quán ăn phường Bến Thành, thanh lý quán ăn Bến Thành, thu mua quán ăn Cầu Ông Lãnh, thanh lý quán ăn Cầu Ông Lãnh, thu mua đồ quán ăn Quận 1, thanh lý đồ quán ăn Quận 1, đơn vị thu mua quán ăn tại quận 1, dịch vụ thu mua đồ quán ăn quận 1, thu mua quán ăn giá cao, thu mua đồ quán ăn tận nơi, thanh lý quán ăn nhanh, thanh lý quán ăn trọn gói giá cao, thu mua quán ăn khi đóng cửa, thu mua quán ăn khi trả mặt bằng, thu mua toàn bộ đồ dùng quán ăn, thanh lý quán ăn không cần đăng bán"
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
            <span className="text-gray-900 font-medium">Thanh lý quán ăn tại Quận 1</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Quán Ăn Tại Quận 1 – Thu Mua Trọn Gói, Giá Tốt | Đồ Cũ Trung Kiên
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Bạn đang cần <strong>thanh lý quán ăn tại Quận 1</strong> vì ngừng kinh doanh, sang nhượng mặt bằng, thay đổi mô hình hoặc muốn đầu tư lại hệ thống thiết bị? Bạn có nhiều bàn ghế, tủ đông, tủ mát, bếp công nghiệp, đồ inox và dụng cụ nhà bếp cần bán nhưng chưa biết tìm đơn vị thu mua ở đâu uy tín, định giá hợp lý?
                </p>

                <p>
                  <strong>Đồ Cũ Trung Kiên</strong> – đơn vị có nhiều năm kinh nghiệm cung cấp dịch vụ <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link>, chuyên nhận thu mua và thanh lý quán ăn, nhà hàng, quán nhậu, quán cơm và các cơ sở kinh doanh ăn uống tại Quận 1, TP.HCM. Chúng tôi nhận thu mua từng hạng mục hoặc toàn bộ tài sản trong quán, hỗ trợ khảo sát, báo giá, tháo dỡ và vận chuyển theo thỏa thuận.
                </p>

                <p>
                  Với dịch vụ thu mua tận nơi, khách hàng không cần tự tìm người mua từng món đồ hay mất nhiều thời gian xử lý các thiết bị cồng kềnh. Chỉ cần cung cấp hình ảnh và thông tin tài sản, Trung Kiên sẽ tiếp nhận yêu cầu, tư vấn phương án thanh lý phù hợp.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Liên hệ Trung Kiên để được tư vấn và báo giá thanh lý quán ăn tại Quận 1:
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
                      <span><strong>Hình thức thu mua:</strong> Từng món hoặc trọn gói toàn bộ</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">
                        📍
                      </span>
                      <span><strong>Khu vực phục vụ:</strong> Quận 1 cũ và các khu vực khác tại TP.HCM.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý quán ăn tại Quận 1 trọn gói giá tốt - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý quán ăn tại Quận 1 trọn gói giá cao, tháo dỡ chuyên nghiệp cùng Đồ Cũ Trung Kiên
                  </figcaption>
                </figure>

                {/* H2: Dịch Vụ Thanh Lý Quán Ăn Tại Quận 1 Của Trung Kiên */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Dịch Vụ Thanh Lý Quán Ăn Tại Quận 1 Của Trung Kiên
                </h2>
                <p>
                  Quận 1 là khu vực tập trung nhiều nhà hàng, quán ăn, quán nhậu, quán cà phê và cơ sở kinh doanh dịch vụ ăn uống. Khi cần đóng cửa, sang nhượng hoặc thay đổi mặt bằng, chủ kinh doanh thường phải xử lý nhiều tài sản cùng lúc.
                </p>
                <p>
                  Nếu tự đăng bán từng món, bạn có thể mất nhiều thời gian tiếp khách, thương lượng, vận chuyển và tháo dỡ. Đặc biệt, những thiết bị bếp công nghiệp, hệ thống inox và tủ lạnh có kích thước lớn thường khó vận chuyển nếu không có nhân lực và phương tiện phù hợp.
                </p>
                <p>
                  Đồ Cũ Trung Kiên cung cấp giải pháp <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> nói chung và <strong>thu mua quán ăn trọn gói tại Quận 1</strong> nói riêng, hỗ trợ khách hàng thanh lý tài sản theo từng nhóm hoặc toàn bộ cơ sở kinh doanh.
                </p>
                <p>Các trường hợp Trung Kiên nhận hỗ trợ gồm:</p>
                
                {/* LIST 1: CÁC TRƯỜNG HỢP HỖ TRỢ VỚI ICON CHECK */}
                <ul className="not-prose grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0 my-5">
                  {[
                    'Thanh lý quán ăn khi ngừng hoạt động, đóng cửa kinh doanh.',
                    'Thu mua đồ dùng quán ăn khi chủ quán trả mặt bằng.',
                    <>Thanh lý quán khi chuyển địa điểm hoặc thay đổi mô hình kinh doanh. Nếu quý khách kinh doanh nhà hàng quy mô lớn, xem thêm trang <Link href="/thanh-ly-nha-hang-tai-quan-1" className="text-brand-600 font-semibold hover:underline">thanh lý nhà hàng tại Quận 1</Link>.</>,
                    'Thu mua bàn ghế, thiết bị bếp khi nâng cấp cơ sở kinh doanh.',
                    'Thanh lý quán cơm, quán phở, quán nhậu, quán ăn gia đình.',
                    'Thu mua thiết bị bếp quán ăn, bếp công nghiệp đã qua sử dụng.',
                    'Thanh lý nội thất và dụng cụ ăn uống số lượng lớn.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 hover:bg-brand-50/50 p-3.5 rounded-xl border border-gray-100 hover:border-brand-200 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-[15px] leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khách hàng có thể lựa chọn bán riêng từng thiết bị hoặc yêu cầu Trung Kiên khảo sát toàn bộ tài sản để đưa ra phương án thu mua phù hợp.
                </p>

                {/* H2: Trung Kiên Thu Mua Những Hạng Mục Nào Khi Thanh Lý Quán Ăn? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Trung Kiên Thu Mua Những Hạng Mục Nào Khi Thanh Lý Quán Ăn?
                </h2>
                <p>
                  Để giúp khách hàng dễ dàng kiểm tra tài sản cần bán, Trung Kiên phân chia các hạng mục thu mua thành những nhóm cụ thể dưới đây:
                </p>

                {/* H3: 1. Thu Mua Bàn Ghế Quán Ăn Cũ */}
                <h3 className="!text-xl font-bold text-gray-900">1. Thu Mua Bàn Ghế Quán Ăn Cũ</h3>
                <p>
                  Bàn ghế là nhóm tài sản chiếm số lượng lớn trong các quán ăn, quán cơm, quán nhậu. Trung Kiên nhận thu mua nhiều loại bàn ghế đã qua sử dụng, bao gồm:
                </p>

                {/* LIST 2: BÀN GHẾ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn ghế gỗ quán ăn, bàn gỗ cao su, gỗ thông.',
                    'Bàn ghế inox, bàn ăn chân sắt.',
                    'Bàn ghế nhựa, ghế nhựa đúc, ghế xếp.',
                    'Ghế sắt, ghế bar, ghế quầy cao.',
                    'Bàn ăn quán cơm, bàn dài, bàn tròn.',
                    'Bàn ghế quán nhậu, quán cơm, quán phở.',
                    'Sofa, ghế băng và nội thất khu vực tiếp khách.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Những bộ bàn ghế còn chắc chắn, sử dụng tốt và có số lượng đồng bộ thường được xem xét theo giá trị sử dụng thực tế.
                </p>

                {/* ẢNH 2: BÀN GHẾ */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-2.jpg"
                      alt="Thu mua bàn ghế quán ăn, quán nhậu cũ tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua đa dạng các dòng bàn ghế gỗ, bàn inox và ghế quán ăn tại Quận 1
                  </figcaption>
                </figure>

                {/* H3: 2. Thu Mua Thiết Bị Bếp Công Nghiệp */}
                <h3 className="!text-xl font-bold text-gray-900">2. Thu Mua Thiết Bị Bếp Công Nghiệp</h3>
                <p>
                  Khu vực bếp là nơi tập trung nhiều thiết bị có giá trị trong một quán ăn. Trung Kiên nhận thu mua các loại máy móc và thiết bị bếp đã qua sử dụng như:
                </p>

                {/* LIST 3: THIẾT BỊ BẾP CÔNG NGHIỆP VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bếp gas công nghiệp, bếp khè công nghiệp.',
                    'Bếp Á, bếp Âu, bếp chiên nhúng.',
                    'Bếp nướng than, bếp nướng gas.',
                    'Tủ cơm công nghiệp, tủ hấp thực phẩm.',
                    'Nồi nấu phở điện, nồi hầm xương.',
                    'Nồi inox, chảo công nghiệp, nồi nấu dung tích lớn.',
                    'Lò nướng, lò vi sóng công nghiệp.',
                    'Máy xay thịt, máy thái thịt, máy cắt thực phẩm.',
                    'Máy rửa chén bát công nghiệp.',
                    'Máy hút chân không và các thiết bị chế biến thực phẩm.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Trung Kiên tiếp nhận thông tin về thương hiệu, công suất, tình trạng vận hành và số lượng thiết bị để đánh giá giá trị thu mua.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP CÔNG NGHIỆP */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-3.jpg"
                      alt="Thu mua thiết bị bếp quán ăn bếp gas công nghiệp nồi phở điện tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Khảo sát và thu mua thiết bị bếp công nghiệp, bếp Á, bếp khè, nồi điện tại quán ăn Quận 1
                  </figcaption>
                </figure>

                {/* H3: 3. Thu Mua Tủ Đông, Tủ Mát Và Thiết Bị Điện Lạnh */}
                <h3 className="!text-xl font-bold text-gray-900">3. Thu Mua Tủ Đông, Tủ Mát Và Thiết Bị Điện Lạnh</h3>
                <p>
                  Các thiết bị bảo quản thực phẩm cũng là hạng mục được nhiều chủ quán quan tâm khi thanh lý. Quý khách có thể xem thêm chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> của Trung Kiên để nắm rõ từng dòng máy lạnh công nghiệp.
                </p>
                <p>Danh mục thu mua gồm:</p>

                {/* LIST 4: TỦ ĐÔNG, TỦ MÁT VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Tủ đông đứng, tủ đông nằm.',
                    'Tủ mát trưng bày thực phẩm, nước ngọt.',
                    'Tủ lạnh công nghiệp.',
                    'Bàn mát, bàn đông inox.',
                    'Tủ bảo quản thực phẩm.',
                    'Máy làm đá viên.',
                    'Máy lạnh treo tường, máy lạnh âm trần.',
                    'Quạt công nghiệp và thiết bị làm mát.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Trung Kiên xem xét tình trạng hoạt động, khả năng làm lạnh, ngoại hình và tuổi đời của từng thiết bị để đưa ra mức giá phù hợp.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG, TỦ MÁT */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-4.jpg"
                      alt="Thu mua tủ đông cũ tủ mát cũ và thiết bị điện lạnh quán ăn tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông, tủ mát trưng bày và bàn mát công nghiệp quán ăn tại Quận 1
                  </figcaption>
                </figure>

                {/* H3: 4. Thu Mua Đồ Inox Và Thiết Bị Nhà Bếp */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thu Mua Đồ Inox Và Thiết Bị Nhà Bếp</h3>
                <p>
                  Đồ inox thường có số lượng lớn trong các quán ăn, quán cơm và bếp ăn. Với dịch vụ chuyên môn về <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link>, chúng tôi nhận thu mua:
                </p>

                {/* LIST 5: ĐỒ INOX VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn inox công nghiệp.',
                    'Kệ inox nhiều tầng.',
                    'Chậu rửa inox, bồn rửa công nghiệp.',
                    'Bàn sơ chế, bàn chặt thực phẩm.',
                    'Xe đẩy inox, xe đẩy thức ăn.',
                    'Kệ úp chén, kệ để xoong nồi.',
                    'Tủ inox, tủ đựng dụng cụ.',
                    'Tum hút khói, chụp hút mùi.',
                    'Hệ thống ống hút khói và quạt hút công nghiệp.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 5: ĐỒ INOX QUÁN ĂN */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/quan-an/thanh-ly-quan-an-5.jpg"
                      alt="Thu mua đồ inox quán ăn bàn sơ chế chậu rửa công nghiệp tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua trọn gói bàn sơ chế inox, bồn rửa công nghiệp và thiết bị bếp quán ăn tại Quận 1
                  </figcaption>
                </figure>

                {/* H3: 5. Thu Mua Quầy Thu Ngân, Quầy Pha Chế Và Nội Thất */}
                <h3 className="!text-xl font-bold text-gray-900">5. Thu Mua Quầy Thu Ngân, Quầy Pha Chế Và Nội Thất</h3>
                <p>
                  Ngoài khu vực bếp và bàn ăn, Trung Kiên còn nhận thu mua nhiều loại nội thất và thiết bị phục vụ hoạt động kinh doanh. Tương tự như quy trình thực hiện khi <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> hay quán cà phê, chúng tôi tiếp nhận:
                </p>

                {/* LIST 6: QUẦY THU NGÂN & NỘI THẤT VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy thu ngân, quầy tính tiền.',
                    'Quầy pha chế, quầy bar.',
                    'Kệ trưng bày sản phẩm.',
                    'Tủ kính, tủ trưng bày thức ăn.',
                    'Tủ gỗ, kệ trang trí.',
                    'Sofa và ghế tiếp khách.',
                    'Đèn trang trí, hệ thống chiếu sáng.',
                    'Máy tính tiền và một số thiết bị điện tử của quán.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* H3: 6. Thu Mua Chén Đĩa, Xoong Nồi Và Dụng Cụ Quán Ăn */}
                <h3 className="!text-xl font-bold text-gray-900">6. Thu Mua Chén Đĩa, Xoong Nồi Và Dụng Cụ Quán Ăn</h3>
                <p>
                  Trung Kiên cũng tiếp nhận các lô dụng cụ nhà bếp và đồ dùng phục vụ ăn uống:
                </p>

                {/* LIST 7: CHÉN ĐĨA, XOONG NỒI VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Chén, tô, đĩa sứ, đĩa melamine.',
                    'Ly thủy tinh, ly nhựa, tách cà phê.',
                    'Muỗng, nĩa, đũa.',
                    'Khay inox, khay phục vụ.',
                    'Xoong, nồi, chảo các loại.',
                    'Dao, thớt và dụng cụ sơ chế.',
                    'Bình đựng nước, hộp bảo quản thực phẩm.',
                    'Các dụng cụ phục vụ quán ăn khác.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Khách hàng có thể thanh lý riêng từng nhóm hoặc gộp chung với các thiết bị khác trong quán để nhận báo giá tổng hợp tốt nhất.
                </p>

                {/* H2: Nhận Thanh Lý Trọn Gói Các Loại Hình Quán Ăn */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nhận Thanh Lý Trọn Gói Các Loại Hình Quán Ăn Tại Quận 1
                </h2>
                <p>
                  Không chỉ nhận thu mua từng thiết bị, Đồ Cũ Trung Kiên còn hỗ trợ thanh lý toàn bộ tài sản của nhiều mô hình kinh doanh ăn uống. Dù bạn kinh doanh quán ăn nhỏ hay cần <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link>, quán lẩu nướng với lượng thiết bị cồng kềnh, chúng tôi đều có giải pháp xử lý trọn gói:
                </p>

                {/* BẢNG PHÂN LOẠI MÔ HÌNH KINH DOANH */}
                <div className="not-prose my-6 overflow-x-auto">
                  <table className="w-full text-left border-collapse border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    <thead>
                      <tr className="bg-brand-600 text-white">
                        <th className="p-4 border border-brand-700 font-bold text-base md:text-lg !text-white">Loại hình kinh doanh</th>
                        <th className="p-4 border border-brand-700 font-bold text-base md:text-lg !text-white">Hạng mục thu mua</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 bg-white text-gray-800 text-sm md:text-base">
                      {businessTypes.map((row, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50/60' : 'bg-white'}>
                          <td className="p-4 border border-gray-200 font-semibold text-gray-900">{row.type}</td>
                          <td className="p-4 border border-gray-200">{row.items}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p>
                  Dù cần thanh lý một vài thiết bị hay toàn bộ tài sản, khách hàng đều có thể gửi danh sách hoặc hình ảnh thực tế để Trung Kiên tư vấn phương án phù hợp.
                </p>

                {/* H2: Khu Vực Nhận Thu Mua Quán Ăn Tại Quận 1 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Khu Vực Nhận Thu Mua Quán Ăn Tại Quận 1
                </h2>
                <p>
                  Đồ Cũ Trung Kiên nhận yêu cầu thanh lý quán ăn và thu mua đồ dùng quán ăn tại khu vực Quận 1 cũ, TP.HCM.
                </p>
                <p>Các khu vực phục vụ bao gồm:</p>

                <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                  <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:border-brand-500 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      Phường Sài Gòn
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed m-0">
                      Hỗ trợ thu mua quán ăn, quán cơm, thiết bị kinh doanh tại khu vực Bến Nghé cũ và những khu vực liên quan thuộc phường Sài Gòn hiện nay.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:border-brand-500 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      Phường Tân Định
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed m-0">
                      Nhận thanh lý bàn ghế, đồ dùng quán ăn, thiết bị bếp và nội thất quán tại khu vực Tân Định, Đa Kao cũ.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:border-brand-500 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      Phường Bến Thành
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed m-0">
                      Hỗ trợ thu mua quán ăn, quán nhậu, quán bún phở tại khu vực Bến Thành, Phạm Ngũ Lão và các khu vực liên quan.
                    </p>
                  </div>
                  <div className="border border-gray-200 rounded-xl p-5 bg-white shadow-sm hover:border-brand-500 transition-colors">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      Phường Cầu Ông Lãnh
                    </h3>
                    <p className="text-gray-700 text-base leading-relaxed m-0">
                      Nhận thanh lý đồ dùng quán ăn và thiết bị kinh doanh tại khu vực Cô Giang, Cầu Kho, Nguyễn Cư Trinh và các khu vực liên quan.
                    </p>
                  </div>
                </div>

                <p>
                  Ngoài Quận 1, Trung Kiên còn nhận thu mua quán ăn tại Quận 3, Quận 4, Quận 5, Quận 7, Bình Thạnh, Phú Nhuận, Tân Bình, Gò Vấp, Bình Tân, Tân Phú, TP. Thủ Đức và các khu vực khác thuộc TP.HCM.
                </p>
                <p>
                  Khách hàng ở khu vực trung tâm, mặt tiền đường, hẻm nhỏ hoặc tòa nhà kinh doanh có thể liên hệ trước để trao đổi về phương án khảo sát và vận chuyển.
                </p>

                {/* H2: Quy Trình Thanh Lý Quán Ăn Tại Quận 1 Của Trung Kiên */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình Thanh Lý Quán Ăn Tại Quận 1 Của Trung Kiên
                </h2>
                <p>
                  Để giúp khách hàng tiết kiệm thời gian và chủ động kế hoạch bàn giao mặt bằng, Trung Kiên triển khai quy trình thu mua theo 5 bước rõ ràng:
                </p>

                <div className="not-prose space-y-4 my-6">
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">1</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 1: Tiếp nhận thông tin</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Khách hàng liên hệ hotline hoặc Zalo 0398.771.444, cung cấp địa chỉ quán, loại hình kinh doanh và danh sách thiết bị cần thanh lý.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">2</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 2: Tiếp nhận hình ảnh và khảo sát</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Khách hàng có thể gửi hình ảnh hoặc video các tài sản cần bán. Với những trường hợp cần định giá chi tiết, Trung Kiên sẽ trao đổi và sắp xếp khảo sát thực tế theo lịch hẹn.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">3</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 3: Định giá và báo giá</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Dựa trên tình trạng, số lượng, thương hiệu và giá trị sử dụng còn lại của tài sản, Trung Kiên đưa ra phương án thu mua và báo giá để khách hàng xem xét.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">4</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 4: Thống nhất phương án tháo dỡ</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Sau khi hai bên thống nhất danh mục và giá trị thu mua, tiến hành sắp xếp nhân lực, phương tiện và thời gian tháo dỡ, bốc xếp, vận chuyển.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">5</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 5: Thanh toán và bàn giao</h4>
                      <p className="text-gray-600 text-sm md:text-base mt-1 mb-0">Thực hiện thanh toán theo thỏa thuận trước khi hoàn tất việc bàn giao tài sản. Các hạng mục tháo dỡ, vận chuyển và vệ sinh mặt bằng được thống nhất rõ ràng từ đầu.</p>
                    </div>
                  </div>
                </div>

                {/* H2: Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 1 Được Tính Như Thế Nào? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 1 Được Tính Như Thế Nào?
                </h2>
                <p>
                  Giá thanh lý quán ăn không có một mức cố định cho tất cả cơ sở kinh doanh. Mỗi quán có số lượng tài sản, chất lượng thiết bị và giá trị sử dụng khác nhau.
                </p>
                <p>Trung Kiên căn cứ vào các yếu tố sau để định giá:</p>

                {/* LIST 8: YẾU TỐ ĐỊNH GIÁ VỚI ICON */}
                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Thương hiệu và xuất xứ của thiết bị.',
                    'Thời gian sử dụng và mức độ hao mòn.',
                    'Khả năng hoạt động của máy móc.',
                    'Chất liệu, kích thước và chất lượng nội thất.',
                    'Số lượng tài sản cần thu mua.',
                    'Khả năng tháo dỡ và vận chuyển.',
                    'Giá trị sử dụng còn lại và nhu cầu thị trường.'
                  ].map((factor, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/80 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{factor}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Đối với những quán ăn cần thanh lý nhiều hạng mục, việc khảo sát tổng thể sẽ giúp xác định giá trị từng nhóm tài sản và phương án thu mua phù hợp hơn.
                </p>

                {/* BẢNG GIÁ THAM KHẢO */}
                <PriceTable
                  title="Bảng Giá Thu Mua Thanh Lý Quán Ăn Tại Quận 1 Tham Khảo"
                  subtitle="Giá thực tế phụ thuộc thương hiệu, chất lượng, độ mới và khối lượng trọn gói cần thanh lý."
                  items={priceItems}
                />

                {/* HỘP MẸO GIÚP ĐƯỢC GIÁ TỐT CÓ ICON SỐ */}
                <div className="bg-amber-50 border-l-4 border-amber-500 p-5 rounded-r-xl not-prose my-6 shadow-sm">
                  <p className="text-base font-bold text-amber-900 m-0 flex items-center gap-2">
                    <span className="text-lg">💡</span>
                    Mẹo giúp thanh lý quán ăn được giá tốt:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 list-none p-0">
                    {[
                      'Phân loại thiết bị còn hoạt động tốt và thiết bị cần sửa chữa.',
                      'Vệ sinh bàn ghế, tủ lạnh, thiết bị inox trước khi chụp ảnh.',
                      'Chuẩn bị thông tin thương hiệu, model và thời gian sử dụng.',
                      'Gom danh sách tài sản cần bán để được định giá tổng thể.',
                      'Trao đổi rõ các hạng mục tháo dỡ, vận chuyển và thời gian bàn giao.'
                    ].map((tip, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-900 flex items-center justify-center shrink-0 text-xs font-bold mt-0.5 shadow-sm">
                          {idx + 1}
                        </span>
                        <span className="text-amber-900 text-sm md:text-base leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* H2: Vì Sao Nên Chọn Đồ Cũ Trung Kiên Khi Thanh Lý Quán Ăn? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Nên Chọn Đồ Cũ Trung Kiên Khi Thanh Lý Quán Ăn?
                </h2>
                <p>
                  Khi cần thanh lý quán ăn tại Quận 1, điều khách hàng quan tâm không chỉ là giá thu mua mà còn là thời gian xử lý, cách tháo dỡ và sự minh bạch trong giao dịch.
                </p>
                <p>
                  Đồ Cũ Trung Kiên hướng đến giải pháp thu mua phù hợp với nhu cầu thực tế của chủ quán:
                </p>

                {/* LIST 9: VÌ SAO CHỌN TRUNG KIÊN VỚI BADGE VÀNG/XANH */}
                <ul className="not-prose space-y-3.5 my-6 list-none p-0">
                  {[
                    { title: 'Thu mua đa dạng hạng mục:', desc: 'Tiếp nhận nhiều loại tài sản từ bàn ghế, thiết bị bếp, đồ inox đến điện lạnh, nội thất và dụng cụ quán ăn.' },
                    { title: 'Nhận thanh lý từng món hoặc trọn gói:', desc: 'Khách hàng có thể lựa chọn bán một số thiết bị hoặc thanh lý toàn bộ quán ăn theo nhu cầu.' },
                    { title: 'Hỗ trợ khảo sát và báo giá:', desc: 'Tiếp nhận hình ảnh qua Zalo, tư vấn sơ bộ và sắp xếp khảo sát khi cần thiết.' },
                    { title: 'Hỗ trợ tháo dỡ và vận chuyển:', desc: 'Trao đổi phương án tháo dỡ, bốc xếp và vận chuyển phù hợp với mặt bằng, số lượng tài sản và điều kiện thực tế.' },
                    { title: 'Thanh toán rõ ràng:', desc: 'Thống nhất giá trị tài sản, danh mục thu mua và phương thức thanh toán trước khi thực hiện bàn giao.' },
                    { title: 'Phục vụ nhiều khu vực tại TP.HCM:', desc: 'Ngoài Quận 1, Trung Kiên còn tiếp nhận yêu cầu thu mua đồ cũ tại nhiều quận, phường và khu vực lân cận.' }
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

                <DistrictLinks type="quan-an" current="1" />

                {/* H2: Câu Hỏi Thường Gặp Khi Thanh Lý Quán Ăn Tại Quận 1 */}
                <FAQAccordion
                  title="Câu Hỏi Thường Gặp Khi Thanh Lý Quán Ăn Tại Quận 1"
                  faqs={faqs}
                />

                {/* H2: Liên Hệ Đồ Cũ Trung Kiên – Thu Mua Quán Ăn Tại Quận 1 */}
                <section className="not-prose mt-10 bg-gray-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-2xl font-bold !text-white border-b border-gray-700 pb-3 flex items-center gap-2.5">
                    <span className="text-brand-400">🤝</span>
                    Liên Hệ Đồ Cũ Trung Kiên – Thu Mua Quán Ăn Tại Quận 1
                  </h2>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    Nếu bạn đang cần thanh lý quán ăn tại Quận 1, đừng mất thời gian đăng bán từng món đồ và tự tìm phương tiện vận chuyển. Hãy liên hệ Đồ Cũ Trung Kiên để được tư vấn phương án thu mua phù hợp với số lượng tài sản và tình trạng mặt bằng.
                  </p>
                  <div className="mt-5 space-y-2.5 text-gray-200">
                    <p className="font-bold text-lg text-brand-400">ĐỒ CŨ TRUNG KIÊN</p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">✦</span>
                      <span><strong>Dịch vụ:</strong> Thu mua đồ cũ, thanh lý quán ăn, nhà hàng, quán nhậu.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📞</span>
                      <span><strong>Hotline:</strong> <a className="text-brand-400 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">💬</span>
                      <span><strong>Zalo:</strong> <a className="text-brand-400 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">🌐</span>
                      <span><strong>Website:</strong> <a className="underline hover:text-white" href="https://thumuadocutrungkien.com/">https://thumuadocutrungkien.com/</a></span>
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-gray-800 text-sm text-gray-400 italic">
                    Trung Kiên – Thu mua tận nơi, định giá theo thực tế, hỗ trợ thanh lý từ từng món đến trọn gói. Gọi ngay hoặc gửi hình ảnh qua Zalo để được tư vấn thanh lý quán ăn tại Quận 1!
                  </div>
                </section>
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
