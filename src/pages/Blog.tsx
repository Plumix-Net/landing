import { Link } from "react-router-dom";
import { BLOG_POSTS, formatPostDate } from "@/blog/posts";
import { Seo } from "@/components/Seo";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteLayout } from "@/components/site/SiteLayout";

const Blog = () => (
  <SiteLayout>
    <Seo path="/blog" />
    <div className="container py-12 md:py-16">
      <PageHeader title="Blog">
        <p>
          Releases, porting guides and how Flutter's architecture works, written while porting it to C#. Also on{" "}
          <a className="link" href="/blog/rss.xml">
            RSS
          </a>{" "}
          and{" "}
          <a className="link" href="https://t.me/egorozh_public" target="_blank" rel="noreferrer">
            Telegram
          </a>
          .
        </p>
      </PageHeader>

      <ol className="mt-12 border-t border-foreground/60">
        {BLOG_POSTS.map((post) => (
          <li key={post.slug} className="border-b">
            <Link
              to={`/blog/${post.slug}`}
              className="group grid gap-x-12 gap-y-2 py-7 md:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <span className="text-muted-foreground">
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                <span className="md:block">
                  <span className="md:hidden">, </span>
                  {post.minutes} min read
                </span>
              </span>
              <span className="max-w-3xl">
                <h2 className="text-xl font-bold tracking-tight group-hover:underline md:text-2xl">{post.title}</h2>
                <p className="mt-2 leading-relaxed text-muted-foreground">{post.description}</p>
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  </SiteLayout>
);

export default Blog;
