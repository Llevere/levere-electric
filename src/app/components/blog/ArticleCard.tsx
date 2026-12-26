import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/ssr";
import SkeletonImage from "@/components/SkeletonImage";
import { readingMinutes, formatDate } from "@/lib/blog";
import type { ResolvedPost } from "@/lib/blogImages";

export default function ArticleCard({
  post,
  heading = "h2",
  priority = false,
}: {
  post: ResolvedPost;
  heading?: "h2" | "h3";
  priority?: boolean;
}) {
  const Heading = heading;
  const href = `/blog/${post.slug}`;
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-brand-cream/10 bg-brand-navy-2 transition-colors hover:border-brand-cream/25">
      {post.imageUrl && (
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-16/10 w-full overflow-hidden bg-brand-navy-3"
        >
          <SkeletonImage
            src={post.imageUrl}
            alt=""
            fill
            quality={75}
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, (min-width: 768px) 50vw, calc(100vw - 48px)"
            className="object-cover"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-brand-cream/65">
          <span className="font-medium text-brand-gold">{post.category}</span>
          <span className="px-2 text-brand-cream/35" aria-hidden="true">
            /
          </span>
          {readingMinutes(post.body)} min read
        </p>
        <Heading className="mt-2 text-lg font-medium leading-snug text-brand-cream">
          <Link href={href} className="transition-colors hover:text-brand-gold">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 text-sm leading-relaxed text-brand-cream/75">
          {post.description}
        </p>
        <div className="mt-auto flex items-center justify-between gap-4 pt-5 text-sm text-brand-cream/65">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
          <Link href={href} className="link-quiet">
            Read the guide<span className="sr-only">: {post.title}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
