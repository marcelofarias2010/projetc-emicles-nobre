import Link from "next/link";
import { categories, type CategoryId } from "@/data/categories";

type Props = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Item destacado na navegação. */
  active: CategoryId | "all" | "contemporaneas";
};

/**
 * Cabeçalho das páginas de galeria com navegação rastreável entre modalidades.
 */
export function GalleryHeader({ eyebrow, title, lead, active }: Props) {
  return (
    <section className="relative overflow-hidden bg-deep text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 20% 80%, rgba(166,93,59,0.28), transparent 55%), radial-gradient(ellipse 70% 50% at 90% 20%, rgba(255,255,255,0.06), transparent 50%)",
        }}
        aria-hidden
      />
      <div className="relative z-10 mx-auto flex max-w-7xl items-end px-4 pb-12 pt-28 md:px-8 md:pt-32">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.22em] text-white/70">{eyebrow}</p>
          <h1
            className="mt-3 text-4xl tracking-tight md:text-6xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
            {lead}
          </p>

          <nav aria-label="Modalidades da galeria" className="mt-6 flex flex-wrap gap-2 text-sm">
            <Link
              href="/galeria"
              className={active === "all" ? "btn-solid-dark" : "btn-outline-light"}
            >
              Todas as modalidades
            </Link>
            <Link
              href="/galeria?destaque=contemporaneas"
              className={active === "contemporaneas" ? "btn-solid-dark" : "btn-outline-light"}
            >
              Seleção contemporânea
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/galeria/${category.id}`}
                className={active === category.id ? "btn-solid-dark" : "btn-outline-light"}
              >
                {category.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </section>
  );
}
