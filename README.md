# Senga's Notes

一个可以直接托管在 **GitHub Pages** 上的个人博客。暖纸色的编辑式版面、中文长文排版、Markdown 写作、深浅色主题、站内搜索、主题归档、RSS 与自动部署都已就绪。

> 博客里的四篇初始文章、个人简介和头像是为了让站点开箱即用而准备的示例内容。上线前，请把 `src/config.ts`、`src/pages/about.astro` 和文章内容改成你自己的故事。

## 预览

| 桌面端 · 浅色 | 移动端 |
| --- | --- |
| ![桌面端首页预览](docs/preview-desktop.png) | <img src="docs/preview-mobile.png" width="260" alt="移动端首页预览" /> |

![深色模式预览](docs/preview-dark.png)

## 已经包含

- **有辨识度的视觉**：宋体编辑风标题、原创几何插画封面、纸张纹理、克制的动效，而不是千篇一律的模板。
- **完整的博客结构**：首页、文章详情、归档时间线、主题列表与主题详情、关于页、404 页面。
- **阅读体验**：约 760px 的中文阅读宽度、自动目录与滚动高亮、阅读进度条、上一篇 / 下一篇、一键复制链接、代码块一键复制。
- **站内搜索**：按 `Ctrl + K`（macOS 为 `⌘ + K`）或 `/` 打开，支持标题、摘要、标签与正文检索、关键词高亮、方向键选择。
- **深浅色主题**：跟随系统，也可以手动切换，选择会保存在浏览器中，刷新不闪烁。
- **响应式**：从 320px 小屏到宽屏桌面都重新排版过，移动端有独立导航菜单。
- **SEO 与订阅**：每页独立的标题 / 描述 / 规范链接、Open Graph 与 Twitter Card、JSON-LD、RSS、站点地图、`robots.txt`、1200×630 社交分享图。
- **优雅降级**：关闭 JavaScript 后，文章、导航和页面内容仍然可以正常阅读。
- **自动部署**：推送到 `main` 后，GitHub Actions 自动安装依赖、类型检查、构建并发布到 GitHub Pages。

## 快速开始

需要 **Node.js ≥ 22.23.4**（推荐 Node 24）和 **pnpm**（项目固定使用 pnpm 11）。

```bash
pnpm install
pnpm dev
```

打开终端提示的本地地址（默认 `http://localhost:4321`）。

| 命令 | 说明 |
| --- | --- |
| `pnpm dev` | 启动本地开发服务器，实时预览 |
| `pnpm build` | 运行 `astro check` 类型检查并构建静态站点到 `dist/` |
| `pnpm preview` | 预览 `dist/` 里的生产构建 |
| `pnpm check` | 只执行 Astro 类型检查 |
| `pnpm new "文章标题" optional-slug` | 从模板创建一篇草稿文章 |

> 项目里的 `.npmrc` 启用了 `shamefully-hoist=true`，用于避免 pnpm 的符号链接布局在 Windows 上导致 Astro CLI 找不到依赖。一般不需要修改。

## 写一篇文章

### 1. 创建草稿

```bash
pnpm new "写给春天的一封信" letter-to-spring
```

会在 `src/content/posts/letter-to-spring.md` 创建一篇 `draft: true` 的草稿。第二个参数是网址中使用的英文短名；不传时会自动生成 `post-YYYYMMDD` 形式的文件名。草稿在 `pnpm dev` 中可见，但不会进入生产构建。

### 2. 编辑文首的 frontmatter

```yaml
---
title: "写给春天的一封信"
description: "一段 10–200 字的摘要，会出现在文章卡片、搜索结果与分享卡片中。"
pubDate: 2026-12-23
updatedDate: 2027-01-05      # 可选
tags: [essay, life]          # 从 essay / tech / design / life 中选择
cover: slow-writing          # 复用 public/images/covers 里的 SVG 名称
coverAlt: "封面的文字描述，供无障碍与分享使用"
featured: false              # 设为 true 会在首页作为“本期精选”展示
draft: true                  # 确认发布时改成 false
---
```

