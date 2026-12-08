import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3';
const pageTitle = 'Thanh Lý Nhà Hàng Tại Quận 3 – Thu Mua Bàn Ghế Gỗ Thịt, Bếp Cơm Niêu Giá Cao';
const pageDescription = 'Chuyên thu mua thanh lý nhà hàng tại Quận 3 trọn gói. Định giá cao bàn ghế gỗ gõ đỏ, sồi, bếp cơm niêu, bếp Á hầm xào, điều hòa âm trần. Tháo dỡ chuyên nghiệp tại biệt thự Pháp cổ.';
const pageImage = '/nha-hang/thanh-ly-nha-hang-tron-goi-7.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#service",
      "name": "Dịch vụ thanh lý nhà hàng tại Quận 3",
      "serviceType": "Thu mua thanh lý nhà hàng cơm niêu biệt thự trọn gói",
      "description": "Dịch vụ thu mua nội thất gỗ thịt, lò nướng cơm niêu, bếp Á công nghiệp, thiết bị bếp inox và máy lạnh âm trần tại Quận 3, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 3, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Tú Xương, Bà Huyện Thanh Quan, Quận 3, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Võ Văn Tần, Nguyễn Đình Chiểu, Quận 3, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Nam Kỳ Khởi Nghĩa, Lê Quý Đôn, Quận 3, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3",
      "name": "Thanh Lý Nhà Hàng Tại Quận 3 – Thu Mua Bàn Ghế Gỗ Thịt, Bếp Cơm Niêu Giá Cao",
      "description": "Chuyên thu mua thanh lý nhà hàng tại Quận 3 trọn gói. Định giá cao bàn ghế gỗ gõ đỏ, sồi, bếp cơm niêu, bếp Á hầm xào, điều hòa âm trần. Tháo dỡ chuyên nghiệp tại biệt thự Pháp cổ.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#breadcrumb",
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
          "name": "Thanh lý nhà hàng tại Quận 3",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-3#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Bàn ghế gỗ thịt tự nhiên (gỗ gõ, xoan đào, sồi, me tây) được định giá thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi có chuyên gia am hiểu về chất gỗ tự nhiên để thẩm định trực tiếp đường vân, độ dày mặt bàn và kết cấu mộng ghép, cam kết trả giá đúng giá trị nội thất gỗ cao cấp chứ không đánh đồng như gỗ công nghiệp MDF."
          }
        },
        {
          "@type": "Question",
          "name": "Lò nướng cơm niêu xoay và hàng trăm niêu đất có được thu mua trọn gói không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Trung Kiên thu mua trọn gói cả dàn lò nấu cơm niêu gas/than, tủ hấp cơm công nghiệp, bếp hầm xương và toàn bộ chén đĩa gốm sứ Bát Tràng, niêu đất đi kèm."
          }
        },
        {
          "@type": "Question",
          "name": "Mặt bằng đường một chiều tại Quận 3 có gặp khó khăn khi bốc xếp xe tải không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Hoàn toàn không. Với kinh nghiệm điều phối giao thông nội đô, chúng tôi bố trí xe tải đến đúng khung giờ thông thoáng hoặc thi công ngoài giờ cao điểm, bốc xếp gọn gàng trong khuôn viên sân biệt thự để không gây cản trở giao thông."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua máy lạnh âm trần cassette và hệ thống hút khói không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Đội thợ cơ điện lạnh của chúng tôi sẽ trực tiếp thu hồi gas lạnh, tháo dỡ máy lạnh âm trần Daikin, Panasonic và tháo dỡ toàn bộ đường ống hút khói inox an toàn, không làm hỏng trần thạch cao của mặt bằng."
          }
        },
        {
          "@type": "Question",
          "name": "Có cần phân loại đồ đạc trước khi gọi Trung Kiên đến khảo sát không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Quý khách không cần mất công dọn dẹp hay phân loại. Nhân viên Trung Kiên sẽ đến tận nơi kiểm kê toàn bộ từ khu vực phòng ăn VIP, quầy thu ngân đến khu bếp sơ chế và đưa ra báo giá trọn gói một lần duy nhất."
          }
        },
        {
          "@type": "Question",
          "name": "Hình thức thanh toán và hợp đồng pháp lý tại Quận 3 như thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi cung cấp hợp đồng mua bán tài sản rõ ràng, xuất hóa đơn VAT theo yêu cầu và giải ngân 100% bằng tiền mặt hoặc chuyển khoản ngay tại chỗ trước khi xe lăn bánh."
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

export default function ThanhLyNhaHangTaiQuan3Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Bàn ghế gỗ thịt tự nhiên (gỗ gõ, xoan đào, sồi, me tây) được định giá thế nào?',
      answer: 'Chúng tôi có chuyên gia am hiểu về chất gỗ tự nhiên để thẩm định trực tiếp đường vân, độ dày mặt bàn và kết cấu mộng ghép, cam kết trả giá đúng giá trị nội thất gỗ cao cấp chứ không đánh đồng như gỗ công nghiệp MDF.'
    },
    {
      question: '2. Lò nướng cơm niêu xoay và hàng trăm niêu đất có được thu mua trọn gói không?',
      answer: 'Có. Trung Kiên thu mua trọn gói cả dàn lò nấu cơm niêu gas/than, tủ hấp cơm công nghiệp, bếp hầm xương và toàn bộ chén đĩa gốm sứ Bát Tràng, niêu đất đi kèm.'
    },
    {
      question: '3. Mặt bằng đường một chiều tại Quận 3 có gặp khó khăn khi bốc xếp xe tải không?',
      answer: 'Hoàn toàn không. Với kinh nghiệm điều phối giao thông nội đô, chúng tôi bố trí xe tải đến đúng khung giờ thông thoáng hoặc thi công ngoài giờ cao điểm, bốc xếp gọn gàng trong khuôn viên sân biệt thự để không gây cản trở giao thông.'
    },
    {
      question: '4. Trung Kiên có thu mua máy lạnh âm trần cassette và hệ thống hút khói không?',
      answer: 'Có. Đội thợ cơ điện lạnh của chúng tôi sẽ trực tiếp thu hồi gas lạnh, tháo dỡ máy lạnh âm trần Daikin, Panasonic và tháo dỡ toàn bộ đường ống hút khói inox an toàn, không làm hỏng trần thạch cao của mặt bằng.'
    },
    {
      question: '5. Có cần phân loại đồ đạc trước khi gọi Trung Kiên đến khảo sát không?',
      answer: 'Quý khách không cần mất công dọn dẹp hay phân loại. Nhân viên Trung Kiên sẽ đến tận nơi kiểm kê toàn bộ từ khu vực phòng ăn VIP, quầy thu ngân đến khu bếp sơ chế và đưa ra báo giá trọn gói một lần duy nhất.'
    },
    {
      question: '6. Hình thức thanh toán và hợp đồng pháp lý tại Quận 3 như thế nào?',
      answer: 'Chúng tôi cung cấp hợp đồng mua bán tài sản rõ ràng, xuất hóa đơn VAT theo yêu cầu và giải ngân 100% bằng tiền mặt hoặc chuyển khoản ngay tại chỗ trước khi xe lăn bánh.'
    }
  ];

  const priceItems = [
    { name: 'Bộ bàn ghế gỗ gõ đỏ, sồi nga, xoan đào nguyên khối (Bàn chữ nhật 6 - 8 ghế)', unit: 'Bộ', priceRange: '3.500.000 - 28.000.000 đ', note: 'Chất gỗ thịt tự nhiên đanh chắc, mộng ghép khít khao, sơn PU bóng bẩy' },
    { name: 'Bàn ghế gỗ me tây nguyên tấm rustic cạnh tự nhiên, chân sắt sơn tĩnh điện', unit: 'Bộ', priceRange: '4.000.000 - 22.000.000 đ', note: 'Bản rộng từ 70 - 90cm, bề mặt phủ bóng epoxy hoặc lau dầu chống mọt' },
    { name: 'Lò nướng cơm niêu xoay tròn 1 - 2 tầng gas hoặc điện công nghiệp', unit: 'Chiếc', priceRange: '6.500.000 - 24.000.000 đ', note: 'Hệ thống đánh lửa tự động, buồng đốt chịu nhiệt, giữ nhiệt độ chuẩn' },
    { name: 'Bếp Á công nghiệp 2 họng - 3 họng kiềng bánh ú có quạt thổi & vòi nước', unit: 'Chiếc', priceRange: '4.500.000 - 18.000.000 đ', note: 'Inox 304 dày 1.2mm, bầu bếp đúc gang chịu nhiệt cao, quạt gió êm' },
    { name: 'Tủ nấu cơm công nghiệp 12 khay, 24 khay hẹn giờ (dùng gas hoặc điện)', unit: 'Chiếc', priceRange: '4.000.000 - 16.500.000 đ', note: 'Gioăng cao su kín hơi, thân tủ bảo ôn 2 lớp chống bỏng an toàn' },
    { name: 'Máy điều hòa âm trần cassette 4 hướng thổi (Daikin, Panasonic 3HP - 5HP)', unit: 'Bộ', priceRange: '7.500.000 - 26.000.000 đ', note: 'Máy nguyên zin, thợ tháo dỡ thu hồi gas lạnh chuẩn, mặt nạ còn trắng đẹp' },
    { name: 'Tủ đông 4 cánh inox, bàn mát inox 2 cánh - 3 cánh (Berjaya, Sanaky)', unit: 'Chiếc', priceRange: '6.000.000 - 25.000.000 đ', note: 'Lốc máy chạy êm ái, gioăng cửa khít, làm lạnh nhanh tiết kiệm điện' },
    { name: 'Nồi nấu phở, hầm xương bằng điện 80L - 150L inox 304 foam cách nhiệt', unit: 'Bộ/Cái', priceRange: '2.500.000 - 9.500.000 đ', note: 'Thanh nhiệt gia nhiệt nhanh, rơ le ngắt tự động, có giỏ đựng xương inox' },
    { name: 'Lô niêu đất nung, thố tiềm, chén bát gốm sứ Bát Tràng họa tiết vẽ tay', unit: 'Trọn gói', priceRange: '2.000.000 - 18.000.000 đ', note: 'Kiểm đếm theo số lượng thực tế, nguyên vẹn không sứt mẻ góc cạnh' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý nhà hàng tại quận 3, thanh lý nhà hàng quận 3, thu mua nhà hàng quận 3, thu mua đồ nhà hàng quận 3, thanh lý đồ nhà hàng quận 3, thanh lý nhà hàng cơm niêu quận 3, thu mua bàn ghế gỗ nhà hàng quận 3, thanh lý bàn ghế gỗ gõ đỏ, thu mua bếp cơm niêu cũ, thu mua bếp á cũ quận 3, thanh lý máy lạnh âm trần quận 3, thanh lý nhà hàng tú xương, thanh lý nhà hàng bà huyện thanh quan, thu mua đồ nhà hàng tphcm, dịch vụ thanh lý nhà hàng trọn gói quận 3"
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
            <span className="text-gray-900 font-medium">Thanh lý nhà hàng tại Quận 3</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Nhà Hàng Tại Quận 3 – Thu Mua Bàn Ghế Gỗ Thịt, Bếp Cơm Niêu, Nội Thất Biệt Thự Trọn Gói
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Quận 3 được mệnh danh là trái tim di sản của TP.HCM với những hàng cây cổ thụ rợp bóng trên các tuyến đường Tú Xương, Bà Huyện Thanh Quan, Trương Định, Ngô Thời Nhiệm và Nam Kỳ Khởi Nghĩa. Nơi đây quy tụ các mô hình ẩm thực mang đậm bản sắc văn hóa: từ <strong>nhà hàng cơm niêu truyền thống danh tiếng, ẩm thực cung đình Huế, nhà hàng chay thực dưỡng cao cấp</strong> cho đến những <strong>quán ăn gia đình ấm cúng đặt trong các căn biệt thự Pháp cổ kính</strong>.
                </p>

                <p>
                  Khi cần di dời cơ sở, kết thúc hợp đồng thuê hoặc chuyển đổi phong cách kinh doanh, các chủ nhà hàng tại Quận 3 luôn trăn trở tìm kiếm đơn vị thu mua hiểu được giá trị thực của nội thất gỗ thịt nguyên khối, thiết bị bếp chuyên sâu và có tay nghề tháo dỡ bảo vệ kiến trúc cổ. <strong>Đồ Cũ Trung Kiên</strong> – đơn vị tiên phong về <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link> và <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> – cam kết mang đến dịch vụ <strong>thanh lý nhà hàng tại Quận 3 chuyên nghiệp, trả giá cao và tận tâm nhất</strong>.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Cần giải phóng tài sản nhà hàng tại Quận 3 nhanh chóng? Liên hệ ngay:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">📞</span>
                      <span><strong>Hotline khảo sát tận nơi:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">💬</span>
                      <span><strong>Zalo gửi ảnh kiểm tra chất gỗ:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">🏛️</span>
                      <span><strong>Bảo tồn biệt thự:</strong> Tháo dỡ tay nghề cao, không khoan cắt tường gạch cổ, bọc lót cầu thang gỗ.</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">💵</span>
                      <span><strong>Thanh toán liền tay:</strong> 100% tiền mặt hoặc chuyển khoản ngay tại mặt bằng trước khi dọn đồ.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN BÀN GHẾ GỖ */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý bàn ghế gỗ nhà hàng tại Quận 3 giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên chuyên thu mua bàn ghế gỗ thịt tự nhiên, nội thất nhà hàng biệt thự cổ tại Quận 3
                  </figcaption>
                </figure>

                {/* H2: Thách thức đặc thù khi thanh lý nhà hàng tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Thách Thức Đặc Thù Khi Thanh Lý Nhà Hàng Tại Quận 3
                </h2>
                <p>
                  Khu vực Quận 3 có mạng lưới giao thông và kiến trúc nhà ở đặc biệt, đòi hỏi đơn vị thu mua phải có quy trình vận hành bài bản:
                </p>

                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Nhiều trục đường một chiều huyết mạch:', desc: 'Các tuyến đường như Võ Văn Tần, Nguyễn Đình Chiểu, Bà Huyện Thanh Quan là đường một chiều với mật độ phương tiện đông đúc. Xe tải bốc dỡ nếu không điều phối khéo léo sẽ dễ gây ùn ứ hoặc bị xử phạt.' },
                    { title: 'Tài sản nội thất gỗ thịt cực kỳ nặng và giá trị:', desc: 'Nhà hàng cơm niêu, món thuần Việt Quận 3 sử dụng rất nhiều bàn ghế gỗ gõ đỏ, gỗ sồi, phản me tây nguyên khối. Việc di chuyển qua các hành lang biệt thự hẹp cần lực lượng khuân vác khỏe mạnh, dùng dây đai chuyên dụng để không trầy cạnh gỗ.' },
                    { title: 'Yêu cầu tháo dỡ không phá vỡ kết cấu kiến trúc:', desc: 'Nhiều mặt bằng là biệt thự Pháp cổ được chủ nhà bảo tồn nghiêm ngặt. Việc tháo điều hòa âm trần, cắt bỏ đường ống hút khói tum inox hay bóc dỡ vách gỗ đòi hỏi tay nghề chuẩn xác, không làm hư hại trần thạch cao và lớp tường cổ.' },
                    { title: 'Quy định cấm dừng đỗ trong các con hẻm biệt thự:', desc: 'Nhiều nhà hàng nằm trong hẻm rộng khu Ngô Thời Nhiệm, Tú Xương yêu cầu không được đỗ xe tải lâu cản trở lối đi của các hộ cư dân xung quanh.' }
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
                  Đồ Cũ Trung Kiên có sẵn đội ngũ kỹ thuật lành nghề cùng phương án trung chuyển hàng hóa thông minh, đảm bảo giải phóng toàn bộ không gian nhà hàng nhanh chóng mà vẫn bảo tồn nguyên vẹn kiến trúc mặt bằng cho quý khách.
                </p>

                {/* H2: Danh mục tài sản nhà hàng được Trung Kiên thu mua giá cao tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Danh Mục Tài Sản Nhà Hàng Được Trung Kiên Thu Mua Giá Cao Tại Quận 3
                </h2>

                {/* H3: Bàn ghế gỗ tự nhiên, phản me tây, tủ chè vách ngăn */}
                <h3 className="!text-xl font-bold text-gray-900">1. Bàn Ghế Gỗ Thịt Tự Nhiên & Nội Thất Gỗ Cao Cấp</h3>
                <p>
                  Chúng tôi có bề dày kinh nghiệm định giá đồ gỗ xưa và nội thất gỗ tự nhiên cao cấp, cam kết trả giá xứng đáng với tuổi thọ và chất gỗ:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bộ bàn ăn gỗ gõ đỏ, gỗ hương, xoan đào từ 4 đến 10 ghế bọc đệm hoặc để mộc.',
                    'Bàn gỗ me tây nguyên tấm rustic bản rộng chân sắt cho phong cách hoài cổ.',
                    'Bàn ghế gỗ sồi tần bì (Ash/Oak) phong cách bistro mộc mạc, hiện đại.',
                    'Quầy thu ngân gỗ thịt chạm khắc tinh xảo, tủ rượu gỗ trưng bày phòng VIP.',
                    'Vách ngăn CNC gỗ, bình phong chia phòng ăn, sập gụ và trường kỷ cổ điển.',
                    'Hệ thống quạt trần cánh gỗ tân cổ điển, đèn chùm thả trần bằng đồng và pha lê.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 2: NỘI THẤT BÀN GHẾ GỖ */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-8.jpg"
                      alt="Thu mua nội thất bàn ghế gỗ thịt nhà hàng Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên thu mua bàn ghế gỗ thịt, quầy bar gỗ và nội thất phong cách cổ điển tại Quận 3
                  </figcaption>
                </figure>

                {/* H3: Lò nướng cơm niêu, bếp Á hầm xào, tủ nấu cơm công nghiệp */}
                <h3 className="!text-xl font-bold text-gray-900">2. Lò Nướng Cơm Niêu, Bếp Á Kiềng Bánh Ú & Tủ Nấu Cơm</h3>
                <p>
                  Phục vụ các món ăn truyền thống đòi hỏi hệ thống bếp chuyên dụng có công suất nấu nướng cực lớn. Trung Kiên tiếp nhận thu mua:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Lò nướng cơm niêu xoay tròn 1 - 2 tầng gas hoặc điện công nghiệp chuyên nghiệp.',
                    'Bếp Á đôi, bếp Á ba kiềng bánh ú gang đúc có quạt thổi gió mạnh và vòi cấp nước lạnh.',
                    'Bếp hầm đôi, bếp hầm đơn công nghiệp chuyên ninh nước dùng lẩu và nước dùng phở.',
                    'Tủ nấu cơm công nghiệp hẹn giờ 10, 12, 24 khay inox 304 giữ nhiệt cực tốt.',
                    'Nồi điện nấu phở, nồi hầm xương dung tích 80L - 150L có sọt xương inox.',
                    'Chảo xào gang cỡ lớn, rế niêu đan mây và hàng nghìn niêu đất nung men truyền thống.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Nếu quán của quý khách có mô hình kết hợp phục vụ các món lẩu hay đồ uống, hãy xem thêm dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> và <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link> để gom trọn gói một lần.
                </p>

                {/* ẢNH 3: BẾP CƠM NIÊU VÀ BẾP Á */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-9.jpg"
                      alt="Thu mua bếp Á công nghiệp, lò nướng cơm niêu nhà hàng Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua bếp Á công nghiệp kiềng bánh ú, bếp hầm xương và lò nướng cơm niêu tại Quận 3
                  </figcaption>
                </figure>

                {/* H3: Máy lạnh âm trần, quạt thông gió, tủ đông bảo quản */}
                <h3 className="!text-xl font-bold text-gray-900">3. Máy Lạnh Âm Trần Cassette & Hệ Thống Bảo Quản Lạnh</h3>
                <p>
                  Không gian biệt thự nhà hàng thường lắp đặt hệ thống máy lạnh giấu trần hoặc cassette sang trọng. Đội thợ cơ điện của chúng tôi nhận thanh lý:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Máy lạnh âm trần cassette 4 hướng thổi Daikin, Panasonic, Mitsubishi 2.5HP - 5.5HP.',
                    'Điều hòa tủ đứng công suất lớn đặt góc phòng tiệc sang trọng.',
                    'Tủ đông đứng 4 cánh, tủ mát 4 cánh inox Berjaya, Sanaky, Alaska làm lạnh sâu.',
                    'Bàn mát salad inox, bàn lạnh sơ chế thực phẩm 2 cánh, 3 cánh thớt phẳng.',
                    'Tủ bảo quản rau củ mát mặt kính lùa, tủ mát trưng bày nước ngọt cánh kính.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Để biết thêm định giá chi tiết các thiết bị làm lạnh bảo quản nguyên liệu, mời quý khách tham khảo chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> của Trung Kiên.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG TỦ MÁT */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-10.jpg"
                      alt="Thu mua tủ đông 4 cánh inox, tủ mát bảo quản nhà hàng Quận 3"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông, tủ mát 4 cánh công nghiệp Berjaya và bàn lạnh salad inox tại Quận 3
                  </figcaption>
                </figure>

                {/* H3: Thiết bị inox bếp & dụng cụ bàn ăn gốm sứ Bát Tràng */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thiết Bị Inox Nhà Bếp & Chén Bát Gốm Sứ Truyền Thống</h3>
                <p>
                  Trung Kiên dọn sạch trọn gói mọi dụng cụ phục vụ từ lớn đến nhỏ:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Hệ thống tum hút khói inox 304 kèm quạt hút ly tâm chống ồn trên mái.',
                    'Bàn sơ chế thực phẩm inox 2 tầng, kệ đục lỗ để ráo chén đĩa 4 tầng.',
                    'Chậu rửa bát công nghiệp đôi, bồn rửa tay inox có bàn phụ sơ chế.',
                    'Bát đĩa gốm sứ men dong Bát Tràng, chén sứ hoa văn xưa, thố đất đựng canh.',
                    'Bình trà gốm, ly cốc thủy tinh, muỗng đũa gỗ buông, khay bê đồ gỗ tự nhiên.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Xem ngay dịch vụ <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> để nhận báo giá chi tiết theo chất liệu inox 304/201. Nếu quán của bạn có kết hợp quầy pha chế sinh tố, trà bánh, có thể xem thêm mục <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link>.
                </p>

                {/* H2: Bảng giá tham khảo thanh lý thiết bị nhà hàng tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Bảng Giá Thu Mua Thiết Bị Nhà Hàng Gỗ & Bếp Á Cơm Niêu Tại Quận 3
                </h2>
                <p>
                  Mức giá dưới đây là khung giá tham khảo. Giá thanh lý thực tế phụ thuộc trực tiếp vào chất gỗ, độ nguyên vẹn và thương hiệu máy móc:
                </p>

                {/* BẢNG GIÁ PRICE TABLE */}
                <div className="not-prose my-6">
                  <PriceTable
                    title="Bảng Giá Thu Mua Thiết Bị Nhà Hàng Cơm Niêu Biệt Thự Tại Quận 3"
                    items={priceItems}
                  />
                </div>

                {/* H2: Quy trình 5 bước thu mua chuyên nghiệp tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình 5 Bước Thu Mua Nhà Hàng Biệt Thự Chuẩn Mực Tại Quận 3
                </h2>

                <div className="not-prose space-y-4 my-6">
                  {[
                    { step: 'Bước 1', title: 'Tiếp nhận thông tin & Khảo sát tận nơi trong 30 phút', desc: 'Nhận ảnh chụp/video đồ đạc qua Zalo 0398.771.444. Chuyên viên Trung Kiên sẽ đến tận nhà hàng biệt thự trên các tuyến đường Quận 3 để thẩm định chất gỗ và kiểm tra máy móc.' },
                    { step: 'Bước 2', title: 'Lập danh mục kiểm kê & Báo giá trọn gói cao nhất', desc: 'Báo giá minh bạch, bao quát từ bàn ghế gỗ thịt, lò cơm niêu, bếp Á đến máy lạnh âm trần, không ép giá nhỏ nhặt.' },
                    { step: 'Bước 3', title: 'Ký hợp đồng mua bán tài sản & Đặt cọc tiền mặt', desc: 'Thỏa thuận tiến độ bàn giao mặt bằng cụ thể, ký kết hợp đồng rõ ràng và đặt cọc để khách hàng hoàn toàn yên tâm.' },
                    { step: 'Bước 4', title: 'Tháo dỡ kỹ thuật nhẹ nhàng & Bốc xếp an toàn', desc: 'Đội ngũ thợ giàu kinh nghiệm dùng đệm bọc góc gỗ, tháo điều hòa thu gas an toàn, không làm bong tróc trần tường biệt thự.' },
                    { step: 'Bước 5', title: 'Thanh toán 100% tiền mặt & Bàn giao mặt bằng sạch sẽ', desc: 'Tất toán toàn bộ chi phí mua bán, thu gom quét dọn vệ sinh tinh tươm trước khi rời đi để chủ quán bàn giao mặt bằng cho chủ nhà.' }
                  ].map((st, i) => (
                    <div key={i} className="flex gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50/70 items-start">
                      <span className="w-16 h-8 rounded-lg bg-brand-600 text-white font-bold flex items-center justify-center shrink-0 text-sm shadow-sm">
                        {st.step}
                      </span>
                      <div>
                        <strong className="text-gray-900 text-base block mb-1">{st.title}</strong>
                        <p className="text-gray-700 text-sm m-0 leading-relaxed">{st.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* ẢNH 5: DỊCH VỤ THU MUA NHÀ HÀNG */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-11.jpg"
                      alt="Dịch vụ thanh lý nhà hàng trọn gói giá cao tại Quận 3 - Đồ Cũ Trung Kiên"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý nhà hàng trọn gói tại Quận 3 nhanh gọn, trả lại mặt bằng tinh tươm
                  </figcaption>
                </figure>

                {/* H2: Lợi ích khi lựa chọn Đồ Cũ Trung Kiên tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Lợi Ích Khi Chọn Đồ Cũ Trung Kiên Thu Mua Nhà Hàng Tại Quận 3
                </h2>
                
                <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                  {[
                    { title: 'Chuyên gia định giá gỗ thịt chuẩn xác', desc: 'Thẩm định chuẩn giá trị gỗ sồi, gỗ gõ đỏ, me tây, cam kết trả giá cao hơn 15 - 25% so với thợ thu mua phế liệu dạo.' },
                    { title: 'Bảo vệ tối đa hiện trạng biệt thự', desc: 'Đội thợ thi công nề nếp, che chắn thảm sàn kỹ lưỡng, tuyệt đối không làm trầy xước cầu thang hay nứt vỡ gạch bông xưa.' },
                    { title: 'Thông thạo tuyến đường nội đô Quận 3', desc: 'Chủ động điều phối xe tải vào các khung giờ vàng tránh kẹt xe trên các trục đường một chiều Võ Văn Tần, Nguyễn Đình Chiểu.' },
                    { title: 'Giải tỏa áp lực trả mặt bằng gấp', desc: 'Huy động từ 10 - 20 nhân sự thu gom, đóng gói và vận chuyển sạch sẽ chỉ trong 24 giờ kể từ khi chốt hợp đồng.' }
                  ].map((adv, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-gray-200 bg-white hover:border-brand-500 shadow-sm transition-colors">
                      <h4 className="text-base font-bold text-gray-900 m-0 mb-1.5 flex items-center gap-2">
                        <CheckBadge />
                        {adv.title}
                      </h4>
                      <p className="text-sm text-gray-700 m-0 leading-relaxed">{adv.desc}</p>
                    </div>
                  ))}
                </div>

                {/* H2: Tuyến đường phục vụ thanh lý nhà hàng tại Quận 3 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Tuyến Đường Phục Vụ Thanh Lý Nhà Hàng Tận Nơi Tại Quận 3
                </h2>
                <p>
                  Đồ Cũ Trung Kiên nhận thu mua và khảo sát tận nơi trên toàn bộ các phường thuộc Quận 3, đặc biệt là các cung đường ẩm thực nổi tiếng:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Khu biệt thự ẩm thực: Đường Tú Xương, Bà Huyện Thanh Quan, Trương Định, Ngô Thời Nhiệm.',
                    'Trục đường thương mại sầm uất: Đường Võ Văn Tần, Nguyễn Đình Chiểu, Điện Biên Phủ.',
                    'Khu vực trung tâm: Nam Kỳ Khởi Nghĩa, Pasteur, Lê Quý Đôn, Trần Quốc Thảo.',
                    'Khu vực ga Sài Gòn & kênh Nhiêu Lộc: Đường Cách Mạng Tháng 8, Nguyễn Thông, Hoàng Sa, Rạch Bùng Binh.'
                  ].map((loc, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm">
                      <span className="text-red-500 font-bold">📍</span>
                      <span className="text-gray-800 font-medium">{loc}</span>
                    </li>
                  ))}
                </ul>

                <DistrictLinks type="nha-hang" current="3" />

                {/* H2: Câu hỏi thường gặp (FAQ) */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Giải Đáp Thắc Mắc Khi Thanh Lý Nhà Hàng Tại Quận 3
                </h2>
                
                <div className="not-prose my-6">
                  <FAQAccordion faqs={faqs} />
                </div>

                {/* LỜI KẾT & KÊU GỌI HÀNH ĐỘNG */}
                <div className="not-prose p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-2xl shadow-lg mt-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold !text-white mb-2">
                      Cần Thanh Lý Nhà Hàng Giá Cao Tại Quận 3?
                    </h3>
                    <p className="!text-white/90 text-sm md:text-base m-0 max-w-xl">
                      Hãy gọi ngay cho Đồ Cũ Trung Kiên! Chúng tôi có mặt khảo sát chỉ sau 30 phút, cam kết định giá cao nhất cho nội thất gỗ và thiết bị bếp của bạn.
                    </p>
                  </div>
                  <div className="shrink-0 flex flex-col sm:flex-row gap-3">
                    <a
                      href={`tel:${hotlineClean}`}
                      className="px-6 py-3.5 bg-white text-brand-700 font-bold rounded-xl shadow-md hover:bg-gray-100 transition-all text-center text-sm md:text-base"
                    >
                      Gọi Ngay: {hotline}
                    </a>
                    <a
                      href={`https://zalo.me/${hotlineClean}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-blue-500 text-white font-bold rounded-xl shadow-md hover:bg-blue-600 transition-all text-center text-sm md:text-base"
                    >
                      Nhắn Zalo Báo Giá
                    </a>
                  </div>
                </div>

              </div>
            </article>

            {/* --- CỘT PHẢI: SIDEBAR DỊCH VỤ LIÊN QUAN --- */}
            <aside className="lg:col-span-1 w-full">
              <Sidebar />
            </aside>

          </div>
        </section>
      </main>
    </div>
  );
}
