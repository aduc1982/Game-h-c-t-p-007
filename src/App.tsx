import { useEffect, useMemo, useState } from 'react';
import {
  DATA_NODES,
  PERSONAL_GOALS,
  getChallengesForNode,
} from './data/challenges';
import { PlayerProgress } from './types/game';
import {
  clearProgress,
  createInitialProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import { playFeedbackTone } from './utils/soundFx';
import { AppScreen, TopBar } from './components/TopBar';
import { StartScreen } from './components/StartScreen';
import { MissionMap } from './components/MissionMap';
import {
  ChallengePlayer,
  ChallengeSolveReport,
} from './components/ChallengePlayer';
import { NodeSummary } from './components/NodeSummary';
import { AchievementsView } from './components/AchievementsView';
import { QuickGuideModal } from './components/QuickGuideModal';

function evaluateBadges(progress: PlayerProgress): string[] {
  const unlocked = new Set(progress.unlockedBadges);
  const cores = new Set(progress.completedCoreIds);

  if (progress.personalGoals.spotErrorFirstTrySolved) {
    unlocked.add('badge-eagle-eye');
  }
  if (cores.has('hk1-so-huu-ti') && cores.has('hk2-ti-le-thuc')) {
    unlocked.add('badge-arithmetic-master');
  }
  if (
    cores.has('hk1-goc-song-song') &&
    cores.has('hk1-tam-giac-bang-nhau') &&
    cores.has('hk2-tam-giac-lang-tru')
  ) {
    unlocked.add('badge-geometry-architect');
  }
  if (cores.has('hk1-bieu-do-du-lieu') && cores.has('hk2-xac-suat')) {
    unlocked.add('badge-probability-analyst');
  }
  if (
    progress.personalGoals.maxStreakReached >= 3 &&
    progress.personalGoals.challengeNoHintSolved
  ) {
    unlocked.add('badge-persistent-explorer');
  }
  if (DATA_NODES.every((n) => cores.has(n.id))) {
    unlocked.add('badge-logic-guardian');
  }

  return Array.from(unlocked);
}

export default function App() {
  const initialLoaded = useMemo(() => loadProgress(), []);
  const [hasSavedSession, setHasSavedSession] = useState<boolean>(
    Boolean(
      initialLoaded &&
        (initialLoaded.xp > 0 ||
          initialLoaded.completedCoreIds.length > 0 ||
          initialLoaded.history.length > 0)
    )
  );
  const [progress, setProgress] = useState<PlayerProgress>(
    () => initialLoaded ?? createInitialProgress()
  );
  const [screen, setScreen] = useState<AppScreen>('start');
  const [guideOpen, setGuideOpen] = useState(false);

  const [activeNodeId, setActiveNodeId] = useState<string>(DATA_NODES[0].id);
  const [playNonce, setPlayNonce] = useState(0);
  const [lastSummaryReports, setLastSummaryReports] = useState<
    ChallengeSolveReport[]
  >([]);
  const [newlyUnlockedBadges, setNewlyUnlockedBadges] = useState<string[]>([]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeNode = useMemo(
    () => DATA_NODES.find((n) => n.id === activeNodeId) ?? DATA_NODES[0],
    [activeNodeId]
  );

  const activeChallenges = useMemo(
    () => getChallengesForNode(activeNode.id),
    [activeNode.id]
  );

  const nextNodeAfterActive = useMemo(() => {
    const idx = DATA_NODES.findIndex((n) => n.id === activeNode.id);
    if (idx === -1 || idx + 1 >= DATA_NODES.length) return null;
    return DATA_NODES[idx + 1];
  }, [activeNode.id]);

  const handleStartContinue = (nickname: string) => {
    playFeedbackTone('click', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      playerName: nickname,
    }));
    setHasSavedSession(true);
    setScreen('map');
  };

  const handleStartFresh = (nickname: string) => {
    playFeedbackTone('click', progress.soundEnabled);
    clearProgress();
    const fresh = createInitialProgress(nickname);
    setProgress(fresh);
    setHasSavedSession(false);
    setScreen('map');
  };

  const handleSelectNode = (nodeId: string) => {
    playFeedbackTone('click', progress.soundEnabled);
    setActiveNodeId(nodeId);
    setPlayNonce((n) => n + 1);
    setScreen('play');
  };

  const handleConsumeHintToken = () => {
    setProgress((prev) => ({
      ...prev,
      hintTokens: Math.max(0, prev.hintTokens - 1),
    }));
  };

  const handleAttemptWrong = () => {
    playFeedbackTone('wrong', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      currentStreak: 0,
    }));
  };

  const handleChallengeSolved = (report: ChallengeSolveReport) => {
    playFeedbackTone('correct', progress.soundEnabled);
    const challengeObj = activeChallenges.find(
      (c) => c.id === report.challengeId
    );

    setProgress((prev) => {
      const nextStreak = prev.currentStreak + 1;
      const nextBestStreak = Math.max(prev.bestStreak, nextStreak);
      const nextMaxGoalStreak = Math.max(
        prev.personalGoals.maxStreakReached,
        nextStreak
      );

      const solvedChallengeNoHint =
        prev.personalGoals.challengeNoHintSolved ||
        (challengeObj?.difficulty === 'Thử thách' && !report.usedHint);

      const solvedSpotErrorFirstTry =
        prev.personalGoals.spotErrorFirstTrySolved ||
        (challengeObj?.type === 'spot-error' && report.solvedOnFirstTry);

      const draft: PlayerProgress = {
        ...prev,
        xp: prev.xp + report.xpEarned,
        currentStreak: nextStreak,
        bestStreak: nextBestStreak,
        personalGoals: {
          ...prev.personalGoals,
          maxStreakReached: nextMaxGoalStreak,
          challengeNoHintSolved: solvedChallengeNoHint,
          spotErrorFirstTrySolved: solvedSpotErrorFirstTry,
        },
      };

      const nextBadges = evaluateBadges(draft);
      return {
        ...draft,
        unlockedBadges: nextBadges,
      };
    });
    setHasSavedSession(true);
  };

  const handleCompleteNode = (reports: ChallengeSolveReport[]) => {
    playFeedbackTone('unlock', progress.soundEnabled);
    const totalCount = reports.length || 1;
    const firstTryCount = reports.filter((r) => r.solvedOnFirstTry).length;
    const accuracy = Math.round((firstTryCount / totalCount) * 100);
    const xpEarned = reports.reduce((acc, r) => acc + r.xpEarned, 0);

    const prevBadgeSet = new Set(progress.unlockedBadges);

    setProgress((prev) => {
      const completedCoreIds = prev.completedCoreIds.includes(activeNode.id)
        ? prev.completedCoreIds
        : [...prev.completedCoreIds, activeNode.id];

      const existingRecord = prev.nodeRecords[activeNode.id];
      const nextRecord = {
        nodeId: activeNode.id,
        completedChallengeIds: activeNode.challengeIds,
        bestAccuracy: Math.max(existingRecord?.bestAccuracy ?? 0, accuracy),
        bestXp: Math.max(existingRecord?.bestXp ?? 0, xpEarned),
        attempts: (existingRecord?.attempts ?? 0) + 1,
        lastPlayedAt: new Date().toISOString(),
      };

      const historyEntry = {
        id: `${activeNode.id}-${Date.now()}`,
        nodeId: activeNode.id,
        nodeTitle: activeNode.title,
        semester: activeNode.semester,
        xpEarned,
        accuracy,
        correctFirstTryCount: firstTryCount,
        totalChallenges: totalCount,
        playedAt: new Date().toISOString(),
      };

      const draft: PlayerProgress = {
        ...prev,
        completedCoreIds,
        nodeRecords: {
          ...prev.nodeRecords,
          [activeNode.id]: nextRecord,
        },
        history: [historyEntry, ...prev.history].slice(0, 25),
      };

      const nextBadges = evaluateBadges(draft);
      const justUnlocked = nextBadges.filter((id) => !prevBadgeSet.has(id));
      setNewlyUnlockedBadges(justUnlocked);

      return {
        ...draft,
        unlockedBadges: nextBadges,
      };
    });

    setLastSummaryReports(reports);
    setHasSavedSession(true);
    setScreen('summary');
  };

  const handleClaimGoalReward = (goalId: string) => {
    const def = PERSONAL_GOALS.find((g) => g.id === goalId);
    if (!def) return;
    playFeedbackTone('unlock', progress.soundEnabled);
    setProgress((prev) => {
      if (prev.personalGoals.claimedGoalIds.includes(goalId)) return prev;
      return {
        ...prev,
        xp: prev.xp + def.rewardXp,
        hintTokens: prev.hintTokens + def.rewardHintTokens,
        personalGoals: {
          ...prev.personalGoals,
          claimedGoalIds: [...prev.personalGoals.claimedGoalIds, goalId],
        },
      };
    });
  };

  const handleToggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const handleUpdateName = (name: string) => {
    setProgress((prev) => ({
      ...prev,
      playerName: name,
    }));
  };

  const handleResetAll = () => {
    clearProgress();
    setProgress(createInitialProgress());
    setHasSavedSession(false);
    setScreen('start');
  };

  return (
    <div className="min-h-screen bg-tactical-grid text-slate-100 flex flex-col">
      <TopBar
        currentScreen={screen}
        hasStarted={hasSavedSession}
        onNavigate={(target) => setScreen(target)}
        onOpenGuide={() => setGuideOpen(true)}
      />

      <div className="flex-1">
        {screen === 'start' && (
          <StartScreen
            progress={progress}
            hasSavedSession={hasSavedSession}
            onStartContinue={handleStartContinue}
            onStartFresh={handleStartFresh}
            onOpenGuide={() => setGuideOpen(true)}
          />
        )}

        {screen === 'map' && (
          <MissionMap
            progress={progress}
            onSelectNode={handleSelectNode}
            onClaimGoalReward={handleClaimGoalReward}
          />
        )}

        {screen === 'play' && (
          <ChallengePlayer
            key={`${activeNode.id}-${playNonce}`}
            node={activeNode}
            challenges={activeChallenges}
            playerXp={progress.xp}
            hintTokens={progress.hintTokens}
            currentStreak={progress.currentStreak}
            soundEnabled={progress.soundEnabled}
            onToggleSound={handleToggleSound}
            onConsumeHintToken={handleConsumeHintToken}
            onChallengeSolved={handleChallengeSolved}
            onAttemptWrong={handleAttemptWrong}
            onCompleteNode={handleCompleteNode}
            onExitToMap={() => setScreen('map')}
          />
        )}

        {screen === 'summary' && (
          <NodeSummary
            node={activeNode}
            reports={lastSummaryReports}
            newlyUnlockedBadgeIds={newlyUnlockedBadges}
            nextNode={nextNodeAfterActive}
            onPlayNextNode={handleSelectNode}
            onReplayNode={() => handleSelectNode(activeNode.id)}
            onBackToMap={() => setScreen('map')}
          />
        )}

        {screen === 'achievements' && (
          <AchievementsView
            progress={progress}
            onUpdateName={handleUpdateName}
            onToggleSound={handleToggleSound}
            onResetAll={handleResetAll}
          />
        )}
      </div>

      <QuickGuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </div>
  );
}
