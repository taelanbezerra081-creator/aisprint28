import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, Lightbulb, LockKeyhole, Target } from 'lucide-react';
import { AppShell } from '@/components/sprint/app-shell';
import { CopyPrompt } from '@/components/sprint/shared';
import { useSprint } from '@/components/sprint/store';
import { isUnlocked, lessons, pageHead } from '@/lib/program';
export const Route = createFileRoute('/lesson/$day')({ head: () => pageHead('Your daily lesson', 'Learn a practical AI skill, try an example prompt, and complete a two-minute challenge.'), component: LessonPage });
function LessonPage() {
  const { day } = Route.useParams();
  const lesson = lessons.find(l => String(l.day) === day);
  const { completed, challenges, complete, challenge } = useSprint();
  const navigate = Route.useNavigate();
  if (!lesson) return <AppShell><div className="empty-state"><h1>Lesson not found</h1><Link to="/lessons" className="button primary">Back to lessons</Link></div></AppShell>;
  if (!isUnlocked(lesson.day, completed)) return <AppShell><div className="empty-state"><LockKeyhole size={35} /><h1>One step at a time.</h1><p>Complete day {lesson.day - 1} to unlock this lesson.</p><Link to="/lessons" className="button primary">Back to lessons</Link></div></AppShell>;
  return <AppShell><article className="lesson-detail"><Link to="/lessons" className="back-link"><ArrowLeft size={16} /> Back to lessons</Link><header><div className="lesson-detail-meta"><span className="eyebrow">DAY {String(lesson.day).padStart(2, '0')} OF 28</span><span className="time-pill"><Clock3 size={14} />5 min</span></div><h1>{lesson.title}</h1><p>{lesson.intro}</p></header><section className="lesson-section"><span className="lesson-section-icon mint"><Lightbulb size={21} /></span><div><h2>The idea</h2><p>{lesson.idea}</p></div></section><section className="lesson-section"><span className="lesson-section-icon violet"><Clock3 size={21} /></span><div><h2>A practical example</h2><p>{lesson.example}</p><CopyPrompt text={lesson.prompt} /></div></section><section className="lesson-section challenge-section"><span className="lesson-section-icon peach"><Target size={21} /></span><div><h2>Your 2-minute challenge</h2><p>{lesson.challenge}</p><label className="challenge-checkbox"><input type="checkbox" checked={challenges.includes(lesson.day)} onChange={e => challenge(lesson.day, e.target.checked)} /><span>I did it</span></label></div></section><button className="button primary full-width complete-button" onClick={() => { complete(lesson.day); navigate({ to: '/lessons', search: { completed: lesson.day } }); }}><CheckCircle2 size={19} />{completed.includes(lesson.day) ? 'Completed — back to lessons' : 'Mark as complete'}<ArrowRight size={18} /></button><p className="lesson-detail-footer">Small steps count. Your progress is saved on this device.</p></article></AppShell>;
}
