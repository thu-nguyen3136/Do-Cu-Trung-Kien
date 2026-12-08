import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5';
const pageTitle = 'Thanh Lý Nhà Hàng Tại Quận 5 – Thu Mua Lò Quay Vịt, Dimsum, Bàn Mâm Xoay Giá Cao';
const pageDescription = 'Chuyên thu mua thanh lý nhà hàng tại Quận 5 (khu Chợ Lớn, An Đông). Định giá cao bàn tiệc mâm xoay, lò quay vịt Bắc Kinh, bếp chảo gang quạt thổi, bể hải sản, tủ hấp dimsum trọn gói.';
const pageImage = '/nha-hang/thanh-ly-nha-hang-tron-goi-12.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#service",
      "name": "Dịch vụ thanh lý nhà hàng tại Quận 5",
      "serviceType": "Thu mua thanh lý nhà hàng ẩm thực Hoa Chợ Lớn trọn gói",
      "description": "Dịch vụ thu mua bàn tiệc tròn mâm xoay, lò quay vịt than inox, tủ hấp dimsum, bếp xào chảo chảo gang quạt thổi, bể cá hải sản tại Quận 5, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 5, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Chợ Lớn, Quận 5, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực An Đông, Nguyễn Tri Phương, Quận 5, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Châu Văn Liêm, Hải Thượng Lãn Ông, Quận 5, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu vực Thuận Kiều, Hồng Bàng, Quận 5, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5",
      "name": "Thanh Lý Nhà Hàng Tại Quận 5 – Thu Mua Lò Quay Vịt, Dimsum, Bàn Mâm Xoay Giá Cao",
      "description": "Chuyên thu mua thanh lý nhà hàng tại Quận 5 (khu Chợ Lớn, An Đông). Định giá cao bàn tiệc mâm xoay, lò quay vịt Bắc Kinh, bếp chảo gang quạt thổi, bể hải sản, tủ hấp dimsum trọn gói.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#breadcrumb",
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
          "name": "Thanh lý nhà hàng tại Quận 5",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-5#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Bàn tiệc tròn lớn có mâm kính xoay 360 độ và ghế banquet được thu mua giá bao nhiêu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Trung Kiên thu mua trọn bộ bàn tròn gỗ tự nhiên đường kính 1.6m - 2.0m kèm mâm xoay kính cường lực và bộ 10 - 12 ghế banquet bọc nỉ/da với mức giá từ 2.800.000 đến 14.500.000 đ/bộ tùy theo chất liệu và độ mới."
          }
        },
        {
          "@type": "Question",
          "name": "Lò quay vịt Bắc Kinh inox 2 lớp và tủ hấp bánh bao dimsum có được thu mua tận nơi không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Chúng tôi thu mua tận nơi các loại lò quay vịt phi 80 - 100cm (chạy than hoặc gas), tủ hấp dimsum 3 - 4 buồng inox và hàng trăm xửng tre hấp dimsum với mức giá cạnh tranh."
          }
        },
        {
          "@type": "Question",
          "name": "Dàn hồ kính nuôi hải sản tươi sống nhiều tầng có được tháo dỡ trọn gói không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi có đội ngũ kỹ thuật chuyên tháo dỡ dàn hồ kính nuôi hải sản giật cấp, máy làm lạnh nước (chiller), máy bơm sục khí oxy 24/7 an toàn, tuyệt đối không làm nứt vỡ kính hay tràn nước bẩn ra sàn nhà."
          }
        },
        {
          "@type": "Question",
          "name": "Khu vực buôn bán sầm uất tại Chợ Lớn xe tải bốc hàng vào thời gian nào thuận tiện nhất?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Tại Quận 5, chúng tôi thường điều phối xe tải bốc xếp vào khung giờ trưa vắng (13h - 15h) hoặc buổi tối sau 19h để không gây ách tắc giao thông và không làm ảnh hưởng đến hoạt động buôn bán của các hộ tiểu thương lân cận."
          }
        },
        {
          "@type": "Question",
          "name": "Bếp xào chảo chảo gang quạt thổi ngọn lửa lớn có thợ tháo dỡ gas an toàn không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đội thợ của Trung Kiên có chứng chỉ kỹ thuật cơ điện, chuyên tháo dỡ ngắt van gas công nghiệp, tháo đường ống nước cấp làm mát bếp xào chảo gang an toàn tuyệt đối trước khi bốc dỡ."
          }
        },
        {
          "@type": "Question",
          "name": "Quy trình thanh toán và giải phóng mặt bằng nhà hàng tại Quận 5 mất bao lâu?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi thanh toán 100% tiền mặt hoặc chuyển khoản ngay tại chỗ. Với nhà hàng diện tích từ 200 - 500m2, đội thợ Trung Kiên hoàn thành việc thu gom dọn dẹp sạch sẽ chỉ trong 24 giờ."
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

export default function ThanhLyNhaHangTaiQuan5Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Bàn tiệc tròn lớn có mâm kính xoay 360 độ và ghế banquet được thu mua giá bao nhiêu?',
      answer: 'Trung Kiên thu mua trọn bộ bàn tròn gỗ tự nhiên đường kính 1.6m - 2.0m kèm mâm xoay kính cường lực và bộ 10 - 12 ghế banquet bọc nỉ/da với mức giá từ 2.800.000 đến 14.500.000 đ/bộ tùy theo chất liệu và độ mới.'
    },
    {
      question: '2. Lò quay vịt Bắc Kinh inox 2 lớp và tủ hấp bánh bao dimsum có được thu mua tận nơi không?',
      answer: 'Có. Chúng tôi thu mua tận nơi các loại lò quay vịt phi 80 - 100cm (chạy than hoặc gas), tủ hấp dimsum 3 - 4 buồng inox và hàng trăm xửng tre hấp dimsum với mức giá cạnh tranh.'
    },
    {
      question: '3. Dàn hồ kính nuôi hải sản tươi sống nhiều tầng có được tháo dỡ trọn gói không?',
      answer: 'Chúng tôi có đội ngũ kỹ thuật chuyên tháo dỡ dàn hồ kính nuôi hải sản giật cấp, máy làm lạnh nước (chiller), máy bơm sục khí oxy 24/7 an toàn, tuyệt đối không làm nứt vỡ kính hay tràn nước bẩn ra sàn nhà.'
    },
    {
      question: '4. Khu vực buôn bán sầm uất tại Chợ Lớn xe tải bốc hàng vào thời gian nào thuận tiện nhất?',
      answer: 'Tại Quận 5, chúng tôi thường điều phối xe tải bốc xếp vào khung giờ trưa vắng (13h - 15h) hoặc buổi tối sau 19h để không gây ách tắc giao thông và không làm ảnh hưởng đến hoạt động buôn bán của các hộ tiểu thương lân cận.'
    },
    {
      question: '5. Bếp xào chảo chảo gang quạt thổi ngọn lửa lớn có thợ tháo dỡ gas an toàn không?',
      answer: 'Đội thợ của Trung Kiên có chứng chỉ kỹ thuật cơ điện, chuyên tháo dỡ ngắt van gas công nghiệp, tháo đường ống nước cấp làm mát bếp xào chảo gang an toàn tuyệt đối trước khi bốc dỡ.'
    },
    {
      question: '6. Quy trình thanh toán và giải phóng mặt bằng nhà hàng tại Quận 5 mất bao lâu?',
      answer: 'Chúng tôi thanh toán 100% tiền mặt hoặc chuyển khoản ngay tại chỗ. Với nhà hàng diện tích từ 200 - 500m2, đội thợ Trung Kiên hoàn thành việc thu gom dọn dẹp sạch sẽ chỉ trong 24 giờ.'
    }
  ];

  const priceItems = [
    { name: 'Bộ bàn tiệc tròn 1.6m - 2m mâm kính xoay 360 độ kèm 10 - 12 ghế banquet', unit: 'Bộ', priceRange: '2.800.000 - 14.500.000 đ', note: 'Mâm kính cường lực dày dặn, vòng bi xoay trơn tru, nệm ghế banquet còn êm' },
    { name: 'Lò quay vịt, quay heo sữa Bắc Kinh inox 2 lớp bảo ôn cách nhiệt (chạy than/gas)', unit: 'Chiếc', priceRange: '3.500.000 - 15.000.000 đ', note: 'Phi 80cm - 100cm, có đồng hồ đo nhiệt độ, kèm móc treo inox sáng bóng' },
    { name: 'Bếp xào chảo gang quạt thổi công suất cực lớn (Bếp Wok xào ngọn lửa khè lớn)', unit: 'Chiếc', priceRange: '5.500.000 - 22.000.000 đ', note: 'Quạt thổi gió êm, kiềng gang đúc siêu bền, có rãnh thoát nước làm mát mặt bếp' },
    { name: 'Tủ hấp Dimsum, tủ hấp há cảo bánh bao bằng hơi nước 2 buồng - 4 buồng inox', unit: 'Chiếc', priceRange: '6.000.000 - 26.000.000 đ', note: 'Thanh nhiệt cấp hơi đều, van phao cấp nước tự động, gioăng tủ kín hơi' },
    { name: 'Dàn hồ kính nuôi hải sản tươi sống nhiều tầng giật cấp kèm máy làm lạnh chiller', unit: 'Dàn/Hệ', priceRange: '10.000.000 - 45.000.000 đ', note: 'Kính dán keo chắc chắn, máy nén làm lạnh nước biển chạy êm, bơm oxy đầy đủ' },
    { name: 'Tủ đông đứng 4 cánh, tủ mát bàn thớt sơ chế thực phẩm inox (Berjaya, Turbo Air)', unit: 'Chiếc', priceRange: '6.500.000 - 24.000.000 đ', note: 'Dàn đồng nguyên bản, lốc máy làm lạnh nhanh, mặt bàn thớt phẳng dày' },
    { name: 'Hệ thống tum hút mùi inox 304 chụp trên bếp xào & quạt hút ly tâm công suất lớn', unit: 'Hệ thống', priceRange: '4.500.000 - 28.000.000 đ', note: 'Tháo dỡ kỹ thuật an toàn trọn gói, bao gom phin lọc mỡ inox sạch sẽ' },
    { name: 'Máy thái thịt đông lạnh, máy xay thịt công nghiệp làm nhân sủi cảo dimsum', unit: 'Máy', priceRange: '3.000.000 - 14.000.000 đ', note: 'Lưỡi dao thép tôi sắc bén, motor dây đồng 100% vận hành mạnh mẽ' },
    { name: 'Lô xửng tre hấp dimsum, thố tiềm vi cá, bát đĩa gốm sứ men lam Chợ Lớn', unit: 'Lô/Trọn gói', priceRange: '2.500.000 - 20.000.000 đ', note: 'Kiểm đếm theo số lượng thực tế, nguyên vẹn không nứt mẻ' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý nhà hàng tại quận 5, thanh lý nhà hàng quận 5, thu mua nhà hàng quận 5, thu mua đồ nhà hàng quận 5, thanh lý đồ nhà hàng quận 5, thanh lý nhà hàng chợ lớn, thanh lý nhà hàng an đông, thu mua lò quay vịt bắc kinh cũ, thu mua bếp xào chảo gang quạt thổi, thu mua tủ hấp dimsum cũ, thanh lý bàn ghế mâm xoay quận 5, thu mua hồ hải sản cũ quận 5, thanh lý đồ nhà hàng tphcm, dịch vụ thanh lý nhà hàng quận 5 trọn gói"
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
            <span className="text-gray-900 font-medium">Thanh lý nhà hàng tại Quận 5</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Nhà Hàng Tại Quận 5 – Thu Mua Lò Quay Vịt, Tủ Hấp Dimsum, Bàn Tiệc Mâm Xoay Trọn Gói Giá Cao
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Quận 5 được mệnh danh là “thủ phủ ẩm thực Trung Hoa” nức tiếng của Sài Gòn – Chợ Lớn. Dọc theo những trục đường sầm uất như Châu Văn Liêm, Hải Thượng Lãn Ông, An Dương Vương, Trần Hưng Đạo, Nguyễn Tri Phương và Hồng Bàng là nơi tập trung dày đặc các <strong>nhà hàng Dimsum Quảng Đông, nhà hàng tiệc cưới ẩm thực Hoa truyền thống, quán vịt quay heo quay Bắc Kinh, lẩu cá Thuận Kiều và các nhà hàng hải sản tươi sống quy mô lớn</strong>.
                </p>

                <p>
                  Tài sản trong các nhà hàng tại Quận 5 mang đậm dấu ấn riêng biệt: từ dàn bàn tiệc tròn mâm kính xoay cỡ lớn, lò quay vịt cách nhiệt 2 lớp, bếp xào chảo chảo gang quạt thổi công suất cao cho đến dàn bể kính hải sản và hàng nghìn xửng hấp dimsum. Khi cần chuyển nhượng mặt bằng hoặc nâng cấp trang thiết bị, các chủ nhà hàng luôn tìm kiếm một đối tác thu mua am hiểu tường tận thiết bị ẩm thực Hoa. <strong>Đồ Cũ Trung Kiên</strong> – đơn vị uy tín hàng đầu trong lĩnh vực <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link> và <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> – cam kết mang đến dịch vụ <strong>thu mua thanh lý nhà hàng tại Quận 5 giá cao nhất, tháo dỡ nhanh gọn và uy tín tuyệt đối</strong>.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Cần thanh lý nhà hàng tiệc cưới, ẩm thực Trung Hoa tại Quận 5? Liên hệ ngay:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">📞</span>
                      <span><strong>Hotline khảo sát trực tiếp:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">💬</span>
                      <span><strong>Zalo định giá ngay:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">🐉</span>
                      <span><strong>Chuyên biệt ẩm thực Chợ Lớn:</strong> Định giá cao lò quay vịt, tủ hấp dimsum, bếp chảo gang, hồ cá hải sản.</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">⏱️</span>
                      <span><strong>Linh hoạt giờ giấc:</strong> Bốc xếp buổi trưa hoặc tối muộn tránh kẹt xe và không phiền tiểu thương lân cận.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN THIẾT BỊ NHÀ HÀNG */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Dịch vụ thu mua thanh lý nhà hàng tại Quận 5 giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên chuyên thu mua thanh lý trọn gói nhà hàng ẩm thực Trung Hoa và tiệc cưới tại Quận 5
                  </figcaption>
                </figure>

                {/* H2: Nét đặc thù khi thanh lý nhà hàng tại khu vực Chợ Lớn Quận 5 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nét Đặc Thù Khi Thanh Lý Nhà Hàng Tại Khu Vực Chợ Lớn Quận 5
                </h2>
                <p>
                  Khu vực Chợ Lớn và An Đông có mật độ dân cư và hoạt động kinh doanh buôn bán tấp nập bậc nhất thành phố, đặt ra nhiều yêu cầu khắt khe trong quá trình giải phóng mặt bằng:
                </p>

                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Thiết bị bếp đặc chủng công suất cực lớn:', desc: 'Bếp xào kiểu Hoa sử dụng chảo gang gắn quạt thổi áp suất gió lớn tạo nhiệt độ cực cao, hệ thống ống cấp nước làm mát mặt bếp và ống gas lớn. Thao tác tháo dỡ đòi hỏi thợ lành nghề ngắt gas an toàn chống cháy nổ.' },
                    { title: 'Bàn ghế mâm xoay kích thước lớn, cồng kềnh:', desc: 'Bàn tiệc tròn 10 - 12 chỗ có đường kính từ 1.6m đến 2m kèm mâm xoay kính cường lực rất nặng. Việc tháo kính, bọc đệm chống trầy xước và di chuyển qua các cầu thang nhà hàng tầng lầu đòi hỏi kinh nghiệm thực tế.' },
                    { title: 'Hệ thống hồ kính nuôi hải sản tươi sống phức tạp:', desc: 'Các nhà hàng hải sản Quận 5 sở hữu dàn hồ kính giật cấp kết nối máy nén lạnh chiller và sục khí. Tháo dỡ cần xả nước đúng kỹ thuật, vệ sinh sàn nhà khô ráo và không làm nứt kính.' },
                    { title: 'Tuyến đường kinh doanh buôn bán cả ngày:', desc: 'Đường phố Quận 5 rất đông đúc. Đơn vị thu mua phải chủ động điều tiết xe tải vào thời điểm thích hợp (giờ trưa hoặc ban đêm) để không cản trở lối đi của các sạp hàng và nhà dân xung quanh.' }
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
                  Với hơn một thập kỷ kinh nghiệm tại khu vực Chợ Lớn, Đồ Cũ Trung Kiên có đầy đủ phương tiện và nhân lực để hoàn thành việc tháo dỡ nhà hàng nhanh gọn, đảm bảo an toàn tuyệt đối.
                </p>

                {/* H2: Các nhóm tài sản nhà hàng ẩm thực Hoa được Trung Kiên thu mua giá cao tại Quận 5 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Các Nhóm Tài Sản Nhà Hàng Ẩm Thực Hoa Được Thu Mua Giá Cao Tại Quận 5
                </h2>

                {/* H3: Bàn tiệc tròn mâm xoay, ghế banquet nhà hàng */}
                <h3 className="!text-xl font-bold text-gray-900">1. Bàn Tiệc Tròn Mâm Xoay & Ghế Banquet Nhà Hàng</h3>
                <p>
                  Khu vực phòng ăn nhà hàng Hoa thường được bài trí theo phong cách tiệc bàn tròn ấm cúng. Chúng tôi thu mua số lượng lớn:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bộ bàn ăn tròn gỗ tự nhiên (xoan đào, gõ đỏ) đường kính 1.6m - 1.8m - 2.0m.',
                    'Mâm xoay kính cường lực 10mm - 12mm chịu lực, vòng bi xoay trơn tru 360 độ.',
                    'Ghế banquet tiệc cưới bọc vải nỉ, bọc da Simili cao cấp khung sắt sơn tĩnh điện.',
                    'Bàn ghế phòng VIP nhà hàng bọc da bò sang trọng, tủ rượu gỗ gụ trưng bày.',
                    'Vách ngăn trang trí hoa văn chữ Thọ, tranh phong thủy dát vàng, đèn lồng trang trí.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 2: NỘI THẤT BÀN GHẾ TIỆC */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-13.jpg"
                      alt="Thu mua thanh lý bàn tiệc tròn mâm xoay nhà hàng Quận 5"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên thu mua bàn tiệc tròn mâm kính xoay, ghế banquet nhà hàng tiệc cưới tại Quận 5
                  </figcaption>
                </figure>

                {/* H3: Lò quay vịt, bếp xào chảo gang quạt thổi, tủ hấp dimsum */}
                <h3 className="!text-xl font-bold text-gray-900">2. Lò Quay Vịt Bắc Kinh, Bếp Xào Chảo Gang & Tủ Hấp Dimsum</h3>
                <p>
                  Đây là nhóm thiết bị mang tính bản sắc của khu bếp ẩm thực Hoa tại Quận 5, luôn được Trung Kiên thu mua với mức giá cao hàng đầu:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Lò quay vịt, quay heo sữa inox 2 lớp bảo ôn cách nhiệt phi 80cm - 90cm - 100cm.',
                    'Bếp xào chảo chảo gang quạt thổi công suất cực lớn, ngọn lửa khè mạnh chuyên xào Wok Hei.',
                    'Tủ hấp dimsum, hấp há cảo bánh bao bằng hơi nước 2 buồng, 3 buồng, 4 buồng inox 304.',
                    'Bếp hầm xương đôi công nghiệp ninh nước dùng lẩu cá Thuận Kiều, nước súp vi cá.',
                    'Máy cán bột làm mì sợi tươi thủ công, máy nhồi bột bánh bao, máy thái thịt lát mỏng.',
                    'Hàng trăm xửng hấp tre dimsum tròn đủ kích cỡ phi 15cm - 20cm - 30cm.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Nếu mô hình kinh doanh của bạn là quán ăn gia đình hoặc quán nhậu bình dân, bạn có thể tham khảo thêm dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> và <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link> trọn gói.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP Á */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-14.jpg"
                      alt="Thu mua lò quay vịt, bếp xào chảo gang, tủ hấp dimsum nhà hàng Quận 5"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua bếp xào chảo gang quạt thổi, lò quay vịt Bắc Kinh và tủ hấp dimsum tại Quận 5
                  </figcaption>
                </figure>

                {/* H3: Dàn bể hải sản tươi sống, tủ đông tủ mát trữ thực phẩm */}
                <h3 className="!text-xl font-bold text-gray-900">3. Dàn Hồ Kính Hải Sản & Thiết Bị Điện Lạnh Công Nghiệp</h3>
                <p>
                  Các món hải sản sống như cua ghẹ, cá mú, tôm hùm đòi hỏi hệ sinh thái hồ nuôi chuẩn nhiệt độ. Trung Kiên thu mua trọn bộ:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Dàn bể kính nuôi hải sản 2 - 3 tầng giật cấp, khung đỡ inox hoặc chân sắt chịu lực.',
                    'Máy làm lạnh nước hồ cá (máy nén lạnh Chiller Hailea, Dophin 1HP - 3HP).',
                    'Máy bơm lọc nước hồ hải sản, hệ thống tạo bọt sục khí oxy công suất lớn.',
                    'Tủ đông đứng 4 cánh, 6 cánh inox trữ thịt cá Berjaya, Sanaky, Alaska làm lạnh sâu -18°C.',
                    'Bàn mát salad inox mặt thớt sơ chế đồ nguội, bàn mát cánh inox 1.5m - 1.8m.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Quý khách muốn tìm hiểu bảng giá thanh lý riêng các dòng tủ làm lạnh có thể truy cập chuyên trang <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> của Trung Kiên.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG TỦ MÁT */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-15.jpg"
                      alt="Thu mua tủ đông tủ mát, bàn lạnh inox nhà hàng Quận 5"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông tủ mát 4 cánh inox, bàn lạnh thớt sơ chế thực phẩm tại Quận 5
                  </figcaption>
                </figure>

                {/* H3: Thiết bị đồ inox sơ chế & chén đĩa sứ men lam Chợ Lớn */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thiết Bị Đồ Inox Sơ Chế & Chén Đĩa Gốm Sứ Chợ Lớn</h3>
                <p>
                  Khu vực dọn rửa và dụng cụ phục vụ bàn ăn được kiểm đếm và thu mua nhanh chóng:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Hệ thống tum hút khói inox dài 3m - 6m chụp trên giàn bếp xào chảo gang.',
                    'Bàn sơ chế inox 304, giá kệ thanh nan inox 4 tầng đựng dụng cụ nhà bếp.',
                    'Chậu rửa công nghiệp đôi ba hố kèm bẫy lọc mỡ inox ngầm.',
                    'Máy rửa bát đĩa công nghiệp nhà hàng cửa sập tiệt trùng bằng nước nóng.',
                    'Chén dĩa sứ hoa văn men lam, thố tiềm vi cá, chén nước chấm dimsum, ấm trà gốm sứ.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Tham khảo ngay dịch vụ <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> để được thanh toán giá cao theo chủng loại inox. Nếu cơ sở có phục vụ thêm các món chè Hoa hoặc trà sữa tráng miệng, hãy xem qua mục <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link>.
                </p>

                {/* H2: Bảng giá tham khảo thanh lý thiết bị nhà hàng tại Quận 5 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Bảng Giá Thu Mua Thiết Bị Nhà Hàng Ẩm Thực Hoa Tại Quận 5
                </h2>
                <p>
                  Bảng giá dưới đây mang tính chất tham khảo, giá thu mua thực tế sẽ được thỏa thuận minh bạch dựa trên chất lượng hoạt động của thiết bị:
                </p>

                {/* BẢNG GIÁ PRICE TABLE */}
                <div className="not-prose my-6">
                  <PriceTable
                    title="Bảng Giá Thu Mua Thiết Bị Nhà Hàng Ẩm Thực Hoa & Tiệc Cưới Tại Quận 5"
                    items={priceItems}
                  />
                </div>

                {/* H2: Quy trình 5 bước thu mua chuyên nghiệp tại Quận 5 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình 5 Bước Thu Mua Nhà Hàng Chuyên Nghiệp Tại Quận 5
                </h2>

                <div className="not-prose space-y-4 my-6">
                  {[
                    { step: 'Bước 1', title: 'Tiếp nhận thông tin & Có mặt khảo sát trong 30 phút', desc: 'Quý khách gửi hình ảnh/video qua Zalo 0398.771.444. Đội ngũ Trung Kiên sẽ đến tận nhà hàng tại Chợ Lớn hoặc An Đông để kiểm tra trực tiếp tình trạng máy móc.' },
                    { step: 'Bước 2', title: 'Lập danh sách & Định giá trọn gói cao nhất', desc: 'Kiểm kê minh bạch từng món tài sản từ bàn tiệc mâm xoay, lò quay vịt đến máy móc khu bếp với mức giá cạnh tranh nhất thị trường.' },
                    { step: 'Bước 3', title: 'Ký kết hợp đồng & Giải ngân tiền cọc', desc: 'Hai bên thống nhất thời gian thi công, ký hợp đồng mua bán tài sản rõ ràng và đặt cọc tiền mặt hoặc chuyển khoản.' },
                    { step: 'Bước 4', title: 'Tháo dỡ kỹ thuật & Vận chuyển đúng giờ', desc: 'Đội thợ chuyên nghiệp ngắt van gas bếp xào, xả nước hồ cá, tháo dỡ cẩn thận và bốc hàng lên xe tải vào khung giờ thông thoáng.' },
                    { step: 'Bước 5', title: 'Thanh toán 100% & Quét dọn sạch sẽ mặt bằng', desc: 'Thanh toán toàn bộ số tiền còn lại và tiến hành quét dọn vệ sinh mặt bằng sạch sẽ, giúp chủ nhà hàng bàn giao nhanh chóng.' }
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

                {/* ẢNH 5: QUY TRÌNH THU MUA */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-16.jpg"
                      alt="Quy trình thu mua thanh lý nhà hàng tại Quận 5 chuyên nghiệp - Đồ Cũ Trung Kiên"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Quy trình bốc dỡ tháo dỡ kỹ thuật cẩn thận, giải phóng mặt bằng nhanh gọn tại Quận 5
                  </figcaption>
                </figure>

                {/* H2: Vì sao chủ nhà hàng Quận 5 luôn tin cậy Đồ Cũ Trung Kiên? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Chủ Nhà Hàng Quận 5 Luôn Tin Tưởng Đồ Cũ Trung Kiên?
                </h2>
                
                <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                  {[
                    { title: 'Am hiểu tường tận thiết bị ẩm thực Hoa', desc: 'Định giá chính xác giá trị các dòng bếp xào khè quạt gió, tủ dimsum nhập khẩu và bàn tiệc tròn gỗ thịt, không ép giá bèo bọt.' },
                    { title: 'Tay nghề tháo dỡ an toàn tuyệt đối', desc: 'Xử lý triệt để các kết nối gas áp suất cao, điện 3 pha và xả dàn hồ cá chuyên nghiệp, tuyệt đối không gây sự cố cháy nổ hay nứt vỡ.' },
                    { title: 'Linh hoạt thời gian, tôn trọng cư dân xung quanh', desc: 'Bốc xếp nhanh gọn vào khung giờ vắng vẻ, không gây cản trở các sạp hàng và lối đi buôn bán của tiểu thương Chợ Lớn.' },
                    { title: 'Năng lực thanh toán lớn, dứt điểm 1 lần', desc: 'Sẵn sàng thu mua toàn bộ tài sản các nhà hàng lớn hàng trăm bàn tiệc, thanh toán đủ 100% tiền mặt hoặc chuyển khoản.' }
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

                {/* H2: Tuyến đường phục vụ thanh lý nhà hàng tại Quận 5 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Tuyến Đường Phục Vụ Thanh Lý Nhà Hàng Tận Nơi Tại Quận 5
                </h2>
                <p>
                  Đồ Cũ Trung Kiên tiếp nhận thu mua tận nơi trên toàn bộ các tuyến phố kinh doanh ăn uống tại Quận 5:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Khu trung tâm ẩm thực Chợ Lớn: Châu Văn Liêm, Triệu Quang Phục, Hải Thượng Lãn Ông, Phùng Hưng.',
                    'Trục đường sầm uất: Trần Hưng Đạo, Nguyễn Trãi, An Dương Vương, Hồng Bàng.',
                    'Khu vực chợ An Đông & lân cận: Nguyễn Tri Phương, Hùng Vương, Sư Vạn Hạnh Quận 5.',
                    'Khu vực Thuận Kiều: Thuận Kiều Plaza, Lương Nhữ Học, Lão Tử, Nguyễn Thị Nhỏ.'
                  ].map((loc, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm">
                      <span className="text-red-500 font-bold">📍</span>
                      <span className="text-gray-800 font-medium">{loc}</span>
                    </li>
                  ))}
                </ul>

                <DistrictLinks type="nha-hang" current="5" />

                {/* H2: Câu hỏi thường gặp (FAQ) */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Giải Đáp Thắc Mắc Khi Thanh Lý Nhà Hàng Tại Quận 5
                </h2>
                
                <div className="not-prose my-6">
                  <FAQAccordion faqs={faqs} />
                </div>

                {/* LỜI KẾT & KÊU GỌI HÀNH ĐỘNG */}
                <div className="not-prose p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-2xl shadow-lg mt-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold !text-white mb-2">
                      Cần Thanh Lý Nhà Hàng Giá Cao Tại Quận 5?
                    </h3>
                    <p className="!text-white/90 text-sm md:text-base m-0 max-w-xl">
                      Hãy gọi ngay cho Đồ Cũ Trung Kiên! Chúng tôi có mặt tận nơi sau 30 phút, cam kết báo giá cao nhất cho toàn bộ bàn ghế mâm xoay và thiết bị bếp ẩm thực Hoa của bạn.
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
