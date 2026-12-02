import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  Lock,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import { DATA_NODES, PERSONAL_GOALS } from '../data/challenges';
import { DataNode, PlayerProgress, SemesterId } from '../types/game';

interface MissionMapProps {
  progress: PlayerProgress;
  onSelectNode: (nodeId: string) => void;
  onClaimGoalReward: (goalId: string) => void;
}

export const MissionMap: React.FC<MissionMapProps> = ({
  progress,
  onSelectNode,
  onClaimGoalReward,
}) => {
  const [selectedSemester, setSelectedSemester] = useState<SemesterId>('HK1');

  const semesterNodes = DATA_NODES.filter((n) => n.semester === selectedSemester);
  const completedCount = progress.completedCoreIds.length;
  const overallPercent = Math.round((completedCount / DATA_NODES.length) * 100);

  const isNodeUnlocked = (node: DataNode): boolean => {
    // First node of each semester is unlocked so students can review HK1 or HK2 directly
    const indexInSemester = semesterNodes.findIndex((n) => n.id === node.id);
    if (indexInSemester <= 0) return true;
    const prevNode = semesterNodes[indexInSemester - 1];
    return progress.completedCoreIds.includes(prevNode.id);
  };

  const getGoalStatus = (goalId: string): { done: boolean; progressText: string } => {
    if (goalId === 'goal-streak-3') {
      const done = progress.personalGoals.maxStreakReached >= 3;
      const cur = Math.min(progress.personalGoals.maxStreakReached, 3);
      return { done, progressText: `${cur}/3 câu` };
    }
    if (goalId === 'goal-challenge-no-hint') {
      const done = progress.personalGoals.challengeNoHintSolved;
      return { done, progressText: done ? '1/1 hoàn thành' : '0/1 hoàn thành' };
    }
    const done = progress.personalGoals.spotErrorFirstTrySolved;
    return { done, progressText: done ? '1/1 hoàn thành' : '0/1 hoàn thành' };
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-8">
      {/* Header & Overall Progress Summary */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-medium text-slate-400">
              Chuyên viên: <span className="text-slate-100">{progress.playerName}</span> · Chuỗi đúng tốt nhất:{' '}
              <span className="font-mono-math text-cyan-300">{progress.bestStreak}</span>
            </p>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-50">
              Bản đồ Khôi phục Lõi Dữ Liệu
            </h1>
          </div>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t border-slate-800 pt-4 lg:border-t-0 lg:pt-0">
            <div>
              <p className="text-xs text-slate-400">Tiến độ cả năm</p>
              <p className="mt-1 font-mono-math text-lg sm:text-xl font-bold text-cyan-300 tabular-nums">
                {completedCount}/8 lõi ({overallPercent}%)
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Kinh nghiệm</p>
              <p className="mt-1 font-mono-math text-lg sm:text-xl font-bold text-slate-100 tabular-nums">
                {progress.xp} XP
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Thẻ gợi ý</p>
              <p className="mt-1 font-mono-math text-lg sm:text-xl font-bold text-amber-400 tabular-nums">
                {progress.hintTokens} thẻ
              </p>
            </div>
          </div>
        </div>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </section>

      {/* Semester Selector Tabs & Data Nodes Grid */}
      <section className="space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Chọn học kỳ ôn tập"
            className="inline-flex rounded-xl border border-slate-800 bg-[#0D1628] p-1 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSemester === 'HK1'}
              onClick={() => setSelectedSemester('HK1')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedSemester === 'HK1'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Học kỳ 1 (4 lõi)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedSemester === 'HK2'}
              onClick={() => setSelectedSemester('HK2')}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedSemester === 'HK2'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              Học kỳ 2 (4 lõi)
            </button>
          </div>

          <p className="text-xs sm:text-sm text-slate-400">
            {selectedSemester === 'HK1'
              ? 'Trọng tâm HK1: Số hữu tỉ, Số thực, Góc song song, Tam giác bằng nhau & Biểu đồ'
              : 'Trọng tâm HK2: Tỉ lệ thức, Đa thức một biến, Quan hệ tam giác, Lăng trụ & Xác suất'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {semesterNodes.map((node) => {
            const unlocked = isNodeUnlocked(node);
            const isCompleted = progress.completedCoreIds.includes(node.id);
            const record = progress.nodeRecords[node.id];

            return (
              <article
                key={node.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors ${
                  isCompleted
                    ? 'border-amber-500/40 bg-[#0F1A2E]'
                    : unlocked
                      ? 'border-slate-800 bg-[#0D1628] hover:border-cyan-500/50'
                      : 'border-slate-800/70 bg-[#0A111F] opacity-75'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-400">
                    <span>
                      {node.codeName} · {node.chapters}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      {isCompleted ? (
                        <span className="inline-flex items-center gap-1 text-amber-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Đã khôi phục
                        </span>
                      ) : unlocked ? (
                        <span className="text-cyan-300">Sẵn sàng giải mã</span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Lock className="h-3.5 w-3.5" />
                          Chưa mở khóa
                        </span>
                      )}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold text-slate-50">
                    {node.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    {node.subtitle}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                  <div className="flex items-center gap-4 text-xs text-slate-400 font-mono-math">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-slate-500" />
                      ~{node.estimatedMinutes} phút
                    </span>
                    <span>{node.challengeIds.length} thử thách</span>
                    {record && (
                      <span className="text-emerald-400">
                        Tốt nhất: {record.bestAccuracy}%
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onSelectNode(node.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                      !unlocked
                        ? 'cursor-not-allowed bg-slate-800 text-slate-500'
                        : isCompleted
                          ? 'border border-amber-500/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                          : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                    }`}
                  >
                    {unlocked ? (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>{isCompleted ? 'Ôn tập lại' : 'Giải mã'}</span>
                        <ChevronRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" />
                        <span>Hoàn thành lõi trước</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Personal Goals / Side Quests */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <Target className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-lg font-bold text-slate-50">
              Nhiệm vụ phụ &amp; Mục tiêu cá nhân
            </h2>
          </div>
          <span className="text-xs text-slate-400">
            Hoàn thành để nhận thêm Thẻ gợi ý &amp; XP
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {PERSONAL_GOALS.map((goal) => {
            const status = getGoalStatus(goal.id);
            const claimed = progress.personalGoals.claimedGoalIds.includes(goal.id);

            return (
              <div
                key={goal.id}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#08101E] p-4"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-mono-math">{status.progressText}</span>
                    <span className="inline-flex items-center gap-1 text-amber-300 font-mono-math">
                      <Lightbulb className="h-3.5 w-3.5" />+{goal.rewardHintTokens} gợi ý · +{goal.rewardXp} XP
                    </span>
                  </div>
                  <h3 className="mt-2 text-sm font-semibold text-slate-100">
                    {goal.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {goal.description}
                  </p>
                </div>

                <div className="mt-4">
                  {claimed ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      Đã nhận thưởng
                    </span>
                  ) : status.done ? (
                    <button
                      type="button"
                      onClick={() => onClaimGoalReward(goal.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-amber-500 px-3 py-2 text-xs font-semibold text-slate-950 hover:bg-amber-400 transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      Nhận thưởng ngay
                    </button>
                  ) : (
                    <span className="text-xs text-slate-500">Đang thực hiện</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
};
