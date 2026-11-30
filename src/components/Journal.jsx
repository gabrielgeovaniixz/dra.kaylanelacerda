import { ArrowUpRight } from "lucide-react";
import { articles } from "../data/siteData";
import { useReveal } from "../hooks/useReveal";

// =========================================================================
// JOURNAL / CONTEÚDOS
// Os artigos vêm do array "articles" em src/data/siteData.js.
// =========================================================================
export default function Journal() {
  const headerRef = useReveal();

  return (
    <section id="conteudos" className="bg-muted/40 py-24 md:py-32">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <h2 ref={headerRef} className="reveal font-heading font-medium text-[clamp(2rem,4vw,3rem)] text-foreground max-w-xl mb-14 md:mb-20">
          Conteúdos para cuidar melhor <span className="italic text-primary">do seu sorriso</span>.
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <ArticleCard key={article.id} article={article} first={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ArticleCard({ article, first }) {
  const ref = useReveal();
  return (
    <a
      href="#"
      ref={ref}
      className={`reveal group block bg-card border border-border/50 shadow-soft p-7 hover:-translate-y-1 hover:shadow-soft-lg transition-all duration-300 ${
        first ? "rounded-[2rem] rounded-tl-[4rem]" : "rounded-[2rem]"
      }`}
    >
      <span className="inline-block font-body text-xs font-bold tracking-wide text-secondary bg-secondary/10 px-3 py-1 rounded-full">
        {article.category}
      </span>
      <h3 className="font-heading text-xl text-foreground mt-4 mb-3 leading-snug">
        {article.title}
      </h3>
      <p className="font-body text-sm text-foreground/60 mb-4">{article.excerpt}</p>
      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
        Ler mais
        <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
      </span>
    </a>
  );
}
