# Glass Island

> A glassmorphism Hexo theme with draggable windows, inertial motion, and built-in music player.  
> 玻璃拟态 Hexo 主题：可拖拽窗口、惯性滑行、内置音乐播放器、响应式布局。

![preview](docs/preview.png)

## Features / 特性

- **Glassmorphism UI** — 背景模糊、指针高光、速度形变、阻尼滑行
- **Draggable windows** — 标题栏拖动、松手惯性、双击复位、Esc 复位全部
- **Responsive layout** — 手机竖屏单列，600–950px 横屏双列，>950px 桌面布局
- **Built-in music player** — 自动扫描 `source/Music` 下的 MP3，切换文章停止播放
- **i18n** — EN / 中文界面切换，不影响文章内容
- **Light/Dark toggle** — 左上角月亮按钮切换
- **Minimal config** — `_config.yml` 只保留必要项：`github`、`qq`、`start`、`softness`

## Requirements / 环境要求

- Hexo 6.x / 7.x
- Node.js 18+
- 主题依赖插件：

```bash
npm install hexo-renderer-ejs hexo-generator-index hexo-renderer-marked hexo-generator-archive
