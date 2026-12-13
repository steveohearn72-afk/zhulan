# 朱阑春尽双姝泪 · GitHub Pages 博客

《朱阑春尽双姝泪》全文 Jekyll 博客站点：四卷二十二回、序言、人物名册、关于赞助。**简体正文，右上角「繁」按钮一键切换繁体**（逐段精确替换，记忆上次选择）。

## 目录结构

```
github-blog/
├── _config.yml              # Jekyll 配置（baseurl 在这里改）
├── index.md                 # 首页：四卷目次
├── preface.md               # 序言
├── glossary.md              # 人物名册与译注（58 条）
├── about.md                 # 关于与赞助（含二维码）
├── chapters/01.md … 22.md   # 正文二十二回（Markdown）
├── _data/book.json          # 目录/简繁元数据
├── _layouts/                # default / chapter / page 三种布局
├── _includes/               # head / header / footer
└── assets/
    ├── css/style.css        # 古风书页主题（响应式）
    ├── js/hant-data.js      # 繁体逐段对照数据（内联，无需 fetch）
    ├── js/book-data.js      # 目录繁体数据
    ├── js/main.js           # 繁简切换 + 阅读进度
    └── images/              # 海报/封面/二维码
```

## 部署到 GitHub Pages（三步）

> **保姆级逐字照抄版见同目录 `部署README.md`**，含 Git 登录令牌、baseurl 判断表、404 排查、命令速查，推荐直接照它操作。以下为精简版。

### 1. 建仓库并推送
在 GitHub 新建一个仓库（例如 `zhulan-novel`），把本目录**全部内容**推送到 `main` 分支：

```bash
cd github-blog
git init
git add -A
git commit -m "init: 朱阑春尽双姝泪博客"
git remote add origin https://github.com/你的用户名/zhulan-novel.git
git push -u origin main
```

> `_site/` 是本地预览产物，可不用推送（可选：在 `.gitignore` 加入 `_site/`）。

### 2. 开启 Pages
仓库 → **Settings** → **Pages** → Build and deployment：
- Source 选 **Deploy from a branch**
- Branch 选 `main` / `/ (root)` → Save

等待 1–2 分钟，访问 `https://你的用户名.github.io/zhulan-novel/`。

### 3. 配置 baseurl（重要）
若仓库名不是 `用户名.github.io`（即部署在子路径），编辑 `_config.yml`：

```yaml
baseurl: "/zhulan-novel"   # 改成你的仓库名；部署在根目录则留空 ""
```

改完重新提交推送即可。

## 本地预览

有 Ruby/Jekyll 环境时：

```bash
bundle exec jekyll serve   # 访问 http://localhost:4000
```

无 Jekyll 环境时，可用仓库内生成的静态预览（等价效果）：

```bash
cd _site && python -m http.server 8000    # 访问 http://localhost:8000
```

> 修改正文后，先运行 `python ../scripts/gen_github_blog.py` 重新生成 Jekyll 源文件，
> 再运行 `python ../scripts/render_blog_preview.py` 刷新 `_site/` 预览。

## 功能说明

- **繁简切换**：正文、标题、目录卷名/回目、上一回下一回、UI 文案、术语条全部支持；数据来自简繁逐段对照，非机器翻译，选字精准。
- **阅读进度**：章节页顶部进度条按回号 + 页内滚动实时计算全书进度。
- **响应式**：手机 100dvh 自适应，移动端隐藏次要导航、按钮加大。
- **无障碍/SEO**：语义化标签、viewport、OG 元信息、`prefers-reduced-motion` 降级。

## 内容来源

全部正文来自项目 `src/content/` 下的简繁 JSON（`book.*.json` + `novel.ch01…22.*.json` + `glossary.*.json`），由 `scripts/gen_github_blog.py` 生成，可重复生成、无手工复制。
