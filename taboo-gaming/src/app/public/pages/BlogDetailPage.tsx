import { Link, useParams } from "react-router-dom";
import { Button } from "../../../components/layout/Button";
import { Container } from "../../../components/layout/Container";
import { PageHero } from "../../../components/layout/PageHero";
import { Section } from "../../../components/layout/Section";
import { blogPosts } from "./blog-content";

export function BlogDetailPage() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <Section className="relative overflow-hidden">
        <Container>
          <div className="rounded-2xl border border-white/10 bg-(--black-750) p-8 shadow-(--shadow-soft)">
            <h1 className="font-['Rajdhani'] text-3xl font-bold uppercase tracking-[0.08em] text-(--text-primary)">
              Artículo no encontrado
            </h1>
            <p className="mt-3 text-sm leading-7 text-(--text-secondary)">
              Este contenido no existe o fue movido.
            </p>
            <Button to="/blog" variant="secondary" className="mt-6">
              Volver al blog
            </Button>
          </div>
        </Container>
      </Section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={`${post.date} · ${post.readTime}`}
        className="after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-28 after:bg-linear-to-b after:from-transparent after:to-[rgba(10,14,20,0.9)]"
      />

      <Section className="relative overflow-hidden pt-0">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(46,159,122,0.13),transparent_36%),radial-gradient(circle_at_80%_28%,rgba(122,63,255,0.16),transparent_35%)]"
          aria-hidden="true"
        />

        <Container>
          <article className="relative mx-auto max-w-4xl rounded-2xl border border-white/10 bg-(--black-750) p-6 shadow-(--shadow-soft) sm:p-8 lg:p-10">
            <div className="space-y-5 text-sm leading-7 text-(--text-secondary) sm:text-base sm:leading-8">
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <Link
                to="/blog"
                className="font-['Rajdhani'] text-xs uppercase tracking-[0.14em] text-(--green-300) transition-colors duration-200 hover:text-(--purple-300)"
              >
                Volver al listado
              </Link>
            </div>
          </article>
        </Container>
      </Section>
    </>
  );
}

export default BlogDetailPage;
