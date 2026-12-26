import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import SectionHeader from "@/components/SectionHeader";
import ArticleCard from "@/components/blog/ArticleCard";
import { withImages } from "@/lib/blogImages";
import { getPostsSorted } from "@/blog/posts";

/** The three newest homeowner guides, for the home page. */
export default async function HomeGuides() {
  const posts = await withImages(getPostsSorted().slice(0, 3));
  if (posts.length === 0) return null;

  return (
    <section
      aria-labelledby="guides-heading"
      className="border-t border-brand-cream/10"
    >
      <div className="shell section-y">
        <SectionHeader
          id="guides-heading"
          title="Homeowner guides"
          intro="A little clarity before you commit. Plain-language answers from a licensed electrician."
          action={
            <Link href="/blog" className="link-quiet">
              All articles and guides
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <ArticleCard key={post.slug} post={post} heading="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}
