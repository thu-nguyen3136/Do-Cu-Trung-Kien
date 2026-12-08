import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2';
const pageTitle = 'Thanh Lý Nhà Hàng Tại Quận 2 – Thu Mua Bếp BBQ, Bàn Ghế Sân Vườn Villa Trọn Gói';
const pageDescription = 'Chuyên thu mua thanh lý nhà hàng tại Quận 2 (Thảo Điền, An Phú, Sala). Định giá cao bàn ghế ngoài trời, bếp BBQ, lò pizza, quầy bar craft beer, kho lạnh. Tháo dỡ chuyên nghiệp, an toàn.';
const pageImage = '/nha-hang/thu-mua-nha-hang-tron-goi.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#service",
      "name": "Dịch vụ thanh lý nhà hàng tại Quận 2",
      "serviceType": "Thu mua thanh lý nhà hàng sân vườn villa trọn gói",
      "description": "Dịch vụ thu mua bàn ghế ngoài trời, bếp nướng BBQ, lò nướng pizza, quầy craft beer, kho đông lạnh mini tại khu Thảo Điền, An Phú, Thủ Thiêm Quận 2.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 2, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu Thảo Điền, Quận 2, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu đô thị An Phú - An Khánh, Quận 2, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu đô thị Sala Thủ Thiêm, Quận 2, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu Thạnh Mỹ Lợi, Quận 2, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2",
      "name": "Thanh Lý Nhà Hàng Tại Quận 2 – Thu Mua Bếp BBQ, Bàn Ghế Sân Vườn Villa Trọn Gói",
      "description": "Chuyên thu mua thanh lý nhà hàng tại Quận 2 (Thảo Điền, An Phú, Sala). Định giá cao bàn ghế ngoài trời, bếp BBQ, lò pizza, quầy bar craft beer, kho lạnh. Tháo dỡ chuyên nghiệp, an toàn.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#breadcrumb",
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
          "name": "Thanh lý nhà hàng tại Quận 2",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-2#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có thu mua bàn ghế ngoài trời chịu nắng mưa tại biệt thự Thảo Điền không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Chúng tôi chuyên thu mua bàn ghế mây nhựa khung nhôm đúc, bàn ghế gỗ Teak sân vườn, sofa ngoài trời chống tia UV, ô dù lệch tâm nhập khẩu từ các nhà hàng sân vườn, quán cafe bistro tại Thảo Điền và An Phú với mức giá rất tốt."
          }
        },
        {
          "@type": "Question",
          "name": "Lò nướng pizza củi và lò nướng pizza điện đá xoay có được thu mua không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi nhận thu mua các loại lò nướng pizza Ý chuyên dụng như Moretti Forni, Cuppone, lò nướng củi dạng vòm đúc sẵn, lò nướng bánh đối lưu và máy trộn bột công nghiệp với quy trình định giá minh bạch."
          }
        },
        {
          "@type": "Question",
          "name": "Nhà hàng nằm trong hẻm biệt thự sâu tại Thảo Điền xe tải có vào bốc hàng được không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Được. Trung Kiên sở hữu đội xe tải linh hoạt từ 1 tấn, 1.5 tấn đến 2.5 tấn cùng hệ thống xe đẩy bánh cao su chuyên dụng, dễ dàng luồn lách vào các ngõ hẻm biệt thự ven sông tại Thảo Điền mà không gây xước nền đá hay ảnh hưởng cảnh quan sân vườn."
          }
        },
        {
          "@type": "Question",
          "name": "Hệ thống vòi rót bia tươi Craft Beer và kho mát bảo quản bia có được thanh lý trọn gói không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Chúng tôi nhận thanh lý toàn bộ hệ thống tháp rót bia thủ công, máy làm lạnh glycol, tủ ủ bia keg và kho lạnh thực phẩm mini, hỗ trợ thợ tháo dỡ kỹ thuật gas lạnh an toàn tuyệt đối."
          }
        },
        {
          "@type": "Question",
          "name": "Thời gian khảo sát và thanh toán tại Quận 2 diễn ra như thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chỉ sau 30 phút từ khi tiếp nhận cuộc gọi, nhân viên Trung Kiên sẽ có mặt tại Thảo Điền, Sala hoặc An Phú để khảo sát. Sau khi thống nhất giá, chúng tôi thanh toán liền tay 100% bằng tiền mặt hoặc chuyển khoản trước khi dọn hàng."
          }
        },
        {
          "@type": "Question",
          "name": "Trung Kiên có đảm bảo dọn sạch sẽ và hoàn trả mặt bằng biệt thự nguyên vẹn không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Cam kết 100%. Đội ngũ bốc xếp luôn lót thảm bảo vệ sàn gỗ, chống xước kính cửa lùa và thu gom quét dọn sạch rác thải sau khi bốc dỡ, giúp chủ nhà hàng bàn giao mặt bằng villa suôn sẻ cho chủ nhà."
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

export default function ThanhLyNhaHangTaiQuan2Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Trung Kiên có thu mua bàn ghế ngoài trời chịu nắng mưa tại biệt thự Thảo Điền không?',
      answer: 'Có. Chúng tôi chuyên thu mua bàn ghế mây nhựa khung nhôm đúc, bàn ghế gỗ Teak sân vườn, sofa ngoài trời chống tia UV, ô dù lệch tâm nhập khẩu từ các nhà hàng sân vườn, quán cafe bistro tại Thảo Điền và An Phú với mức giá rất tốt.'
    },
    {
      question: '2. Lò nướng pizza củi và lò nướng pizza điện đá xoay có được thu mua không?',
      answer: 'Chúng tôi nhận thu mua các loại lò nướng pizza Ý chuyên dụng như Moretti Forni, Cuppone, lò nướng củi dạng vòm đúc sẵn, lò nướng bánh đối lưu và máy trộn bột công nghiệp với quy trình định giá minh bạch.'
    },
    {
      question: '3. Nhà hàng nằm trong hẻm biệt thự sâu tại Thảo Điền xe tải có vào bốc hàng được không?',
      answer: 'Được. Trung Kiên sở hữu đội xe tải linh hoạt từ 1 tấn, 1.5 tấn đến 2.5 tấn cùng hệ thống xe đẩy bánh cao su chuyên dụng, dễ dàng luồn lách vào các ngõ hẻm biệt thự ven sông tại Thảo Điền mà không gây xước nền đá hay ảnh hưởng cảnh quan sân vườn.'
    },
    {
      question: '4. Hệ thống vòi rót bia tươi Craft Beer và kho mát bảo quản bia có được thanh lý trọn gói không?',
      answer: 'Có. Chúng tôi nhận thanh lý toàn bộ hệ thống tháp rót bia thủ công, máy làm lạnh glycol, tủ ủ bia keg và kho lạnh thực phẩm mini, hỗ trợ thợ tháo dỡ kỹ thuật gas lạnh an toàn tuyệt đối.'
    },
    {
      question: '5. Thời gian khảo sát và thanh toán tại Quận 2 diễn ra như thế nào?',
      answer: 'Chỉ sau 30 phút từ khi tiếp nhận cuộc gọi, nhân viên Trung Kiên sẽ có mặt tại Thảo Điền, Sala hoặc An Phú để khảo sát. Sau khi thống nhất giá, chúng tôi thanh toán liền tay 100% bằng tiền mặt hoặc chuyển khoản trước khi dọn hàng.'
    },
    {
      question: '6. Trung Kiên có đảm bảo dọn sạch sẽ và hoàn trả mặt bằng biệt thự nguyên vẹn không?',
      answer: 'Cam kết 100%. Đội ngũ bốc xếp luôn lót thảm bảo vệ sàn gỗ, chống xước kính cửa lùa và thu gom quét dọn sạch rác thải sau khi bốc dỡ, giúp chủ nhà hàng bàn giao mặt bằng villa suôn sẻ cho chủ nhà.'
    }
  ];

  const priceItems = [
    { name: 'Bàn ghế sân vườn ngoài trời (Gỗ Teak chịu nước, mây nhựa nhôm đúc)', unit: 'Bộ', priceRange: '2.200.000 - 16.000.000 đ', note: 'Chất liệu khung chống rỉ, đệm bọc vải trượt nước ngoài trời Sunbrella' },
    { name: 'Sofa góc ngoài trời biệt thự, băng ghế daybed bọc vải chống thấm', unit: 'Bộ', priceRange: '3.500.000 - 22.000.000 đ', note: 'Khung mây đan thủ công, mút thoát nước nhanh, tình trạng nệm tốt' },
    { name: 'Lò nướng BBQ than hoa công nghiệp ngoài trời & lò xông khói Smoker', unit: 'Chiếc', priceRange: '4.500.000 - 28.000.000 đ', note: 'Inox 304 chịu nhiệt dày dặn, có nắp đậy đồng hồ đo nhiệt độ buồng đốt' },
    { name: 'Lò nướng Pizza đá xoay công nghiệp (Moretti Forni, Cuppone, lò củi)', unit: 'Chiếc', priceRange: '14.000.000 - 68.000.000 đ', note: 'Mặt đá nướng nguyên vẹn không nứt, nhiệt độ đạt chuẩn 400 - 500 độ C' },
    { name: 'Hệ thống quầy bia thủ công (Craft Beer tap, máy nén làm lạnh Glycol)', unit: 'Hệ thống', priceRange: '15.000.000 - 75.000.000 đ', note: 'Tháp rót mạ đồng/inox 4 - 8 vòi, kèm tủ bảo quản thùng bia Keg lạnh' },
    { name: 'Tủ ủ thịt bò Dry-Aged cao cấp (Dry Ager nhập khẩu Đức, Ý)', unit: 'Chiếc', priceRange: '18.000.000 - 85.000.000 đ', note: 'Kiểm soát chuẩn xác độ ẩm và nhiệt độ, đèn UV tiệt trùng hoạt động tốt' },
    { name: 'Kho đông lạnh mini, kho mát bảo quản thực phẩm lắp ghép 10 - 25m3', unit: 'Kho', priceRange: '16.000.000 - 65.000.000 đ', note: 'Cụm máy nén Danfoss/Bitzer, panel PU cách nhiệt khóa camlock' },
    { name: 'Bếp Âu, bếp chiên nhúng đôi, bàn mát salad sandwich quầy bếp mở', unit: 'Chiếc', priceRange: '5.000.000 - 26.000.000 đ', note: 'Berjaya, Turbo Air, Hoshizaki, dàn tản nhiệt sạch sẽ chạy êm' },
    { name: 'Dù lệch tâm vuông/tròn cao cấp, hệ thống mái che xếp điều khiển điện', unit: 'Cái/Gói', priceRange: '1.200.000 - 15.000.000 đ', note: 'Áo bạt không rách, khung thép sơn tĩnh điện hoặc nhôm hợp kim bền bỉ' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý nhà hàng tại quận 2, thanh lý nhà hàng quận 2, thu mua nhà hàng quận 2, thu mua đồ nhà hàng quận 2, thanh lý đồ nhà hàng quận 2, thanh lý nhà hàng thảo điền, thanh lý nhà hàng an phú, thanh lý nhà hàng sala, thu mua bàn ghế ngoài trời quận 2, thu mua lò nướng pizza cũ, thu mua bếp bbq cũ, thu mua quầy craft beer cũ, thanh lý bàn ghế gỗ teak, thu mua tủ ủ thịt dry aged, thanh lý kho lạnh mini quận 2, thu mua đồ nhà hàng tphcm, dịch vụ thanh lý nhà hàng quận 2 trọn gói"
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
            <span className="text-gray-900 font-medium">Thanh lý nhà hàng tại Quận 2</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Nhà Hàng Tại Quận 2 – Thu Mua Bếp BBQ, Bàn Ghế Sân Vườn Villa Trọn Gói Giá Cao
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Quận 2 (nay thuộc TP. Thủ Đức) là tâm điểm của giới thượng lưu và cộng đồng người nước ngoài tại TP.HCM. Không gian ẩm thực nơi đây mang nét đặc trưng riêng biệt với hàng loạt <strong>nhà hàng biệt thự sân vườn tại Thảo Điền</strong>, các quán <strong>Bistro ven sông Sài Gòn trên đường Nguyễn Văn Hưởng</strong>, chuỗi <strong>nhà hàng steakhouse & craft beer tại An Phú - An Khánh</strong> và các cơ sở ẩm thực sang trọng trong <strong>khu đô thị Sala Thủ Thiêm</strong>.
                </p>

                <p>
                  Khi hết hạn hợp đồng thuê biệt thự, tái cấu trúc mô hình ẩm thực hoặc chuyển hướng kinh doanh, việc thanh lý toàn bộ tài sản giá trị cao đòi hỏi một đơn vị có đủ năng lực tài chính và sự cẩn trọng về mặt kỹ thuật. <strong>Đồ Cũ Trung Kiên</strong> – thương hiệu hàng đầu về <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link> và <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> – tự hào mang đến giải pháp <strong>thu mua thanh lý nhà hàng tại Quận 2 tận nơi</strong>, chuyên nghiệp, bảo toàn nguyên vẹn cảnh quan mặt bằng của quý khách.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Cần thanh lý nhà hàng villa sân vườn tại Quận 2? Liên hệ Đồ Cũ Trung Kiên:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">📞</span>
                      <span><strong>Hotline hỗ trợ nhanh:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">💬</span>
                      <span><strong>Zalo gửi ảnh báo giá:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">🏡</span>
                      <span><strong>Chuyên biệt Villa Quận 2:</strong> Vận chuyển hẻm Thảo Điền, không trầy xước sàn gỗ, bảo vệ cây xanh và hồ bơi.</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">⚡</span>
                      <span><strong>Giải ngân thần tốc:</strong> Thanh toán 100% tiền mặt hoặc chuyển khoản trước khi chuyển thiết bị.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Dịch vụ thu mua thanh lý nhà hàng tại Quận 2 trọn gói giá cao - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên chuyên thu mua thanh lý nhà hàng tại Quận 2 trọn gói từ villa sân vườn đến nhà phố thương mại
                  </figcaption>
                </figure>

                {/* H2: Nét đặc thù khi thanh lý nhà hàng tại Quận 2 (Thảo Điền, An Phú, Sala) */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Nét Đặc Thù Khi Thanh Lý Nhà Hàng Tại Quận 2 (Thảo Điền, An Phú, Sala)
                </h2>
                <p>
                  Mặt bằng kinh doanh F&B tại Quận 2 sở hữu những đặc tính rất riêng biệt mà các đội thu mua thông thường khó lòng đáp ứng trọn vẹn:
                </p>

                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Tài sản ngoại thất sân vườn giá trị cao:', desc: 'Các nhà hàng tại Thảo Điền và An Phú đầu tư rất mạnh vào bàn ghế ngoài trời bằng gỗ Teak tự nhiên, sofa mây nhựa đan tay, ô dù che nắng cao cấp chịu mưa nắng nhiệt đới. Đây là những dòng nội thất đắt tiền cần được định giá đúng chất lượng nguyên bản.' },
                    { title: 'Địa hình ngõ hẻm biệt thự ven sông:', desc: 'Nhiều biệt thự nằm sâu trong các hẻm đường Quốc Hương, Xuân Thủy, Nguyễn Văn Hưởng hoặc ven sông Sài Gòn với lối đi lát đá tự nhiên, cầu thang hẹp và cây cối rậm rạp. Quá trình vận chuyển phải dùng xe nâng bọc đệm, bánh xe cao su chống trầy nền và đội xe tải nhỏ linh hoạt.' },
                    { title: 'Thiết bị chuyên sâu: Craft Beer, Pizza củi, lò nướng than BBQ:', desc: 'Mô hình ẩm thực Âu - Mỹ tại Quận 2 sử dụng nhiều lò nướng pizza Ý, lò nướng BBQ than hoa công nghiệp cỡ lớn, hệ thống tháp rót bia tươi thủ công kết hợp máy làm lạnh dung dịch Glycol và kho lạnh trữ nguyên liệu.' },
                    { title: 'Yêu cầu hoàn trả nguyên trạng mặt bằng cao cấp:', desc: 'Chủ nhà cho thuê biệt thự tại Quận 2 thường quy định rất khắt khe về việc không làm bong tróc sơn tường biệt thự, không làm bể gạch lát hồ bơi hay hư hại tiểu cảnh sân vườn khi chuyển đồ.' }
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
                  Với bề dày năng lực và thiết bị bốc dỡ hiện đại, Trung Kiên cam kết thực hiện việc thanh lý nhanh gọn, an toàn và bảo vệ tối đa kiến trúc mặt bằng cho chủ kinh doanh. Ngoài ra, nếu cơ sở của bạn kết hợp các mô hình khác, bạn có thể tham khảo thêm dịch vụ <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> và <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link> trọn gói của chúng tôi.
                </p>

                {/* H2: Danh mục thiết bị nhà hàng sân vườn & villa được thu mua giá cao tại Quận 2 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Danh Mục Thiết Bị Nhà Hàng Sân Vườn & Villa Được Thu Mua Giá Cao Tại Quận 2
                </h2>

                {/* H3: Bàn ghế ngoài trời, sofa mây nhựa, nội thất sân vườn */}
                <h3 className="!text-xl font-bold text-gray-900">1. Bàn Ghế Ngoài Trời, Sofa Sân Vườn & Ô Dù Che Nắng</h3>
                <p>
                  Khu vực sân vườn là linh hồn của các nhà hàng villa tại Quận 2. Chúng tôi nhận thu mua số lượng lớn các dòng sản phẩm:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bàn ghế gỗ Teak (giá tỵ) chịu nước, bàn ghế gỗ me tây nguyên tấm.',
                    'Bộ bàn ghế mây nhựa cao cấp khung nhôm sơn tĩnh điện chống rỉ sét.',
                    'Sofa góc sân vườn ngoài trời kèm đệm bọc vải trượt nước Sunbrella.',
                    'Ghế quầy bar ngoài trời, ghế đôn mây nhựa, ghế xích đu tổ chim.',
                    'Ô dù lệch tâm vuông/tròn 3m - 3.5m, dù đôi và hệ thống mái xếp che nắng.',
                    'Đèn trang trí sân vườn thả cây, quạt phun sương công nghiệp, cây sưởi gas ngoài trời.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 2: NỘI THẤT BÀN GHẾ SÂN VƯỜN */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-2.jpg"
                      alt="Thu mua thanh lý nội thất bàn ghế nhà hàng sân vườn villa tại Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua bàn ghế sân vườn chịu nước ngoài trời, sofa villa biệt thự tại Thảo Điền Quận 2
                  </figcaption>
                </figure>

                {/* H3: Lò nướng pizza, bếp BBQ than hoa, thiết bị bếp Âu - Mỹ */}
                <h3 className="!text-xl font-bold text-gray-900">2. Lò Nướng Pizza, Bếp BBQ Than Hoa & Thiết Bị Bếp Âu</h3>
                <p>
                  Đáp ứng phong cách ẩm thực phương Tây tại Thảo Điền và An Phú, Trung Kiên ưu tiên định giá cao các thiết bị nấu nướng chuyên dụng:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Lò nướng pizza đá củi, lò nướng pizza điện Moretti Forni, Cuppone, Berjaya.',
                    'Lò nướng than hoa BBQ công nghiệp ngoài trời có nắp ủ nhiệt và lò xông khói Smoker.',
                    'Bếp Âu 4 họng, 6 họng có lò nướng gas Berjaya, ATA, Giorik.',
                    'Bếp nướng đá nham thạch nướng steak, bếp chiên phẳng, chiên nhúng điện/gas.',
                    'Máy trộn bột làm đế pizza công nghiệp từ 10kg - 30kg, máy cán bột 2 trục.',
                    'Bàn thớt inox sơ chế pizza có khay lạnh topping salad kèm theo.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 3: BẾP NHÀ HÀNG */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-4.jpg"
                      alt="Thu mua thiết bị bếp nướng BBQ, lò pizza, bếp Âu nhà hàng Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên thu mua các loại bếp BBQ nướng than, lò nướng pizza và bếp Âu công nghiệp
                  </figcaption>
                </figure>

                {/* H3: Hệ thống Craft Beer, tủ ủ thịt bò Dry-Aged, kho lạnh thực phẩm */}
                <h3 className="!text-xl font-bold text-gray-900">3. Hệ Thống Tháp Rót Bia Thủ Công, Tủ Dry-Aged & Kho Lạnh</h3>
                <p>
                  Đây là nhóm trang thiết bị công nghệ cao có giá trị đầu tư ban đầu rất lớn. Chúng tôi luôn có thợ điện lạnh chuyên nghiệp trực tiếp đo đạc kiểm tra và định giá chính xác:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Hệ thống tháp rót bia tươi thủ công (Craft beer taps) mạ đồng/inox từ 4 đến 12 vòi.',
                    'Hệ thống máy làm lạnh bia nhanh glycol, tủ mát bảo quản thùng bia keg áp suất CO2.',
                    'Tủ ủ thịt bò Dry-Ager nhập khẩu Đức/Ý kiểm soát chính xác độ ẩm và vi khuẩn.',
                    'Kho đông lạnh mini, kho mát bảo quản rau củ thực phẩm tươi sống lắp ghép panel PU.',
                    'Tủ đông đứng, tủ mát đứng 4 cánh, 6 cánh inox cao cấp Berjaya, Hoshizaki.',
                    'Máy làm đá viên vuông, đá vảy công nghiệp phục vụ pha chế và bảo quản bia rượu.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Nếu quý khách đang có nhu cầu thanh lý riêng lẻ các dòng điện lạnh bảo quản, vui lòng tham khảo thêm dịch vụ <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link> để nhận báo giá chi tiết từng dòng máy.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG TỦ MÁT KHO LẠNH */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-5.jpg"
                      alt="Thu mua tủ đông tủ mát, kho lạnh, tủ ủ thịt dry aged nhà hàng Quận 2"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua kho đông lạnh mini, tủ ủ thịt dry-aged và hệ thống tủ làm lạnh công nghiệp tại Quận 2
                  </figcaption>
                </figure>

                {/* H3: Thiết bị đồ inox, quầy bar cocktail, chén đĩa nhập khẩu */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thiết Bị Đồ Inox, Quầy Bar Cocktail & Dụng Cụ Phục Vụ</h3>
                <p>
                  Khu vực sơ chế và quầy phục vụ của nhà hàng luôn chứa khối lượng lớn thiết bị inox và dụng cụ pha chế. Đồ Cũ Trung Kiên thu mua trọn gói:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy bar cocktail inox 304 có chậu rửa, hộc làm mát rượu, thùng chứa đá bảo ôn.',
                    'Bàn sơ chế inox, kệ thanh inox 3 tầng, 4 tầng đựng dụng cụ bếp nhà hàng.',
                    'Chậu rửa bát công nghiệp đôi, chậu rửa ba hố kèm vòi phun tráng áp lực cao.',
                    'Máy rửa chén bát công nghiệp cửa sập hoặc băng chuyền Winterhalter, Ozti.',
                    'Dàn ly thủy tinh pha lê uống vang, ly bia tulip, đĩa đá nướng steak, dao dĩa inox.',
                    'Bẫy mỡ inox nhà bếp (grease trap) và tum hút mùi inox lọc dầu mỡ công nghiệp.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Chúng tôi cũng cung cấp dịch vụ <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> tận nơi với mức giá tính theo công năng hoặc trọng lượng inox 304 thực tế cao nhất thị trường. Ngoài ra, đối với các tiệm giải khát hoặc quầy bar độc lập, quý khách có thể xem thêm mục <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> để gom chung một lần tiện lợi.
                </p>

                {/* H2: Bảng giá tham khảo thanh lý thiết bị nhà hàng tại Quận 2 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Bảng Giá Tham Khảo Thu Mua Thiết Bị Nhà Hàng Tại Quận 2
                </h2>
                <p>
                  Giá thu mua thực tế sẽ được định giá dựa trên tình trạng hoạt động, thương hiệu xuất xứ (Đức, Ý, Nhật Bản, Malaysia...) và độ mới của trang thiết bị:
                </p>

                {/* BẢNG GIÁ PRICE TABLE */}
                <div className="not-prose my-6">
                  <PriceTable
                    title="Bảng Giá Thu Mua Thiết Bị Nhà Hàng Sân Vườn Villa Tại Quận 2"
                    items={priceItems}
                  />
                </div>

                {/* H2: Quy trình 5 bước thu mua thanh lý nhà hàng villa tại Quận 2 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình 5 Bước Thu Mua Nhà Hàng Villa Chuẩn Mực Của Trung Kiên
                </h2>

                <div className="not-prose space-y-4 my-6">
                  {[
                    { step: 'Bước 1', title: 'Tiếp nhận thông tin & Khảo sát tận nơi trong 30 phút', desc: 'Quý khách gửi hình ảnh/video qua Zalo 0398.771.444. Chuyên viên Trung Kiên sẽ đến tận nhà hàng biệt thự tại Thảo Điền, An Phú hoặc Sala để đo đạc, kiểm tra kỹ thuật thiết bị.' },
                    { step: 'Bước 2', title: 'Lập bảng kê chi tiết & Báo giá trọn gói cao nhất', desc: 'Định giá minh bạch từng món tài sản (bàn ghế sân vườn, lò pizza, tủ lạnh, quầy bar) với mức giá cạnh tranh, không kỳ kèo ép giá.' },
                    { step: 'Bước 3', title: 'Ký kết hợp đồng mua bán & Đặt cọc giải ngân', desc: 'Soạn thảo hợp đồng thu mua rõ ràng, hỗ trợ pháp lý hóa đơn VAT doanh nghiệp và chuyển cọc trước để chủ nhà hàng yên tâm.' },
                    { step: 'Bước 4', title: 'Tháo dỡ kỹ thuật & Bốc xếp an toàn', desc: 'Đội ngũ thợ kỹ thuật chuyên môn ngắt điện 3 pha, xả gas lạnh, tháo dỡ cẩn thận, bọc màng PE chống xước và điều phối xe tải chuyển hàng nhanh gọn.' },
                    { step: 'Bước 5', title: 'Thanh toán 100% & Quét dọn sạch sẽ mặt bằng', desc: 'Thanh toán dứt điểm toàn bộ số tiền còn lại bằng tiền mặt hoặc chuyển khoản, hỗ trợ quét dọn mặt bằng sạch đẹp để chủ nhà hàng bàn giao cho chủ villa.' }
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
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-6.jpg"
                      alt="Quy trình thu mua thanh lý nhà hàng tại Quận 2 nhanh gọn sạch sẽ - Đồ Cũ Trung Kiên"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Quy trình tháo dỡ bốc xếp chuyên nghiệp, trả lại mặt bằng thông thoáng nguyên vẹn cho chủ nhà
                  </figcaption>
                </figure>

                {/* H2: Vì sao khách hàng Quận 2 luôn tin tưởng lựa chọn Đồ Cũ Trung Kiên? */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Vì Sao Khách Hàng Quận 2 Luôn Tin Tưởng Đồ Cũ Trung Kiên?
                </h2>
                
                <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                  {[
                    { title: 'Định giá tài sản sát giá trị đầu tư', desc: 'Không xem thiết bị đắt tiền như phế liệu, chúng tôi thẩm định chuẩn xác giá trị thương hiệu châu Âu để đưa ra mức giá thu mua cao nhất cho bạn.' },
                    { title: 'Tôn trọng cảnh quan biệt thự villa', desc: 'Thợ lành nghề, vận chuyển nhẹ nhàng, lót thảm bảo vệ sàn gỗ và lối đi sân vườn, tuyệt đối không làm ảnh hưởng tài sản chủ nhà.' },
                    { title: 'Thao tác thần tốc, giải tỏa áp lực trả mặt bằng', desc: 'Có mặt sau 30 phút, hoàn tất tháo dỡ giải phóng toàn bộ nhà hàng 500 - 1000m2 chỉ trong vòng 24 - 48 giờ.' },
                    { title: 'Nguồn vốn dồi dào, thanh toán ngay', desc: 'Tiềm lực tài chính mạnh, sẵn sàng thanh toán trọn gói các hợp đồng thanh lý tài sản nhà hàng từ vài chục triệu đến hàng tỷ đồng.' }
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

                {/* H2: Khu vực phục vụ thanh lý nhà hàng tận nơi tại Quận 2 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Khu Vực Phục Vụ Thanh Lý Nhà Hàng Tận Nơi Tại Quận 2
                </h2>
                <p>
                  Đồ Cũ Trung Kiên tiếp nhận khảo sát và thu mua trên toàn bộ địa bàn Quận 2 (TP. Thủ Đức), đặc biệt là các tuyến đường tập trung nhiều cơ sở ẩm thực:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Khu Thảo Điền: Đường Xuân Thủy, Quốc Hương, Nguyễn Văn Hưởng, Trần Ngọc Diện, Thảo Điền.',
                    'Khu An Phú - An Khánh: Đường Song Hành Xa Lộ Hà Nội, Vũ Tông Phan, Thái Thuận, Trần Lựu.',
                    'Khu Đô Thị Sala Thủ Thiêm: Đường Mai Chí Thọ, Nguyễn Cơ Thạch, Hoàng Thế Thiện.',
                    'Khu Thạnh Mỹ Lợi & Bình Trưng: Đường Đồng Văn Cống, Trương Văn Bang, Nguyễn Thị Định.',
                    'Khu vực Cát Lái, Bình An, Thảo Điền ven sông Sài Gòn.'
                  ].map((loc, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm">
                      <span className="text-red-500 font-bold">📍</span>
                      <span className="text-gray-800 font-medium">{loc}</span>
                    </li>
                  ))}
                </ul>

                <DistrictLinks type="nha-hang" current="2" />

                {/* H2: Câu hỏi thường gặp (FAQ) */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Giải Đáp Thắc Mắc Khi Thanh Lý Nhà Hàng Tại Quận 2
                </h2>
                
                <div className="not-prose my-6">
                  <FAQAccordion faqs={faqs} />
                </div>

                {/* LỜI KẾT & KÊU GỌI HÀNH ĐỘNG */}
                <div className="not-prose p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-2xl shadow-lg mt-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold !text-white mb-2">
                      Bạn Cần Thu Hồi Vốn Nhanh Cho Nhà Hàng Tại Quận 2?
                    </h3>
                    <p className="!text-white/90 text-sm md:text-base m-0 max-w-xl">
                      Đừng để tài sản khấu hao từng ngày! Hãy gọi ngay cho Đồ Cũ Trung Kiên để được khảo sát tận nơi và nhận báo giá thu mua cao nhất ngay hôm nay.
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
