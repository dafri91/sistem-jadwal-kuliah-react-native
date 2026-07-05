import { create } from 'zustand';

interface ScheduleState {
  semesterInfo: string;
  setSemesterInfo: (info: string) => void;
}

export const useScheduleStore = create<ScheduleState>((set) => ({
  semesterInfo: 'Semester Ganjil 2025',
  setSemesterInfo: (info) => set({ semesterInfo: info }),
}));