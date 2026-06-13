export interface Student {
  id: string; // Unique Student ID
  name: string;
  className: string;
  english: number;
  maths: number;
  science: number;
  computer: number;
  sst: number;
  email: string;
}

export type ActiveTab = 'home' | 'add-student' | 'student-list' | 'report-cards' | 'sports-gallery' | 'teachers';

export interface ClassCount {
  className: string;
  count: number;
  avgPercentage: number;
}
