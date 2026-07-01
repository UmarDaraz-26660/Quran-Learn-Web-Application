// Mock API service — ready to be replaced with real backend calls
import { mockTeachers, mockStudents, mockParents, mockSchedule, mockAttendance, mockPTMs, mockAvailability, mockHomework } from './mockData';

const delay = (ms = 300) => new Promise(r => setTimeout(r, ms));

export const api = {
  getTeachers: async () => { await delay(); return mockTeachers; },
  getStudents: async () => { await delay(); return mockStudents; },
  getParents: async () => { await delay(); return mockParents; },
  getSchedule: async () => { await delay(); return mockSchedule; },
  getAttendance: async () => { await delay(); return mockAttendance; },
  getPTMs: async () => { await delay(); return mockPTMs; },
  getAvailability: async () => { await delay(); return mockAvailability; },
  getHomework: async () => { await delay(); return mockHomework; },
  getStats: async () => {
    await delay();
    return { teachers: mockTeachers.length, students: mockStudents.length, parents: mockParents.length, pendingApprovals: mockTeachers.filter(t => t.status === 'pending').length };
  },
};
