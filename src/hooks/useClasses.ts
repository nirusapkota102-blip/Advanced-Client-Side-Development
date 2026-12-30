import { useEffect } from 'react';
import { useClassStore } from '../store/classStore';

export function useClasses() {
  const { classes, status, error, loadClasses } = useClassStore();

  useEffect(() => {
    loadClasses();
  }, [loadClasses]);

  const isLoading = status === 'idle' || status === 'loading';

  return { classes, isLoading, error };
}
