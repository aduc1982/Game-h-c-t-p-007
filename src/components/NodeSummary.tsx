import React from 'react';
import { Award, CheckCircle2, ChevronRight, Map, RotateCcw } from 'lucide-react';
import { BADGE_DEFINITIONS } from '../data/challenges';
import { DataNode } from '../types/game';
import { ChallengeSolveReport } from './ChallengePlayer';

interface NodeSummaryProps {
  node: DataNode;
  reports: ChallengeSolveReport[];
  newlyUnlockedBadgeIds: string[];
  nextNode: DataNode | null;
  onPlayNextNode: (nodeId: string) => void;
  onReplayNode: () => void;
  onBackToMap: () => void;
}

export const NodeSummary: React.FC<NodeSummaryProps> = ({
  node,
  reports,
  newlyUnlockedBadgeIds,
  nextNode,
  onPlayNextNode,
  onReplayNode,
  onBackToMap,
}) => {
  const totalChallenges = reports.length || 1;
  const firstTryCount = reports.filter((r) => r.solvedOnFirstTry).length;
  const accuracy = Math.round((firstTryCount / totalChallenges) * 100);
  const totalXp = reports.reduce((acc, r) => acc + r.xpEarned, 0);

  const newBadges = BADGE_DEFINITIONS.filter((b) =>
    newlyUnlockedBadgeIds.includes(b.id)
  );

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <section className="rounded-2xl border border-amber-500/40 bg-[#0D1628] p-6 sm:p-8 space-y-6">
        <div className="flex items-start gap-4 border-b border-slate-800 pb-6">
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 shrink-0">
            <CheckCircle2 className="h-7 w-7 text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-semibold text-amber-400">
              {node.semester} · {node.codeName} đã được khôi phục
            </p>
            <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-slate-50">
              Hoàn thành chặng: {node.title}
            </h1>
            <p className="mt-1.5 text-sm text-slate-300">
              Bạn đã giải mã thành công toàn bộ {totalChallenges} thử thách của chặng này.
            </p>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-3 gap-4 rounded-xl border border-slate-800 bg-[#08101E] p-4 text-center">
          <div>
            <p className="font-mono-math text-2xl font-bold text-cyan-300 tabular-nums">
              +{totalXp}
            </p>
            <p className="text-xs text-slate-400 mt-1">XP nhận được</p>
          </div>
          <div>
            <p className="font-mono-math text-2xl font-bold text-emerald-400 tabular-nums">
              {accuracy}%
            </p>
            <p className="text-xs text-slate-400 mt-1">Đúng lần đầu</p>
          </div>
          <div>
            <p className="font-mono-math text-2xl font-bold text-amber-400 tabular-nums">
              {firstTryCount}/{totalChallenges}
            </p>
            <p className="text-xs text-slate-400 mt-1">Vượt bẫy ngay</p>
          </div>
        </div>

        {/* Newly Unlocked Badges */}
        {newBadges.length > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Award className="h-4 w-4" />
              <span>Huy hiệu mới mở khóa!</span>
            </div>
            <div className="space-y-2">
              {newBadges.map((b) => (
                <div key={b.id} className="text-sm text-slate-100">
                  <span className="font-semibold text-amber-200">{b.title}</span> —{' '}
                  <span className="text-slate-300">{b.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Navigation Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
            >
              <Map className="h-4 w-4" />
              <span>Về bản đồ</span>
            </button>
            <button
              type="button"
              onClick={onReplayNode}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-colors"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Chơi lại chặng</span>
            </button>
          </div>

          {nextNode && (
            <button
              type="button"
              onClick={() => onPlayNextNode(nextNode.id)}
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
            >
              <span>Chặng tiếp theo: {nextNode.codeName}</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </section>
    </main>
  );
};
