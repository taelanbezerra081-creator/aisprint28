import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PublicLayoutEs, ProgressBar, ReadyEs } from '@/components/sprint/shared-es';
import { useSprint } from '@/components/sprint/store';
import { pageHead, toggleTool } from '@/lib/program';
import { questionsEs } from '@/lib/program-es';
export const Route = createFileRoute('/es/quiz')({ validateSearch: (s: Record<string, unknown>): { q?: number } => ({ q: Number.isFinite(Number(s['q'])) ? Number(s['q']) : 1 }), head: () => pageHead('Crea tu plan', 'Diez preguntas rápidas para personalizar tu plan de aprendizaje de IA de 28 días.'), component: QuizEs });
function QuizEs() {
  const { q = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { answers, answer } = useSprint();
  const step = Math.min(10, Math.max(1, Math.floor(q)));
  const question = questionsEs[step - 1]!;
  const selected = answers[`q${step}`];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [step]);
  const valid = step === 10 ? typeof answers['name'] === 'string' && answers['name'].trim().length > 0 && typeof answers['email'] === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers['email']) : Array.isArray(selected) ? selected.length > 0 : Boolean(selected);
  function next() { if (!valid) return; if (step < 10) navigate({ to: '/es/quiz', search: { q: step + 1 } }); else navigate({ to: '/es/analysis' }); }
  return <PublicLayoutEs compact><ReadyEs><div className="quiz-container"><div className="quiz-meta"><span>Pregunta {step} de 10</span><span>{Math.round((step - 1) / 10 * 100)}% completado</span></div><ProgressBar value={(step - 1) * 10} label="Progreso del cuestionario" /><div className="quiz-heading"><span className="quiz-kicker"><Sparkles size={15} /> HAGAMOS ESTO TUYO</span><h1 ref={heading} tabIndex={-1}>{question.title}</h1><p>{step === 10 ? 'Tu plan está casi listo. Pongámosle tu nombre.' : question.multi ? 'Elige todas las que apliquen.' : 'Elige la respuesta que más se parezca a ti.'}</p></div><form onSubmit={e => { e.preventDefault(); next(); }}>{step === 10 ? <div className="quiz-inputs"><label htmlFor="first-name">Nombre</label><input id="first-name" autoComplete="given-name" value={typeof answers['name'] === 'string' ? answers['name'] : ''} onChange={e => answer('name', e.target.value)} placeholder="Tu nombre" required maxLength={60} /><label htmlFor="quiz-email">¿Y tu correo, para enviarte tu plan?</label><input id="quiz-email" autoComplete="email" type="email" value={typeof answers['email'] === 'string' ? answers['email'] : ''} onChange={e => answer('email', e.target.value)} placeholder="tu@ejemplo.com" required /><small>Esto es una demo. No se envía ningún correo; tus datos se quedan en este dispositivo.</small></div> : <div className="quiz-options" role={question.multi ? 'group' : 'radiogroup'} aria-label={question.title}>{question.options.map((option, i) => { const checked = Array.isArray(selected) ? selected.includes(option.en) : selected === option.en; return <button type="button" role={question.multi ? 'checkbox' : 'radio'} aria-checked={checked} key={option.en} className={`quiz-option ${checked ? 'selected' : ''}`} onClick={() => answer(`q${step}`, question.multi ? toggleTool(Array.isArray(selected) ? selected : [], option.en) : option.en)}><span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{option.es}</span><span className={`option-check ${question.multi ? 'square' : ''}`}>{checked && <Check size={14} />}</span></button>; })}</div>}<button className="button primary full-width quiz-continue" disabled={!valid} type="submit">{step === 10 ? 'Crear mi plan' : 'Continuar'} <ArrowRight size={18} /></button></form><div className="quiz-bottom">{step > 1 ? <Link to="/es/quiz" search={{ q: step - 1 }}><ArrowLeft size={15} /> Atrás</Link> : <Link to="/es"><ArrowLeft size={15} /> Atrás</Link>}<span>No hay respuestas incorrectas.</span></div></div></ReadyEs></PublicLayoutEs>;
}
