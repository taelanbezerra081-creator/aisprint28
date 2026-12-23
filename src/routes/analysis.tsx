import { createFileRoute, Link } from '@tanstack/react-router';
import { Check, LoaderCircle, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PublicLayout, Ready } from '@/components/sprint/shared';
import { useSprint } from '@/components/sprint/store';
import { pageHead } from '@/lib/program';
export const Route = createFileRoute('/analysis')({ head: () => pageHead('Building your plan', 'Matching your goals to your personalized AI Sprint track.'), component: Analysis });
function Analysis() {
  const navigate = Route.useNavigate();
  const { ready } = useSprint();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (ready && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, [ready]);
  useEffect(() => {
    if (!ready || paused) return;
    const timer = window.setTimeout(() => { if (step < 3) setStep(v => v + 1); else navigate({ to: '/result' }); }, 800);
    return () => window.clearTimeout(timer);
  }, [ready, paused, step, navigate]);
  return <PublicLayout compact><Ready><section className="centered-flow analysis-flow"><div className={`analysis-orb ${paused ? 'paused' : ''}`}><Sparkles size={38} /></div><span className="eyebrow">PERSONALIZED FOR YOU</span><h1>A small step toward<br />something bigger.</h1><p>We’re putting your 28-day plan together.</p><div className="analysis-checklist" aria-live="polite">{['Analyzing your goals...', 'Matching your track...', 'Building your 28-day plan...'].map((text, i) => <div key={text} className={i <= step ? 'shown' : ''}>{i < step ? <Check size={18} /> : <LoaderCircle className={paused ? '' : 'spin'} size={18} />}<span>{text}</span></div>)}</div><button onClick={() => setPaused(v => !v)} className="text-button">{paused ? 'Resume animation' : 'Pause animation'}</button><Link to="/result" className="button secondary">View my plan</Link><small>Matched from your answers. No AI request is made in this demo.</small></section></Ready></PublicLayout>;
}
