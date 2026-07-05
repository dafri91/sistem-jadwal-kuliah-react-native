import { useQuery } from '@tanstack/react-query';
import { COURSES, MEETINGS, SCHEDULES } from '../data/dummyData';

export const useScheduleData = () => {
  return useQuery({
    queryKey: ['academicData'],
    queryFn: async () => {
      // Mock fetch delay
      await new Promise((resolve) => setTimeout(resolve, 500));
      return { courses: COURSES, meetings: MEETINGS, schedules: SCHEDULES };
    },
  });
};