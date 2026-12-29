import { createFileRoute, Link } from '@tanstack/react-router';
import { Library, Sparkles } from 'lucide-react';
import { AppShellEs } from '@/components/sprint/app-shell-es';
import { CopyPromptEs } from '@/components/sprint/shared-es';
import { pageHead } from '@/lib/program';
import { promptCategoriesEs, promptLibraryEs } from '@/lib/program-es';
export const Route = createFileRoute('/es/prompts')({ validateSearch: (s: Record<string, unknown>): { category?: string } => typeof s['category'] === 'string' ? { category: s['category'] } : {}, head: () => pageHead('Tu biblioteca de prompts', 'Prompts de IA listos para copiar para redacción, trabajo, contenido y negocios.'), component: PromptsPageEs });
function PromptsPageEs() {
  const { category } = Route.useSearch();
  const selected = (promptCategoriesEs as readonly string[]).includes(category ?? '') ? category : undefined;
  return <AppShellEs><div className="app-page-heading"><div><span className="eyebrow">UN BUEN COMIENZO LO CAMBIA TODO</span><h1>Tus palabras. Un poco de ayuda de la IA.</h1><p>Copia un prompt, completa los corchetes y hazlo tuyo.</p></div><span className="track-pill"><Library size={14} />12 prompts listos para usar</span></div><div className="prompt-tip"><Sparkles size={20} /><p><strong>Hazlo personal.</strong> Reemplaza los [espacios] con tus datos. Mantén fuera la información privada y revisa la respuesta antes de usarla.</p></div><nav className="category-tabs" aria-label="Categorías de prompts">{['Todos los prompts', ...promptCategoriesEs].map(c => <Link to="/es/prompts" search={c === 'Todos los prompts' ? {} : { category: c }} key={c} className={selected === c || (!selected && c === 'Todos los prompts') ? 'selected' : ''}>{c}</Link>)}</nav>{promptCategoriesEs.filter(c => !selected || c === selected).map(c => <section className="prompt-category" key={c}><h2>{c}<span>3 prompts</span></h2><div className="prompt-grid">{promptLibraryEs.filter(p => p.category === c).map(p => <article className="prompt-card" key={p.title}><h3>{p.title}</h3><p>{p.description}</p><CopyPromptEs text={p.prompt} /></article>)}</div></section>)}</AppShellEs>;
}
