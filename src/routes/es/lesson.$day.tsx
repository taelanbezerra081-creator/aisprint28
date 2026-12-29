import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Lightbulb, LockKeyhole, Target } from 'lucide-react';
import { AppShellEs } from '@/components/sprint/app-shell-es';
import { CopyPromptEs } from '@/components/sprint/shared-es';
import { useSprint } from '@/components/sprint/store';
import { isUnlocked, pageHead } from '@/lib/program';
import { lessonsEs } from '@/lib/program-es';
export const Route = createFileRoute('/es/lesson/$day')({ head: () => pageHead('Tu lección diaria', 'Aprende una habilidad práctica de IA, prueba un prompt de ejemplo y completa un reto de dos minutos.'), component: LessonPageEs });
function LessonPageEs() {
  const { day } = Route.useParams();
  const lesson = lessonsEs.find(l => String(l.day) === day);
  const { completed, challenges, complete, challenge } = useSprint();
  const navigate = Route.useNavigate();
  if (!lesson) return <AppShellEs><div className="empty-state"><h1>Lección no encontrada</h1><Link to="/es/lessons" className="button primary">Volver a las lecciones</Link></div></AppShellEs>;
  if (!isUnlocked(lesson.day, completed)) return <AppShellEs><div className="empty-state"><LockKeyhole size={35} /><h1>Un paso a la vez.</h1><p>Completa el día {lesson.day - 1} para desbloquear esta lección.</p><Link to="/es/lessons" className="button primary">Volver a las lecciones</Link></div></AppShellEs>;
  return <AppShellEs><article className="lesson-detail"><Link to="/es/lessons" className="back-link"><ArrowLeft size={16} /> Volver a las lecciones</Link><header><div className="lesson-detail-meta"><span className="eyebrow">DÍA {String(lesson.day).padStart(2, '0')} DE 28</span><span className="time-pill"><Clock3 size={14} />5 min</span></div><h1>{lesson.title}</h1><p>{lesson.intro}</p></header><section className="lesson-section"><span className="lesson-section-icon mint"><Lightbulb size={21} /></span><div><h2>La idea</h2><p>{lesson.idea}</p></div></section><section className="lesson-section"><span className="lesson-section-icon violet"><Clock3 size={21} /></span><div><h2>Un ejemplo práctico</h2><p>{lesson.example}</p><CopyPromptEs text={lesson.prompt} /></div></section><section className="lesson-section challenge-section"><span className="lesson-section-icon peach"><Target size={21} /></span><div><h2>Tu reto de 2 minutos</h2><p>{lesson.challenge}</p><label className="challenge-checkbox"><input type="checkbox" checked={challenges.includes(lesson.day)} onChange={e => challenge(lesson.day, e.target.checked)} /><span>Lo hice</span></label></div></section><button className="button primary full-width complete-button" onClick={() => { complete(lesson.day); navigate({ to: '/es/lessons', search: { completed: lesson.day } }); }}><CheckCircle2 size={19} />{completed.includes(lesson.day) ? 'Completada — volver a las lecciones' : 'Marcar como completada'}<ArrowRight size={18} /></button><p className="lesson-detail-footer">Los pasos pequeños cuentan. Tu progreso se guarda en este dispositivo.</p></article></AppShellEs>;
}
