import { create } from 'zustand';
import { getClasses } from '../services/classService';
import type { FitnessClass } from '../types/fitnessClass';

interface ClassState {
  classes: FitnessClass[];
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  loadClasses: () => Promise<void>;
  addClass: (newClass: Omit<FitnessClass, 'id'>) => void;
  updateClass: (updated: FitnessClass) => void;
  deleteClass: (id: string) => void;
}

export const useClassStore = create<ClassState>((set, get) => ({
  classes: [],
  status: 'idle',
  error: null,

  loadClasses: async () => {
    // Don't reload, or your changes would be overwritten
    if (get().status === 'loading' || get().status === 'success') return;

    set({ status: 'loading', error: null });
    try {
      const classes = await getClasses();
      set({ classes, status: 'success' });
    } catch {
      set({ status: 'error', error: 'Could not load classes. Please try again.' });
    }
  },

  addClass: (newClass) =>
    set((state) => ({
      classes: [...state.classes, { ...newClass, id: crypto.randomUUID() }],
    })),

  updateClass: (updated) =>
    set((state) => ({
      classes: state.classes.map((c) => (c.id === updated.id ? updated : c)),
    })),

  deleteClass: (id) =>
    set((state) => ({
      classes: state.classes.filter((c) => c.id !== id),
    })),
}));

