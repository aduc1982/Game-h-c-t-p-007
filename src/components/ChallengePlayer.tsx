import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  GripVertical,
  Lightbulb,
  Link2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Challenge, DataNode } from '../types/game';
import {
  GradeResult,
  gradeCodeLockAnswer,
  gradeInputAnswer,
  gradeMatchPairsAnswer,
  gradeOrderStepsAnswer,
  gradeSpotErrorAnswer,
} from '../utils/mathGrader';
import { MathDiagram } from './MathDiagram';

export interface ChallengeSolveReport {
  challengeId: string;
  solvedOnFirstTry: boolean;
  usedHint: boolean;
  viewedSolutionBeforeSolve: boolean;
  xpEarned: number;
}

interface ChallengePlayerProps {
  node: DataNode;
  challenges: Challenge[];
  playerXp: number;
  hintTokens: number;
  currentStreak: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onConsumeHintToken: () => void;
  onChallengeSolved: (report: ChallengeSolveReport) => void;
  onAttemptWrong: () => void;
  onCompleteNode: (reports: ChallengeSolveReport[]) => void;
  onExitToMap: () => void;
}

function deterministicShuffle<T>(items: T[], seedStr: string, ensureDifferentId?: (arr: T[]) => boolean): T[] {
  const copy = [...items];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  if (ensureDifferentId && copy.length > 1 && !ensureDifferentId(copy)) {
    const tmp = copy[0];
    copy[0] = copy[1];
    copy[1] = tmp;
  }
  return copy;
}

