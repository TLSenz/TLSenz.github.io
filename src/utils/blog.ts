import type { CollectionEntry } from 'astro:content';
import { DEFAULT_LOCALE, groupTranslations, parsePostId } from './i18n';

export type BlogPost = CollectionEntry<'blog'>;

export function sortPostsByDate(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
  );
}

export function extractUniqueTags(posts: BlogPost[]): string[] {
  const tagSet = new Set<string>();

  for (const post of posts) {
    for (const tag of post.data.tags ?? []) {
      const normalized = tag.trim().toLowerCase();
      if (normalized) tagSet.add(normalized);
    }
  }

  return [...tagSet].sort((a, b) => a.localeCompare(b));
}

export function getRelatedPosts(
  currentPost: BlogPost,
  allPosts: BlogPost[],
  limit = 2,
): BlogPost[] {
  const { base: currentBase, locale: currentLocale } = parsePostId(currentPost.id);
  const groups = groupTranslations(
    allPosts.filter((post) => parsePostId(post.id).base !== currentBase),
  );

  const candidates = [...groups.values()].map(
    (group) =>
      group.find((p) => parsePostId(p.id).locale === currentLocale) ??
      group.find((p) => parsePostId(p.id).locale === DEFAULT_LOCALE) ??
      group[0],
  );

  const currentTags = new Set(
    (currentPost.data.tags ?? []).map((tag) => tag.trim().toLowerCase()).filter(Boolean),
  );

  if (currentTags.size > 0) {
    const scored = candidates
      .map((post) => {
        const shared = (post.data.tags ?? []).filter((tag) =>
          currentTags.has(tag.trim().toLowerCase()),
        ).length;
        return { post, shared };
      })
      .filter(({ shared }) => shared > 0)
      .sort(
        (a, b) =>
          b.shared - a.shared ||
          b.post.data.pubDate.valueOf() - a.post.data.pubDate.valueOf(),
      );

    if (scored.length > 0) {
      return scored.slice(0, limit).map(({ post }) => post);
    }
  }

  return sortPostsByDate(candidates).slice(0, limit);
}
