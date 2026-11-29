import { useState, useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { HomeSchema, FAQSchema } from '../components/SchemaMarkup';
import FAQAccordion from '../components/FAQAccordion';
import PriceTable from '../components/PriceTable';
import SEOHead from '../components/SEOHead';
import CompetitorComparison from '../components/CompetitorComparison';
import CoverageArea from '../components/CoverageArea';
import ValuationCriteria from '../components/ValuationCriteria';
import newsPosts from '../data/posts.json';

function Counter({ end, duration = 1500 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end, duration]);

  return <span>{count.toLocaleString()}</span>;
}

export default function Home() {
  const [currentReviewSlide, setCurrentReviewSlide] = useState(0);
  const [reviewsPerSlide, setReviewsPerSlide] = useState(3);
  const [mounted, setMounted] = useState(false);

  const serviceCategories = [
    {
      id: 'do-cu',
      mainTitle: 'THU MUA', // Phần màu đen #111827
      highlightTitle: 'ĐỒ CŨ', // Phần màu vàng #2e7d32
      description: 'Chuyên thu mua các loại đồ cũ với giá cao, tháo dỡ tận nơi chuyên nghiệp.',
      services: [
        { id: 1, title: 'Thanh Lý Quán Cafe', image: '/thanh-ly-quan-cafe.jpg', link: '/thanh-ly-quan-ca-phe', description: 'Thu mua bàn ghế, máy pha cafe, quầy bar và thiết bị quán cafe trọn gói giá cao.' },
        { id: 13, title: 'Thanh Lý Quán Bar Trọn Gói TPHCM', image: '/thanh-ly-quan-bar-gia-cao.jpg', link: '/thanh-ly-quan-bar-tron-goi-tphcm', description: 'Tiếp nhận khảo sát quầy bar, thiết bị lạnh, máy làm đá, bàn ghế và âm thanh ánh sáng.' },
        { id: 15, title: 'Thanh Lý Quán Bar Tại Quận 1', image: '/thanh-ly-quan-bar-tphcm.jpg', link: '/thanh-ly-quan-bar-tai-quan-1', description: 'Thu mua thiết bị bar, âm thanh, ánh sáng và nội thất; hỗ trợ lên lịch tháo dỡ theo điều kiện tại Quận 1.' },
        { id: 12, title: 'Thu Mua Thanh Lý Quán Cafe TPHCM', image: '/thanh-ly-quan-cafe-1.jpeg', link: '/thanh-ly-quan-cafe-tphcm', description: 'Thu mua máy pha, máy xay, bàn ghế, quầy bar và thiết bị lạnh quán cafe tại TPHCM.' },
        { id: 2, title: 'Thanh Lý Quán Ăn', image: '/thanh-ly-quan-an.jpg', link: '/thanh-ly-quan-an', description: 'Chuyên thu mua thiết bị bếp, bàn ghế và dụng cụ quán ăn giá sỉ, tháo dỡ nhanh.' },
        { id: 3, title: 'Thanh Lý Quán Nhậu', image: '/thanh-ly-quan-nhau.jpg', link: '/thanh-ly-quan-nhau', description: 'Thu mua trọn gói quán nhậu, nhà hàng, hỗ trợ tháo dỡ và vận chuyển tận nơi.' },
        { id: 4, title: 'Thanh Lý Nhà Hàng', image: '/thanh-ly-nha-hang.jpg', link: '/thanh-ly-nha-hang', description: 'Thu mua thiết bị bếp công nghiệp, nội thất nhà hàng cao cấp với giá cạnh tranh nhất.' },
        { id: 5, title: 'Thanh Lý Quán Phở', image: '/thanh-ly-quan-pho.jpg', link: '/thanh-ly-quan-pho', description: 'Thu mua nồi phở điện, bàn ghế gỗ, inox và toàn bộ trang thiết bị quán phở cũ.' },
        { id: 6, title: 'Thanh Lý Quán Trà Sữa', image: '/thanh-ly-quan-tra-sua.jpg', link: '/thanh-ly-quan-tra-sua', description: 'Thu mua máy dập nắp, máy định lượng đường, quầy bar và nội thất quán trà sữa.' },
        { id: 7, title: 'Thu Mua Tủ Đông, Tủ Mát', image: '/thu-mua-tu-dong-cu.jpg', link: '/thu-mua-tu-dong-tu-mat', description: 'Thu mua các loại tủ đông, tủ mát Sanaky, Alaska cũ hỏng giá cao tại TPHCM.' },
        { id: 8, title: 'Thu Mua Đồ Inox Cũ', image: '/thu-mua-do-inox.jpg', link: '/thu-mua-do-inox-cu', description: 'Thu mua bồn rửa inox, bàn bếp inox, kệ inox và đồ dùng inox công nghiệp.' },
        { id: 9, title: 'Thu mua đồ cũ gia đình', image: '/thu-mua-do-cu-gia-dinh.jpg', link: '/thu-mua-do-cu-gia-dinh', description: 'Thu mua nội thất gia đình, đồ gỗ cũ, tủ thờ, bàn ghế gỗ và đồ điện lạnh cũ.' },
        { id: 10, title: 'Thu Mua Nội Thất Khách Sạn', image: '/thanh-ly-noi-that-khach-san.jpg', link: '/thu-mua-noi-that-khach-san', description: 'Thu mua trọn gói nội thất khách sạn, giường, tủ, nệm và thiết bị điện dân dụng.' },
        { id: 14, title: 'Thanh Lý Khách Sạn Trọn Gói TPHCM', image: '/thanh-ly-noi-that-khach-san-1.jpg', link: '/thanh-ly-khach-san-tron-goi-tphcm', description: 'Thu mua giường nệm, tivi, minibar, máy lạnh và tài sản khách sạn theo lô hoặc trọn gói.' },
        { id: 11, title: 'Thu Mua Quán Karaoke', image: '/thu-mua-quan-karaoke-3.jpg', link: '/thu-mua-quan-karaoke', description: 'Thu mua trọn gói dàn âm thanh, loa, amply, ánh sáng sân khấu, tivi và bàn ghế sofa quán karaoke.' },
        { id: 18, title: 'Thanh Lý Quán Karaoke Trọn Gói TPHCM', image: '/thu-mua-quan-karaoke-2.jpg', link: '/thanh-ly-quan-karaoke-tron-goi-tphcm', description: 'Thanh lý trọn gói phòng hát, dàn âm thanh, tivi, sofa và tháo dỡ vách cách âm, hỗ trợ trả mặt bằng.' },
        { id: 16, title: 'Thanh Lý Quán Karaoke Tại Quận 1', image: '/thu-mua-quan-karaoke.jpg', link: '/thanh-ly-quan-karaoke-tai-quan-1', description: 'Khảo sát thanh lý loa, amply, màn hình, sofa và thiết bị phòng karaoke tại Quận 1.' },
        { id: 17, title: 'Thanh Lý Khách Sạn Trọn Gói Tại Quận 1', image: '/thanh-ly-noi-that-khach-san-1.jpg', link: '/thanh-ly-khach-san-tron-goi-tai-quan-1', description: 'Thu mua nội thất buồng phòng và thiết bị khách sạn tại Quận 1 theo lô hoặc trọn gói.' },
      ]
    }
  ];

  const reviews = [
    {
      id: 1,
      name: 'Anh Toàn (Quận 1)',
      role: 'Chủ chuỗi nhà hàng',
      rating: 5,
      avatar: '/nguyen-van-toan.jpg',
      comment: 'Trung Kiên thu mua cực kỳ nhanh gọn. Gọi 30 phút sau có mặt khảo sát, chốt giá và dọn dẹp mặt bằng sạch sẽ ngay trong đêm. Rất chuyên nghiệp!'
    },
    {
      id: 2,
      name: 'Chị Oanh (Gò Vấp)',
      role: 'Kinh doanh Khách Sạn',
      rating: 5,
      avatar: '/tran-hoang-oanh.jpg',
      comment: 'Tôi đã thanh lý hệ thống phòng khách sạn cũ, giá Trung Kiên đưa ra kịch kim, cao hơn các bên khác báo giá đến 20-30%. Thanh toán tiền mặt tại chỗ.'
    },
    {
      id: 3,
      name: 'Anh Việt (Hóc Môn)',
      role: 'Chủ xưởng gỗ',
      rating: 5,
      avatar: '/le-hoang-viet.jpg',
      comment: 'Bán hết mớ cửa gỗ ngỡ bỏ đi mà thu được số tiền lớn. Đội thợ tháo dỡ lễ phép, không làm ồn hay ảnh hưởng hàng xóm. Chấm 10 điểm!'
    },
    {
      id: 4,
      name: 'Anh Bảo (Thủ Đức)',
      role: 'Nhà Thầu',
      rating: 5,
      avatar: '/vo-thanh-bao.jpg',
      comment: 'Làm việc uy tín, cần thanh lý xác nhà cấp 4 cũ, gọi Trung Kiên hỗ trợ từ A-Z. Rất khỏe, không phải động tay vào việc gì.'
    },
    {
      id: 5,
      name: 'Chị Nhi (Quận 7)',
      role: 'Chủ Quán Ăn Gia Đình',
      rating: 5,
      avatar: '/luu-ngoc-nhi.jpg',
      comment: 'Thanh lý hệ thống bàn ghế inox, bếp nướng nhanh gọn lẹ. Giá Trung Kiên mua lại làm tôi rất bất ngờ vì cao hơn kỳ vọng. Rất ưng ý!'
    },
    {
      id: 6,
      name: 'Chị Nguyệt (Bình Thạnh)',
      role: 'Quản Lý Thu Mua',
      rating: 5,
      avatar: '/pham-thu-nguyet.jpg',
      comment: 'Hợp tác với Đồ Cũ Trung Kiên nhiều năm nay. Đội bốc xếp khỏe, có xe tải riêng nên việc chở hàng cồng kềnh như cửa sắt, tủ gỗ cực kỳ suôn sẻ.'
    }
  ];

  const totalReviewSlides = Math.max(1, Math.ceil(reviews.length / reviewsPerSlide));

  useEffect(() => {
    setMounted(true);
    const updateReviews = () => {
      if (window.innerWidth < 768) setReviewsPerSlide(1);
      else if (window.innerWidth < 1024) setReviewsPerSlide(2);
      else setReviewsPerSlide(3);
    };
    updateReviews();
    window.addEventListener("resize", updateReviews);
    return () => window.removeEventListener("resize", updateReviews);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const timer = setInterval(() => {
      setCurrentReviewSlide((prev) => (prev + 1) % totalReviewSlides);
    }, 4000);
    return () => clearInterval(timer);
  }, [mounted, totalReviewSlides]);

  const getVisibleReviews = () => {
    if (!mounted) return reviews.slice(0, 3);
    const start = currentReviewSlide * reviewsPerSlide;
    return reviews.slice(start, start + reviewsPerSlide);
  };

  const homeFaqs = [
    {
      question: "Đồ Cũ Trung Kiên thu mua những mặt hàng nào tại TPHCM?",
      answer: "Chúng tôi chuyên thu mua trọn gói: thanh lý nhà hàng, khách sạn, quán cafe, quán ăn, quán nhậu, quán phở, quán trà sữa; thu mua đồ cũ gia đình, bàn ghế gỗ, đồ đồng, đồ thờ; thu mua thiết bị bếp inox công nghiệp và tủ đông, tủ mát các loại."
    },
    {
      question: "Quy trình khảo sát và thu mua đồ cũ tận nơi như thế nào?",
      answer: "Quy trình gồm 4 bước nhanh gọn: 1. Tiếp nhận hình ảnh và thông tin qua Hotline/Zalo 0398.771.444. 2. Khảo sát tận nơi sau 30 phút và báo giá trực tiếp. 3. Thỏa thuận và thanh toán 100% tiền mặt hoặc chuyển khoản. 4. Tự tháo dỡ, bốc xếp và dọn dẹp sạch sẽ mặt bằng."
    },
    {
      question: "Đồ Cũ Trung Kiên có tính phí tháo dỡ và vận chuyển không?",
      answer: "Hoàn toàn MIỄN PHÍ 100%. Đồ Cũ Trung Kiên có đội xe tải chuyên dụng và đội ngũ thợ tháo dỡ chuyên nghiệp, tự túc toàn bộ công việc vận chuyển mà khách hàng không phải trả thêm bất kỳ chi phí nào."
    },
    {
      question: "Khu vực thu mua của Đồ Cũ Trung Kiên gồm những đâu?",
      answer: "Chúng tôi thu mua tận nơi tại tất cả các quận huyện thuộc TP.HCM (Quận 1, 3, 7, Bình Thạnh, Gò Vấp, Bình Tân, Tân Bình, Thủ Đức, Hóc Môn, Bình Chánh...) và các tỉnh lân cận như Bình Dương, Đồng Nai, Long An, Tây Ninh."
    }
  ];

  const homePriceItems = [
    { name: "Thiết Bị Bếp Nhà Hàng (Bếp Á, bếp Âu, lò nướng, bồn rửa inox)", unit: "Cái / Bộ", priceRange: "2.000.000 - 35.000.000 đ", note: "Tùy kích thước, inox 304/201" },
    { name: "Tủ Đông, Tủ Mát Công Nghiệp (Sanaky, Berjaya, Alaska...)", unit: "Chiếc", priceRange: "2.500.000 - 28.000.000 đ", note: "Tùy dung tích và độ lạnh" },
    { name: "Bàn Ghế Nhà Hàng, Quán Ăn, Quán Nhậu (Gỗ, sắt, inox)", unit: "Bộ", priceRange: "600.000 - 6.500.000 đ", note: "Bao gồm bàn + 4-6 ghế" },
    { name: "Thiết Bị Quán Cafe, Trà Sữa (Máy pha cafe, máy xay, máy dập nắp)", unit: "Máy / Bộ", priceRange: "3.000.000 - 45.000.000 đ", note: "Hãng Ý, Tây Ban Nha, Đài Loan" },
    { name: "Nội Thất Khách Sạn (Giường ngủ, đệm cao cấp, tủ quần áo, tab đầu giường)", unit: "Phòng / Chiếc", priceRange: "1.500.000 - 15.000.000 đ", note: "Khách sạn 2-5 sao" },
    { name: "Đồ Cũ Gia Đình (Máy giặt, tủ lạnh, máy lạnh, tivi, sofa phòng khách)", unit: "Món / Bộ", priceRange: "800.000 - 12.000.000 đ", note: "Thiết bị còn hoạt động tốt" },
    { name: "Cửa Gỗ Cũ, Cửa Nhôm Xingfa, Cửa Sắt Cuốn", unit: "Bộ / Cánh", priceRange: "500.000 - 8.000.000 đ", note: "Gỗ gõ, căm xe, nhôm kính" }
  ];

  return (
    <div className="min-h-screen font-sans bg-gray-50 flex flex-col">
      <SEOHead
        title="Thu Mua Đồ Cũ Giá Cao TPHCM | Báo Giá 30P - Đồ Cũ Trung Kiên"
        description="Đồ Cũ Trung Kiên chuyên thu mua đồ cũ giá cao tại TPHCM. Thanh lý nhà hàng, quán ăn, quán cafe, khách sạn, đồ gỗ cũ tận nơi. Hotline 24/7: 0398.771.444."
        keywords="Đồ Cũ Trung Kiên, thu mua đồ cũ TPHCM, thanh lý đồ cũ trọn gói, thanh lý nhà hàng, thu mua thiết bị nhà hàng, thanh lý khách sạn, thu mua nội thất khách sạn, thanh lý quán karaoke, thu mua loa karaoke, thanh lý quán bar, thu mua thiết bị quán bar, thanh lý quán cafe, thanh lý quán ăn, thanh lý quán nhậu, thanh lý quán trà sữa, thu mua tủ đông tủ mát, thu mua đồ inox cũ, thu mua đồ cũ gia đình, thanh lý quán bar Quận 1, thanh lý karaoke Quận 1, thanh lý khách sạn Quận 1"
        canonical="https://thumuadocutrungkien.com/"
        ogImage="/banner-do-cu-trung-kien.jpg"
      />
      <Head>
        <HomeSchema />
        <FAQSchema faqs={homeFaqs} />
      </Head>

      {/* PHẦN BANNER CHÍNH */}
      <section className="relative w-full overflow-hidden block">
        <div className="w-full">
          <img
            src="/banner-do-cu-trung-kien.jpg"
            alt="Thu Mua Đồ Cũ Giá Cao Trung Kiên"
            // Sử dụng h-auto để ảnh không bị méo hoặc cắt
            className="w-full h-auto block"
          />
        </div>
      </section>

      <main className="flex-grow">

        <section className="w-full py-1 md:py-2 bg-white overflow-hidden">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10">
            <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">

              {/* Cột bên trái: Nội dung Text chuẩn SEO */}
              <div className="w-full md:w-1/2 space-y-6">
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Đồ Cũ Trung Kiên – Đơn Vị Thu Mua Đồ Cũ Giá Cao Uy Tín Tại TpHCM
                </h1>

                <div className="h-1 w-20 bg-yellow-500"></div>

                <p className="text-lg text-gray-600 leading-relaxed italic">
                  "Mua của người chán, bán cho người cần - Tận tâm phục vụ, giá cả cạnh tranh."
                </p>

                <div className="text-gray-700 space-y-4 text-base">
                  <p>
                    Bạn đang cần thanh lý đồ dùng gia đình, nội thất văn phòng hay thiết bị nhà hàng để đổi mới không gian?
                    <strong> Đồ Cũ Trung Kiên</strong> là đối tác tin cậy chuyên thu mua trọn gói các mặt hàng cũ với mức giá sát thị trường nhất.
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Thu mua nhanh chóng trong vòng 30 phút.</li>
                    <li>Thanh toán tiền mặt hoặc chuyển khoản một lần duy nhất.</li>
                    <li>Đội ngũ vận chuyển chuyên nghiệp, tự tháo dỡ sạch sẽ.</li>
                  </ul>
                </div>

                <div className="pt-4">
                  <a
                    href="tel:0398771444"
                    className="inline-block bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-8 rounded-full transition duration-300 shadow-lg"
                  >
                    Liên Hệ Ngay: 03987.714.44
                  </a>
                </div>
              </div>

              {/* Cột bên phải: Hình ảnh hiển thị trọn vẹn, không thừa khoảng trống */}
              <div className="w-full md:w-1/2 flex items-center justify-center">
                <div className="relative w-full rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src="/anh-gioi-thieu-do-cu-trung-kien.jpg"
                    alt="Dịch vụ thu mua đồ cũ giá cao Trung Kiên"
                    width={800}
                    height={600}
                    priority
                    className="w-full h-auto object-contain"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* TÁCH CÁC SECTION DỊCH VỤ DỰA TRÊN THIẾT KẾ MỚI */}
        {
          serviceCategories.map((category, idx) => (
            <section
              key={category.id}
              // border-gray-50/50 tạo đường kẻ cực mảnh, gần như hòa vào nền
              className={`mt-0 mb-0 py-2 md:py-4 border-t border-gray-50/50 ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}
            >
              <div className="max-w-[1400px] mx-auto px-5 md:px-10">

                {/* TIÊU ĐỀ 2 MÀU IN HOA - ĐÃ ÉP SÁT KHOẢNG CÁCH */}
                <div className="text-center mb-2 md:mb-2">
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#111827] uppercase tracking-tight mb-2">
                    {category.mainTitle} <span className="text-[#18631c] relative inline-block">{category.highlightTitle}
                      <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#18631c]/20 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0 5 Q 25 0 50 5 T 100 5" stroke="currentColor" strokeWidth="8" fill="none" /></svg>
                    </span>
                  </h2>
                  <p className="text-gray-700 text-[15px] md:text-[17px] font-medium max-w-2xl mx-auto px-2 leading-relaxed italic">
                    {category.description}
                  </p>
                  <div className="w-12 md:w-20 h-1.5 bg-gradient-to-r from-[#18631c] to-[#2e7d32] mx-auto mt-4 rounded-full"></div>
                </div>

                {/* GRID DỊCH VỤ - HIỂN THỊ 1 CỘT TRÊN MOBILE */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
                  {category.services.map((srv) => (
                    <Link
                      key={srv.id}
                      href={srv.link}
                      className="group flex flex-col bg-white rounded-[24px] overflow-hidden shadow-sm hover:shadow-[0_20px_40px_rgba(136,13,17,0.08)] transition-all duration-500 border border-gray-100 hover:border-[#18631c]/30 hover:-translate-y-2"
                    >

                      {/* PHẦN ẢNH */}
                      <div className="relative aspect-square sm:h-56 md:h-64 lg:h-72 overflow-hidden bg-gray-100">
                        <img
                          src={srv.image}
                          alt={srv.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      </div>

                      {/* NỘI DUNG THẺ DỊCH VỤ */}
                      <div className="p-1 md:p-1 flex flex-col flex-grow text-center items-center bg-white relative">

                        {/* Tiêu đề */}
                        <h3 className="font-bold text-[#111827] group-hover:text-[#18631c] text-[20px] md:text-[25px] mt-2 mb-3 py-1 transition-colors leading-relaxed flex items-center justify-center min-h-[80px] h-auto w-full px-2">
                          {srv.title}
                        </h3>

                        {/* Mô tả ngắn */}
                        <p className="text-gray-700 text-[15px] md:text-[17px] leading-relaxed mb-6 line-clamp-2 min-h-[40px]">
                          {srv.description}
                        </p>

                        {/* Nút bấm */}
                        <div className="inline-flex w-full items-center justify-center gap-2 bg-[#18631c] group-hover:bg-[#2e7d32] text-white font-bold py-3.5 px-6 rounded-xl text-[12px] md:text-[13px] tracking-widest transition-all duration-300 border border-[#18631c] group-hover:border-[#2e7d32] group-hover:shadow-[0_8px_20px_rgba(136,13,17,0.3)]">
                          Xem Thêm
                          <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>

              </div>
            </section>
          ))
        }





        {/* KHU VỰC NÚT BÁO GIÁ - Đã giảm tối đa khoảng đệm */}
        <section className="py-2 md:py-1 bg-white flex justify-center w-full relative z-[6]">
          <Link
            href="/lien-he"
            className="inline-flex items-center justify-center gap-2 md:gap-3 bg-[#111827] text-white px-4 sm:px-8 py-3 md:px-10 md:py-4 text-[11px] sm:text-xs md:text-lg font-bold uppercase rounded-xl hover:bg-[#18631c] transition-all shadow-lg hover:-translate-y-1 max-w-[92vw] text-center"
          >
            TÔI CẦN BÁO GIÁ CHO SẢN PHẨM KHÁC
          </Link>
        </section>

        {/* SECTION QUY TRÌNH THU MUA */}
        <section className="py-4 md:py-10 bg-[#f8fafc] relative overflow-hidden" id="quy-trinh">
          {/* Decor mờ phía sau */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#2e7d32]/5 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#2e7d32]/10 rounded-full blur-[120px]"></div>
          </div>

          <div className="max-w-[1200px] mx-auto px-5 relative z-10">
            {/* Tiêu đề */}
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-[#111827] uppercase tracking-tight">
                Quy Trình <span className="text-[#2e7d32]">Thu Mua</span>
              </h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-[#2e7d32] to-[#18631c] mx-auto mt-4 rounded-full"></div>
              <p className="text-gray-500 mt-4 font-medium uppercase tracking-widest text-sm">Nhanh chóng - Chuyên nghiệp - Uy tín</p>
            </div>

            {/* Grid hiển thị 4 bước */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              {[
                { step: "01", title: "Nhận yêu cầu", desc: "Tiếp nhận thông tin qua hotline: 0398.771.444" },
                { step: "02", title: "Khảo sát", desc: "Khảo sát tận nơi hoặc báo giá nhanh qua hình ảnh Zalo." },
                { step: "03", title: "Báo giá", desc: "Thỏa thuận giá cả minh bạch, không ép giá khách hàng." },
                { step: "04", title: "Thu mua", desc: "Tháo dỡ nhanh gọn, thanh toán tiền mặt ngay tại chỗ." }
              ].map((item, i) => (
                <div key={i} className="group relative">
                  {/* Card Wrapper */}
                  <div className="h-full bg-white p-8 rounded-2xl border border-gray-100 shadow-sm group-hover:shadow-xl group-hover:shadow-[#2e7d32]/10 transition-all duration-500 relative z-10 overflow-hidden flex flex-col items-center text-center">

                    {/* Số thứ tự lớn làm nền mờ */}
                    <span className="absolute -top-2 -right-2 text-7xl font-bold text-gray-50 group-hover:text-green-50/50 transition-colors duration-500 pointer-events-none">
                      {item.step}
                    </span>

                    {/* Vòng tròn số */}
                    <div className="w-16 h-16 bg-[#2e7d32]/10 text-[#2e7d32] rounded-2xl flex items-center justify-center text-2xl font-bold mb-6 group-hover:bg-[#2e7d32] group-hover:text-white transition-all duration-500 shadow-inner rotate-3 group-hover:rotate-0">
                      {item.step}
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold mb-1 text-[#111827] uppercase tracking-wide group-hover:text-[#2e7d32] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-[15px] leading-relaxed font-medium">
                      {item.desc}
                    </p>

                    {/* Line trang trí dưới chân card */}
                    <div className="absolute bottom-0 left-0 w-0 h-1 bg-[#2e7d32] group-hover:w-full transition-all duration-500"></div>
                  </div>

                  {/* Mũi tên nối (Chỉ hiện trên Desktop) */}
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-0 opacity-20">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="#2e7d32" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VÌ SAO CHỌN TRUNG KIÊN - 2 CỘT THẲNG HÀNG */}
        <section className="relative py-10 md:py-12 bg-[#0f0f10] !text-white overflow-hidden">
          {/* Glow nền nhẹ */}
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[520px] h-[280px] bg-[#18631c]/20 blur-[130px] rounded-full" />

          <div className="max-w-[1200px] mx-auto px-5 md:px-8 relative z-10">
            {/* TITLE */}
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-4xl font-bold tracking-tight !text-white">
                Vì sao khách hàng chọn <span className="text-[#4caf50]">Trung Kiên?</span>
              </h2>
              <p className="text-gray-300 mt-2 text-sm md:text-base">
                Không chỉ là thu mua – chúng tôi mang lại giá trị thật
              </p>
            </div>

            {/* 2 CỘT THẲNG HÀNG (2x2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {[
                {
                  title: "Giá cao hơn thị trường",
                  desc: "Cam kết thu mua cao hơn 20–30%, không ép giá, thanh toán ngay.",
                  icon: (
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="12" y1="1" x2="12" y2="23" />
                      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                    </svg>
                  ),
                },
                {
                  title: "Có mặt chỉ sau 30 phút",
                  desc: "Đội ngũ di chuyển nhanh, khảo sát và chốt giá ngay tại chỗ.",
                  icon: (
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                  ),
                },
                {
                  title: "Trọn gói từ A–Z",
                  desc: "Miễn phí tháo dỡ, bốc xếp, xe tải vận chuyển và dọn dẹp.",
                  icon: (
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="3" width="15" height="13" rx="2" />
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                  ),
                },
                {
                  title: "Uy tín lâu năm",
                  desc: "Hơn 10.000 khách hàng tin tưởng, phục vụ liên tục 24/7.",
                  icon: (
                    <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" />
                    </svg>
                  ),
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group flex items-center gap-4 bg-[#1a1a1c]/60 border border-white/10 hover:border-[#4caf50]/50 hover:bg-[#1a1a1c]/90 backdrop-blur-md rounded-2xl p-4 md:p-5 transition-all duration-300 hover:-translate-y-0.5"
                >
                  {/* Icon tròn/bo mềm bên trái */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-[#18631c] to-[#2e7d32] border border-[#4caf50]/30 flex items-center justify-center shadow-[0_4px_14px_rgba(24,99,28,0.4)] group-hover:scale-105 transition-transform">
                    {item.icon}
                  </div>

                  {/* Nội dung nằm ngang bên phải */}
                  <div className="min-w-0">
                    <h3 className="text-lg md:text-xl font-bold !text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-[15px] mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="text-center mt-8">
              <a
                href="tel:0398771444"
                className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#18631c] to-[#2e7d32] hover:from-[#2e7d32] hover:to-[#18631c] px-8 py-3.5 rounded-full font-bold text-base md:text-lg text-white shadow-[0_8px_20px_rgba(24,99,28,0.35)] border border-[#4caf50]/30 transition-all hover:scale-105"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                GỌI NGAY: 0398.771.444
              </a>
            </div>
          </div>
        </section>



        {/* ================= ĐÁNH GIÁ CỦA KHÁCH HÀNG ================= */}
        <section className="py-6 md:py-8 bg-gray-50 overflow-hidden relative">
          {/* Họa tiết nền */}
          <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent"></div>

          <div className="max-w-[1400px] mx-auto px-5 md:px-10 relative z-10">

            {/* Tiêu đề */}
            <div className="text-center mb-16 md:mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-[#111827] uppercase leading-tight tracking-tight">
                Khách Hàng Nói Về <span className="text-[#18631c]">Trung Kiên</span>
              </h2>
              <div className="w-20 h-1.5 bg-gradient-to-r from-[#18631c] to-[#2e7d32] mx-auto mt-4 rounded-full"></div>
            </div>

            <div className="relative">
              {/* Lưới Slider */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 transition-opacity duration-500 pt-8">
                {getVisibleReviews().map((review) => (
                  <div key={review.id} className="bg-white rounded-[32px] px-8 pb-10 pt-14 shadow-sm border border-gray-100 hover:border-[#18631c]/20 hover:shadow-[0_20px_40px_rgba(136,13,17,0.08)] transition-all duration-500 relative flex flex-col justify-between h-full group hover:-translate-y-2">

                    {/* AVATAR NỔI LÊN TRÊN */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-white shadow-xl group-hover:ring-[#18631c]/20 transition-all bg-[#111827] flex items-center justify-center">
                        {review.avatar ? (
                          <img
                            src={review.avatar}
                            alt={review.name}
                            className="w-full h-full object-cover"
                            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextElementSibling.style.display = 'flex'; }}
                          />
                        ) : null}
                        {/* Chữ cái thay thế nếu lỗi ảnh */}
                        <div className="w-full h-full text-white font-bold text-3xl uppercase flex items-center justify-center" style={{ display: review.avatar ? 'none' : 'flex' }}>
                          {review.name.charAt(0)}
                        </div>
                      </div>
                    </div>

                    {/* Dấu ngoặc kép chìm */}
                    <div className="text-8xl font-serif text-[#18631c]/5 absolute top-10 left-6 select-none pointer-events-none transition-transform group-hover:-translate-y-2 group-hover:-translate-x-2">"</div>

                    {/* Nội dung Review */}
                    <div className="relative z-10 text-center flex-grow flex flex-col items-center">
                      <div className="flex gap-1 mb-6 justify-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <svg key={star} className="w-5 h-5 text-[#18631c]" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                        ))}
                      </div>

                      <p className="text-gray-700 italic font-medium leading-relaxed mb-8 text-base min-h-[120px] flex items-center justify-center">
                        "{review.comment}"
                      </p>
                    </div>

                    {/* Thông tin Khách hàng */}
                    <div className="text-center pt-6 border-t border-dashed border-gray-200">
                      <h3 className="font-bold text-[#111827] text-[18px] leading-tight mb-1">{review.name}</h3>
                      <span className="text-[#18631c] font-bold tracking-widest text-[11px] uppercase bg-[#18631c]/5 px-3 py-1 rounded-full inline-block mt-1">
                        {review.role}
                      </span>
                    </div>

                  </div>
                ))}
              </div>

              {/* Nút chuyển Slide */}
              <div className="flex items-center justify-center gap-3 mt-16">
                {[...Array(totalReviewSlides)].map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentReviewSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${idx === currentReviewSlide ? 'w-10 bg-[#18631c] shadow-[0_4px_10px_rgba(136,13,17,0.3)]' : 'w-2.5 bg-gray-300 hover:bg-gray-400'}`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>




        {/* KÊU GỌI HÀNH ĐỘNG DƯỚI CÙNG */}
        <section className="py-6 md:py-8 bg-[url('https://images.unsplash.com/photo-1541889025078-450f78235e23?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-fixed bg-center relative">
          <div className="absolute inset-0 bg-gradient-to-b from-[#111827]/90 to-[#111827]/70 backdrop-blur-sm"></div>
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10 text-white">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight !text-[#48ef52]">Bạn Đang Có Sản Phẩm Cần Thanh Lý?</h2>
            <p className="text-xl font-medium text-gray-300 mb-10 leading-relaxed">
              Gửi hình ảnh qua Zalo, Nhận báo giá trong <span className="font-bold text-[#48ef52]">5 Phút</span>. <br className="hidden md:block" />
              Thu mua không ép giá - Dọn dẹp sạch sẽ - Tiền trao cháo múc ngay lập tức.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="tel:0398771444" className="bg-[#18631c] text-white hover:bg-[#2e7d32] font-bold uppercase px-8 py-5 rounded-xl shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-3">
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                Gọi Hotline
              </a>
              <a href="https://zalo.me/0398771444" target="_blank" rel="noopener noreferrer" className="bg-[#0068ff] text-white hover:bg-[#0052cc] font-bold uppercase px-8 py-5 rounded-xl shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center p-0.5 overflow-hidden shadow-sm">
                  <img
                    src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg"
                    alt="Zalo"
                    className="w-full h-full object-contain"
                  />
                </div>
                Gửi Hình Zalo
              </a>
            </div>
          </div>
        </section>

        {/* BẢNG SO SÁNH VỚI ĐỐI THỦ (CONTENT & SEARCH INTENT) */}
        <CompetitorComparison />

        {/* 4 TIÊU CHÍ ĐỊNH GIÁ & TƯ VẤN CHUYÊN GIA */}
        <ValuationCriteria />

        {/* BẢNG GIÁ VÀ CÂU HỎI THƯỜNG GẶP (ON-PAGE SEO & RICH SNIPPETS) */}
        <section className="py-8 bg-white border-t border-gray-100">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10">
            <PriceTable
              title="Bảng Giá Thu Mua Đồ Cũ Tham Khảo Tại TPHCM"
              subtitle="Mức giá thực tế được khảo sát trực tiếp dựa trên tình trạng thiết bị, thương hiệu và số lượng. Đồ Cũ Trung Kiên cam kết định giá cao nhất thị trường!"
              items={homePriceItems}
            />
            <FAQAccordion
              title="Câu Hỏi Thường Gặp Về Dịch Vụ Thu Mua Đồ Cũ Trung Kiên"
              faqs={homeFaqs}
            />
          </div>
        </section>

        {/* KHU VỰC THU MUA TẬN NƠI (LOCAL SEO PHỦ 24 QUẬN HUYỆN) */}
        <CoverageArea />

        {/* NEWS SECTION */}
        <section className="pt-1 pb-1 md:pt-1 md:pb-1 bg-gray-50" id="tin-tuc">
          <div className="max-w-[1400px] mx-auto px-5 md:px-10">

            {/* HEADER */}
            <div className="text-center mb-5 md:mb-6">
              <h2 className="text-3xl md:text-5xl font-bold text-[#111827] uppercase">
                Cập Nhật Tin Tức <span className="text-[#2e7d32]">Mới Nhất</span>
              </h2>

              <div className="w-20 h-1 bg-[#2e7d32] mx-auto mt-4 rounded-full"></div>
            </div>

            {/* DATA */}
            {(() => {
              const news = newsPosts;

              return (
                <>
                  {/* GRID */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                    {news.map((item) => (
                      <Link
                        key={item.id}
                        href={item.slug}
                        className="group bg-white rounded-[24px] overflow-hidden border border-gray-100 shadow-sm hover:shadow-[0_20px_40px_rgba(136,13,17,0.12)] transition-all duration-500 hover:-translate-y-2 hover:border-[#18631c]/30"
                      >

                        {/* IMAGE - ĐÃ TĂNG CHIỀU CAO TRÊN DESKTOP */}
                        <div className="relative h-56 md:h-72 lg:h-80 overflow-hidden bg-gray-100">
                          <img
                            src={item.image}
                            alt={item.title}
                            // w-full h-full object-cover là bắt buộc để ảnh ko bị méo
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://images.unsplash.com/photo-1541889025078-450f78235e23?q=80&w=800&auto=format&fit=crop";
                            }}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>

                        {/* CONTENT */}
                        <div className="p-5 md:p-8 bg-white relative">
                          <div className="absolute -top-7 right-6 bg-[#18631c] text-white px-4 py-2 rounded-xl text-[12px] font-bold uppercase shadow-lg group-hover:-translate-y-1 transition-transform">
                            Bài Viết
                          </div>
                          <span className="text-xs text-[#18631c] font-bold uppercase tracking-wider">
                            Tin tức
                          </span>

                          <h3 className="font-bold text-lg text-[#111827] mt-2 mb-3 line-clamp-2 group-hover:text-[#18631c] transition-colors">
                            {item.title}
                          </h3>

                          <p className="text-gray-600 text-[15px] md:text-[17px] leading-relaxed line-clamp-3 mb-4">
                            {item.description || item.desc}
                          </p>

                          <div className="text-[#2e7d32] font-bold text-sm tracking-wide flex items-center gap-2 group-hover:text-[#111827]">
                            Xem chi tiết
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="text-center mt-10 md:mt-12">
                    <Link
                      href="/tin-tuc"
                      className="inline-flex items-center justify-center text-white font-bold px-8 py-4 rounded-xl bg-[#18631c] transition"
                    >
                      XEM TẤT CẢ TIN TỨC →
                    </Link>
                  </div>
                </>
              );
            })()}

          </div>
        </section>

      </main >
    </div >
  );
}