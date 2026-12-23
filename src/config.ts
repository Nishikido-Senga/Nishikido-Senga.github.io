export const SITE = {
  name: "Senga's Notes",
  wordmark: 'senga',
  title: "Senga's Notes · 个人博客",
  tagline: '在喧嚣里，慢慢写。',
  description:
    'Nishikido Senga 的个人博客。记录关于技术、设计与日常生活的观察，也收藏那些值得反复咀嚼的瞬间。',
  locale: 'zh-CN',
  language: 'zh-CN',
  since: 2026,
  author: {
    name: 'Nishikido Senga',
    displayName: 'Senga',
    handle: 'Nishikido-Senga',
    github: 'https://github.com/Nishikido-Senga',
    avatar: '/images/avatar.png',
  },
  social: {
    github: 'https://github.com/Nishikido-Senga',
    rss: '/rss.xml',
  },
  nav: [
    { label: '首页', href: '/' },
    { label: '归档', href: '/archive/' },
    { label: '主题', href: '/tags/' },
    { label: '关于', href: '/about/' },
  ],
} as const;

export const HOME = {
  eyebrow: 'PERSONAL NOTES · 个人笔记',
  headline: ['在喧嚣里，', '慢慢写。'],
  intro:
    '你好，我是 Nishikido Senga。这里记录关于技术、设计与日常生活的观察，也收藏那些值得反复咀嚼的瞬间。',
  noteLabel: '卷首语',
  noteLines: ['把零散的念头，', '养成一片森林。'],
  noteFooter: 'A quiet place to think & share',
} as const;
