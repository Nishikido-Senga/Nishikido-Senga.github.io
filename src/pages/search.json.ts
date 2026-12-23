import type { APIRoute } from 'astro';
import { TAGS } from '@/data/tags';
import { formatDate } from '@/lib/format';
import { getCoverPath, getPosts, readingTime, stripMarkdown } from '@/lib/posts';
import { assetUrl, postUrl, tagUrl } from '@/lib/url';

export const GET: APIRoute = async () => {
  const posts = await getPosts();

  const index = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    url: postUrl(post.id),
    date: formatDate(post.data.pubDate, 'numeric'),
    dateISO: post.data.pubDate.toISOString(),
    minutes: readingTime(post),
    tags: post.data.tags.map((tag) => ({
      key: tag,
      name: TAGS[tag].name,
      en: TAGS[tag].en,
      url: tagUrl(tag),
    })),
    cover: assetUrl(getCoverPath(post.data.cover)),
    body: stripMarkdown(post.body ?? '').slice(0, 10000),
  }));

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=300',
    },
  });
};