export const ChallengePlayer: React.FC<ChallengePlayerProps> = ({
  node,
  challenges,
  playerXp,
  hintTokens,
  currentStreak,
  soundEnabled,
  onToggleSound,
  onConsumeHintToken,
  onChallengeSolved,
  onAttemptWrong,
  onCompleteNode,
  onExitToMap,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [reports, setReports] = useState<ChallengeSolveReport[]>([]);

  // Per-challenge interactive states
  const [inputValue, setInputValue] = useState('');
  const [selectedErrorStep, setSelectedErrorStep] = useState<number | null>(null);
  const [spotCorrectionInput, setSpotCorrectionInput] = useState('');
  const [orderedStepIds, setOrderedStepIds] = useState<string[]>([]);
  const [draggedStepId, setDraggedStepId] = useState<string | null>(null);
  const [activeLeftPairId, setActiveLeftPairId] = useState<string | null>(null);
  const [pairMapping, setPairMapping] = useState<Record<string, string>>({});
  const [codeLockValues, setCodeLockValues] = useState<Record<string, string>>({});

  // Pedagogical feedback states
  const [attempts, setAttempts] = useState(0);
  const [revealedHintsCount, setRevealedHintsCount] = useState(0);
  const [showSolution, setShowSolution] = useState(false);
  const [viewedSolutionBeforeSolve, setViewedSolutionBeforeSolve] = useState(false);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [isSolved, setIsSolved] = useState(false);

  const challenge = challenges[currentIndex];

  // Shuffled right options for match-pairs
  const shuffledRightOptions = useMemo(() => {
    if (!challenge?.matchPairsConfig) return [];
    return deterministicShuffle(
      challenge.matchPairsConfig.pairs.map((p) => p.right),
      challenge.id + '-pairs'
    );
  }, [challenge]);

  // Reset per-challenge state whenever challenge changes
  useEffect(() => {
    if (!challenge) return;
    setInputValue('');
    setSelectedErrorStep(null);
    setSpotCorrectionInput('');
    setActiveLeftPairId(null);
    setPairMapping({});
    setCodeLockValues({});
    setAttempts(0);
    setRevealedHintsCount(0);
    setShowSolution(false);
    setViewedSolutionBeforeSolve(false);
    setGradeResult(null);
    setIsSolved(false);

    if (challenge.orderStepsConfig) {
      const correctIds = challenge.orderStepsConfig.correctSteps.map((s) => s.id);
      const shuffled = deterministicShuffle(
        correctIds,
        challenge.id + '-order',
        (arr) => arr.some((id, idx) => id !== correctIds[idx])
      );
      setOrderedStepIds(shuffled);
    } else {
      setOrderedStepIds([]);
    }
  }, [challenge]);

  if (!challenge) return null;

  const progressPercent = Math.round(
    ((currentIndex + (isSolved ? 1 : 0)) / challenges.length) * 100
  );

  const handleCheckAnswer = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (isSolved) return;

    let result: GradeResult;

    if (challenge.type === 'input' && challenge.inputConfig) {
      result = gradeInputAnswer(inputValue, challenge.inputConfig);
    } else if (challenge.type === 'spot-error' && challenge.spotErrorConfig) {
      result = gradeSpotErrorAnswer(
        selectedErrorStep,
        spotCorrectionInput,
        challenge.spotErrorConfig
      );
    } else if (challenge.type === 'order-steps' && challenge.orderStepsConfig) {
      result = gradeOrderStepsAnswer(orderedStepIds, challenge.orderStepsConfig);
    } else if (challenge.type === 'match-pairs' && challenge.matchPairsConfig) {
      result = gradeMatchPairsAnswer(pairMapping, challenge.matchPairsConfig);
    } else if (challenge.type === 'code-lock' && challenge.codeLockConfig) {
      result = gradeCodeLockAnswer(codeLockValues, challenge.codeLockConfig);
    } else {
      return;
    }

    setGradeResult(result);

    if (!result.valid) {
      return;
    }

    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (result.isCorrect) {
      const solvedOnFirstTry = nextAttempts === 1;
      const usedHint = revealedHintsCount > 0;
      const xpMultiplier = viewedSolutionBeforeSolve ? 0.5 : usedHint ? 0.85 : 1;
      const streakBonus = solvedOnFirstTry && !usedHint ? Math.min(currentStreak * 5, 15) : 0;
      const xpEarned = Math.max(10, Math.round(challenge.baseXp * xpMultiplier) + streakBonus);

      const report: ChallengeSolveReport = {
        challengeId: challenge.id,
        solvedOnFirstTry,
        usedHint,
        viewedSolutionBeforeSolve,
        xpEarned,
      };

      setIsSolved(true);
      setReports((prev) => [...prev, report]);
      onChallengeSolved(report);
    } else {
      onAttemptWrong();
    }
  };

  const handleRevealHint = () => {
    if (revealedHintsCount >= challenge.hints.length) return;
    // Free after at least 1 wrong attempt, or consumes 1 hint token if available proactively
    if (attempts === 0 && hintTokens > 0) {
      onConsumeHintToken();
    }
    setRevealedHintsCount((prev) => prev + 1);
  };

  const handleToggleSolution = () => {
    if (attempts === 0) return;
    if (!isSolved && !showSolution) {
      setViewedSolutionBeforeSolve(true);
    }
    setShowSolution((prev) => !prev);
  };

  const handleMoveStep = (index: number, direction: -1 | 1) => {
    if (isSolved) return;
    const target = index + direction;
    if (target < 0 || target >= orderedStepIds.length) return;
    const next = [...orderedStepIds];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    setOrderedStepIds(next);
  };

  const handleDropStep = (targetId: string) => {
    if (isSolved || !draggedStepId || draggedStepId === targetId) return;
    const fromIdx = orderedStepIds.indexOf(draggedStepId);
    const toIdx = orderedStepIds.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const next = [...orderedStepIds];
    next.splice(fromIdx, 1);
    next.splice(toIdx, 0, draggedStepId);
    setOrderedStepIds(next);
    setDraggedStepId(null);
  };

  const handlePairRightClick = (rightLabel: string) => {
    if (isSolved || !activeLeftPairId) return;
    setPairMapping((prev) => {
      const updated = { ...prev };
      // Unassign if rightLabel was already assigned to another left item
      for (const k of Object.keys(updated)) {
        if (updated[k] === rightLabel) {
          delete updated[k];
        }
      }
      updated[activeLeftPairId] = rightLabel;
      return updated;
    });
    // Auto-advance to next unpaired left item for smooth flow
    if (challenge.matchPairsConfig) {
      const remaining = challenge.matchPairsConfig.pairs.find(
        (p) => p.id !== activeLeftPairId && !pairMapping[p.id]
      );
      setActiveLeftPairId(remaining ? remaining.id : null);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < challenges.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      onCompleteNode(reports);
    }
  };

  const canRevealHint =
    revealedHintsCount < challenge.hints.length && (attempts > 0 || hintTokens > 0);

  return (
    <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      {/* Compact Gameplay HUD */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] px-4 py-3.5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={onExitToMap}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Bản đồ</span>
            </button>
            <div className="truncate">
              <p className="text-xs text-slate-400 truncate">
                {node.semester} · {node.codeName}: {node.title}
              </p>
              <p className="text-xs sm:text-sm font-semibold text-slate-100 truncate">
                Câu {currentIndex + 1}/{challenges.length} · Độ khó: {challenge.difficulty}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono-math shrink-0">
            <span className="text-cyan-300 tabular-nums">{playerXp} XP</span>
            <span className="text-amber-300 tabular-nums">{hintTokens} gợi ý</span>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
              className="rounded-lg border border-slate-800 p-1.5 text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-cyan-400" />
              ) : (
                <VolumeX className="h-4 w-4 text-slate-500" />
              )}
            </button>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
          <div
            className="h-full rounded-full bg-cyan-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </section>

      {/* Main Challenge Stage */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1628] p-5 sm:p-8 space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-cyan-400">
            {challenge.topic} · {challenge.difficulty} · +{challenge.baseXp} XP
          </p>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-50">
            {challenge.title}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-slate-200 pt-1">
            {challenge.prompt}
          </p>
        </div>

        {/* Optional SVG Diagram */}
        {challenge.diagram && <MathDiagram diagram={challenge.diagram} />}

        {/* Interactive Mode Surface */}
        <form onSubmit={handleCheckAnswer} className="space-y-5">
          {/* 1. INPUT MODE */}
          {challenge.type === 'input' && challenge.inputConfig && (
            <div className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="relative flex-1 max-w-md">
                  <input
                    type="text"
                    value={inputValue}
                    disabled={isSolved}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Nhập đáp án của bạn..."
                    className="w-full rounded-xl border border-slate-700 bg-[#070D18] px-4 py-3 font-mono-math text-base text-slate-50 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-70"
                  />
                </div>
                {challenge.inputConfig.unitLabel && (
                  <span className="text-sm font-medium text-slate-300">
                    Đơn vị: <span className="font-mono-math text-cyan-300">{challenge.inputConfig.unitLabel}</span>
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">{challenge.inputConfig.formatHint}</p>
            </div>
          )}

          {/* 2. SPOT-ERROR MODE */}
          {challenge.type === 'spot-error' && challenge.spotErrorConfig && (
            <div className="space-y-5">
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-slate-200">
                  Bước A: Chọn bước ĐẦU TIÊN bị sai trong bài giải mẫu:
                </p>
                <div className="space-y-2.5">
                  {challenge.spotErrorConfig.steps.map((step, idx) => {
                    const selected = selectedErrorStep === idx;
                    return (
                      <button
                        key={step.label}
                        type="button"
                        disabled={isSolved}
                        onClick={() => setSelectedErrorStep(idx)}
                        className={`w-full text-left rounded-xl border px-4 py-3 transition-colors flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 ${
                          selected
                            ? 'border-cyan-400 bg-cyan-950/35 text-slate-50'
                            : 'border-slate-800 bg-[#08101E] text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span
                          className={`text-xs font-semibold shrink-0 ${
                            selected ? 'text-cyan-300' : 'text-slate-400'
                          }`}
                        >
                          {step.label}
                        </span>
                        <span className="font-mono-math text-sm break-words">
                          {step.content}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="spot-correction-input"
                  className="block text-sm font-medium text-slate-200"
                >
                  Bước B: {challenge.spotErrorConfig.correctionPrompt}
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <input
                    id="spot-correction-input"
                    type="text"
                    disabled={isSolved}
                    value={spotCorrectionInput}
                    onChange={(e) => setSpotCorrectionInput(e.target.value)}
                    placeholder="Nhập kết quả đúng..."
                    className="w-full max-w-md rounded-xl border border-slate-700 bg-[#070D18] px-4 py-3 font-mono-math text-base text-slate-50 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 disabled:opacity-70"
                  />
                  {challenge.spotErrorConfig.correctionInput.unitLabel && (
                    <span className="text-sm text-slate-300">
                      ({challenge.spotErrorConfig.correctionInput.unitLabel})
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  {challenge.spotErrorConfig.correctionInput.formatHint}
                </p>
              </div>
            </div>
          )}

          {/* 3. ORDER-STEPS MODE */}
          {challenge.type === 'order-steps' && challenge.orderStepsConfig && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Dùng nút mũi tên Lên / Xuống hoặc kéo thả để sắp xếp đúng trình tự từ trên xuống dưới.
              </p>
              <div className="space-y-2.5">
                {orderedStepIds.map((id, idx) => {
                  const stepObj = challenge.orderStepsConfig?.correctSteps.find(
                    (s) => s.id === id
                  );
                  if (!stepObj) return null;
                  return (
                    <div
                      key={id}
                      draggable={!isSolved}
                      onDragStart={() => setDraggedStepId(id)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleDropStep(id)}
                      className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-colors ${
                        draggedStepId === id
                          ? 'border-cyan-400 bg-cyan-950/30'
                          : 'border-slate-800 bg-[#08101E]'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <span className="mt-0.5 text-slate-500 hidden sm:inline-flex cursor-grab">
                          <GripVertical className="h-4 w-4" />
                        </span>
                        <span className="font-mono-math text-xs font-bold text-cyan-400 mt-0.5 shrink-0">
                          {idx + 1}.
                        </span>
                        <p className="text-sm leading-relaxed text-slate-200">{stepObj.text}</p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          disabled={isSolved || idx === 0}
                          onClick={() => handleMoveStep(idx, -1)}
                          aria-label={`Đưa bước ${idx + 1} lên`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 disabled:opacity-35 transition-colors"
                        >
                          <ArrowUp className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          disabled={isSolved || idx === orderedStepIds.length - 1}
                          onClick={() => handleMoveStep(idx, 1)}
                          aria-label={`Đưa bước ${idx + 1} xuống`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200 hover:bg-slate-800 disabled:opacity-35 transition-colors"
                        >
                          <ArrowDown className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* 4. MATCH-PAIRS MODE */}
          {challenge.type === 'match-pairs' && challenge.matchPairsConfig && (
            <div className="space-y-3">
              <p className="text-xs text-slate-400">
                Chọn một mục bên trái, sau đó chọn đáp án tương ứng bên phải để ghép cặp. Bấm lại vào cặp đã ghép nếu muốn đổi.
              </p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Left Column */}
                <div className="space-y-2.5">
                  {challenge.matchPairsConfig.pairs.map((pair, idx) => {
                    const isSelected = activeLeftPairId === pair.id;
                    const pairedRight = pairMapping[pair.id];
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isSolved}
                        onClick={() =>
                          setActiveLeftPairId(isSelected ? null : pair.id)
                        }
                        className={`w-full text-left rounded-xl border px-4 py-3 transition-colors ${
                          isSelected
                            ? 'border-cyan-400 bg-cyan-950/35'
                            : pairedRight
                              ? 'border-emerald-500/40 bg-emerald-950/15'
                              : 'border-slate-800 bg-[#08101E] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-math text-sm font-semibold text-slate-100">
                            {idx + 1}. {pair.left}
                          </span>
                          {pairedRight && (
                            <Link2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          )}
                        </div>
                        {pairedRight && (
                          <p className="mt-1.5 text-xs text-emerald-300">
                            Đã ghép: {pairedRight}
                          </p>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Right Column */}
                <div className="space-y-2.5">
                  {shuffledRightOptions.map((rightText) => {
                    const assignedToIdx = challenge.matchPairsConfig!.pairs.findIndex(
                      (p) => pairMapping[p.id] === rightText
                    );
                    const isAssigned = assignedToIdx !== -1;

                    return (
                      <button
                        key={rightText}
                        type="button"
                        disabled={isSolved || !activeLeftPairId}
                        onClick={() => handlePairRightClick(rightText)}
                        className={`w-full text-left rounded-xl border px-4 py-3 transition-colors flex items-center justify-between gap-2 ${
                          isAssigned
                            ? 'border-emerald-500/40 bg-emerald-950/15 text-emerald-100'
                            : activeLeftPairId
                              ? 'border-cyan-500/40 bg-[#0A1529] text-slate-100 hover:border-cyan-400'
                              : 'border-slate-800 bg-[#08101E] text-slate-300'
                        } disabled:cursor-default`}
                      >
                        <span className="text-sm">{rightText}</span>
                        {isAssigned && (
                          <span className="font-mono-math text-xs font-bold text-emerald-400 shrink-0">
                            #{assignedToIdx + 1}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* 5. CODE-LOCK MODE */}
          {challenge.type === 'code-lock' && challenge.codeLockConfig && (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {challenge.codeLockConfig.slots.map((slot) => (
                <div
                  key={slot.key}
                  className="rounded-xl border border-slate-800 bg-[#08101E] p-4 space-y-2"
                >
                  <label
                    htmlFor={`lock-slot-${slot.key}`}
                    className="block text-xs font-medium text-slate-300"
                  >
                    <span className="font-mono-math font-bold text-cyan-300 mr-1.5">
                      [{slot.key}]
                    </span>
                    {slot.label}
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id={`lock-slot-${slot.key}`}
                      type="text"
                      inputMode="numeric"
                      disabled={isSolved}
                      value={codeLockValues[slot.key] ?? ''}
                      onChange={(e) =>
                        setCodeLockValues((prev) => ({
                          ...prev,
                          [slot.key]: e.target.value,
                        }))
                      }
                      placeholder="?"
                      className="w-full rounded-lg border border-slate-700 bg-[#070D18] px-3 py-2.5 text-center font-mono-math text-lg font-bold text-slate-50 placeholder:text-slate-600 focus:border-cyan-400 focus:outline-none"
                    />
                    {slot.unit && (
                      <span className="font-mono-math text-sm text-slate-400">
                        {slot.unit}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Feedback Banner */}
          {gradeResult && (
            <div
              role="status"
              className={`rounded-xl border p-4 flex items-start gap-3 text-sm ${
                gradeResult.isCorrect
                  ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-100'
                  : gradeResult.isAlmost
                    ? 'border-amber-500/40 bg-amber-950/25 text-amber-100'
                    : 'border-rose-500/40 bg-rose-950/25 text-rose-100'
              }`}
            >
              {gradeResult.isCorrect ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    gradeResult.isAlmost ? 'text-amber-400' : 'text-rose-400'
                  }`}
                />
              )}
              <div>
                <p className="font-semibold">
                  {gradeResult.isCorrect
                    ? 'Chính xác'
                    : gradeResult.isAlmost
                      ? 'Gần chính xác'
                      : gradeResult.valid
                        ? 'Chưa chính xác'
                        : 'Cần bổ sung dữ liệu'}
                </p>
                <p className="mt-0.5 leading-relaxed opacity-95">{gradeResult.feedback}</p>
              </div>
            </div>
          )}

          {/* Action Bar: Check / Hints / Solution / Next */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <div className="flex flex-wrap items-center gap-2.5">
              {!isSolved && (
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 whitespace-nowrap"
                >
                  <span>Kiểm tra đáp án</span>
                </button>
              )}

              {!isSolved && revealedHintsCount < challenge.hints.length && (
                <button
                  type="button"
                  disabled={!canRevealHint}
                  onClick={handleRevealHint}
                  className="inline-flex items-center gap-2 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-200 hover:bg-amber-500/20 disabled:opacity-45 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  <Lightbulb className="h-4 w-4 text-amber-400" />
                  <span>
                    Gợi ý nấc {revealedHintsCount + 1}
                    {attempts === 0 ? ' (1 thẻ)' : ' (Miễn phí)'}
                  </span>
                </button>
              )}

              {attempts >= 1 && (
                <button
                  type="button"
                  onClick={handleToggleSolution}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors whitespace-nowrap"
                >
                  <BookOpen className="h-4 w-4 text-cyan-400" />
                  <span>
                    {showSolution ? 'Ẩn lời giải chi tiết' : 'Xem lời giải chi tiết'}
                  </span>
                </button>
              )}
            </div>

            {isSolved && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap"
              >
                <span>
                  {currentIndex + 1 < challenges.length ? 'Thử thách tiếp theo' : 'Hoàn tất chặng'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </form>

        {/* Tiered Hints Panel */}
        {revealedHintsCount > 0 && (
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4 space-y-2.5">
            <p className="text-xs font-semibold text-amber-300">
              Gợi ý theo nấc ({revealedHintsCount}/{challenge.hints.length})
            </p>
            {challenge.hints.slice(0, revealedHintsCount).map((hint, i) => (
              <p key={i} className="text-sm text-amber-100/95 leading-relaxed">
                <span className="font-semibold text-amber-300">Nấc {i + 1}:</span> {hint}
              </p>
            ))}
          </div>
        )}

        {/* Detailed Solution Panel (unlocked after at least 1 attempt) */}
        {showSolution && attempts >= 1 && (
          <div className="rounded-xl border border-slate-700 bg-[#08101E] p-5 space-y-4">
            <h2 className="font-display text-base font-bold text-cyan-300">
              Lời giải chi tiết từng bước
            </h2>
            <ol className="space-y-2 list-decimal pl-5 text-sm text-slate-200 leading-relaxed">
              {challenge.solution.steps.map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ol>
            <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 p-3.5 text-xs sm:text-sm text-rose-200">
              <span className="font-semibold text-rose-300">Lỗi thường gặp cần tránh: </span>
              {challenge.solution.commonMistake}
            </div>
          </div>
        )}
      </section>
    </main>
  );
};
