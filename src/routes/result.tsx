import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, CalendarDays, Check, Clock3, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { PublicLayout, Ready } from '@/components/sprint/shared';
import { useSprint } from '@/components/sprint/store';
import { trackLeadOnce } from '@/lib/fbpixel';
import { completionDate, formatDate, lessons, pageHead } from '@/lib/program';
export const Route = createFileRoute('/result')({ head: () => pageHead('Your plan is ready', 'A personalized 28-day path to practical AI skills.'), component: Result });
function Result() {
  // Quiz completed and the personalized plan is on screen: fire Meta Pixel Lead (once per session).
  useEffect(() => { trackLeadOnce(); }, []);
  const { answers, track } = useSprint();
  const name = typeof answers['name'] === 'string' ? answers['name'].trim() || 'Learner' : 'Learner';
  const time = typeof answers['q4'] === 'string' ? answers['q4'] : '5 minutes';
  return <PublicLayout compact><Ready><section className="centered-flow result-flow"><span className="result-icon"><Sparkles size={32} /></span><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h1>{name}, your plan is ready:<br /><span className="gradient-text">{track}</span></h1><p>A clear starting point. Small daily wins. Real skills you can use.</p><div className="result-card"><div className="result-card-top"><span className="track-pill"><Sparkles size={13} /> {track}</span><span>YOUR 28-DAY PLAN</span></div><div className="result-stats"><div><BookOpen size={21} /><strong>28 lessons</strong><small>One step at a time</small></div><div><Clock3 size={21} /><strong>{time} / day</strong><small>Your practice time</small></div><div><CalendarDays size={21} /><strong>{formatDate(completionDate())}</strong><small>Estimated completion</small></div></div><div className="result-lessons"><h3>Your first three small wins</h3>{lessons.slice(0, 3).map(lesson => <div key={lesson.day}><span className="day-square">{String(lesson.day).padStart(2, '0')}</span><span>{lesson.title}</span><Check size={15} /></div>)}</div><p className="result-note">Start with the foundations, then explore work, creativity, and business—with your goals as your guide.</p></div><Link to="/offer" className="button primary full-width">See my plan <ArrowRight size={18} /></Link><small>No experience needed. Just a little curiosity.</small></section></Ready></PublicLayout>;
}
