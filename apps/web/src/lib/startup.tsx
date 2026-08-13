import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { api } from '@/lib/utils';
import { useAuth } from '@/lib/auth';

export interface StartupSummary {
  id: string;
  name: string;
  stage: string;
  updatedAt: string;
  idea: { text: string } | null;
  _count: { team: number; competitors: number; finances: number };
}

interface StartupState {
  startups: StartupSummary[];
  current: StartupSummary | null;
  loading: boolean;
  select: (id: string) => void;
  refresh: () => Promise<void>;
}

const StartupContext = createContext<StartupState | null>(null);

const CURRENT_KEY = 'sos_current_startup';

export function StartupProvider({ children }: { children: ReactNode }) {
  const { token } = useAuth();
  const [startups, setStartups] = useState<StartupSummary[]>([]);
  const [current, setCurrent] = useState<StartupSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!token) {
      setStartups([]);
      setCurrent(null);
      setLoading(false);
      return;
    }
    let list = await api<StartupSummary[]>('/startups');
    if (list.length === 0) {
      const created = await api<StartupSummary>('/startups', { body: { name: 'My Startup' } });
      list = [created];
    }
    setStartups(list);
    const saved = localStorage.getItem(CURRENT_KEY);
    const selected = list.find((s) => s.id === saved) ?? list[0];
    setCurrent(selected);
    localStorage.setItem(CURRENT_KEY, selected.id);
    setLoading(false);
  }, [token]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const select = useCallback((id: string) => {
    localStorage.setItem(CURRENT_KEY, id);
    setCurrent((prev) => {
      const found = startups.find((s) => s.id === id);
      return found ?? prev;
    });
  }, [startups]);

  const value = useMemo(
    () => ({ startups, current, loading, select, refresh }),
    [startups, current, loading, select, refresh],
  );

  return <StartupContext.Provider value={value}>{children}</StartupContext.Provider>;
}

export function useStartup(): StartupState {
  const ctx = useContext(StartupContext);
  if (!ctx) {
    throw new Error('useStartup must be used within StartupProvider');
  }
  return ctx;
}
