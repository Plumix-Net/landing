import { Link, useParams } from "react-router-dom";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { proseComponents } from "@/components/site/Prose";
import { BLOG_POSTS, formatPostDate, getPost } from "@/blog/posts";
import { useContent } from "@/content/registry";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug = "" } = useParams<{ slug: string }>();
  const post = getPost(slug);
  const path = `/blog/${slug}`;
  const Content = useContent(path);

  if (!post) return <NotFound />;

  // Posts that share the most tags; ties keep the newest-first order.
  const shared = (tags: string[]) => tags.filter((t) => post.tags.includes(t)).length;
  const related = BLOG_POSTS.filter((p) => p.slug !== post.slug)
    .sort((a, b) => shared(b.tags) - shared(a.tags))
    .slice(0, 2);

  return (
    <SiteLayout>
      <Seo path={path} />
      <article className="container max-w-[calc(48rem+3rem)] py-12 md:py-16">
        <Link to="/blog" className="link">
          Blog
        </Link>
        <h1 className="h-page mt-5">{post.title}</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{post.description}</p>
        <p className="mt-4 text-muted-foreground">
          <time dateTime={post.date}>{formatPostDate(post.date)}</time>
          {post.updated && (
            <>
              , updated <time dateTime={post.updated}>{formatPostDate(post.updated)}</time>
            </>
          )}
          , {post.minutes} min read
        </p>

        <div className="prose mt-10">
          {Content ? <Content components={proseComponents} /> : <p className="text-muted-foreground">Loading…</p>}
        </div>

        <aside className="mt-16 border-t-2 border-foreground pt-6">
          <h2 className="text-2xl font-bold tracking-tight">Try Plumix</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            One template creates the shared widgets and a project for desktop, Android and iOS.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild>
              <Link to="/docs">Create an app</Link>
            </Button>
            <Link className="link" to="/controls">
              Browse the widgets
            </Link>
          </div>
        </aside>

        <section className="mt-14">
          <h2 className="text-xl font-bold">Read next</h2>
          <ul className="mt-3 border-t">
            {related.map((p) => (
              <li key={p.slug} className="border-b">
                <Link to={`/blog/${p.slug}`} className="group block py-4">
                  <span className="font-bold group-hover:underline">{p.title}</span>
                  <span className="mt-1 block text-[0.95rem] text-muted-foreground">{p.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </SiteLayout>
  );
};

export default BlogPost;
