import { useCallback, useEffect, useState } from 'react';
import { FacultyDataFile } from '../types';

export interface FacultyState {
  loading: boolean;
  error: string | null;
  data: FacultyDataFile | null;
}

export function useFacultyData() {
  const [state, setState] = useState<FacultyState>({
    loading: true,
    error: null,
    data: null,
  });

  const loadFaculty = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const res = await fetch(`/data/faculty.json?t=${Date.now()}`);
      if (!res.ok) {
        throw new Error(`Failed to load faculty.json (HTTP ${res.status})`);
      }
      const data = (await res.json()) as FacultyDataFile;
      setState({ loading: false, error: null, data });
    } catch (err) {
      setState({
        loading: false,
        error: err instanceof Error ? err.message : 'Unable to load faculty directory.',
        data: null,
      });
    }
  }, []);

  useEffect(() => {
    void loadFaculty();
  }, [loadFaculty]);

  return {
    ...state,
    reload: loadFaculty,
  };
}
