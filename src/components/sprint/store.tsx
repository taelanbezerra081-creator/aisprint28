import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { completeLesson, completionDate, getTrack, type Answers } from '@/lib/program';
export type DemoUser = { name: string; email: string };
type State = { answers: Answers; user: DemoUser | null; completed: number[]; challenges: number[]; subscription: 'active' | 'canceled'; periodEnd: string | null };
const initial: State = { answers: {}, user: null, completed: [], challenges: [], subscription: 'active', periodEnd: null };
export const STORAGE_KEY = 'ai-sprint-demo-v1';
type Store = State & { ready: boolean; storageError: boolean; track: ReturnType<typeof getTrack>; answer: (key: string, value: string | string[]) => void; signIn: (email: string) => void; complete: (day: number) => void; challenge: (day: number, checked: boolean) => void; cancel: () => void; reset: () => void };
const Context = createContext<Store | null>(null);
export function SprintProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const s = JSON.parse(saved) as Partial<State>;
        const completed = Array.isArray(s.completed) ? s.completed.filter((v): v is number => Number.isInteger(v) && v >= 1 && v <= 28) : [];
        setState({ answers: s.answers && typeof s.answers === 'object' ? s.answers : {}, user: s.user && typeof s.user.name === 'string' && typeof s.user.email === 'string' ? s.user : null, completed: [...new Set(completed)].sort((a, b) => a - b), challenges: Array.isArray(s.challenges) ? s.challenges.filter((v): v is number => Number.isInteger(v) && v >= 1 && v <= 28) : [], subscription: s.subscription === 'canceled' ? 'canceled' : 'active', periodEnd: typeof s.periodEnd === 'string' && !Number.isNaN(Date.parse(s.periodEnd)) ? s.periodEnd : null });
      }
    } catch { setStorageError(true); }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { setStorageError(true); } }
  }, [state, ready]);
  const value: Store = { ...state, ready, storageError, track: getTrack(state.answers),
    answer: (key, value) => setState(s => ({ ...s, answers: { ...s.answers, [key]: value } })),
    signIn: email => setState(s => ({ ...s, user: { name: typeof s.answers['name'] === 'string' ? s.answers['name'].trim() || 'Learner' : 'Learner', email: email.trim() }, periodEnd: s.periodEnd ?? completionDate().toISOString() })),
    complete: day => setState(s => ({ ...s, completed: completeLesson(day, s.completed) })),
    challenge: (day, checked) => setState(s => ({ ...s, challenges: checked ? [...new Set([...s.challenges, day])] : s.challenges.filter(v => v !== day) })),
    cancel: () => setState(s => ({ ...s, subscription: 'canceled' })),
    reset: () => { try { localStorage.removeItem(STORAGE_KEY); } catch { setStorageError(true); } setState(initial); },
  };
  return <Context.Provider value={value}>{storageError && <div className="storage-warning" role="status">Your browser can’t save demo data. Changes may be lost when you leave.</div>}{children}</Context.Provider>;
}
export function useSprint(): Store { const value = useContext(Context); if (!value) throw new Error('SprintProvider is required'); return value; }