| 字段 | 说明 |
| --- | --- |
| `title` | 必填，2–80 个字符 |
| `description` | 必填，10–200 个字符；用于卡片摘要、页面描述、搜索与 RSS |
| `pubDate` | 必填，`YYYY-MM-DD` |
| `updatedDate` | 可选；填写后文章页页尾会显示“更新于” |
| `tags` | 必填，至少一个；目前支持 `essay`（随笔）、`tech`（技术）、`design`（设计）、`life`（生活） |
| `cover` | 必填；写已有 SVG 的名字（如 `slow-writing`），或写完整站内路径（如 `/images/covers/my-cover.jpg`） |
| `coverAlt` | 必填，封面的文字说明 |
| `featured` | 可选，默认 `false`；建议只设置一篇为 `true` |
| `draft` | 可选，默认 `false`；为 `true` 时只在本地开发中显示 |

字段由 `src/content.config.ts` 中的 Zod schema 在构建时校验：如果标签拼错、摘要太短或日期格式不对，`pnpm build` 会直接指出具体文件和字段，而不是悄悄发布一篇坏文章。

### 3. 发布

把 `draft` 改为 `false`，本地 `pnpm dev` 确认无误后提交并推送：

```bash
git add .
git commit -m "post: 写给春天的一封信"
git push
```

GitHub Actions 会自动上线新文章。

### 关于封面与站内链接

- 四张初始封面（`slow-writing`、`digital-garden`、`small-things`、`digital-sabbath`）位于 `public/images/covers/`，可以复用、改色，或按同样尺寸 **1200 × 750** 绘制新封面。
- 如果新封面是 PNG / JPG，请把 `cover` 写成带扩展名的站内绝对路径，例如 `/images/covers/my-photo.jpg`。
- Markdown 正文里的站内链接请使用**相对路径**。当前文章位于 `/posts/<slug>/`，所以链接到归档写 `[归档](../../archive/)`、链接到另一篇文章写 `[另一篇](../other-slug/)`。这样无论部署在用户主页还是项目子路径下都不会失效。
- 新增主题时，在 `src/data/tags.ts` 的 `TAG_KEYS` 和 `TAGS` 中同时登记键名、中文名、说明与字形，文章 frontmatter 就可以使用它。

## 个性化你的博客

| 想修改什么 | 文件 |
| --- | --- |
| 站点名称、作者、GitHub 地址、导航、首页主文案与卷首语 | `src/config.ts` |
| 关于页的全部文案与头像卡片 | `src/pages/about.astro` |
| 首页的插画卡片、精选区与“关于这个角落”文案 | `src/pages/index.astro` |
| 主题名称、英文名、说明、字形 | `src/data/tags.ts` |
| 全局颜色、字体、圆角、阴影、容器宽度 | `src/styles/global.css` |
| 文章正文排版、引用、列表、代码块样式 | `src/styles/prose.css` |
| 页头、页脚、搜索弹窗、文章卡片 | `src/components/` |
| 头像 | `public/images/avatar.png` |
| 社交分享图（1200 × 630） | `public/og-image.png` |
| 浏览器标签图标 | `public/favicon.svg` |

几个常用入口：

- 把 `SITE.author.name`、`SITE.author.handle`、`SITE.author.github` 和 `SITE.social.github` 改成你的名字与 GitHub 主页。
- 首页的大标题与个人介绍在 `HOME` 对象里；`src/pages/index.astro` 里也有一小段艺术化的手写文案，可按喜好调整。
- 站点默认地址写在 `astro.config.mjs` 的 `SITE_URL` 回退值里；部署时 GitHub Actions 会用 Pages 的真实地址覆盖它，通常不需要手动改。
- 所有字体通过 `@fontsource` 自托管（Manrope、Newsreader、Noto Serif SC），不依赖 Google Fonts 等外部字体 CDN。

## 发布到 GitHub Pages

### 1. 在 GitHub 新建仓库

推荐创建一个名为 **`你的用户名.github.io`** 的公开仓库（当前配置对应 `Nishikido-Senga.github.io`），这样博客会直接发布在 `https://你的用户名.github.io/`。

也可以使用任意仓库名（例如 `blog`）。工作流会通过 `actions/configure-pages` 取得正确的站点地址和子路径，并传给 Astro 的 `SITE_URL` 与 `BASE_PATH`，站内链接、搜索、RSS 和静态资源都会自动适配，无需改代码。

### 2. 推送代码

在 GitHub 建好空仓库后，在本项目目录执行：

```bash
git init -b main
git add .
git commit -m "init: 发布个人博客"
git remote add origin https://github.com/Nishikido-Senga/Nishikido-Senga.github.io.git
git push -u origin main
```

如果仓库名不同，把 `remote add` 的地址换成你的仓库地址即可。

### 3. 打开 Pages

在 GitHub 仓库页面依次进入 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。

