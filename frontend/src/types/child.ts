export type WeekDay = {
  date?: string;
  day?: string;
  completed?: boolean;
  status?: string;
  sessions?: number;
};

export type Measurement = {
  id: number;
  childId: number;
  measuredAt: string;
  rightEye?: string | null;
  leftEye?: string | null;
  notes?: string | null;
};

export type Child = {
  id: number;
  fullName: string;
  dateOfBirth?: string;
  age?: number;
  points?: number;
  loginCode?: string;
  week?: WeekDay[];
  measurements?: Measurement[];
  [key: string]: any;
};
