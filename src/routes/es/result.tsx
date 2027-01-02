import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, CalendarDays, Check, Clock3, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { PublicLayoutEs, ReadyEs } from '@/components/sprint/shared-es';
import { useSprint } from '@/components/sprint/store';
import { trackLeadOnce } from '@/lib/fbpixel';
import { completionDate, pageHead } from '@/lib/program';
import { formatDateEs, lessonsEs, timeLabelEs, trackDescriptionsEs, trackEs } from '@/lib/program-es';
export const Route = createFileRoute('/es/result')({ head: () => pageHead('Tu plan está listo', 'Una ruta personalizada de 28 días hacia habilidades prácticas de IA.'), component: ResultEs });
function ResultEs() {
  // Quiz completado y el plan personalizado está en pantalla: Lead del Meta Pixel (una vez por sesión).
  useEffect(() => { trackLeadOnce(); }, []);
  const { answers, track } = useSprint();
  const name = typeof answers['name'] === 'string' ? answers['name'].trim() || 'Estudiante' : 'Estudiante';
  const time = typeof answers['q4'] === 'string' ? timeLabelEs(answers['q4']) : '5 minutos';
  return <PublicLayoutEs compact><ReadyEs><section className="centered-flow result-flow"><span className="result-icon"><Sparkles size={32} /></span><span className="eyebrow">TU PRÓXIMO CAPÍTULO EMPIEZA AQUÍ</span><h1>{name}, tu plan está listo:<br /><span className="gradient-text">{trackEs(track)}</span></h1><p>{trackDescriptionsEs[track]}</p><div className="result-card"><div className="result-card-top"><span className="track-pill"><Sparkles size={13} /> {trackEs(track)}</span><span>TU PLAN DE 28 DÍAS</span></div><div className="result-stats"><div><BookOpen size={21} /><strong>28 lecciones</strong><small>Un paso a la vez</small></div><div><Clock3 size={21} /><strong>{time} / día</strong><small>Tu tiempo de práctica</small></div><div><CalendarDays size={21} /><strong>{formatDateEs(completionDate())}</strong><small>Fecha estimada de finalización</small></div></div><div className="result-lessons"><h3>Tus primeros tres logros</h3>{lessonsEs.slice(0, 3).map(lesson => <div key={lesson.day}><span className="day-square">{String(lesson.day).padStart(2, '0')}</span><span>{lesson.title}</span><Check size={15} /></div>)}</div><p className="result-note">Empieza con los fundamentos y luego explora el trabajo, la creatividad y los negocios, con tus objetivos como guía.</p></div><Link to="/es/offer" className="button primary full-width">Ver mi plan <ArrowRight size={18} /></Link><small>No necesitas experiencia. Solo un poco de curiosidad.</small></section></ReadyEs></PublicLayoutEs>;
}
