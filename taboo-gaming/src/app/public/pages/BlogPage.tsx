import { Link } from "react-router-dom";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";
import { blogPosts } from "./blog-content";

export function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Diario competitivo de Taboo"
        description="Historias, aprendizajes y decisiones internas contadas con nuestra voz. Aquí publicamos lo que normalmente se queda dentro del team room."
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      />

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(46,159,122,0.14),transparent_35%),radial-gradient(circle_at_78%_24%,rgba(122,63,255,0.18),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <div className="relative space-y-5">
            {blogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-white/10 bg-(--black-750) p-6 shadow-(--shadow-soft) transition-all duration-300 hover:-translate-y-1 hover:border-(--green-400)/45 hover:shadow-[0_0_30px_rgba(46,159,122,0.16)] lg:p-8"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--green-300) sm:text-sm">
                    {post.category}
                  </span>
                  <span className="text-xs text-(--text-muted)">{post.date}</span>
                  <span className="text-xs text-(--text-muted)">{post.readTime}</span>
                </div>

                <h2 className="mt-3 font-['Rajdhani'] text-2xl font-bold uppercase tracking-[0.08em] text-(--text-primary) transition-colors duration-200 group-hover:text-(--purple-300) sm:text-3xl">
                  {post.title}
                </h2>

                <p className="mt-3 max-w-3xl text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
                  {post.excerpt}
                </p>

                <p className="mt-5 font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--purple-300)">
                  Leer artículo
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

export default BlogPage;