> 如果这一步没有设置，首次部署可能会在 `configure-pages` 或 `deploy-pages` 步骤报错。改用 Actions 部署后，不需要再手动上传静态文件。

### 4. 等待首次部署

推送到 `main` 会自动触发 `.github/workflows/deploy.yml`。打开仓库的 **Actions** 标签，看到 `Deploy blog to GitHub Pages` 变为绿色后，访问部署地址即可。也可以在 Actions 页面手动点击 **Run workflow** 触发一次部署。

工作流做的事情很直接：

1. 检出代码，安装 pnpm 与 Node.js 24；
2. `pnpm install --frozen-lockfile`；
3. 读取 GitHub Pages 地址；
4. `pnpm build`（类型检查 + 静态构建）；
5. 上传 `dist/` 并发布到 GitHub Pages。

### 自定义域名

在仓库 **Settings → Pages → Custom domain** 中填写并保存你的域名，按 GitHub 提示配置 DNS 与 HTTPS。`configure-pages` 会提供自定义域名对应的地址；如果它仍返回旧的 `github.io` 地址，可在工作流里把 `Build with Astro` 步骤的 `SITE_URL` 改为你的域名后重新运行。

## 项目结构

```text
.
├─ .github/workflows/deploy.yml   # GitHub Pages 自动部署
├─ public/
│  ├─ images/
│  │  ├─ avatar.png               # 作者头像
│  │  └─ covers/                  # 四张原创 SVG 封面
│  ├─ favicon.svg
│  ├─ og-image.png                # 1200 × 630 社交分享图
│  └─ .nojekyll
├─ scripts/new-post.mjs           # pnpm new 命令
├─ src/
│  ├─ components/                 # 页头、页脚、搜索、文章卡片、图标
│  ├─ content/posts/              # Markdown 文章
│  ├─ data/tags.ts                # 主题元数据
│  ├─ layouts/BaseLayout.astro    # HTML 骨架、字体、SEO、主题脚本
│  ├─ lib/                        # 文章查询、阅读时间、日期、链接工具
│  ├─ pages/                      # 所有页面与 rss / sitemap / search 端点
│  ├─ styles/                     # 全局设计变量与 Markdown 排版
│  ├─ config.ts                   # 站点信息与导航
│  └─ content.config.ts           # 文章 frontmatter 校验
├─ astro.config.mjs               # Astro 配置（站点、base、代码高亮）
├─ package.json
├─ pnpm-lock.yaml
└─ README.md
```

## 一些实现细节

- **搜索**：`src/pages/search.json.ts` 在构建时生成一份纯文本索引（不依赖外部服务）；搜索弹窗首次打开时才拉取，因此不影响首页首屏体积。
- **RSS**：`/rss.xml` 由 `@astrojs/rss` 生成，包含四篇文章的标题、摘要、日期、作者与标签分类。
- **站点地图**：`@astrojs/sitemap` 自动找出所有静态页面，生成 `/sitemap-index.xml` 与 `/sitemap-0.xml`；404 页面不会进入地图。
- **主题与草稿**：`getPosts()` 在开发模式包含草稿、生产构建过滤草稿，所以可以放心本地预览草稿而不会误发布。
- **路径适配**：`src/lib/url.ts` 里的 `withBase()` / `absoluteUrl()` 统一处理子路径部署，页面、搜索索引、RSS、站点地图都使用它。
- **阅读时间**：`src/lib/posts.ts` 按中文 350 字/分钟、英文 220 词/分钟估算，并至少显示 1 分钟。
- **无追踪**：站点不包含分析脚本、第三方广告或外部字体请求。

## 可选扩展

- **评论**：当前没有评论区。如果想加入基于 GitHub Discussions 的评论，可以考虑 [Giscus](https://giscus.app/)，把生成的脚本放进文章页底部即可。
- **更多文章**：几十到几百篇都可以使用当前的构建时搜索索引；文章规模很大时可以再换成 Pagefind 等全文索引方案。
- **统计**：如需访问统计，建议选择尊重隐私、无 Cookie 的方案，并同步更新隐私说明。
- **许可证**：仓库目前没有自动附带开源许可证。如果打算公开代码供他人复用，可以按自己的意愿补充 `LICENSE`；文章与插画的版权默认归作者所有。

---

愿你的博客也慢慢长成一座小花园。如果它让你认识了一位新朋友，或者留下了一段认真想过的时间，这个小小的角落就值得了。
