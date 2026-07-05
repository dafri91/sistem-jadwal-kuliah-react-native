import { Course, Meeting, DailySchedule } from '../types';

export const COURSES: Course[] = [
  { id: 'c1', name: 'Pemrograman Mobile', code: 'IF-401', sks: 3, lecturer: 'Dr. Ahmad Fauzi' }, 
  { id: 'c2', name: 'Basis Data Lanjut', code: 'IF-312', sks: 3, lecturer: 'Dr. Sari Dewi' }, 
  { id: 'c3', name: 'Kecerdasan Buatan', code: 'IF-405', sks: 3, lecturer: 'Dr. Rizal Hakim' }, 
  { id: 'c4', name: 'Jaringan Komputer', code: 'IF-308', sks: 2, lecturer: 'Dr. Putri Indah' }, 
  { id: 'c5', name: 'Rekayasa Perangkat Lunak', code: 'IF-402', sks: 3, lecturer: 'Dr. Hendra Putra' } 
];

// Total 20 item pertemuan agar sesuai dengan screenshot desain
export const MEETINGS: Meeting[] = [
  { id: 'm1', courseName: 'Pemrograman Mobile', meetingNumber: 1, topic: 'Pengenalan React Native', date: '4 Sep 2025' },
  { id: 'm2', courseName: 'Basis Data Lanjut', meetingNumber: 1, topic: 'Review SQL Dasar', date: '5 Sep 2025' },
  { id: 'm3', courseName: 'Kecerdasan Buatan', meetingNumber: 1, topic: 'Intro AI & Machine Learning', date: '6 Sep 2025' },
  { id: 'm4', courseName: 'Pemrograman Mobile', meetingNumber: 2, topic: 'Komponen & Props', date: '11 Sep 2025' },
  { id: 'm5', courseName: 'Jaringan Komputer', meetingNumber: 1, topic: 'OSI Layer', date: '12 Sep 2025' },
  { id: 'm6', courseName: 'Rekayasa Perangkat Lunak', meetingNumber: 1, topic: 'SDLC', date: '13 Sep 2025' },
  { id: 'm7', courseName: 'Basis Data Lanjut', meetingNumber: 2, topic: 'Normalisasi', date: '14 Sep 2025' },
  { id: 'm8', courseName: 'Kecerdasan Buatan', meetingNumber: 2, topic: 'Pencarian Heuristik', date: '15 Sep 2025' },
  { id: 'm9', courseName: 'Pemrograman Mobile', meetingNumber: 3, topic: 'State Management', date: '18 Sep 2025' },
  { id: 'm10', courseName: 'Jaringan Komputer', meetingNumber: 2, topic: 'Subnetting', date: '19 Sep 2025' },
  { id: 'm11', courseName: 'Rekayasa Perangkat Lunak', meetingNumber: 2, topic: 'Agile Methodology', date: '20 Sep 2025' },
  { id: 'm12', courseName: 'Basis Data Lanjut', meetingNumber: 3, topic: 'Index & Query Optimization', date: '21 Sep 2025' },
  { id: 'm13', courseName: 'Kecerdasan Buatan', meetingNumber: 3, topic: 'Fuzzy Logic', date: '22 Sep 2025' },
  { id: 'm14', courseName: 'Pemrograman Mobile', meetingNumber: 4, topic: 'Navigation Basics', date: '25 Sep 2025' },
  { id: 'm15', courseName: 'Jaringan Komputer', meetingNumber: 3, topic: 'Routing Protocols', date: '26 Sep 2025' },
  { id: 'm16', courseName: 'Rekayasa Perangkat Lunak', meetingNumber: 3, topic: 'UML Diagram', date: '27 Sep 2025' },
  { id: 'm17', courseName: 'Basis Data Lanjut', meetingNumber: 4, topic: 'Trigger & Stored Procedure', date: '28 Sep 2025' },
  { id: 'm18', courseName: 'Kecerdasan Buatan', meetingNumber: 4, topic: 'Machine Learning Basics', date: '29 Sep 2025' },
  { id: 'm19', courseName: 'Pemrograman Mobile', meetingNumber: 5, topic: 'API Integration', date: '2 Okt 2025' },
  { id: 'm20', courseName: 'Jaringan Komputer', meetingNumber: 4, topic: 'Network Security', date: '3 Okt 2025' }
];

export const SCHEDULES: DailySchedule[] = [
  {
    title: 'Senin', 
    data: [
      { id: 's1', courseName: 'Pemrograman Mobile', room: 'Ruang A201', time: '08.00-10.30' }, 
      { id: 's2', courseName: 'Kecerdasan Buatan', room: 'Ruang B102', time: '13.00-15.30' } 
    ]
  },
  {
    title: 'Selasa', 
    data: [
      { id: 's3', courseName: 'Basis Data Lanjut', room: 'Ruang C301', time: '09.00-11.30' }, 
      { id: 's4', courseName: 'Jaringan Komputer', room: 'Lab Jaringan', time: '13.00-14.40' } 
    ]
  },
  {
    title: 'Rabu', 
    data: [
      { id: 's5', courseName: 'Rekayasa Perangkat Lunak', room: 'Ruang A301', time: '10.00-12.30' } 
    ]
  }
];