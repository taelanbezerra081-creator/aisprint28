import { Link } from '@tanstack/react-router';
import { BookOpen, Home, Library, UserRound, ArrowRight, Sparkles } from 'lucide-react';
import type { ReactNode } from 'react';
import { Brand, Ready } from './shared';
import { useSprint } from './store';
export function AppShell({ children }: { children: ReactNode }) {
  const { ready, user } = useSprint();
  return <div className="app-page"><header className="app-header"><div className="app-header-inner"><Brand /><span className="demo-pill"><span /> DEMO MODE</span>{user && <Link to="/account" className="avatar" aria-label="Open account">{user.name.charAt(0).toUpperCase()}</Link>}</div></header><Ready>{ready && !user ? <main className="empty-state"><Sparkles size={38} /><h1>Your next chapter starts here.</h1><p>Sign in to the demo to explore your lessons and save your progress on this device.</p><Link to="/signin" className="button primary">Enter the demo <ArrowRight size={17} /></Link></main> : <><main className="app-main">{children}</main><nav className="bottom-tabs" aria-label="App navigation"><Link to="/home" activeProps={{ className: 'active' }}><Home size={21} /><span>Home</span></Link><Link to="/lessons" activeProps={{ className: 'active' }}><BookOpen size={21} /><span>Lessons</span></Link><Link to="/prompts" activeProps={{ className: 'active' }}><Library size={21} /><span>Prompts</span></Link><Link to="/account" activeProps={{ className: 'active' }}><UserRound size={21} /><span>Account</span></Link></nav></>}</Ready></div>;
}
