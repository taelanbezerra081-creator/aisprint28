import { Link } from '@tanstack/react-router';
import { BookOpen, Home, Library, UserRound, ArrowRight, Sparkles } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';
import { BrandEs, ReadyEs } from './shared-es';
import { useSprint } from './store';
export function AppShellEs({ children }: { children: ReactNode }) {
  const { ready, user } = useSprint();
  useEffect(() => { const prev = document.documentElement.lang; document.documentElement.lang = 'es'; return () => { document.documentElement.lang = prev; }; }, []);
  return <div className="app-page"><header className="app-header"><div className="app-header-inner"><BrandEs /><span className="demo-pill"><span /> MODO DEMO</span>{user && <Link to="/es/account" className="avatar" aria-label="Abrir cuenta">{user.name.charAt(0).toUpperCase()}</Link>}</div></header><ReadyEs>{ready && !user ? <main className="empty-state"><Sparkles size={38} /><h1>Tu próximo capítulo empieza aquí.</h1><p>Inicia sesión en la demo para explorar tus lecciones y guardar tu progreso en este dispositivo.</p><Link to="/es/signin" className="button primary">Entrar a la demo <ArrowRight size={17} /></Link></main> : <><main className="app-main">{children}</main><nav className="bottom-tabs" aria-label="Navegación de la app"><Link to="/es/home" activeProps={{ className: 'active' }}><Home size={21} /><span>Inicio</span></Link><Link to="/es/lessons" activeProps={{ className: 'active' }}><BookOpen size={21} /><span>Lecciones</span></Link><Link to="/es/prompts" activeProps={{ className: 'active' }}><Library size={21} /><span>Prompts</span></Link><Link to="/es/account" activeProps={{ className: 'active' }}><UserRound size={21} /><span>Cuenta</span></Link></nav></>}</ReadyEs></div>;
}
