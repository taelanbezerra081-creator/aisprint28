import { createFileRoute, Link } from '@tanstack/react-router';
import { Library, Sparkles } from 'lucide-react';
import { AppShell } from '@/components/sprint/app-shell';
import { CopyPrompt } from '@/components/sprint/shared';
import { promptLibrary, pageHead } from '@/lib/program';
export const Route = createFileRoute('/prompts')({ validateSearch: (s: Record<string, unknown>): { category?: string } => typeof s['category'] === 'string' ? { category: s['category'] } : {}, head: () => pageHead('Your prompt library', 'Ready-to-copy AI prompts for writing, work, content, and business.'), component: PromptsPage });
function PromptsPage() {
  const { category } = Route.useSearch();
  const selected = ['Writing', 'Work', 'Content', 'Business'].includes(category ?? '') ? category : undefined;
  return <AppShell><div className="app-page-heading"><div><span className="eyebrow">A GOOD START MAKES ALL THE DIFFERENCE</span><h1>Your words. A little AI help.</h1><p>Copy a prompt, fill in the brackets, and make it yours.</p></div><span className="track-pill"><Library size={14} />12 ready-to-use prompts</span></div><div className="prompt-tip"><Sparkles size={20} /><p><strong>Make it personal.</strong> Replace [placeholders] with your details. Keep private information out, and check the answer before using it.</p></div><nav className="category-tabs" aria-label="Prompt categories">{['All prompts', 'Writing', 'Work', 'Content', 'Business'].map(c => <Link to="/prompts" search={c === 'All prompts' ? {} : { category: c }} key={c} className={selected === c || (!selected && c === 'All prompts') ? 'selected' : ''}>{c}</Link>)}</nav>{['Writing', 'Work', 'Content', 'Business'].filter(c => !selected || c === selected).map(c => <section className="prompt-category" key={c}><h2>{c}<span>3 prompts</span></h2><div className="prompt-grid">{promptLibrary.filter(p => p.category === c).map(p => <article className="prompt-card" key={p.title}><h3>{p.title}</h3><p>{p.description}</p><CopyPrompt text={p.prompt} /></article>)}</div></section>)}</AppShell>;
}
