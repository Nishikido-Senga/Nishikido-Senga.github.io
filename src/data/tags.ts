export const TAG_KEYS = ['essay', 'tech', 'design', 'life'] as const;

export type TagKey = (typeof TAG_KEYS)[number];

export interface TagMeta {
  name: string;
  en: string;
  description: string;
  glyph: string;
}

export const TAGS: Record<TagKey, TagMeta> = {
  essay: {
    name: '随笔',
    en: 'Essays',
    description: '把日常里一闪而过的念头，认真写下来。',
    glyph: '随',
  },
  tech: {
    name: '技术',
    en: 'Technology',
    description: '关于代码、工具，以及把想法做成东西的过程。',
    glyph: '技',
  },
  design: {
    name: '设计',
    en: 'Design',
    description: '观察形式、功能与分寸感，练习把小事做好。',
    glyph: '设',
  },
  life: {
    name: '生活',
    en: 'Life',
    description: '慢一点，留意那些容易被忽略的日常。',
    glyph: '生',
  },
};
