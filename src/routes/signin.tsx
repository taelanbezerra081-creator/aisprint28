import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PublicLayout, Ready } from '@/components/sprint/shared';
import { useSprint } from '@/components/sprint/store';
import { pageHead } from '@/lib/program';
export const Route = createFileRoute('/signin')({ head: () => pageHead('Enter the demo', 'Explore AI Sprint with a simple device-local demo sign-in. No password or payment required.'), component: SignIn });
function SignIn() {
  const { answers, signIn, ready, user } = useSprint();
  const navigate = Route.useNavigate();
  const [email, setEmail] = useState('');
  useEffect(() => { if (ready) setEmail(user?.email ?? (typeof answers['email'] === 'string' ? answers['email'] : '')); }, [ready, answers, user]);
  return <PublicLayout compact><Ready><section className="signin-card"><span className="result-icon"><Sparkles size={29} /></span><span className="eyebrow">YOUR NEXT CHAPTER</span><h1>Welcome to your sprint.</h1><p>A little curiosity is all you need. Let’s get started.</p><form onSubmit={e => { e.preventDefault(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return; signIn(email); navigate({ to: '/home' }); }}><label htmlFor="signin-email">Email address</label><div className="input-with-icon"><Mail size={18} /><input id="signin-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required /></div><button type="submit" className="button primary full-width">Continue <ArrowRight size={17} /></button></form><div className="signin-demo-note"><span className="demo-pill">DEMO MODE</span><p>No password, payment, or email verification. Your email and progress are saved only on this device.</p></div><Link to="/quiz" search={{ q: 1 }} className="text-button">Want a personalized plan? Take the quiz <ArrowRight size={14} /></Link></section></Ready></PublicLayout>;
}
