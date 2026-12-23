import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { SITE } from '@/config';
import { TAGS } from '@/data/tags';
import { getPosts } from '@/lib/posts';
import { postUrl } from '@/lib/url';

export const GET: APIRoute = async (context) => {
  const posts = await getPosts();
  const site = context.site ?? new URL('https://nishikido-senga.github.io');

  return rss({
    title: SITE.name,
    description: SITE.description,
    site,
    trailingSlash: true,
    customData: `<language>${SITE.language}</language><copyright>© ${new Date().getFullYear()} ${SITE.author.name}</copyright>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: postUrl(post.id),
      author: SITE.author.name,
      categories: post.data.tags.map((tag) => TAGS[tag].name),
    })),
  });
};
