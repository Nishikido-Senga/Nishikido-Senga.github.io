#!/usr/bin/env node
/**
 * Create a new Markdown post with valid frontmatter.
 * Usage: pnpm new "文章标题" [english-slug]
 */
import { access, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const args = process.argv.slice(2);
const title = args[0]?.trim();
const customSlug = args[1]?.trim();

if (!title) {
  console.error('用法: pnpm new "文章标题" [english-slug]');
  console.error('示例: pnpm new "写给春天的一封信" letter-to-spring');
  process.exit(1);
}

const now = new Date();
const dateParts = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Shanghai',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).formatToParts(now);
const part = (type) => dateParts.find((item) => item.type === type)?.value ?? '';
const date = `${part('year')}-${part('month')}-${part('day')}`;

function slugify(value) {
  return value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

const baseSlug = slugify(customSlug ?? '') || `post-${date.replaceAll('-', '')}`;
const postsDir = join(process.cwd(), 'src', 'content', 'posts');
await mkdir(postsDir, { recursive: true });

let slug = baseSlug;
let suffix = 2;
while (true) {
  try {
    await access(join(postsDir, `${slug}.md`));
    slug = `${baseSlug}-${suffix++}`;
  } catch {
    break;
  }
}

const safeTitle = title.replaceAll('"', '\\"');
const template = `---
title: "${safeTitle}"
description: "在这里写一段 10–160 字的摘要，它会出现在文章卡片和搜索结果里。"
pubDate: ${date}
tags: [essay]
cover: slow-writing
coverAlt: "默认封面：暖橙色太阳从书页与山丘间升起，请在更换封面后更新这段描述。"
draft: true
---

从这里开始写下第一段。

## 第一个小标题

把想法慢慢摊开。写完后，记得把文首的 \`draft\` 改成 \`false\`，文章就会正式发布。

> 小提示：运行 \`pnpm dev\` 可以在本地实时预览。
`;

const target = join(postsDir, `${slug}.md`);
await writeFile(target, template, 'utf8');

console.log(`\n已创建：src/content/posts/${slug}.md`);
console.log('接下来：');
console.log('  1. 编辑标题、摘要、标签和正文，把 draft 改为 false');
console.log('  2. 运行 pnpm dev 预览');
console.log('  3. 提交并推送到 GitHub，自动部署\n');
