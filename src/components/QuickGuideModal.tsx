import React from 'react';
import { X } from 'lucide-react';

interface QuickGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export const QuickGuideModal: React.FC<QuickGuideModalProps> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0D1628] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 id="guide-modal-title" className="font-display text-xl font-bold text-slate-50">
            Hướng dẫn nhanh NEXUS 7
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hướng dẫn"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-slate-300">
          <div>
            <h3 className="font-display font-semibold text-cyan-300">
              1. Lộ trình ôn tập 2 Học kỳ
            </h3>
            <p className="mt-1">
              Bạn có thể chuyển đổi tự do giữa <strong>Học kỳ 1</strong> (4 Lõi Dữ Liệu) và{' '}
              <strong>Học kỳ 2</strong> (4 Lõi Dữ Liệu) trên Bản đồ. Mỗi chặng gồm 3 thử
              thách tăng dần từ <em>Khởi động</em>, <em>Tăng tốc</em> đến <em>Thử thách</em>.
            </p>
          </div>

          <div>
            <h3 className="font-display font-semibold text-cyan-300">
              2. Năm dạng thử thách tương tác
            </h3>
            <ul className="mt-1.5 list-disc pl-5 space-y-1">
              <li>
                <strong>Nhập đáp án:</strong> Hỗ trợ phân số tối giản (<code>3/20</code>), số
                thập phân (<code>0,15</code> hoặc <code>0.15</code>) và biểu thức đại số (
                <code>2x^2 + 6</code>).
              </li>
              <li>
                <strong>Tìm lỗi sai:</strong> Chọn bước đầu tiên có lỗi lập luận/dấu ngoặc và
                nhập lại kết quả đúng.
              </li>
              <li>
                <strong>Sắp xếp bước giải:</strong> Sắp xếp các thẻ lập luận theo đúng trình tự
                chứng minh bằng nút lên/xuống hoặc kéo thả.
              </li>
              <li>
                <strong>Ghép cặp tương ứng:</strong> Nối đúng cặp khái niệm, góc hoặc giá trị
                đa thức.
              </li>
              <li>
                <strong>Mở khóa 3 mã số:</strong> Giải đồng thời 3 ý liên hoàn để mở két dữ liệu.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-cyan-300">
              3. Gợi ý theo nấc &amp; Lời giải chi tiết
            </h3>
            <p className="mt-1">
              Khi trả lời chưa đúng, hệ thống sẽ khích lệ và mở quyền dùng{' '}
              <strong>Gợi ý theo nấc</strong> (Nấc 1 định hướng cách làm, Nấc 2 gợi ý bước biến
              đổi then chốt). Sau khi đã thử trả lời ít nhất 1 lần, bạn luôn có thể mở{' '}
              <strong>Lời giải chi tiết</strong> kèm mục <em>Lỗi thường gặp cần tránh</em>.
            </p>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-slate-800 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
          >
            Đã hiểu, bắt đầu ngay
          </button>
        </div>
      </div>
    </div>
  );
};
