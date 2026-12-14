export type PlanInput = {
  childId: number;
  startDate: string;
  endDate?: string;
  dailyMinutes: number;
  usesPatch?: boolean;
  patchHours?: number;
  usesGlasses?: boolean;
  methods?: string;
  games?: Array<{ gameId: number; minutes: number }>;
};

export type Plan = Omit<PlanInput, "games"> & {
  id: number;
  planNumber: string;
  childName: string;
  status: string;
  startDate: string;
  endDate: string;
  methods: string;
  dailyMinutes: number;
  usesPatch: boolean;
  patchHours: number;
  usesGlasses: boolean;
  adherence: number;
  games: Array<{
    id: number;
    gameId?: number;
    name: string;
    category: string;
    minutes: number;
  }>;
  resultNote?: string | null;
  summary: {
    completed: number;
    missed: number;
    remaining: number;
  };
};
