import { Link } from '@tanstack/react-router';
import { ArrowRight, Check, Copy, Sparkles, Zap } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { useSprint } from './store';
export function Brand() { return <Link to="/" className="brand" aria-label="AI Sprint home"><span className="brand-mark"><Zap size={21} fill="currentColor" /></span><span>AI Sprint<span className="brand-dot">.</span></span></Link>; }
export function PublicHeader() { return <header className="public-header wrap"><Brand /><nav aria-label="Main navigation"><a href="/#how-it-works" className="nav-text">How it works</a><a href="/#your-roadmap" className="nav-text">Your roadmap</a><Link to="/signin" className="sign-in-link">Sign in <ArrowRight size={15} /></Link></nav></header>; }
export function PublicFooter() { return <footer className="public-footer wrap"><Brand /><span>A little practice. A whole new possibility.</span><span>© {new Date().getFullYear()} AI Sprint</span></footer>; }
export function PublicLayout({ children, compact = false }: { children: ReactNode; compact?: boolean }) { return <div className={compact ? 'public-page compact-page' : 'public-page'}><PublicHeader /><main>{children}</main><PublicFooter /></div>; }
export function ProgressBar({ value, label }: { value: number; label: string }) { return <div className="progress-track" role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>; }
export function CopyPrompt({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  async function copy() { try { await navigator.clipboard.writeText(text); setStatus('copied'); } catch { setStatus('error'); } }
  return <div className="prompt-box"><div className="prompt-box-heading"><span><Sparkles size={14} /> YOUR PROMPT</span><button onClick={copy} className="copy-button" aria-label={status === 'copied' ? 'Copied' : 'Copy prompt'}>{status === 'copied' ? <Check size={14} /> : <Copy size={14} />}{status === 'copied' ? 'Copied!' : 'Copy'}</button></div><pre>{text}</pre>{status === 'error' && <small role="status">Copy isn’t available here. Select the prompt text to copy it.</small>}</div>;
}
export function Ready({ children }: { children: ReactNode }) { const { ready } = useSprint(); return ready ? children : <div className="loading-state" role="status"><Sparkles /> Getting things ready…</div>; }
export function Eyebrow({ children }: { children: ReactNode }) { return <span className="eyebrow"><Sparkles size={14} />{children}</span>; }
