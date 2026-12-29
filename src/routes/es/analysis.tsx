import { createFileRoute, Link } from '@tanstack/react-router';
import { Check, LoaderCircle, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PublicLayoutEs, ReadyEs } from '@/components/sprint/shared-es';
import { useSprint } from '@/components/sprint/store';
import { pageHead } from '@/lib/program';
export const Route = createFileRoute('/es/analysis')({ head: () => pageHead('Creando tu plan', 'Combinando tus objetivos con tu ruta personalizada de AI Sprint.'), component: AnalysisEs });
function AnalysisEs() {
  const navigate = Route.useNavigate();
  const { ready } = useSprint();
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (ready && window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true); }, [ready]);
  useEffect(() => {
    if (!ready || paused) return;
    const timer = window.setTimeout(() => { if (step < 3) setStep(v => v + 1); else navigate({ to: '/es/result' }); }, 800);
    return () => window.clearTimeout(timer);
  }, [ready, paused, step, navigate]);
  return <PublicLayoutEs compact><ReadyEs><section className="centered-flow analysis-flow"><div className={`analysis-orb ${paused ? 'paused' : ''}`}><Sparkles size={38} /></div><span className="eyebrow">PERSONALIZADO PARA TI</span><h1>Un paso pequeño hacia<br />algo más grande.</h1><p>Estamos armando tu plan de 28 días.</p><div className="analysis-checklist" aria-live="polite">{['Analizando tus objetivos...', 'Eligiendo tu ruta...', 'Creando tu plan de 28 días...'].map((text, i) => <div key={text} className={i <= step ? 'shown' : ''}>{i < step ? <Check size={18} /> : <LoaderCircle className={paused ? '' : 'spin'} size={18} />}<span>{text}</span></div>)}</div><button onClick={() => setPaused(v => !v)} className="text-button">{paused ? 'Reanudar animación' : 'Pausar animación'}</button><Link to="/es/result" className="button secondary">Ver mi plan</Link><small>Se creó a partir de tus respuestas. En esta demo no se hace ninguna solicitud a una IA.</small></section></ReadyEs></PublicLayoutEs>;
}
