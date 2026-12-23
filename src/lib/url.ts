import { SITE } from '@/config';

const rawBase = import.meta.env.BASE_URL || '/';
const base = rawBase === '/' ? '' : `/${rawBase.replace(/^\/+|\/+$/g, '')}`;

/** Add the configured deployment base path to a root-relative path. */
export function withBase(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}` || '/';
}

/** Build an absolute URL from a path relative to the site root. */
export function absoluteUrl(path = '/'): string {
  const site = (import.meta.env.SITE || 'https://nishikido-senga.github.io').replace(/\/+$/, '');
  return `${site}${withBase(path)}`;
}

export function postUrl(id: string): string {
  return withBase(`/posts/${id}/`);
}

export function tagUrl(tag: string): string {
  return withBase(`/tags/${tag}/`);
}

export function assetUrl(path: string): string {
  return withBase(path);
}

export function isExternalUrl(href: string): boolean {
  return /^(https?:)?\/\//.test(href) || href.startsWith('mailto:');
}

export function normalizeHref(href: string): string {
  return isExternalUrl(href) || href.startsWith('#') ? href : withBase(href);
}

export { base as basePath, SITE };
