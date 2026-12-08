import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1';
const pageTitle = 'Thanh Lý Nhà Hàng Tại Quận 1 – Thu Mua Bếp Âu, Quầy Bar Trọn Gói Giá Cao';
const pageDescription = 'Chuyên thu mua thanh lý nhà hàng tại Quận 1 giá cao. Tiếp nhận bếp Âu, quầy bar, tủ rượu, bàn ghế fine dining. Tháo dỡ ban đêm, chuẩn tiến độ bàn giao tòa nhà.';
const pageImage = '/nha-hang/thanh-ly-nha-hang-tphcm.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#service",
      "name": "Dịch vụ thanh lý nhà hàng tại Quận 1",
      "serviceType": "Thu mua thanh lý nhà hàng cao cấp trọn gói",
      "description": "Dịch vụ thu mua thiết bị bếp Âu, quầy bar, tủ đông tủ mát Berjaya, bàn ghế sofa nhà hàng cao cấp tại Quận 1, hỗ trợ tháo dỡ ban đêm chuẩn tiến độ tòa nhà.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 1, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Sài Gòn, Quận 1, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Bến Thành, Quận 1, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Phường Tân Định, Quận 1, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Bến Nghé, Đồng Khởi, Nguyễn Huệ, Bùi Viện, Quận 1, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1",
      "name": "Thanh Lý Nhà Hàng Tại Quận 1 – Thu Mua Bếp Âu, Quầy Bar Trọn Gói Giá Cao",
      "description": "Chuyên thu mua thanh lý nhà hàng tại Quận 1 giá cao. Tiếp nhận bếp Âu, quầy bar, tủ rượu, bàn ghế fine dining. Tháo dỡ ban đêm, chuẩn tiến độ bàn giao tòa nhà.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#breadcrumb",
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
          "name": "Thanh lý nhà hàng",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Thanh lý nhà hàng tại Quận 1",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-1#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có hỗ trợ tháo dỡ và vận chuyển ban đêm tại Quận 1 không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Do Quận 1 cấm xe tải ban ngày và các tòa nhà văn phòng, trung tâm thương mại chỉ cho phép vận chuyển sau 22h, đội ngũ Trung Kiên chuyên thi công tháo dỡ và bốc xếp xuyên đêm để kịp tiến độ bàn giao mặt bằng vào sáng hôm sau."
          }
        },
        {
          "@type": "Question",
          "name": "Thiết bị bếp Âu nhập khẩu đắt tiền (Berjaya, Rational) được định giá thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Các thiết bị bếp Âu cao cấp của Berjaya, Rational, Winterhalter, Hoshizaki được định giá rất cao dựa trên công suất, đời máy và tình trạng vận hành thực tế, tuyệt đối không ép giá theo dạng phế liệu."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận thu mua quầy bar cocktail và tủ rượu vang thiết kế riêng không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi thu mua trọn gói cả quầy bar mặt đá, quầy pha chế inox 304, tủ làm mát ướp rượu vang chuyên dụng và các thiết bị pha chế cocktail cao cấp đi kèm."
          }
        },
        {
          "@type": "Question",
          "name": "Thời gian dọn sạch một nhà hàng 2 - 3 tầng tại Quận 1 mất bao lâu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Với đội ngũ từ 10 - 20 nhân sự cùng hệ thống xe tải thùng chuyên dụng, Trung Kiên hoàn thành việc tháo dỡ bếp, tum hút mùi, bàn ghế và dọn sạch mặt bằng chỉ trong 24 giờ đến tối đa 48 giờ."
          }
        },
        {
          "@type": "Question",
          "name": "Quy trình thanh toán khi thanh lý nhà hàng tại Quận 1 như thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sau khi chốt giá và hợp đồng, Trung Kiên giải ngân 100% bằng tiền mặt hoặc chuyển khoản ngay tại chỗ trước khi vận chuyển thiết bị ra khỏi mặt bằng của quý khách."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có xuất hóa đơn VAT và hợp đồng thanh lý tài sản doanh nghiệp không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có đầy đủ hợp đồng mua bán tài sản, biên bản bàn giao và hỗ trợ xuất hóa đơn VAT hợp lệ theo đúng quy định cho các công ty, chuỗi nhà hàng doanh nghiệp."
          }
        }
      ]
    }
  ]
};

