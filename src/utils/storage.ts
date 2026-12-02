import { PlayerProgress } from '../types/game';

const STORAGE_KEY = 'nexus7_math_progress_v1';

export function createInitialProgress(playerName = 'Chuyên viên 07'): PlayerProgress {
  const now = new Date().toISOString();
  return {
    playerName,
    xp: 0,
    hintTokens: 5,
    currentStreak: 0,
    bestStreak: 0,
    soundEnabled: true,
    unlockedBadges: [],
    completedCoreIds: [],
    nodeRecords: {},
    history: [],
    personalGoals: {
      maxStreakReached: 0,
      challengeNoHintSolved: false,
      spotErrorFirstTrySolved: false,
      claimedGoalIds: [],
    },
    createdAt: now,
    updatedAt: now,
  };
}

export function loadProgress(): PlayerProgress | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
    if (!parsed || typeof parsed !== 'object') return null;

    const base = createInitialProgress(
      typeof parsed.playerName === 'string' && parsed.playerName.trim()
        ? parsed.playerName.trim()
        : 'Chuyên viên 07'
    );

    return {
      ...base,
      xp: typeof parsed.xp === 'number' && Number.isFinite(parsed.xp) ? parsed.xp : 0,
      hintTokens:
        typeof parsed.hintTokens === 'number' && Number.isFinite(parsed.hintTokens)
          ? parsed.hintTokens
          : 5,
      currentStreak:
        typeof parsed.currentStreak === 'number' ? parsed.currentStreak : 0,
      bestStreak: typeof parsed.bestStreak === 'number' ? parsed.bestStreak : 0,
      soundEnabled:
        typeof parsed.soundEnabled === 'boolean' ? parsed.soundEnabled : true,
      unlockedBadges: Array.isArray(parsed.unlockedBadges)
        ? parsed.unlockedBadges.filter((x): x is string => typeof x === 'string')
        : [],
      completedCoreIds: Array.isArray(parsed.completedCoreIds)
        ? parsed.completedCoreIds.filter((x): x is string => typeof x === 'string')
        : [],
      nodeRecords:
        parsed.nodeRecords && typeof parsed.nodeRecords === 'object'
          ? parsed.nodeRecords
          : {},
      history: Array.isArray(parsed.history) ? parsed.history.slice(0, 30) : [],
      personalGoals: {
        maxStreakReached: parsed.personalGoals?.maxStreakReached ?? 0,
        challengeNoHintSolved: Boolean(parsed.personalGoals?.challengeNoHintSolved),
        spotErrorFirstTrySolved: Boolean(
          parsed.personalGoals?.spotErrorFirstTrySolved
        ),
        claimedGoalIds: Array.isArray(parsed.personalGoals?.claimedGoalIds)
          ? parsed.personalGoals.claimedGoalIds
          : [],
      },
      createdAt: typeof parsed.createdAt === 'string' ? parsed.createdAt : base.createdAt,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : base.updatedAt,
    };
  } catch {
    return null;
  }
}

export function saveProgress(progress: PlayerProgress): void {
  try {
    const payload: PlayerProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore errors
  }
}
