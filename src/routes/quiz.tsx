import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, Check, Sparkles } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { PublicLayout, ProgressBar, Ready } from '@/components/sprint/shared';
import { useSprint } from '@/components/sprint/store';
import { pageHead, questions, toggleTool } from '@/lib/program';
export const Route = createFileRoute('/quiz')({ validateSearch: (s: Record<string, unknown>): { q?: number } => ({ q: Number.isFinite(Number(s['q'])) ? Number(s['q']) : 1 }), head: () => pageHead('Make your plan', 'Ten quick questions to personalize your 28-day AI learning plan.'), component: Quiz });
function Quiz() {
  const { q = 1 } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { answers, answer } = useSprint();
  const step = Math.min(10, Math.max(1, Math.floor(q)));
  const question = questions[step - 1]!;
  const selected = answers[`q${step}`];
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => { heading.current?.focus(); }, [step]);
  const valid = step === 10 ? typeof answers['name'] === 'string' && answers['name'].trim().length > 0 && typeof answers['email'] === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers['email']) : Array.isArray(selected) ? selected.length > 0 : Boolean(selected);
  function next() { if (!valid) return; if (step < 10) navigate({ to: '/quiz', search: { q: step + 1 } }); else navigate({ to: '/analysis' }); }
  return <PublicLayout compact><Ready><div className="quiz-container"><div className="quiz-meta"><span>Question {step} of 10</span><span>{Math.round((step - 1) / 10 * 100)}% complete</span></div><ProgressBar value={(step - 1) * 10} label="Quiz progress" /><div className="quiz-heading"><span className="quiz-kicker"><Sparkles size={15} /> LET’S MAKE THIS YOURS</span><h1 ref={heading} tabIndex={-1}>{question.title}</h1><p>{step === 10 ? 'Your plan is almost ready. Let’s put your name on it.' : question.multi ? 'Choose all that apply.' : 'Choose the answer that feels most like you.'}</p></div><form onSubmit={e => { e.preventDefault(); next(); }}>{step === 10 ? <div className="quiz-inputs"><label htmlFor="first-name">First name</label><input id="first-name" autoComplete="given-name" value={typeof answers['name'] === 'string' ? answers['name'] : ''} onChange={e => answer('name', e.target.value)} placeholder="Your first name" required maxLength={60} /><label htmlFor="quiz-email">And your email, so we can send your plan?</label><input id="quiz-email" autoComplete="email" type="email" value={typeof answers['email'] === 'string' ? answers['email'] : ''} onChange={e => answer('email', e.target.value)} placeholder="you@example.com" required /><small>This is a demo. No email is sent; your details stay on this device.</small></div> : <div className="quiz-options" role={question.multi ? 'group' : 'radiogroup'} aria-label={question.title}>{question.options.map((option, i) => { const checked = Array.isArray(selected) ? selected.includes(option) : selected === option; return <button type="button" role={question.multi ? 'checkbox' : 'radio'} aria-checked={checked} key={option} className={`quiz-option ${checked ? 'selected' : ''}`} onClick={() => answer(`q${step}`, question.multi ? toggleTool(Array.isArray(selected) ? selected : [], option) : option)}><span className="option-letter">{String.fromCharCode(65 + i)}</span><span>{option}</span><span className={`option-check ${question.multi ? 'square' : ''}`}>{checked && <Check size={14} />}</span></button>; })}</div>}<button className="button primary full-width quiz-continue" disabled={!valid} type="submit">{step === 10 ? 'Build my plan' : 'Continue'} <ArrowRight size={18} /></button></form><div className="quiz-bottom">{step > 1 ? <Link to="/quiz" search={{ q: step - 1 }}><ArrowLeft size={15} /> Back</Link> : <Link to="/"><ArrowLeft size={15} /> Back</Link>}<span>There’s no wrong answer.</span></div></div></Ready></PublicLayout>;
}
