import React, { useState } from 'react';
import {
  Award,
  Calculator,
  CheckCircle2,
  Compass,
  Dices,
  Eye,
  Flame,
  Lock,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/challenges';
import { BadgeDefinition, PlayerProgress } from '../types/game';

interface AchievementsViewProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onToggleSound: () => void;
  onResetAll: () => void;
}

const BadgeIcon: React.FC<{ name: BadgeDefinition['iconName']; unlocked: boolean }> = ({
  name,
  unlocked,
}) => {
  const cls = `h-6 w-6 ${unlocked ? 'text-amber-400' : 'text-slate-500'}`;
  if (name === 'eye') return <Eye className={cls} />;
  if (name === 'calculator') return <Calculator className={cls} />;
  if (name === 'compass') return <Compass className={cls} />;
  if (name === 'dice') return <Dices className={cls} />;
  if (name === 'flame') return <Flame className={cls} />;
  return <ShieldCheck className={cls} />;
};

export const AchievementsView: React.FC<AchievementsViewProps> = ({
  progress,
  onUpdateName,
  onToggleSound,
  onResetAll,
}) => {
  const [nameDraft, setNameDraft] = useState(progress.playerName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const sortedBest = [...progress.history]
    .sort((a, b) => b.xpEarned - a.xpEarned || b.accuracy - a.accuracy)
    .slice(0, 8);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateName(nameDraft.trim() || 'Chuyên viên 07');
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Badges Collection */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-amber-400" />
            <h1 className="font-display text-2xl font-bold text-slate-50">
              Bộ sưu tập Huy hiệu
            </h1>
          </div>
          <span className="font-mono-math text-sm text-slate-300 tabular-nums">
            Đã mở khóa: {progress.unlockedBadges.length}/{BADGE_DEFINITIONS.length}
          </span>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = progress.unlockedBadges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`rounded-xl border p-4 transition-colors ${
                  unlocked
                    ? 'border-amber-500/40 bg-[#121D34]'
                    : 'border-slate-800 bg-[#08101E] opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-lg border border-slate-800 bg-[#0A1324] p-2.5">
                    <BadgeIcon name={badge.iconName} unlocked={unlocked} />
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      unlocked ? 'text-emerald-400' : 'text-slate-500'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Đã mở khóa
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        Chưa đạt
                      </>
                    )}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-base font-bold text-slate-100">
                  {badge.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {badge.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Local Leaderboard / Session History */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-6">
        <div className="border-b border-slate-800 pb-4">
          <h2 className="font-display text-xl font-bold text-slate-50">
            Bảng thành tích trên thiết bị
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Bảng thành tích lưu cục bộ trên thiết bị hiện tại (không cần đăng nhập, không
            kết nối máy chủ trực tuyến).
          </p>
        </div>

        {sortedBest.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            Chưa có phiên giải mã nào được ghi nhận. Hãy hoàn thành một Lõi Dữ Liệu trên
            Bản đồ để lưu kỷ lục đầu tiên!
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-xs text-slate-400">
                  <th className="py-3 pr-4 font-medium">Hạng</th>
                  <th className="py-3 pr-4 font-medium">Lõi Dữ Liệu</th>
                  <th className="py-3 pr-4 font-medium">Học kỳ</th>
                  <th className="py-3 pr-4 font-medium text-right">Độ chính xác</th>
                  <th className="py-3 pr-4 font-medium text-right">XP nhận</th>
                  <th className="py-3 font-medium text-right">Ngày chơi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {sortedBest.map((entry, idx) => (
                  <tr key={entry.id} className="text-slate-200">
                    <td className="py-3 pr-4 font-mono-math font-semibold text-amber-400 tabular-nums">
                      #{idx + 1}
                    </td>
                    <td className="py-3 pr-4 font-medium">{entry.nodeTitle}</td>
                    <td className="py-3 pr-4 text-xs text-slate-400">{entry.semester}</td>
                    <td className="py-3 pr-4 text-right font-mono-math text-emerald-400 tabular-nums">
                      {entry.accuracy}%
                    </td>
                    <td className="py-3 pr-4 text-right font-mono-math text-cyan-300 tabular-nums">
                      +{entry.xpEarned}
                    </td>
                    <td className="py-3 text-right font-mono-math text-xs text-slate-400 tabular-nums">
                      {new Date(entry.playedAt).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Profile & Reset Settings */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-6">
        <h2 className="font-display text-lg font-bold text-slate-50">
          Hồ sơ &amp; Cài đặt thiết bị
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <form onSubmit={handleSaveName} className="space-y-3">
            <label htmlFor="profile-name" className="block text-sm text-slate-300">
              Đổi biệt danh hiển thị
            </label>
            <div className="flex gap-2">
              <input
                id="profile-name"
                type="text"
                maxLength={28}
                value={nameDraft}
                onChange={(e) => setNameDraft(e.target.value)}
                className="flex-1 rounded-xl border border-slate-700 bg-[#070D18] px-3.5 py-2.5 text-sm text-slate-100 focus:border-cyan-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors whitespace-nowrap"
              >
                Lưu tên
              </button>
            </div>
            {savedNotice && (
              <p className="text-xs text-emerald-400">Đã cập nhật biệt danh thành công.</p>
            )}
          </form>

          <div className="flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#08101E] px-4 py-3">
              <div>
                <p className="text-sm font-medium text-slate-200">Âm thanh phản hồi</p>
                <p className="text-xs text-slate-400">
                  Âm báo nhẹ khi trả lời đúng, sai hoặc mở khóa lõi
                </p>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors"
              >
                {progress.soundEnabled ? (
                  <>
                    <Volume2 className="h-4 w-4 text-cyan-400" />
                    <span>Đang bật</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-4 w-4 text-slate-500" />
                    <span>Đang tắt</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-4">
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-2 rounded-xl border border-rose-500/40 bg-rose-950/20 px-4 py-2.5 text-sm font-medium text-rose-300 hover:bg-rose-950/40 transition-colors"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Đặt lại tiến trình</span>
                </button>
              ) : (
                <div className="w-full rounded-xl border border-rose-500/50 bg-rose-950/30 p-3.5 text-xs text-rose-100">
                  <p className="font-medium">
                    Bạn chắc chắn muốn xóa toàn bộ điểm XP, huy hiệu và tiến độ học tập?
                  </p>
                  <div className="mt-2.5 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmReset(false);
                        onResetAll();
                      }}
                      className="rounded-lg bg-rose-500 px-3 py-1.5 font-semibold text-white hover:bg-rose-400"
                    >
                      Xóa và đặt lại
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="rounded-lg border border-slate-700 px-3 py-1.5 text-slate-200 hover:bg-slate-800"
                    >
                      Hủy
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
