import React, { useState } from 'react';
import { ArrowRight, BookOpen, Cpu, RotateCcw } from 'lucide-react';
import { PlayerProgress } from '../types/game';
import { DATA_NODES } from '../data/challenges';

interface StartScreenProps {
  progress: PlayerProgress;
  hasSavedSession: boolean;
  onStartContinue: (nickname: string) => void;
  onStartFresh: (nickname: string) => void;
  onOpenGuide: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  progress,
  hasSavedSession,
  onStartContinue,
  onStartFresh,
  onOpenGuide,
}) => {
  const [nickname, setNickname] = useState(progress.playerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const hk1Done = DATA_NODES.filter(
    (n) => n.semester === 'HK1' && progress.completedCoreIds.includes(n.id)
  ).length;
  const hk2Done = DATA_NODES.filter(
    (n) => n.semester === 'HK2' && progress.completedCoreIds.includes(n.id)
  ).length;

  const handlePrimarySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nickname.trim() || 'Chuyên viên 07';
    onStartContinue(trimmed);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left Hero Column */}
        <section className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1628] p-6 sm:p-10">
          <div>
            <p className="text-xs sm:text-sm font-medium text-cyan-400 tracking-wide">
              Toán lớp 7 · Học kỳ 1 &amp; Học kỳ 2 · Dành cho học sinh khá
            </p>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-50 sm:text-5xl text-balance leading-[1.12]">
              NEXUS 7: Mật Mã Toán Học
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
              Hệ thống lưu trữ tri thức NEXUS 7 bị phân mảnh thành 8 Lõi Dữ Liệu trải dài
              từ Số hữu tỉ, Hình học phẳng đến Đa thức và Xác suất. Hãy giải mã từng chặng
              qua 5 dạng tương tác tư duy để khôi phục toàn bộ hệ thống và đạt danh hiệu Vệ
              Binh Logic.
            </p>
          </div>

          <form onSubmit={handlePrimarySubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="player-nickname"
                className="block text-sm font-medium text-slate-200 mb-2"
              >
                Biệt danh của bạn (tùy chọn)
              </label>
              <input
                id="player-nickname"
                type="text"
                maxLength={28}
                value={nickname}
                onChange={(e) => setNickname(e.target.value)}
                placeholder="Ví dụ: Minh Khôi 7A"
                className="w-full rounded-xl border border-slate-700 bg-[#070D18] px-4 py-3 text-base text-slate-100 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm sm:text-base font-semibold text-slate-950 hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
              >
                <span>{hasSavedSession ? 'Tiếp tục ôn tập' : 'Bắt đầu giải mã'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {hasSavedSession && (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-medium text-slate-200 hover:bg-slate-800 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 whitespace-nowrap"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Bắt đầu mới</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenGuide}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 whitespace-nowrap"
              >
                <BookOpen className="h-4 w-4" />
                <span>Hướng dẫn nhanh</span>
              </button>
            </div>

            {confirmReset && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-950/30 p-4 text-sm text-amber-100">
                <p className="font-medium">
                  Xác nhận tạo hồ sơ mới? Toàn bộ tiến trình Lõi Dữ Liệu, XP và thành tích
                  lưu trên thiết bị sẽ được đặt lại.
                </p>
                <div className="mt-3 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onStartFresh(nickname.trim() || 'Chuyên viên 07');
                    }}
                    className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
                  >
                    Xác nhận đặt lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
                  >
                    Hủy
                  </button>
                </div>
              </div>
            )}
          </form>
        </section>

        {/* Right Overview Matrix Column */}
        <aside className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1628] p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2.5 text-slate-100">
                <Cpu className="h-5 w-5 text-cyan-400" />
                <h2 className="font-display text-lg font-semibold">
                  Cấu trúc 8 Lõi Dữ Liệu
                </h2>
              </div>
              <span className="font-mono-math text-xs text-slate-400">
                24 thử thách
              </span>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-center justify-between py-2 border-b border-slate-800/70">
                <div>
                  <p className="text-sm font-semibold text-slate-100">Học kỳ 1</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Số hữu tỉ · Góc song song · Tam giác · Biểu đồ
                  </p>
                </div>
                <span className="font-mono-math text-sm font-semibold text-cyan-300 tabular-nums">
                  {hk1Done}/4 lõi
                </span>
              </div>

              <div className="flex items-center justify-between py-2 border-b border-slate-800/70">
                <div>
                  <p className="text-sm font-semibold text-slate-100">Học kỳ 2</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Tỉ lệ thức · Đa thức · Lăng trụ · Xác suất
                  </p>
                </div>
                <span className="font-mono-math text-sm font-semibold text-cyan-300 tabular-nums">
                  {hk2Done}/4 lõi
                </span>
              </div>

              <div className="pt-2">
                <p className="text-xs font-medium text-slate-400 mb-2">
                  5 cơ chế giải mã không lặp lại
                </p>
                <p className="text-sm leading-relaxed text-slate-300">
                  Nhập đáp án chuẩn hóa · Tìm lỗi sai trong bài giải · Sắp xếp bước chứng
                  minh · Ghép cặp tính chất · Mở khóa két 3 mã số.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-800 pt-5 text-center">
            <div>
              <p className="font-mono-math text-xl font-bold text-slate-50 tabular-nums">
                {progress.xp}
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Điểm XP</p>
            </div>
            <div>
              <p className="font-mono-math text-xl font-bold text-amber-400 tabular-nums">
                {progress.completedCoreIds.length}/8
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Lõi khôi phục</p>
            </div>
            <div>
              <p className="font-mono-math text-xl font-bold text-emerald-400 tabular-nums">
                {progress.unlockedBadges.length}/6
              </p>
              <p className="text-xs text-slate-400 mt-0.5">Huy hiệu</p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};
