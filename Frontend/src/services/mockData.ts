export const mockTeachers = [
  { id: '2', name: 'Ahmed Ali', email: 'ahmed@quran.app', status: 'approved', students: 12, specialization: 'Tajweed' },
  { id: '5', name: 'Omar Hassan', email: 'omar@quran.app', status: 'pending', students: 0, specialization: 'Hifz' },
  { id: '6', name: 'Khalid Mahmoud', email: 'khalid@quran.app', status: 'approved', students: 8, specialization: 'Tafseer' },
];

export const mockStudents = [
  { id: '3', name: 'Yusuf Khan', email: 'yusuf@quran.app', teacher: 'Ahmed Ali', progress: 72, surah: 'Al-Baqarah', parentName: 'Fatima Noor' },
  { id: '7', name: 'Aisha Malik', email: 'aisha@quran.app', teacher: 'Ahmed Ali', progress: 85, surah: 'Al-Imran', parentName: 'Sara Malik' },
  { id: '8', name: 'Ibrahim Syed', email: 'ibrahim@quran.app', teacher: 'Khalid Mahmoud', progress: 45, surah: 'An-Nisa', parentName: 'Hassan Syed' },
];

export const mockParents = [
  { id: '4', name: 'Fatima Noor', email: 'fatima@quran.app', children: ['Yusuf Khan'] },
  { id: '9', name: 'Sara Malik', email: 'sara@quran.app', children: ['Aisha Malik'] },
];

export const mockSchedule = [
  { day: 'Monday', time: '4:00 PM - 5:00 PM', subject: 'Tajweed', teacher: 'Ahmed Ali' },
  { day: 'Wednesday', time: '4:00 PM - 5:00 PM', subject: 'Hifz', teacher: 'Ahmed Ali' },
  { day: 'Friday', time: '3:00 PM - 4:00 PM', subject: 'Tafseer', teacher: 'Ahmed Ali' },
];

export const mockAttendance = [
  { date: '2026-03-20', status: 'present' as const, subject: 'Tajweed' },
  { date: '2026-03-18', status: 'present' as const, subject: 'Hifz' },
  { date: '2026-03-16', status: 'absent' as const, subject: 'Tafseer' },
  { date: '2026-03-13', status: 'present' as const, subject: 'Tajweed' },
  { date: '2026-03-11', status: 'late' as const, subject: 'Hifz' },
];

export const mockPTMs = [
  { id: '1', parent: 'Fatima Noor', teacher: 'Ahmed Ali', student: 'Yusuf Khan', date: '2026-03-28', time: '10:00 AM', status: 'pending' as const, topic: 'Progress Review' },
  { id: '2', parent: 'Sara Malik', teacher: 'Ahmed Ali', student: 'Aisha Malik', date: '2026-03-25', time: '11:00 AM', status: 'approved' as const, topic: 'Hifz Plan Discussion' },
  { id: '3', parent: 'Fatima Noor', teacher: 'Ahmed Ali', student: 'Yusuf Khan', date: '2026-03-15', time: '2:00 PM', status: 'completed' as const, topic: 'Behavioral Assessment' },
];

export const mockAvailability = [
  { day: 'Monday', slots: ['9:00 AM', '10:00 AM', '2:00 PM', '4:00 PM'] },
  { day: 'Tuesday', slots: ['9:00 AM', '11:00 AM', '3:00 PM'] },
  { day: 'Wednesday', slots: ['10:00 AM', '2:00 PM', '4:00 PM'] },
  { day: 'Thursday', slots: ['9:00 AM', '10:00 AM', '11:00 AM'] },
  { day: 'Friday', slots: ['9:00 AM', '10:00 AM'] },
];

export const mockHomework = [
  { id: '1', title: 'Memorize Surah Al-Fatiha', dueDate: '2026-03-30', status: 'pending' as const, teacher: 'Ahmed Ali' },
  { id: '2', title: 'Tajweed Rules - Lesson 5', dueDate: '2026-03-28', status: 'submitted' as const, teacher: 'Ahmed Ali' },
  { id: '3', title: 'Write Tafseer Summary', dueDate: '2026-03-22', status: 'graded' as const, teacher: 'Ahmed Ali', grade: 'A' },
];
