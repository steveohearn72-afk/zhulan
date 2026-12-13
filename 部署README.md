# 部署步骤（照着推即可）

把 `github-blog` 这个文件夹推到 GitHub，开启 Pages，就能得到免费公开网址：

```
https://<你的用户名>.github.io/<仓库名>/
```

全程约 10 分钟。下面每一步的命令都可以**整段复制**执行，把尖括号占位符换成你自己的即可。

---

## ⚠️ 已推过但打不开？先看这一节（实测排错）

如果你打开 `https://<用户名>.github.io/` 出现 **GitHub 官方 404「Site not found」**，或打开 `/<仓库名>/` 是**没样式的裸页面**，按下面对照：

| 现象 | 原因 | 解决 |
| --- | --- | --- |
| `用户名.github.io/` 显示 404 | 没有名为 `用户名.github.io` 的仓库。该网址只认这个**特定仓库名** | 建一个叫 `用户名.github.io` 的空仓库并完整推送（见方案 A），或改用 `用户名.github.io/仓库名/`（方案 B） |
| `/仓库名/` 能打开但是纯文本裸页 | 只上传了根目录的 md 文件，`_layouts/`、`assets/`、`chapters/` 等子目录没推上去 | 必须用 **git 推整个目录**，不要用网页逐个上传文件 |
| 有样式但图片裂开 | `baseurl` 与仓库名不符 | 见下方第 1 步 |

### 两种正确网址，二选一

- **方案 A（根域名，推荐）** → 网址 `https://steveohearn72-afk.github.io/`
  仓库名必须叫 **`steveohearn72-afk.github.io`**，`baseurl` 保持空 `""`。
  做法：在 GitHub 新建这个空仓库（Public、什么都不勾），然后按下面命令把**整个目录**推上去。
  你现有的 `zhulan` 仓库可以留着不用管（两种网址互不影响）。

- **方案 B（子路径）** → 网址 `https://steveohearn72-afk.github.io/zhulan/`
  仓库名 `zhulan` 不变，`_config.yml` 里改成 `baseurl: "/zhulan"`，再完整推送。
  （这个地址我实测已能打开、目录完整，但缺子目录目录所以样式是裸的。）

> 无论选哪个，**关键都是用 git 推整个目录**，不能只传几个 md 文件。下面的命令已经包含全部文件。

---

## 第 0 步：准备

1. 有 GitHub 账号（没有先去 https://github.com 注册）。
2. 本机装了 Git（https://git-scm.com 下载安装，一路默认即可）。
3. 打开 Git Bash（Windows 在开始菜单搜 "Git Bash"），**进入本目录**：

```bash
cd /c/Users/Administrator/WorkBuddy/2026-12-11-16-52-38/github-blog
```

> 用资源管理器也可以：地址栏输入 `cmd` 回车，再输入上面命令的 Windows 版：
> `cd /d C:\Users\Administrator\WorkBuddy\2026-12-11-16-52-38\github-blog`

---

## 第 1 步：先改 baseurl（最关键）

用记事本打开本目录下的 `_config.yml`，找到第 6 行：

```yaml
baseurl: ""
```

按你的仓库名二选一：

| 情况 | 改成 | 最终网址 |
| --- | --- | --- |
| 仓库名 **不是** `<用户名>.github.io`（例如 `zhulan-novel`） | `baseurl: "/zhulan-novel"` | `https://<用户名>.github.io/zhulan-novel/` |
| 仓库名 **就是** `<用户名>.github.io`（个人主页仓库） | 保持 `baseurl: ""` | `https://<用户名>.github.io/` |

> 注意：`baseurl` 前面有空格，值是**仓库名**，不带用户名、不带结尾斜杠。改错会导致样式和图片全部丢失（打开是纯文本白板）。

---

## 第 2 步：在 GitHub 建空仓库

1. 打开 https://github.com/new
2. **Repository name** 填仓库名，例如 `zhulan-novel`（要和上一步 baseurl 完全一致）。
3. Description 随便写，例如 `朱阑春尽双姝泪 · 全文博客`。
4. 选 **Public**（私有仓库免费版不能用 Pages）。
5. **不要**勾选 "Add a README file"、".gitignore"、"license"——保持完全空仓库。
6. 点 **Create repository**。
7. 下一页会显示一段地址，形如 `https://github.com/<你的用户名>/zhulan-novel.git`，复制备用。

