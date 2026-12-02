export type SemesterId = 'HK1' | 'HK2';

export type DifficultyTier = 'Khởi động' | 'Tăng tốc' | 'Thử thách';

export type InteractionType =
  | 'input'
  | 'spot-error'
  | 'order-steps'
  | 'match-pairs'
  | 'code-lock';

export type DiagramId =
  | 'parallel-angles-4'
  | 'intersecting-bisector'
  | 'parallel-bisector-lock'
  | 'isosceles-altitude'
  | 'isosceles-angle-bisector'
  | 'line-chart-temp'
  | 'pie-chart-sports'
  | 'triangular-prism'
  | 'triangle-inequality';

export interface InputGradingConfig {
  kind: 'number' | 'expression';
  /** Expected numeric value for kind === 'number' (e.g. 0.15, -8, 288) */
  numericValue?: number;
  /** Expected algebraic expression string for kind === 'expression' (e.g. '2x^2 + 6') */
  expressionValue?: string;
  /** Whether unreduced fractions like 6/40 should prompt the user to simplify */
  requireReducedFraction?: boolean;
  /** Optional explicit extra accepted formatted strings */
  acceptedStrings?: string[];
  /** Hint on expected format shown near input */
  formatHint: string;
  /** Optional unit label shown next to input box */
  unitLabel?: string;
}

export interface SpotErrorConfig {
  steps: {
    label: string; // e.g. 'Bước 1'
    content: string;
  }[];
  correctErrorStepIndex: number; // 0-based index
  correctionInput: InputGradingConfig;
  correctionPrompt: string;
}

export interface OrderStepsConfig {
  /** Steps in the CORRECT logical order */
  correctSteps: {
    id: string;
    text: string;
  }[];
}

export interface MatchPairsConfig {
  pairs: {
    id: string;
    left: string;
    right: string;
  }[];
}

export interface CodeLockConfig {
  slots: {
    key: string; // 'X', 'Y', 'Z' or 'A', 'B', 'C'
    label: string;
    expectedValue: number;
    unit?: string;
  }[];
}

export interface Challenge {
  id: string;
  nodeId: string;
  semester: SemesterId;
  topic: string;
  difficulty: DifficultyTier;
  type: InteractionType;
  title: string;
  prompt: string;
  diagram?: DiagramId;
  hints: string[]; // Tiered hints: [Hint 1, Hint 2]
  solution: {
    steps: string[];
    commonMistake: string;
  };
  baseXp: number;
  inputConfig?: InputGradingConfig;
  spotErrorConfig?: SpotErrorConfig;
  orderStepsConfig?: OrderStepsConfig;
  matchPairsConfig?: MatchPairsConfig;
  codeLockConfig?: CodeLockConfig;
}

export interface DataNode {
  id: string;
  semester: SemesterId;
  order: number;
  codeName: string;
  title: string;
  subtitle: string;
  chapters: string;
  estimatedMinutes: number;
  challengeIds: string[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  iconName: 'eye' | 'calculator' | 'compass' | 'dice' | 'flame' | 'shield';
}

export interface NodeCompletionRecord {
  nodeId: string;
  completedChallengeIds: string[];
  bestAccuracy: number; // 0 - 100
  bestXp: number;
  attempts: number;
  lastPlayedAt: string;
}

export interface SessionHistoryEntry {
  id: string;
  nodeId: string;
  nodeTitle: string;
  semester: SemesterId;
  xpEarned: number;
  accuracy: number;
  correctFirstTryCount: number;
  totalChallenges: number;
  playedAt: string;
}

export interface PersonalGoalsProgress {
  maxStreakReached: number; // Goal: >= 3
  challengeNoHintSolved: boolean; // Goal: solve 1 'Thử thách' without hints
  spotErrorFirstTrySolved: boolean; // Goal: solve 1 'spot-error' on first attempt
  claimedGoalIds: string[];
}

export interface PlayerProgress {
  playerName: string;
  xp: number;
  hintTokens: number;
  currentStreak: number;
  bestStreak: number;
  soundEnabled: boolean;
  unlockedBadges: string[];
  completedCoreIds: string[]; // Node IDs where all challenges are completed
  nodeRecords: Record<string, NodeCompletionRecord>;
  history: SessionHistoryEntry[];
  personalGoals: PersonalGoalsProgress;
  createdAt: string;
  updatedAt: string;
}