const CheckBadge = () => (
  <span className="w-5 h-5 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 text-xs font-bold shadow-sm mt-0.5">
    <svg className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
    </svg>
  </span>
);

export default function ThanhLyNhaHangTaiQuan1Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Trung Kiên có hỗ trợ tháo dỡ và vận chuyển ban đêm tại Quận 1 không?',
      answer: 'Có. Do Quận 1 cấm xe tải ban ngày và các tòa nhà văn phòng, trung tâm thương mại chỉ cho phép vận chuyển sau 22h, đội ngũ Trung Kiên chuyên thi công tháo dỡ và bốc xếp xuyên đêm để kịp tiến độ bàn giao mặt bằng vào sáng hôm sau.'
    },
    {
      question: '2. Thiết bị bếp Âu nhập khẩu đắt tiền (Berjaya, Rational) được định giá thế nào?',
      answer: 'Các thiết bị bếp Âu cao cấp của Berjaya, Rational, Winterhalter, Hoshizaki được định giá rất cao dựa trên công suất, đời máy và tình trạng vận hành thực tế, tuyệt đối không ép giá theo dạng phế liệu.'
    },
    {
      question: '3. Trung Kiên có nhận thu mua quầy bar cocktail và tủ rượu vang thiết kế riêng không?',
      answer: 'Chúng tôi thu mua trọn gói cả quầy bar mặt đá, quầy pha chế inox 304, tủ làm mát ướp rượu vang chuyên dụng và các thiết bị pha chế cocktail cao cấp đi kèm.'
    },
    {
      question: '4. Thời gian dọn sạch một nhà hàng 2 - 3 tầng tại Quận 1 mất bao lâu?',
      answer: 'Với đội ngũ từ 10 - 20 nhân sự cùng hệ thống xe tải thùng chuyên dụng, Trung Kiên hoàn thành việc tháo dỡ bếp, tum hút mùi, bàn ghế và dọn sạch mặt bằng chỉ trong 24 giờ đến tối đa 48 giờ.'
    },
    {
      question: '5. Quy trình thanh toán khi thanh lý nhà hàng tại Quận 1 như thế nào?',
      answer: 'Sau khi chốt giá và hợp đồng, Trung Kiên giải ngân 100% bằng tiền mặt hoặc chuyển khoản ngay tại chỗ trước khi vận chuyển thiết bị ra khỏi mặt bằng của quý khách.'
    },
    {
      question: '6. Trung Kiên có xuất hóa đơn VAT và hợp đồng thanh lý tài sản doanh nghiệp không?',
      answer: 'Có đầy đủ hợp đồng mua bán tài sản, biên bản bàn giao và hỗ trợ xuất hóa đơn VAT hợp lệ theo đúng quy định cho các công ty, chuỗi nhà hàng doanh nghiệp.'
    }
  ];

  const priceItems = [
    { name: 'Bếp Âu 4 họng, 6 họng công nghiệp có lò nướng (Berjaya, OB4/OB6)', unit: 'Chiếc', priceRange: '6.500.000 - 26.000.000 đ', note: 'Bếp Âu nguyên bản, van cảm ứng nhiệt an toàn, ngọn lửa xanh' },
    { name: 'Lò hấp nướng đa năng Combi Oven (Rational, Unox, MKN)', unit: 'Chiếc', priceRange: '25.000.000 - 95.000.000 đ', note: 'Màn hình cảm ứng tốt, buồng nướng inox sáng, đầy đủ phụ kiện khay' },
    { name: 'Tủ đông, tủ mát 4 cánh - 6 cánh inox cao cấp (Berjaya, Hoshizaki)', unit: 'Chiếc', priceRange: '8.500.000 - 35.000.000 đ', note: 'Dàn lạnh đồng 100%, lốc làm lạnh êm ái, bảo quản chuẩn nhiệt độ' },
    { name: 'Bàn mát salad, bàn đông cánh inox 1.5m - 2.1m (Berjaya, Turbo Air)', unit: 'Chiếc', priceRange: '5.500.000 - 22.000.000 đ', note: 'Mặt bàn inox thớt sơ chế phẳng, khay topping lạnh inox đầy đủ' },
    { name: 'Bàn ghế nhà hàng Fine Dining (Ghế bọc nệm da, nỉ nhung, bàn mặt đá)', unit: 'Bộ', priceRange: '1.800.000 - 12.000.000 đ', note: 'Bàn đá marble/granite sang trọng, khung gỗ sồi chắc chắn không trầy' },
    { name: 'Quầy bar cocktail, quầy thu ngân mặt đá hoa cương, tủ ướp rượu vang', unit: 'Bộ/Mét', priceRange: '4.500.000 - 35.000.000 đ', note: 'Khung inox/gỗ cao cấp, đèn led trang trí, nhiệt độ tủ vang chuẩn' },
    { name: 'Hệ thống chụp hút khói tum inox & quạt hút ly tâm lọc tĩnh điện', unit: 'Hệ thống', priceRange: '5.000.000 - 32.000.000 đ', note: 'Bao trọn gói nhân công tháo dỡ kỹ thuật trên cao an toàn tuyệt đối' },
    { name: 'Máy rửa chén bát công nghiệp (Winterhalter, Comenda, Ozti)', unit: 'Máy', priceRange: '12.000.000 - 55.000.000 đ', note: 'Có tay rửa xoay, bơm tráng áp lực cao, chu trình rửa tiệt trùng' },
    { name: 'Lô ly pha lê uống vang, chén đĩa sứ Minh Long, dao nĩa inox cao cấp', unit: 'Lô/Trọn gói', priceRange: '3.000.000 - 30.000.000 đ', note: 'Định giá theo khối lượng, thương hiệu và độ nguyên vẹn thực tế' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý nhà hàng tại quận 1, thanh lý nhà hàng quận 1, thu mua nhà hàng quận 1, thu mua đồ nhà hàng quận 1, thanh lý đồ nhà hàng quận 1, thanh lý nhà hàng tphcm, thu mua nhà hàng tphcm, dịch vụ thanh lý nhà hàng quận 1, thanh lý nhà hàng trọn gói quận 1, thu mua toàn bộ đồ nhà hàng quận 1, thanh lý tài sản nhà hàng quận 1, thanh lý nội thất nhà hàng quận 1, thanh lý thiết bị nhà hàng quận 1, thu mua đồ nhà hàng cũ quận 1, thanh lý nhà hàng khi đóng cửa, thanh lý nhà hàng khi trả mặt bằng, thanh lý nhà hàng khi chuyển địa điểm, thanh lý thiết bị bếp nhà hàng quận 1, thu mua bếp công nghiệp cũ, thu mua bếp Âu cũ, thu mua bếp Á cũ, thu mua bếp chiên nhúng cũ, thu mua lò nướng công nghiệp cũ, thu mua máy rửa chén công nghiệp cũ, thu mua hệ thống hút khói nhà hàng, thu mua bàn ghế nhà hàng quận 1, thu mua quầy bar nhà hàng, thu mua tủ rượu vang nhà hàng, thu mua tủ đông nhà hàng cũ, thu mua tủ mát nhà hàng cũ, thu mua bàn lạnh công nghiệp, thu mua ly pha lê nhà hàng, thanh lý nhà hàng phường Sài Gòn, thanh lý nhà hàng phường Bến Thành, thanh lý nhà hàng phường Tân Định, thu mua đồ nhà hàng khu Bến Nghé, thu mua đồ nhà hàng khu Đồng Khởi, thu mua đồ nhà hàng khu Nguyễn Huệ, thu mua đồ nhà hàng khu Bùi Viện"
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
            <Link href="/thanh-ly-nha-hang" className="hover:text-brand-600 transition-colors">Thanh lý nhà hàng</Link>
            <span>/</span>
            <span className="text-gray-900 font-medium">Thanh lý nhà hàng tại Quận 1</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Nhà Hàng Tại Quận 1 – Thu Mua Trọn Gói Bếp Âu, Quầy Bar, Bàn Ghế Cao Cấp
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Quận 1 là trung tâm kinh tế – ẩm thực đắt đỏ bậc nhất TP.HCM, nơi quy tụ hàng loạt mô hình <strong>nhà hàng Fine Dining, Steakhouse, Sushi Bar, Rooftop Lounge và Bistro quốc tế</strong> dọc các tuyến đường biểu tượng như Đồng Khởi, Nguyễn Huệ, Lê Thánh Tôn, Bến Nghé và phố đêm Bùi Viện. Với chi phí thuê mặt bằng lên tới hàng trăm triệu đến cả tỷ đồng mỗi tháng, áp lực trả mặt bằng đúng hạn cho ban quản lý tòa nhà và chủ nhà luôn là thử thách sống còn đối với các chủ đầu tư.
                </p>

                <p>
                  Thấu hiểu bài toán khó đó, <strong>Đồ Cũ Trung Kiên</strong> – đơn vị tiên phong trong giải pháp <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link> và <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> – cung cấp dịch vụ <strong>thu mua thanh lý nhà hàng tại Quận 1 chuyên nghiệp</strong>. Chúng tôi chuyên tiếp nhận các dòng tài sản cao cấp từ bếp Âu, máy rửa chén băng chuyền, tủ bảo quản rượu vang, quầy bar cocktail mặt đá đến bàn ghế phòng VIP sang trọng với mức giá thu mua cao hàng đầu thị trường.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Cần giải phóng mặt bằng nhà hàng nhanh chóng tại Quận 1? Liên hệ ngay:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">📞</span>
                      <span><strong>Hotline 24/7:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">💬</span>
                      <span><strong>Zalo định giá ngay:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">🌙</span>
                      <span><strong>Đặc quyền Quận 1:</strong> Hỗ trợ khảo sát, tháo dỡ và vận chuyển xe tải ban đêm (22h - 6h sáng).</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">📄</span>
                      <span><strong>Pháp lý rõ ràng:</strong> Hợp đồng thanh lý tài sản đầy đủ, hỗ trợ xuất hóa đơn VAT theo yêu cầu.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý nhà hàng tại Quận 1 trọn gói giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý nhà hàng tại Quận 1 trọn gói giá cao, thi công tháo dỡ ban đêm chuyên nghiệp
                  </figcaption>
                </figure>

                {/* H2: Đặc thù thanh lý nhà hàng tại khu vực trung tâm Quận 1 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Đặc Thù Thanh Lý Nhà Hàng Tại Khu Vực Trung Tâm Quận 1
                </h2>
                <p>
                  Khác với các quận ngoại thành có mặt bằng thông thoáng, việc thu dọn và chuyển dời nhà hàng tại Quận 1 phải đối mặt với nhiều quy định khắt khe:
                </p>

                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Quy định cấm tải ban ngày:', desc: 'Khu vực nội đô Quận 1 cấm hoàn toàn xe tải lưu thông vào ban ngày. Đơn vị thu mua phải có phương án điều phối xe trung chuyển và bốc xếp hàng hóa lên xe tải lớn vào khung giờ 22h đêm đến 6h sáng hôm sau.' },
                    { title: 'Yêu cầu khắt khe của tòa nhà và khách sạn:', desc: 'Các nhà hàng đặt tại trung tâm thương mại (Vincom, Takashimaya, Bitexco...) hoặc tầng trệt tòa nhà văn phòng chỉ cho phép thi công sau giờ hành chính, bắt buộc bảo bọc thang máy, trải thảm sàn và giữ vệ sinh nghiêm ngặt.' },
                    { title: 'Tài sản giá trị cao, đòi hỏi kỹ thuật cao:', desc: 'Nhà hàng Quận 1 chủ yếu sử dụng bếp Âu, lò nướng Combi, máy rửa bát tự động và tủ ướp rượu ngoại nhập đắt tiền. Việc tháo dỡ đòi hỏi thợ kỹ thuật am hiểu ngắt gas, cắt điện 3 pha và bảo quản bo mạch an toàn.' },
                    { title: 'Áp lực bàn giao mặt bằng lấy lại tiền cọc:', desc: 'Tiền đặt cọc mặt bằng tại Quận 1 thường từ hàng trăm triệu đến hàng tỷ đồng. Việc chậm bàn giao dù chỉ 1 ngày cũng có thể bị phạt cọc nặng nề.' }
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 bg-gray-50/80 p-4 rounded-xl border border-gray-100">
                      <CheckBadge />
                      <div>
                        <strong className="text-gray-900 block mb-0.5">{item.title}</strong>
                        <span className="text-gray-700 text-[15px]">{item.desc}</span>
                      </div>
                    </li>
                  ))}
                </ul>

                <p>
                  Với kinh nghiệm hơn 10 năm xử lý hàng trăm mặt bằng F&B tại trung tâm, Trung Kiên tự tin đáp ứng trọn vẹn mọi yêu cầu phức tạp nhất của các ban quản lý tòa nhà tại Quận 1.
                </p>

                {/* H2: Các hạng mục tài sản nhà hàng cao cấp Trung Kiên thu mua tại Quận 1 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Các Hạng Mục Tài Sản Nhà Hàng Cao Cấp Trung Kiên Thu Mua Tại Quận 1
                </h2>

                {/* H3: Thiết bị bếp Âu và máy nướng hấp hiện đại */}
                <h3 className="!text-xl font-bold text-gray-900">1. Thiết Bị Bếp Âu & Lò Hấp Nướng Đa Năng</h3>
                <p>
                  Khu bếp tại các nhà hàng Quận 1 thường được đầu tư bài bản theo tiêu chuẩn bếp 1 chiều với các thương hiệu danh tiếng quốc tế. Chúng tôi thu mua định giá cao nhất các hạng mục:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bếp Âu 4 họng, 6 họng có lò nướng hoặc để bàn (Berjaya, ATA, Giorik).',
                    'Lò nướng đối lưu, lò nướng đa năng Combi Oven (Rational, Unox, MKN).',
                    'Bếp chiên phẳng, bếp chiên nhúng đôi điện/gas Berjaya, Frymaster.',
                    'Lò nướng than nhân tạo nướng steak, bếp nướng Salamander cao cấp.',
                    'Máy rửa chén bát công nghiệp cửa sập, máy rửa băng chuyền (Winterhalter, Comenda).',
                    'Máy cắt thịt nguội đông lạnh, máy thái thịt tươi sống, máy cưa xương bò.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 2: BẾP ÂU VÀ LÒ NƯỚNG */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/nha-hang/thu-mua-thiet-bi-nha-hang.jpg"
                      alt="Thu mua thiết bị bếp Á bếp Âu công nghiệp nhà hàng tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua bếp Âu Berjaya, lò nướng Combi Oven và thiết bị bếp công nghiệp nhà hàng cao cấp Quận 1
                  </figcaption>
                </figure>

                {/* H3: Quầy bar cocktail, tủ ướp rượu vang và máy pha chế */}
                <h3 className="!text-xl font-bold text-gray-900">2. Quầy Bar Cocktail, Tủ Ướp Rượu Vang & Máy Pha Chế</h3>
                <p>
                  Khu vực quầy bar là điểm nhấn đắt giá của các nhà hàng trung tâm. Tương tự như các gói dịch vụ sang nhượng quán bar hay <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link>, chúng tôi nhận thanh lý trọn gói:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy bar cocktail mặt đá marble/granite khung inox 304 tích hợp chậu rửa và hộc đá âm.',
                    'Tủ làm mát ướp rượu vang chuyên dụng 1 - 2 vùng nhiệt độ (Kadeka, Fagor, Alaska).',
                    'Máy làm đá viên vuông, đá vảy, đá bán nguyệt công suất 100kg - 300kg/ngày.',
                    'Máy pha cà phê espresso 2 group, 3 group (Nuova Simonelli, La Marzocco, Casadio).',
                    'Kệ treo ly inox mạ vàng, kệ trưng bày rượu kết hợp hệ thống đèn led cao cấp.',
                    'Dàn tháp bia tươi, máy làm lạnh bia sệt và phụ kiện pha chế chuyên nghiệp.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* H3: Bàn ghế nội thất sảnh tiệc Fine Dining và phòng VIP */}
                <h3 className="!text-xl font-bold text-gray-900">3. Bàn Ghế Nhà Hàng Fine Dining & Sofa Phòng VIP</h3>
                <p>
                  Nội thất sảnh tiệc tại Quận 1 thường mang phong cách thiết kế độc bản (Indochine, Cổ điển Châu Âu, Luxury Modern). Khác hẳn với các loại bàn ghế quán bình dân trong dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link>, chúng tôi đánh giá cao giá trị chất liệu cao cấp:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn ăn mặt đá tự nhiên nguyên tấm, bàn gỗ sồi, gỗ óc chó (Walnut) cao cấp.',
                    'Ghế ăn bọc da bò thật, bọc nỉ nhung, khung chân sắt mạ PVD vàng gold.',
                    'Bộ ghế sofa booth da băng dài, sofa góc chữ L dành cho phòng VIP tiếp khách.',
                    'Bộ bàn ghế bar chân cao, ghế xoay bọc đệm êm ái cho quầy lounge.',
                    'Vách ngăn CNC mạ titan, bình phong gỗ trang trí, gương viền nghệ thuật.',
                    'Hệ thống đèn chùm pha lê, đèn thả trần và đèn rọi ray trang trí sảnh tiệc.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 3: BÀN GHẾ VÀ NỘI THẤT */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-1.jpg"
                      alt="Thu mua bàn ghế quầy bar nội thất nhà hàng tại Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Khảo sát thu mua bàn ghế da cao cấp, bàn mặt đá và sofa phòng VIP nhà hàng Quận 1
                  </figcaption>
                </figure>

                {/* H3: Thiết bị điện lạnh và bàn mát inox công nghiệp */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thiết Bị Điện Lạnh & Bàn Mát Inox Công Nghiệp</h3>
                <p>
                  Để kiểm tra chi tiết các mức giá thu mua theo dung tích máy lạnh, quý khách có thể tham khảo chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link>. Tại Quận 1, chúng tôi chuyên thu mua:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Tủ đông đứng 4 cánh, 6 cánh inox Berjaya, Hoshizaki, Panasonic.',
                    'Bàn mát, bàn salad inox 1.5m, 1.8m, 2.1m tích hợp thớt sơ chế bề mặt.',
                    'Tủ mát cánh kính trưng bày bánh ngọt, thực phẩm và đồ uống nhập khẩu.',
                    'Hệ thống kho lạnh bảo quản thịt bò Wagyu, hải sản tươi sống.',
                    'Máy lạnh âm trần cassette 3HP - 5.5HP Daikin, Mitsubishi, Panasonic.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 4: TỦ ĐÔNG TỦ MÁT BÀN LẠNH */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-3.jpg"
                      alt="Thu mua tủ đông tủ mát bàn lạnh thiết bị điện lạnh nhà hàng Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông 4-6 cánh, bàn mát Berjaya và thiết bị điện lạnh bảo quản thực phẩm nhà hàng Quận 1
                  </figcaption>
                </figure>

                {/* H3: Thiết bị inox, hệ thống hút mùi & đồ dùng chén đĩa */}
                <h3 className="!text-xl font-bold text-gray-900">5. Thiết Bị Inox, Hệ Thống Tum Hút Mùi & Đồ Phục Vụ</h3>
                <p>
                  Các hạng mục inox bếp công nghiệp luôn được định giá chuẩn xác theo trọng lượng và chất liệu. Xem thêm tại trang <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> để nắm rõ tiêu chuẩn inox 304:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Chụp hút khói inox, hệ thống lọc tĩnh điện khử mùi và quạt hút ly tâm công suất lớn.',
                    'Bàn sơ chế thực phẩm inox 304 dày 1.0mm - 1.2mm, bồn rửa đôi có bàn trượt rác.',
                    'Xe đẩy thức ăn 3 tầng, xe thu gom bát đĩa inox, khay kệ úp chén đĩa nhiều tầng.',
                    'Bộ chén đĩa sứ Minh Long, gốm sứ Bát Tràng nghệ thuật, khay đĩa thủy tinh.',
                    'Bộ ly vang đỏ, vang trắng, champagne bằng pha lê Tiệp Khắc cao cấp.',
                    'Toàn bộ xoong chảo inox 3 đáy, dao nĩa inox mạ sang trọng trong sảnh tiệc.'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 bg-gray-50/70 hover:bg-brand-50/40 p-2.5 px-3.5 rounded-lg border border-gray-100 transition-colors">
                      <CheckBadge />
                      <span className="text-gray-800 text-sm md:text-[15px] font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 5: ĐỒ INOX DỤNG CỤ PHỤC VỤ */}
                <figure className="not-prose my-6">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-xl shadow border border-gray-100">
                    <Image
                      src="/nha-hang/thu-mua-do-dung-nha-hang-01.jpg"
                      alt="Thu mua đồ inox chén dĩa dụng cụ phục vụ nhà hàng Quận 1"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua trọn gói dụng cụ phục vụ, đồ inox, khay chén dĩa và xoong chảo nhà hàng Quận 1
                  </figcaption>
                </figure>

                {/* BẢNG GIÁ THAM KHẢO */}
                <PriceTable
                  title="Bảng Giá Thu Mua Thanh Lý Nhà Hàng Tại Quận 1 Tham Khảo"
                  subtitle="Giá thực tế phụ thuộc vào thương hiệu thiết bị, tình trạng máy móc, độ mới và quy mô thanh lý trọn gói."
                  items={priceItems}
                />

                {/* H2: Quy trình thu mua nhà hàng Quận 1 chuyên nghiệp ban đêm */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình Thu Mua Nhà Hàng Quận 1 Chuyên Nghiệp – Đảm Bảo Tiến Độ Tòa Nhà
                </h2>
                <p>
                  Để chủ nhà hàng kịp thời gian bàn giao mặt bằng và nhận lại đủ tiền cọc, Trung Kiên áp dụng quy trình 5 bước thần tốc:
                </p>

                <div className="not-prose space-y-4 my-6">
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">1</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 1: Tiếp nhận thông tin & Khảo sát tận nơi sau 30 phút</h4>
                      <p className="text-gray-600 text-sm mt-1 mb-0">Quý khách gọi Hotline/Zalo <strong>0398.771.444</strong>. Chuyên viên kỹ thuật túc trực tại Quận 1 sẽ đến tận nơi kiểm tra thiết bị, máy móc và đo đạc mặt bằng.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">2</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 2: Báo giá trọn gói cạnh tranh & Lên phương án tháo dỡ</h4>
                      <p className="text-gray-600 text-sm mt-1 mb-0">Lập bảng kê chi tiết toàn bộ tài sản, báo giá trọn gói cao nhất thị trường. Thống nhất kế hoạch tháo dỡ đường điện 3 pha, đường gas và thủ tục đăng ký xe tải với tòa nhà.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">3</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 3: Ký hợp đồng kinh tế & Thanh toán 100% tại chỗ</h4>
                      <p className="text-gray-600 text-sm mt-1 mb-0">Ký kết hợp đồng mua bán tài sản rõ ràng. Trung Kiên thanh toán dứt điểm 100% bằng chuyển khoản hoặc tiền mặt ngay khi ký kết, trước khi di dời tài sản.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">4</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 4: Thi công tháo dỡ ban đêm chuyên nghiệp</h4>
                      <p className="text-gray-600 text-sm mt-1 mb-0">Đội ngũ thợ kỹ thuật triển khai từ 22h đêm, sử dụng dụng cụ chuyên dụng tháo hút mùi, bồn rửa, bếp công nghiệp, bọc lót chống trầy thang máy và vận chuyển an toàn.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50/60 hover:border-brand-300 transition-colors">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center shadow-sm">5</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-base md:text-lg">Bước 5: Vệ sinh mặt bằng & Bàn giao đúng hẹn</h4>
                      <p className="text-gray-600 text-sm mt-1 mb-0">Quét dọn sạch sẽ toàn bộ khu vực sảnh và bếp, trả lại mặt bằng thông thoáng để quý khách dễ dàng nghiệm thu và nhận lại 100% tiền cọc từ chủ nhà.</p>
                    </div>
                  </div>
                </div>

                {/* H2: Khu vực phục vụ thanh lý nhà hàng tại Quận 1 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Phạm Vi Phục Vụ Thanh Lý Nhà Hàng Tận Nơi Trên Toàn Địa Bàn Quận 1
                </h2>
                <p>
                  Đồ Cũ Trung Kiên phủ sóng dịch vụ khắp các phường và tuyến phố ẩm thực nổi tiếng tại Quận 1:
                </p>

                <div className="not-prose grid grid-cols-2 sm:grid-cols-3 gap-3 my-4">
                  {[
                    { name: 'Khu Bến Nghé', desc: 'Đồng Khởi, Nguyễn Huệ, Lê Thánh Tôn, Hai Bà Trưng, Mạc Đĩnh Chi.' },
                    { name: 'Khu Đa Kao', desc: 'Điện Biên Phủ, Đinh Tiên Hoàng, Nguyễn Đình Chiểu, Hoàng Sa.' },
                    { name: 'Khu Bến Thành', desc: 'Lê Lai, Lê Thị Riêng, Trương Định, Cách Mạng Tháng Tám.' },
                    { name: 'Khu Nguyễn Thái Bình', desc: 'Ký Con, Yersin, Calmette, Phó Đức Chính, Hàm Nghi.' },
                    { name: 'Khu Phố Tây Bùi Viện', desc: 'Bùi Viện, Phạm Ngũ Lão, Đề Thám, Đỗ Quang Đẩu.' },
                    { name: 'Khu Tân Định', desc: 'Hai Bà Trưng, Trần Quang Khải, Nguyễn Hữu Cầu, Thạch Thị Thanh.' }
                  ].map((place, idx) => (
                    <div key={idx} className="flex flex-col gap-1 p-3 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 hover:border-brand-500 transition-colors">
                      <strong className="text-brand-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-brand-600"></span>
                        {place.name}
                      </strong>
                      <span className="text-xs text-gray-600">{place.desc}</span>
                    </div>
                  ))}
                </div>

                <p>
                  Theo phương án sắp xếp đơn vị hành chính mới, chúng tôi phục vụ nhanh chóng tại các phường mới của Quận 1:
                </p>

                <div className="not-prose grid grid-cols-2 sm:grid-cols-4 gap-3 my-4">
                  {[
                    'Phường Sài Gòn',
                    'Phường Bến Thành',
                    'Phường Tân Định',
                    'Phường Cầu Ông Lãnh'
                  ].map((ward, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-3 bg-white border border-gray-200 hover:border-brand-500 rounded-lg text-sm font-semibold text-gray-900 shadow-sm transition-colors">
                      <span className="w-2.5 h-2.5 rounded-full bg-brand-600"></span>
                      <span>{ward}</span>
                    </div>
                  ))}
                </div>

                <p>
                  Bên cạnh Quận 1, khách hàng có thể tham khảo dịch vụ tại các khu vực lân cận như <Link href="/thanh-ly-nha-hang-tai-quan-2" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng tại Quận 2</Link>, <Link href="/thanh-ly-nha-hang-tai-quan-3" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng tại Quận 3</Link>, <Link href="/thanh-ly-nha-hang-tai-quan-5" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng tại Quận 5</Link>, <Link href="/thanh-ly-quan-an-tai-quan-1" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại Quận 1</Link>...
                </p>

                {/* H2: Liên hệ Đồ Cũ Trung Kiên */}
                <section className="not-prose mt-10 bg-gray-900 text-white rounded-2xl p-6 md:p-8 shadow-xl">
                  <h2 className="text-2xl font-bold !text-white border-b border-gray-700 pb-3 flex items-center gap-2.5">
                    <span className="text-brand-400">🤝</span>
                    Liên Hệ Đồ Cũ Trung Kiên Để Thanh Lý Nhà Hàng Tại Quận 1
                  </h2>
                  <p className="text-gray-300 mt-4 leading-relaxed">
                    Đừng để mặt bằng đắt đỏ Quận 1 làm bạn lo lắng mỗi ngày. Hãy chụp ảnh trang thiết bị và gửi ngay qua Zalo để Trung Kiên thẩm định giá cao và giải quyết mặt bằng ngay trong đêm!
                  </p>

                  <div className="mt-5 space-y-2.5 text-gray-200">
                    <p className="font-bold text-lg text-brand-400">ĐỒ CŨ TRUNG KIÊN – CHI NHÁNH QUẬN 1</p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">✦</span>
                      <span><strong>Dịch vụ:</strong> Thu mua trọn gói nhà hàng Fine Dining, Steakhouse, Bếp Âu, Quầy Bar, Bàn Ghế.</span>
                    </p>
                    <p className="m-0 flex items-center gap-2">
                      <span className="text-brand-400">📍</span>
                      <span><strong>Khu vực:</strong> Toàn bộ Quận 1 và khu vực trung tâm TP.HCM.</span>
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
                    Cam kết định giá trung thực – Tháo dỡ ban đêm an toàn – Thanh toán 100% tiền mặt tức thì!
                  </div>
                </section>

                <DistrictLinks type="nha-hang" current="1" />

                {/* FAQ ACCORDION */}
                <FAQAccordion
                  title="Câu Hỏi Thường Gặp Khi Thanh Lý Nhà Hàng Tại Quận 1"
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
