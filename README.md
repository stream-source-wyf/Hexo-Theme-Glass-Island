# Glass Island 1.2 · Hexo 主题

已有 Hexo 博客请下载 Glass-Island-Theme.zip。首次搭站可用 Glass-Island-Pages.zip，里面包含示例文章、主题和 GitHub Pages 工作流。两份 ZIP 都从根目录直接展开，请分别解压。

## 1. 下载与解压

从发布者提供的附件下载。仓库维护者将文件放进 GitHub Release 后，可将下面模板里的 OWNER 和 REPO 换成真实账号和仓库名。文件名须与最新 Release 的附件一致。代理由第三方运营，只用于公开文件，不要附加密钥。

```text
https://gh-proxy.org/https://github.com/OWNER/REPO/releases/latest/download/Glass-Island-Theme.zip
https://gh-proxy.org/https://github.com/OWNER/REPO/releases/latest/download/Glass-Island-Pages.zip
```

建议安装 Node.js 24，使用 node -v 检查版本。在 Windows PowerShell 中如脚本策略阻止 npm、npx，可使用 npm.cmd、npx.cmd。

## 2. 已有 Hexo 博客

先备份旧主题和个性化文件。创建 themes/glass-island 目录，将独立包解压到这个目录。检查 themes/glass-island/layout/index.ejs 是否存在，避免多套一层目录。不要将独立包直接解压到博客根目录，以免覆盖站点配置。

在博客根目录的 _config.yml 修改这一行，保留原来的站点设置。

```yaml
theme: glass-island
```

标准 Hexo 初始站点已经包含 EJS、Markdown、索引和归档插件。在博客根目录运行以下命令。如果此前已安装依赖，可跳过第一行。

```sh
npm install
npx hexo clean
npx hexo generate
npx hexo server
```

打开 http://localhost:4000/ 。配置了子路径的站点要在地址后面加上对应路径。使用 Ctrl+C 停止。若缺少 EJS 渲染器，请执行 npm install hexo-renderer-ejs 后重新生成。

## 3. 从零搭站与部署

整站包请解压到空目录，在 package.json 所在位置运行

```sh
npm ci
npm run build
node preview.cjs --check
node preview.cjs
```

默认访问 http://127.0.0.1:8000/island/ 。整站包使用静态预览，无需额外安装 hexo-server。修改内容后重新构建并重启预览。直接双击 HTML 无法正确加载根路径资源。

发布前替换 source/_posts 中的示例和站点 _config.yml 中的 author、title。将整站文件放在 GitHub 仓库根目录，保留 .github/workflows，选择 Settings → Pages → GitHub Actions，推送 main 或手动运行 Glass Island。工作流在构建时按 Pages 地址写入 url 和 root。Windows build check 可手动执行，只做构建检查。

已有站点沿用原部署方式。项目站点例如 https://name.github.io/blog/ 的 root 为 /blog/，个人根站点使用 /。如样式、图片或音乐返回 404，检查 root、文件名大小写和发布目录 public。

## 4. 个性化

以下路径相对于 themes/glass-island。

- _config.yml 的 github 和 qq 改为自己的完整主页地址，留空隐藏对应链接。start 为运行计时起点，softness 为初始柔软度，范围 0 至 1。
- 替换 source/icons/avatar.svg 和 background.png 可更换头像和背景。保留文件名与格式。
- 将有权发布的 MP3 放入 source/Music，重新生成后自动列出。其他格式可先执行 ffmpeg -i input.flac -b:a 160k "source/Music/曲名.mp3"。切换页面会停止播放。
- Markdown 使用带语言名的围栏代码块，例如下方示例。保留 Hexo 的 highlight.js 高亮配置。复制按钮忽略行号。剪贴板不可用时自动选中代码。

````markdown
```js
const tide = "涨潮"
console.log(tide)
```
````

## 5. 窗口与隐私

按住标题栏拖出虚线框，松开后窗口才滑动。碰到其他窗口时会压缩、反弹，实际落点可能改变。双击标题复位单窗，按 Esc 或点击恢复布局复位全部。屏幕宽度变化会重新排版。柔软度只在当前标签页会话内保存。开启系统减少动态效果时会跳过滑行动画。支持 SVG 背景滤镜的浏览器使用按折射率计算的圆角位移图，其他环境可能只显示磨砂或半透明效果。

首页和列表页会请求位置权限。授权后浏览器将保留两位小数的经纬度发送到 [Open-Meteo](https://open-meteo.com/) 查询气温、天气和风速。主题不保存坐标。拒绝定位不影响阅读。请使用 HTTPS 或 localhost，若定位失败可在浏览器站点设置里允许位置后点击重新定位。商业用途请先核对天气服务使用条款。

主题原创代码、图画与试听音乐允许修改、使用和再分发。第三方依赖遵循各自许可。
