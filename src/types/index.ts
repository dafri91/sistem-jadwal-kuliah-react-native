export interface Course {
  id: string;
  name: string;
  code: string;
  sks: number;
  lecturer: string;
}

export interface Meeting {
  id: string;
  courseName: string;
  meetingNumber: number;
  topic: string;
  date: string;
}

export interface ScheduleItem {
  id: string;
  courseName: string;
  room: string;
  time: string;
}

export interface DailySchedule {
  title: string;
  data: ScheduleItem[];
}