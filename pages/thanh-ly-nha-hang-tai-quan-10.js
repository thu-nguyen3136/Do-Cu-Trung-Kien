import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Sidebar from '../components/Sidebar';
import FAQAccordion from '../components/FAQAccordion';
import DistrictLinks from '../components/DistrictLinks';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';

const pageUrl = 'https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10';
const pageTitle = 'Thanh Lý Nhà Hàng Tại Quận 10 – Thu Mua Buffet Lẩu Nướng Không Khói Giá Cao';
const pageDescription = 'Chuyên thu mua thanh lý nhà hàng tại Quận 10 (Sư Vạn Hạnh, Tô Hiến Thành, Bắc Hải). Định giá cao bàn nướng không khói, ống hút khói thả trần, quầy line buffet, máy thái thịt trọn gói.';
const pageImage = '/nha-hang/thanh-ly-nha-hang-tron-goi-17.jpg';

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
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#service",
      "name": "Dịch vụ thanh lý nhà hàng tại Quận 10",
      "serviceType": "Thu mua thanh lý nhà hàng lẩu nướng buffet không khói trọn gói",
      "description": "Dịch vụ thu mua bàn lẩu nướng âm bàn, đường ống quạt hút khói ly tâm, quầy line buffet, tủ đông mặt kính, máy thái thịt tại Quận 10, TP.HCM.",
      "provider": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "areaServed": [
        {
          "@type": "AdministrativeArea",
          "name": "Quận 10, Thành phố Hồ Chí Minh"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu ẩm thực Sư Vạn Hạnh, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu Tô Hiến Thành, Thành Thái, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu cư xá Bắc Hải, Quận 10, TP.HCM"
        },
        {
          "@type": "AdministrativeArea",
          "name": "Khu Ba Tháng Hai, Lý Thường Kiệt, Quận 10, TP.HCM"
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
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10"
    },
    {
      "@type": "WebPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#webpage",
      "url": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10",
      "name": "Thanh Lý Nhà Hàng Tại Quận 10 – Thu Mua Buffet Lẩu Nướng Không Khói Giá Cao",
      "description": "Chuyên thu mua thanh lý nhà hàng tại Quận 10 (Sư Vạn Hạnh, Tô Hiến Thành, Bắc Hải). Định giá cao bàn nướng không khói, ống hút khói thả trần, quầy line buffet, máy thái thịt trọn gói.",
      "inLanguage": "vi-VN",
      "mainEntity": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#service"
      },
      "publisher": {
        "@id": "https://thumuadocutrungkien.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#breadcrumb"
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#breadcrumb",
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
          "name": "Thanh lý nhà hàng tại Quận 10",
          "item": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://thumuadocutrungkien.com/thanh-ly-nha-hang-tai-quan-10#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Trung Kiên có nhận tháo dỡ toàn bộ hệ thống ống hút khói lẩu nướng thả trần nhiều tầng không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Chúng tôi sở hữu đội thợ cơ khí lành nghề chuyên tháo dỡ ống hút khói thả trần dạng búp bê rút lò xo, đường ống tôn mạ kẽm xoắn ốc chạy dọc từ tầng trệt lên sân thượng và quạt hút ly tâm công suất lớn an toàn, không gây hư hại kết cấu nhà."
          }
        },
        {
          "@type": "Question",
          "name": "Bàn lẩu nướng không khói âm bàn (than hoa/bếp từ) được định giá như thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Bàn nướng hút âm hoặc hút dương được định giá theo tình trạng mặt bàn (đá hoa cương, gỗ thông), chất lượng bầu nướng inox 304, công suất bếp từ lẩu âm bàn (2000W - 3000W) và số lượng vỉ nướng chống dính đi kèm."
          }
        },
        {
          "@type": "Question",
          "name": "Quầy line buffet tự chọn bảo quản mát có được thu mua trọn gói không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi thu mua trọn bộ quầy line buffet inox dài 2m - 4m có kính vòm che chắn, hệ thống làm lạnh khay thức ăn, dàn khay inox GN và đèn hâm nóng thức ăn với mức giá rất tốt."
          }
        },
        {
          "@type": "Question",
          "name": "Nhà hàng trên đường Sư Vạn Hạnh rất đông xe cộ, bốc dỡ hàng vào lúc nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Đội ngũ Trung Kiên thường tập kết bốc dỡ xe tải vào buổi sáng sớm (6h - 8h) hoặc buổi đêm sau 22h khi lưu lượng giao thông trên đường Sư Vạn Hạnh đã thưa thớt, giúp giải phóng mặt bằng nhanh mà không gây kẹt xe."
          }
        },
        {
          "@type": "Question",
          "name": "Máy thái thịt đông lạnh, máy cưa xương bò có được thu mua riêng lẻ không?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Có. Trung Kiên nhận thu mua từ các thiết bị máy móc chế biến riêng lẻ như máy thái thịt SL-300B, ES-250, máy cưa xương sườn bò đến trọn gói toàn bộ nhà hàng quy mô lớn."
          }
        },
        {
          "@type": "Question",
          "name": "Chính sách thanh toán khi thanh lý nhà hàng tại Quận 10 như thế nào?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Chúng tôi cam kết thanh toán dứt điểm 100% bằng tiền mặt hoặc chuyển khoản ngay tại mặt bằng trước khi bốc dỡ thiết bị lên xe tải."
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

export default function ThanhLyNhaHangTaiQuan10Page() {
  const hotline = '0398.771.444';
  const hotlineClean = hotline.replace(/\./g, '');

  const faqs = [
    {
      question: '1. Trung Kiên có nhận tháo dỡ toàn bộ hệ thống ống hút khói lẩu nướng thả trần nhiều tầng không?',
      answer: 'Có. Chúng tôi sở hữu đội thợ cơ khí lành nghề chuyên tháo dỡ ống hút khói thả trần dạng búp bê rút lò xo, đường ống tôn mạ kẽm xoắn ốc chạy dọc từ tầng trệt lên sân thượng và quạt hút ly tâm công suất lớn an toàn, không gây hư hại kết cấu nhà.'
    },
    {
      question: '2. Bàn lẩu nướng không khói âm bàn (than hoa/bếp từ) được định giá như thế nào?',
      answer: 'Bàn nướng hút âm hoặc hút dương được định giá theo tình trạng mặt bàn (đá hoa cương, gỗ thông), chất lượng bầu nướng inox 304, công suất bếp từ lẩu âm bàn (2000W - 3000W) và số lượng vỉ nướng chống dính đi kèm.'
    },
    {
      question: '3. Quầy line buffet tự chọn bảo quản mát có được thu mua trọn gói không?',
      answer: 'Chúng tôi thu mua trọn bộ quầy line buffet inox dài 2m - 4m có kính vòm che chắn, hệ thống làm lạnh khay thức ăn, dàn khay inox GN và đèn hâm nóng thức ăn với mức giá rất tốt.'
    },
    {
      question: '4. Nhà hàng trên đường Sư Vạn Hạnh rất đông xe cộ, bốc dỡ hàng vào lúc nào?',
      answer: 'Đội ngũ Trung Kiên thường tập kết bốc dỡ xe tải vào buổi sáng sớm (6h - 8h) hoặc buổi đêm sau 22h khi lưu lượng giao thông trên đường Sư Vạn Hạnh đã thưa thớt, giúp giải phóng mặt bằng nhanh mà không gây kẹt xe.'
    },
    {
      question: '5. Máy thái thịt đông lạnh, máy cưa xương bò có được thu mua riêng lẻ không?',
      answer: 'Có. Trung Kiên nhận thu mua từ các thiết bị máy móc chế biến riêng lẻ như máy thái thịt SL-300B, ES-250, máy cưa xương sườn bò đến trọn gói toàn bộ nhà hàng quy mô lớn.'
    },
    {
      question: '6. Chính sách thanh toán khi thanh lý nhà hàng tại Quận 10 như thế nào?',
      answer: 'Chúng tôi cam kết thanh toán dứt điểm 100% bằng tiền mặt hoặc chuyển khoản ngay tại mặt bằng trước khi bốc dỡ thiết bị lên xe tải.'
    }
  ];

  const priceItems = [
    { name: 'Bộ bàn lẩu nướng không khói 4 - 6 chỗ (Mặt đá hoa cương/gỗ thông kèm bếp)', unit: 'Bộ', priceRange: '1.800.000 - 8.500.000 đ', note: 'Bầu nướng than hoa inox 304 hút âm/hút dương, mặt bàn phẳng nguyên vẹn' },
    { name: 'Chụp hút khói thả trần dạng ống rút lò xo (ống búp bê co giãn mạ đồng/bạc)', unit: 'Chiếc', priceRange: '450.000 - 1.600.000 đ', note: 'Lò xo đàn hồi tốt, có van chỉnh lưu lượng gió, chóa đèn led sáng' },
    { name: 'Hệ thống quạt hút khói ly tâm 3HP - 10HP & đường ống thông gió xoắn ốc', unit: 'Hệ thống', priceRange: '5.000.000 - 35.000.000 đ', note: 'Tháo dỡ kỹ thuật trên cao an toàn, quạt vận hành êm cuộn dây đồng' },
    { name: 'Bếp từ lẩu âm bàn vuông/tròn 2000W - 3000W kèm phím bấm điều khiển rời', unit: 'Chiếc', priceRange: '350.000 - 1.400.000 đ', note: 'Mặt kính gốm ceramic chịu nhiệt chống xước, quạt tản nhiệt chạy êm' },
    { name: 'Quầy line buffet tự chọn 2m - 3.5m có hệ thống làm lạnh khay & kính vòm', unit: 'Quầy', priceRange: '7.500.000 - 28.000.000 đ', note: 'Khung inox 304, lốc làm lạnh giữ tươi rau nấm, kèm dàn khay GN inox' },
    { name: 'Máy thái thịt đông lạnh cuộn tròn tự động (SL-300B, ES-250, ES-300)', unit: 'Chiếc', priceRange: '3.500.000 - 12.500.000 đ', note: 'Lưỡi dao thép hợp kim sắc bén, động cơ mạnh mẽ cắt lát mỏng đều' },
    { name: 'Máy cưa xương sườn bò, cưa giò heo đông lạnh công nghiệp (JG-210, J-210)', unit: 'Chiếc', priceRange: '3.800.000 - 14.000.000 đ', note: 'Bàn cắt inox rộng rãi, cần đẩy thịt an toàn, lưỡi cưa sắc bén' },
    { name: 'Tủ đông mặt kính lùa bảo quản thịt ướp nướng 500L - 1000L (Sanaky, Alaska)', unit: 'Chiếc', priceRange: '3.500.000 - 16.000.000 đ', note: 'Mặt kính cong/phẳng trong suốt, dàn lạnh đồng làm lạnh nhanh' },
    { name: 'Ghế đôn thùng phuy quán nướng Hàn Quốc, ghế sắt sơn tĩnh điện mặt gỗ', unit: 'Cái', priceRange: '80.000 - 320.000 đ', note: 'Nệm ngồi êm có nắp mở chứa balo túi xách, thân thùng không móp méo' }
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800 flex flex-col">
      <SEOHead
        title={pageTitle}
        description={pageDescription}
        keywords="thanh lý nhà hàng tại quận 10, thanh lý nhà hàng quận 10, thu mua nhà hàng quận 10, thu mua đồ nhà hàng quận 10, thanh lý đồ nhà hàng quận 10, thanh lý nhà hàng lẩu nướng quận 10, thu mua bàn nướng không khói cũ, thu mua ống hút khói quán nướng, thu mua quầy line buffet, thanh lý máy thái thịt đông lạnh, thanh lý nhà hàng sư vạn hạnh, thanh lý quán nướng tô hiến thành, thanh lý nhà hàng cư xá bắc hải, thu mua đồ nhà hàng tphcm, dịch vụ thanh lý nhà hàng quận 10 trọn gói"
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
            <span className="text-gray-900 font-medium">Thanh lý nhà hàng tại Quận 10</span>
          </div>
        </nav>

        <section className="max-w-[1400px] mx-auto px-5 md:px-10 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* --- CỘT TRÁI: NỘI DUNG CHÍNH --- */}
            <article className="lg:col-span-3 min-w-0">
              <header className="mb-6 border-b-2 border-brand-50 pb-3">
                <h1 className="text-2xl md:text-4xl font-black text-brand-600 leading-tight">
                  Thanh Lý Nhà Hàng Tại Quận 10 – Thu Mua Buffet Lẩu Nướng Không Khói, Bếp Âm Bàn Trọn Gói Giá Cao
                </h1>
              </header>

              <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed space-y-7">
                <p>
                  Quận 10 từ lâu đã được mệnh danh là “thiên đường ẩm thực giới trẻ” sôi động bậc nhất Sài Gòn. Các tuyến phố như <strong>Sư Vạn Hạnh, Tô Hiến Thành, Thành Thái, Ba Tháng Hai và khu cư xá Bắc Hải</strong> là nơi quy tụ dày đặc các mô hình <strong>nhà hàng buffet lẩu nướng không khói Hàn Quốc - Nhật Bản (KBBQ, Sumo, King BBQ...), quán lẩu bò nấm, quán nướng ngói sân thượng, quán ốc đêm và tổ hợp ẩm thực ăn uống nhiều tầng</strong>.
                </p>

                <p>
                  Đặc điểm nổi bật của các nhà hàng tại Quận 10 là hệ thống thiết bị lẩu nướng công nghệ cao: từ hàng chục bộ bàn nướng âm bàn, đường ống hút khói thả trần búp bê, quạt hút ly tâm trên mái cho đến quầy line buffet tự chọn và máy thái thịt đông lạnh công nghiệp. Khi cần trả mặt bằng, chuyển hướng đầu tư hoặc thanh lý tài sản cũ, quý khách cần một đối tác có thợ kỹ thuật cơ điện chuyên nghiệp. <strong>Đồ Cũ Trung Kiên</strong> – chuyên gia hàng đầu về <Link href="/" className="text-brand-600 font-semibold hover:underline">Thu mua đồ cũ giá cao tại TP.HCM</Link> và <Link href="/thanh-ly-nha-hang" className="text-brand-600 font-semibold hover:underline">Thanh lý nhà hàng trọn gói</Link> – tự hào là địa chỉ số 1 về <strong>thu mua thanh lý nhà hàng tại Quận 10 giá cao, tháo dỡ trọn gói an toàn và sạch sẽ</strong>.
                </p>

                {/* Callout Box Thông Tin Liên Hệ Nhanh với Icon */}
                <div className="not-prose my-6 border-l-4 border-brand-600 bg-brand-50 p-5 md:p-6 rounded-r-xl shadow-sm">
                  <p className="m-0 text-lg font-bold text-gray-900">
                    Cần giải phóng mặt bằng nhà hàng lẩu nướng tại Quận 10? Liên hệ ngay:
                  </p>
                  <ul className="mt-3.5 mb-0 space-y-2.5 text-gray-800 list-none p-0">
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-red-100 text-red-600 flex items-center justify-center shrink-0 text-sm shadow-sm">📞</span>
                      <span><strong>Hotline báo giá nhanh 24/7:</strong> <a className="text-red-600 font-bold hover:underline" href={`tel:${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 text-sm shadow-sm">💬</span>
                      <span><strong>Zalo khảo sát thiết bị lẩu nướng:</strong> <a className="text-brand-700 font-bold hover:underline" href={`https://zalo.me/${hotlineClean}`}>{hotline}</a></span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 text-sm shadow-sm">🥩</span>
                      <span><strong>Chuyên gia Buffet Lẩu Nướng:</strong> Thu mua trọn gói từ bàn âm bàn, ống hút khói đến máy cưa xương, quầy line.</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 text-sm shadow-sm">⚡</span>
                      <span><strong>Bao trọn tháo dỡ trên cao:</strong> Thợ cơ khí chuyên nghiệp cắt gỡ ống hút khói 4-5 tầng an toàn tuyệt đối.</span>
                    </li>
                  </ul>
                </div>

                {/* ẢNH 1: ĐẠI DIỆN ĐỒ NHÀ HÀNG CŨ */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src={pageImage}
                      alt="Thanh lý nhà hàng buffet lẩu nướng không khói tại Quận 10 - Đồ Cũ Trung Kiên"
                      fill
                      priority
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên chuyên thu mua thanh lý trọn gói nhà hàng buffet lẩu nướng không khói tại Quận 10
                  </figcaption>
                </figure>

                {/* H2: Thách thức khi thanh lý nhà hàng lẩu nướng tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Thách Thức Đặc Thù Khi Thanh Lý Nhà Hàng Lẩu Nướng Tại Quận 10
                </h2>
                <p>
                  Mô hình lẩu nướng không khói nhà phố nhiều tầng tại Quận 10 có độ phức tạp kỹ thuật tháo dỡ rất cao:
                </p>

                <ul className="not-prose space-y-3 my-5 list-none p-0">
                  {[
                    { title: 'Hệ thống ống hút khói chạy dọc 3 - 5 tầng lầu:', desc: 'Đường ống tôn mạ kẽm xoắn ốc chạy xuyên suốt từ tầng 1 lên tới nóc nhà, gắn motor quạt hút ly tâm nặng hàng trăm kg trên sân thượng. Việc tháo dỡ đòi hỏi thợ đu dây hoặc giàn giáo an toàn, không để rơi vỡ gây nguy hiểm cho người đi đường.' },
                    { title: 'Số lượng bàn ghế âm bàn đồng bộ rất lớn:', desc: 'Mỗi nhà hàng thường có từ 30 đến 80 bộ bàn nướng âm bàn, hàng trăm vỉ nướng gang và bếp từ lẩu. Cần đội ngũ bốc vác đông đảo để đóng gói phân loại nhanh chóng trong ngày.' },
                    { title: 'Trục đường Sư Vạn Hạnh và Tô Hiến Thành tấp nập phương tiện:', desc: 'Lưu lượng xe cộ qua lại dày đặc cả ngày lẫn đêm, vỉa hè có nhiều hàng quán liền kề. Phải bố trí thời gian xe tải vào bốc hàng sớm hoặc tối muộn để không cản trở sinh hoạt của khu phố.' },
                    { title: 'Yêu cầu phục hồi hiện trạng sàn nhà và trần thạch cao:', desc: 'Khi tháo bàn nướng hút âm và ống hút khói thả trần, các lỗ khoan sàn bê tông và trần thạch cao cần được xử lý dọn dẹp gọn gàng để chủ nhà hàng dễ dàng bàn giao cho chủ mặt bằng.' }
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
                  Đồ Cũ Trung Kiên có đầy đủ đồ nghề chuyên dụng (máy cắt plasma, giàn giáo nhôm, xe nâng tay) và thợ cơ khí lành nghề, cam kết tháo dỡ an toàn 100% không làm hư hại mặt bằng nhà phố.
                </p>

                {/* H2: Danh mục thiết bị buffet lẩu nướng được Trung Kiên thu mua giá cao tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Danh Mục Thiết Bị Buffet Lẩu Nướng Được Trung Kiên Thu Mua Giá Cao Tại Quận 10
                </h2>

                {/* H3: Bàn lẩu nướng âm bàn, chụp hút khói thả trần, ghế thùng phuy */}
                <h3 className="!text-xl font-bold text-gray-900">1. Bàn Lẩu Nướng Âm Bàn & Hệ Thống Ống Hút Khói Thả Trần</h3>
                <p>
                  Chúng tôi nhận thu mua số lượng lớn toàn bộ thiết bị khu vực phục vụ khách ăn uống:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Bộ bàn nướng không khói mặt đá hoa cương, mặt gỗ thông 4 - 6 chỗ ngồi khoét lỗ sẵn.',
                    'Bầu nướng than hoa inox 304 hút âm, bầu nướng hút dương có quạt gió mini.',
                    'Chụp hút khói thả trần búp bê dạng lò xo rút co giãn màu đồng, bạc, đen nhám.',
                    'Bếp từ lẩu âm bàn tròn/vuông 2000W - 3000W kèm bàn phím cảm ứng điều khiển rời.',
                    'Ghế đôn thùng phuy phong cách Hàn Quốc có nắp bọc đệm êm mở chứa đồ.',
                    'Ghế sắt sơn tĩnh điện lưng tựa gỗ, bàn ghế khung sắt quán nướng bền bỉ.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                {/* ẢNH 2: NỘI THẤT BÀN GHẾ NƯỚNG */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tron-goi-18.jpg"
                      alt="Thu mua thanh lý bàn ghế quán lẩu nướng không khói Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Trung Kiên thu mua trọn bộ bàn ghế lẩu nướng âm bàn, chụp hút khói thả trần tại Quận 10
                  </figcaption>
                </figure>

                {/* H3: Quạt hút khói ly tâm, đường ống thông gió, vỉ nướng chống dính */}
                <h3 className="!text-xl font-bold text-gray-900">2. Quạt Hút Ly Tâm, Đường Ống Gió & Vỉ Nướng Công Nghiệp</h3>
                <p>
                  Đây là nhóm tài sản kỹ thuật cao được đội ngũ cơ khí của Trung Kiên tháo dỡ trọn gói:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quạt hút khói ly tâm công nghiệp 3HP, 5HP, 7.5HP, 10HP, 15HP động cơ dây đồng.',
                    'Hệ thống đường ống tôn mạ kẽm xoắn ốc chống rỉ phi 150, phi 200, phi 250, phi 300.',
                    'Hộp tiêu âm giảm ồn quạt hút, biến tần điều khiển tốc độ gió quạt hút khói.',
                    'Hàng trăm vỉ nướng inox 304 dập lỗ, vỉ nướng gang đúc chống dính tổ ong.',
                    'Máy ngâm rửa vỉ nướng tự động, chậu ngâm tẩy vỉ nướng than công nghiệp bằng hóa chất an toàn.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Nếu nhà hàng của bạn có mô hình mở rộng theo kiểu quán nhậu bia hơi hoặc quán ăn bình dân, hãy tham khảo thêm bài viết <Link href="/thanh-ly-quan-an" className="text-brand-600 font-semibold hover:underline">Thanh lý quán ăn tại TP.HCM</Link> và <Link href="/thanh-ly-quan-nhau" className="text-brand-600 font-semibold hover:underline">Thanh lý quán nhậu</Link> của chúng tôi.
                </p>

                {/* ẢNH 3: THIẾT BỊ BẾP LẨU NƯỚNG */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/thanh-ly-nha-hang-tphcm-an-khang.jpg"
                      alt="Thu mua thiết bị bếp nướng, máy cắt thịt đông lạnh nhà hàng Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua máy thái thịt, máy cưa xương sườn bò và bếp lẩu nướng tại Quận 10
                  </figcaption>
                </figure>

                {/* H3: Quầy line buffet, tủ đông kính lùa, máy thái thịt lát mỏng */}
                <h3 className="!text-xl font-bold text-gray-900">3. Quầy Line Buffet, Tủ Đông Mặt Kính & Máy Sơ Chế Thịt</h3>
                <p>
                  Khu vực chuẩn bị nguyên liệu lẩu nướng có rất nhiều máy móc giá trị cao. Chúng tôi định giá chuẩn xác:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Quầy line buffet tự chọn bằng inox 304 dài 2m - 4m có kính vòm và dàn làm lạnh giữ tươi rau củ.',
                    'Dàn khay GN inox các kích thước (1/1, 1/2, 1/3) đựng thịt ướp, hải sản và topping lẩu.',
                    'Máy thái thịt đông lạnh cuộn tròn tự động SL-300B, ES-250, ES-300 lưỡi thép sắc bén.',
                    'Máy cưa xương bò, cưa giò heo công nghiệp inox công suất mạnh mẽ.',
                    'Tủ đông nắp kính lùa Sanaky, Alaska, Darling 500L - 1000L trữ thịt tẩm ướp trưng bày.',
                    'Máy làm đá viên tự động sản xuất đá tinh khiết phục vụ khách ăn uống liên tục.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Để tìm hiểu chi tiết mức giá của từng mẫu tủ bảo quản đông lạnh, mời quý khách xem thêm tại chuyên mục <Link href="/thu-mua-tu-dong-tu-mat" className="text-brand-600 font-semibold hover:underline">Thu mua tủ đông tủ mát cũ</Link>.
                </p>

                {/* ẢNH 4: TỦ ĐÔNG TỦ MÁT */}
                <figure className="not-prose my-8">
                  <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-md border border-gray-100">
                    <Image
                      src="/nha-hang/kinh-nghiem-thu-mua-nha-hang-3.jpg"
                      alt="Thu mua tủ đông mặt kính lùa trữ thịt nướng tại Quận 10"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Thu mua tủ đông mặt kính lùa, tủ mát quầy line buffet và tủ bảo quản thực phẩm tại Quận 10
                  </figcaption>
                </figure>

                {/* H3: Thiết bị đồ inox sơ chế & dụng cụ bàn ăn lẩu nướng */}
                <h3 className="!text-xl font-bold text-gray-900">4. Thiết Bị Đồ Inox Sơ Chế & Dụng Cụ Bàn Ăn Lẩu Nướng</h3>
                <p>
                  Khu vực bếp nấu nước lẩu và dụng cụ phục vụ bàn được thu dọn nhanh gọn:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Nồi nấu nước dùng lẩu bằng điện 80L - 150L có rơ le tự ngắt tiết kiệm điện.',
                    'Bàn sơ chế inox 304, giá kệ nan inox 4 tầng đựng nguyên liệu thực phẩm.',
                    'Chậu rửa bát đôi, bồn rửa tay inox có bàn phụ sơ chế.',
                    'Nồi lẩu inox 2 ngăn, 3 ngăn uyên ương chống dính, khay đựng sốt chấm melamine.',
                    'Kẹp gắp thịt nướng inox, kéo cắt thịt nướng Hàn Quốc, đĩa phíp melamine chống vỡ.'
                  ].map((text, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 text-sm">
                      <CheckBadge />
                      <span className="text-gray-800 font-medium">{text}</span>
                    </li>
                  ))}
                </ul>

                <p>
                  Chúng tôi nhận <Link href="/thu-mua-do-inox-cu" className="text-brand-600 font-semibold hover:underline">Thu mua đồ inox cũ</Link> tận nơi với giá cao. Ngoài ra, nếu quán của quý khách có bán kèm trà trái cây hay đồ tráng miệng, có thể xem thêm mục <Link href="/thanh-ly-quan-tra-sua" className="text-brand-600 font-semibold hover:underline">Thanh lý quán trà sữa</Link> để gom chung một chuyến xe.
                </p>

                {/* H2: Bảng giá tham khảo thanh lý thiết bị nhà hàng tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Bảng Giá Thu Mua Thiết Bị Buffet Lẩu Nướng Tại Quận 10
                </h2>
                <p>
                  Khung giá dưới đây là giá tham khảo thực tế, giá chốt cuối cùng sẽ căn cứ vào hãng sản xuất, độ mới của mặt bàn và độ nhạy của động cơ:
                </p>

                {/* BẢNG GIÁ PRICE TABLE */}
                <div className="not-prose my-6">
                  <PriceTable
                    title="Bảng Giá Thu Mua Thiết Bị Buffet Lẩu Nướng Không Khói Tại Quận 10"
                    items={priceItems}
                  />
                </div>

                {/* H2: Quy trình 5 bước thu mua chuyên nghiệp tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Quy Trình 5 Bước Thu Mua Nhà Hàng Chuyên Nghiệp Tại Quận 10
                </h2>

                <div className="not-prose space-y-4 my-6">
                  {[
                    { step: 'Bước 1', title: 'Tiếp nhận thông tin & Khảo sát tận nơi trong 30 phút', desc: 'Nhận ảnh chụp/video đồ đạc qua Zalo 0398.771.444. Đội ngũ Trung Kiên sẽ đến trực tiếp nhà hàng trên đường Sư Vạn Hạnh, Tô Hiến Thành hoặc Bắc Hải để kiểm tra hiện trạng.' },
                    { step: 'Bước 2', title: 'Lập danh mục & Báo giá trọn gói cạnh tranh nhất', desc: 'Thẩm định trọn gói từ bàn ghế nướng, hệ thống ống hút khói thả trần đến máy móc khu bếp với mức giá thu mua cao nhất thị trường.' },
                    { step: 'Bước 3', title: 'Ký kết hợp đồng & Đặt cọc tiền mặt', desc: 'Thống nhất tiến độ tháo dỡ và bàn giao mặt bằng, ký kết hợp đồng rõ ràng và đặt cọc ngay cho chủ nhà hàng.' },
                    { step: 'Bước 4', title: 'Tháo dỡ cơ khí trên cao & Bốc xếp an toàn', desc: 'Thợ cơ khí chuyên nghiệp tháo gỡ đường ống khói nhiều tầng, cắt ngắt điện nước cẩn thận, bốc xếp hàng hóa lên xe tải nhanh gọn.' },
                    { step: 'Bước 5', title: 'Thanh toán 100% & Quét dọn sạch sẽ mặt bằng', desc: 'Thanh toán đủ số tiền còn lại bằng tiền mặt hoặc chuyển khoản, hỗ trợ quét dọn mặt bằng sạch sẽ tinh tươm trước khi bàn giao cho chủ nhà.' }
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
                      src="/nha-hang/thu-mua-thiet-bi-nha-hang.jpg"
                      alt="Dịch vụ thanh lý nhà hàng trọn gói giá cao tại Quận 10 - Đồ Cũ Trung Kiên"
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="text-center text-sm text-gray-500 mt-2 italic">
                    Dịch vụ thu mua thanh lý nhà hàng lẩu nướng trọn gói tại Quận 10 uy tín, tháo dỡ thần tốc
                  </figcaption>
                </figure>

                {/* H2: Lợi ích vượt trội khi chọn Đồ Cũ Trung Kiên tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Lợi Ích Vượt Trội Khi Chọn Đồ Cũ Trung Kiên Tại Quận 10
                </h2>
                
                <div className="not-prose grid grid-cols-1 md:grid-cols-2 gap-4 my-6">
                  {[
                    { title: 'Chuyên gia số 1 về thiết bị buffet lẩu nướng', desc: 'Định giá chính xác từng mẫu bầu nướng âm bàn, quầy line và máy cắt thịt, cam kết trả giá cao hơn thị trường 15 - 20%.' },
                    { title: 'Kỹ thuật tháo dỡ ống khói trên cao an toàn', desc: 'Có đầy đủ dụng cụ cơ khí chuyên dụng, tháo dỡ an toàn trục ống hút khói 4-5 tầng lầu mà không gây tai nạn hay hư hại trần nhà.' },
                    { title: 'Tốc độ giải phóng mặt bằng thần tốc', desc: 'Huy động từ 15 - 25 nhân sự bốc dỡ liên tục, hoàn tất dọn dẹp nhà hàng hàng trăm mét vuông chỉ trong vòng 24 giờ.' },
                    { title: 'Thanh toán sòng phẳng, dứt điểm một lần', desc: 'Giải ngân 100% tiền mặt hoặc chuyển khoản ngay tại chỗ trước khi xe tải vận chuyển hàng hóa ra khỏi mặt bằng.' }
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

                {/* H2: Tuyến đường phục vụ thanh lý nhà hàng tại Quận 10 */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Tuyến Đường Phục Vụ Thanh Lý Nhà Hàng Tận Nơi Tại Quận 10
                </h2>
                <p>
                  Đồ Cũ Trung Kiên tiếp nhận khảo sát và thu mua tận nơi trên toàn bộ địa bàn Quận 10, đặc biệt là các cung đường ẩm thực tấp nập:
                </p>

                <ul className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-4 list-none p-0">
                  {[
                    'Khu phố ẩm thực giới trẻ: Đường Sư Vạn Hạnh, Tô Hiến Thành, Thành Thái.',
                    'Khu cư xá Bắc Hải: Đường Cửu Long, Đồng Nai, Hương Giang, Ba Vì, Thất Sơn.',
                    'Trục đường huyết mạch: Ba Tháng Hai, Lý Thường Kiệt, Cách Mạng Tháng 8.',
                    'Khu ẩm thực đêm: Nguyễn Tri Phương, Ngô Gia Tự, Bà Hạt, Vĩnh Viễn, Hồ Thị Kỷ.'
                  ].map((loc, i) => (
                    <li key={i} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm">
                      <span className="text-red-500 font-bold">📍</span>
                      <span className="text-gray-800 font-medium">{loc}</span>
                    </li>
                  ))}
                </ul>

                <DistrictLinks type="nha-hang" current="10" />

                {/* H2: Câu hỏi thường gặp (FAQ) */}
                <h2 className="!text-2xl font-bold text-gray-900 border-l-4 border-brand-600 pl-4">
                  Giải Đáp Thắc Mắc Khi Thanh Lý Nhà Hàng Tại Quận 10
                </h2>
                
                <div className="not-prose my-6">
                  <FAQAccordion faqs={faqs} />
                </div>

                {/* LỜI KẾT & KÊU GỌI HÀNH ĐỘNG */}
                <div className="not-prose p-6 bg-gradient-to-r from-brand-600 to-brand-700 text-white rounded-2xl shadow-lg mt-8 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold !text-white mb-2">
                      Cần Thanh Lý Nhà Hàng Lẩu Nướng Tại Quận 10?
                    </h3>
                    <p className="!text-white/90 text-sm md:text-base m-0 max-w-xl">
                      Đừng chần chừ! Hãy gọi ngay cho Đồ Cũ Trung Kiên để được khảo sát tận nơi sau 30 phút và nhận báo giá thu mua trọn gói cao nhất hôm nay.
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