---

## 第 3 步：推送（复制整段执行）

在 Git Bash 里，确认仍在第 0 步的 `github-blog` 目录，然后整段粘贴：

```bash
git init
git add -A
git commit -m "init: 朱阑春尽双姝泪 GitHub Pages 博客"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

把 `<你的用户名>` 和 `<仓库名>` 换成你自己的，例如：

```bash
git remote add origin https://github.com/zhangsan/zhulan-novel.git
```

推送时会弹窗要求登录 GitHub：
- 如果弹浏览器登录框，正常登录即可。
- 如果要求输入密码，GitHub 已从 2023 年起**不接受账号密码**，要用 **Personal Access Token（个人访问令牌）**：
  1. GitHub 右上角头像 → Settings → Developer settings → Personal access tokens → Tokens (classic)
  2. Generate new token (classic) → 勾选 `repo` 权限 → 生成并复制令牌
  3. 在密码处粘贴令牌（不会显示，粘完直接回车）

看到类似下面的输出就是推送成功：

```
Writing objects: 100% (...), done.
To https://github.com/...
 * [new branch]      main -> main
```

---

## 第 4 步：开启 GitHub Pages

1. 打开你的仓库页面 `https://github.com/<你的用户名>/<仓库名>`
2. 点顶部 **Settings** 标签
3. 左侧栏找到 **Pages**（在 Code and automation 分组下），点它
4. **Build and deployment** 区域：
   - **Source** 选 `Deploy from a branch`
   - **Branch** 选 `main`，右边目录选 `/ (root)`
   - 点 **Save**
5. 等 1–2 分钟刷新页面，顶部会出现绿色提示：
   `Your site is live at https://<用户名>.github.io/<仓库名>/`

---

## 第 5 步：验证

打开提示的网址，逐项检查：

- [ ] 首页显示「四卷目次」和书名
- [ ] 图片正常（封面、海报、两个二维码）
- [ ] 点「第一回」能进入正文，排版有古风样式（不是纯白板）
- [ ] 右上角「繁」按钮能把正文切成繁体，刷新后仍保持繁体
- [ ] 章节页顶部有阅读进度条

**如果打开是纯文本白板 / 图片全裂**：99% 是第 1 步 `baseurl` 没改对，回去核对仓库名，改完重新提交推送：

```bash
git add -A
git commit -m "fix: baseurl"
git push
```

---

## 以后更新内容

改完本地文件或重新生成后，只需：

```bash
git add -A
git commit -m "update: 更新正文/配置"
git push
```

等 1–2 分钟 GitHub 自动重建，无需再动 Pages 设置。

> 若正文是从项目源 JSON 生成的，先在项目根目录执行：
> `python scripts/gen_github_blog.py`
> 再进 `github-blog` 目录执行上面的推送命令。

---

## 常见问题

**Q：推送时报 `failed to push some refs` / `Updates were rejected`**
远程有本地没有的提交（比如在网页上改过文件）。先拉取再推：

```bash
git pull --rebase origin main
git push -u origin main
```

**Q：推送时报 `remote: Repository not found`**
仓库地址写错，或令牌权限不足。核对第 2 步复制的地址，确认令牌勾了 `repo`。

**Q：网址打开 404**
- 确认仓库是 Public
- 确认 Pages 的 Source 选了 `main / (root)` 并 Save
- 首次部署等 2 分钟再刷新

**Q：想用自己的域名**
仓库根目录新建 `CNAME` 文件，内容为你的域名（如 `blog.example.com`），再到域名商做 CNAME 解析指向 `<用户名>.github.io`，Pages 设置里填同样域名并 Save。

**Q：不想让 `_site/` 预览产物被推上去**
本目录已配好 `.gitignore` 忽略 `_site/`。若仍看到它，检查 `.gitignore` 内容是否为：

```
_site/
_site_tmp/
```

---

## 命令速查（无注释版）

```bash
cd /c/Users/Administrator/WorkBuddy/2026-12-11-16-52-38/github-blog
git init
git add -A
git commit -m "init: 朱阑春尽双姝泪 GitHub Pages 博客"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```

然后去仓库 Settings → Pages → `main` / `(root)` → Save，等 2 分钟打开 `https://<用户名>.github.io/<仓库名>/`。
