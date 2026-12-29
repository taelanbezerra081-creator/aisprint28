import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PublicLayoutEs, ReadyEs } from '@/components/sprint/shared-es';
import { useSprint } from '@/components/sprint/store';
import { pageHead } from '@/lib/program';
export const Route = createFileRoute('/es/signin')({ head: () => pageHead('Entra a la demo', 'Explora AI Sprint con un inicio de sesión demo simple y local en tu dispositivo. Sin contraseña ni pago.'), component: SignInEs });
function SignInEs() {
  const { answers, signIn, ready, user } = useSprint();
  const navigate = Route.useNavigate();
  const [email, setEmail] = useState('');
  useEffect(() => { if (ready) setEmail(user?.email ?? (typeof answers['email'] === 'string' ? answers['email'] : '')); }, [ready, answers, user]);
  return <PublicLayoutEs compact><ReadyEs><section className="signin-card"><span className="result-icon"><Sparkles size={29} /></span><span className="eyebrow">TU PRÓXIMO CAPÍTULO</span><h1>Bienvenido a tu sprint.</h1><p>Solo necesitas un poco de curiosidad. Empecemos.</p><form onSubmit={e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return; signIn(email); navigate({ to: '/es/home' }); }}><label htmlFor="signin-email">Correo electrónico</label><div className="input-with-icon"><Mail size={18} /><input id="signin-email" type="email" autoComplete="email" placeholder="tu@ejemplo.com" value={email} onChange={e => setEmail(e.target.value)} required /></div><button type="submit" className="button primary full-width">Continuar <ArrowRight size={17} /></button></form><div className="signin-demo-note"><span className="demo-pill">MODO DEMO</span><p>Sin contraseña, sin pago y sin verificación por correo. Tu correo y tu progreso se guardan solo en este dispositivo.</p></div><Link to="/es/quiz" search={{ q: 1 }} className="text-button">¿Quieres un plan personalizado? Haz el cuestionario <ArrowRight size={14} /></Link></section></ReadyEs></PublicLayoutEs>;
}
