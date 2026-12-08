import Link from 'next/link';

// Khối liên kết nội bộ giữa các trang thanh lý theo quận
// type: 'nha-hang' | 'quan-an'; current: số quận đang xem (vd '3'), bỏ trống ở trang tổng
const DISTRICTS = ['1', '2', '3', '5', '10'];
const LABELS = { 'nha-hang': 'Nhà Hàng', 'quan-an': 'Quán Ăn' };

export default function DistrictLinks({ type, current }) {
  const other = type === 'nha-hang' ? 'quan-an' : 'nha-hang';
  const label = LABELS[type];
  const list = DISTRICTS.filter((d) => d !== current);

  return (
    <section className="not-prose my-8 rounded-2xl border border-brand-100 bg-brand-50/50 p-5 md:p-6">
      <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-4">
        {current ? `Thanh Lý ${label} Tại Các Quận Khác` : `Thanh Lý ${label} Theo Quận Tại TP.HCM`}
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
        {list.map((d) => (
          <li key={d}>
            <Link
              href={`/thanh-ly-${type}-tai-quan-${d}`}
              className="text-brand-600 font-semibold hover:underline"
            >
              Thanh lý {label.toLowerCase()} tại Quận {d}
            </Link>
          </li>
        ))}
      </ul>
      <p className="text-sm text-gray-700">
        {current ? (
          <>
            Bạn kinh doanh mô hình {type === 'nha-hang' ? 'quán ăn nhỏ (quán cơm, phở, bún)' : 'nhà hàng quy mô lớn'}? Xem trang{' '}
            <Link href={`/thanh-ly-${other}-tai-quan-${current}`} className="text-brand-600 font-semibold hover:underline">
              thanh lý {LABELS[other].toLowerCase()} tại Quận {current}
            </Link>{' '}
            hoặc dịch vụ{' '}
            <Link href={`/thanh-ly-${type}`} className="text-brand-600 font-semibold hover:underline">
              thanh lý {label.toLowerCase()} trọn gói TP.HCM
            </Link>.
          </>
        ) : (
          <>
            Xem thêm:{' '}
            <Link href={`/thanh-ly-${other}`} className="text-brand-600 font-semibold hover:underline">
              thanh lý {LABELS[other].toLowerCase()} TP.HCM
            </Link>.
          </>
        )}
      </p>
    </section>
  );
}
