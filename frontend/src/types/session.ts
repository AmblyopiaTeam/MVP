export type Session = {
  id: number;
  childId: number;
  date: string;
  status: string;
  gameName?: string | null;
  durationSeconds?: number;
  score?: number | null;
  attentionAvg?: number | null;
  patchConfirmed?: boolean;
  faceLostCount?: number;
  startedAt?: string | null;
  endedAt?: string | null;
  isExtra?: boolean;
};
