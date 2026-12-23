import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function estimateReadingMinutes(body = ''): number {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~|\-]/g, ' ');

  const cjk = (plain.match(/[\u3400-\u9fff\uf900-\ufaff]/g) || []).length;
  const latinWords = (plain.match(/[A-Za-z0-9]+/g) || []).length;
  const minutes = cjk / 350 + latinWords / 220;

  return Math.max(1, Math.ceil(minutes));
}

export function readingTime(post: Post): number {
  return estimateReadingMinutes(post.body);
}

export function stripMarkdown(body = ''): string {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/^[*-]\s+/gm, ' ')
    .replace(/^\d+\.\s+/gm, ' ')
    .replace(/[*_~]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getCoverPath(cover: string): string {
  return cover.startsWith('/') ? cover : `/images/covers/${cover}.svg`;
}

export async function getPosts(): Promise<Post[]> {
  // Drafts stay visible in `astro dev` for previewing, but never reach a production build.
  const posts = await getCollection('posts', ({ data }) => !data.draft || import.meta.env.DEV);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export function groupPostsByYear(posts: Post[]): Array<{ year: number; posts: Post[] }> {
  const groups = new Map<number, Post[]>();
  for (const post of posts) {
    const year = post.data.pubDate.getUTCFullYear();
    const bucket = groups.get(year) ?? [];
    bucket.push(post);
    groups.set(year, bucket);
  }
  return Array.from(groups, ([year, items]) => ({ year, posts: items })).sort((a, b) => b.year - a.year);
}

export function getAdjacentPosts(posts: Post[], currentId: string): { newer?: Post; older?: Post } {
  const index = posts.findIndex((post) => post.id === currentId);
  if (index === -1) return {};
  return {
    newer: index > 0 ? posts[index - 1] : undefined,
    older: index < posts.length - 1 ? posts[index + 1] : undefined,
  };
}
