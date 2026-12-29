import { Link } from '@tanstack/react-router';
import { ArrowRight, Check, Copy, Sparkles, Zap } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useSprint } from './store';
import { ProgressBar } from './shared';
export { ProgressBar };
export function BrandEs() { return <Link to="/es" className="brand" aria-label="Inicio de AI Sprint"><span className="brand-mark"><Zap size={21} fill="currentColor" /></span><span>AI Sprint<span className="brand-dot">.</span></span></Link>; }
export function PublicHeaderEs() { return <header className="public-header wrap"><BrandEs /><nav aria-label="Navegación principal"><a href="/es#como-funciona" className="nav-text">Cómo funciona</a><a href="/es#tu-ruta" className="nav-text">Tu ruta</a><Link to="/es/signin" className="sign-in-link">Iniciar sesión <ArrowRight size={15} /></Link></nav></header>; }
export function PublicFooterEs() { return <footer className="public-footer wrap"><BrandEs /><span>Un poco de práctica. Todo un mundo de posibilidades.</span><span>© {new Date().getFullYear()} AI Sprint</span></footer>; }
export function PublicLayoutEs({ children, compact = false }: { children: ReactNode; compact?: boolean }) { useEffect(() => { const prev = document.documentElement.lang; document.documentElement.lang = 'es'; return () => { document.documentElement.lang = prev; }; }, []); return <div className={compact ? 'public-page compact-page' : 'public-page'}><PublicHeaderEs /><main>{children}</main><PublicFooterEs /></div>; }
export function CopyPromptEs({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  async function copy() { try { await navigator.clipboard.writeText(text); setStatus('copied'); } catch { setStatus('error'); } }
  return <div className="prompt-box"><div className="prompt-box-heading"><span><Sparkles size={14} /> TU PROMPT</span><button onClick={copy} className="copy-button" aria-label={status === 'copied' ? 'Copiado' : 'Copiar prompt'}>{status === 'copied' ? <Check size={14} /> : <Copy size={14} />}{status === 'copied' ? '¡Copiado!' : 'Copiar'}</button></div><pre>{text}</pre>{status === 'error' && <small role="status">Copiar no está disponible aquí. Selecciona el texto del prompt para copiarlo.</small>}</div>;
}
export function ReadyEs({ children }: { children: ReactNode }) { const { ready } = useSprint(); return ready ? children : <div className="loading-state" role="status"><Sparkles /> Preparando todo…</div>; }
export function EyebrowEs({ children }: { children: ReactNode }) { return <span className="eyebrow"><Sparkles size={14} />{children}</span>; }
