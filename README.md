markdown
# Glass Island

> A glassmorphism Hexo theme with draggable windows, inertial motion, built-in music player, Open-Meteo weather, and liquid glass rendering.  
> 玻璃拟态 Hexo 主题：可拖拽窗口、惯性滑行、内置音乐播放器、Open-Meteo 实时天气、液态玻璃渲染。

![preview](preview.png)

## Features / 特性

- **Liquid Glass rendering** — backdrop blur + edge refraction highlights + pointer-following light + drag velocity deformation
- **Glassmorphism UI** — frosted glass panels, layered highlights, soft shadows, light/dark toggle
- **Draggable windows** — drag by title bar, inertial glide on release, double-click reset, Esc reset all
- **Responsive layout** — mobile single column; 600–950px two columns; >950px desktop layout
- **Built-in music player** — auto-scans `source/Music/*.mp3`, stops on article switch
- **Open-Meteo weather** — browser Geolocation (optional) + no-API-key Open-Meteo; falls back to configured city/cache when denied or offline
- **Pure-draw weather icons** — custom-drawn SVG/Canvas icons, no emoji
- **i18n** — EN / ZH-CN interface switching, independent of article content
- **Minimal config** — `github`, `qq`, `start`, `softness`, `weather`

## Requirements / 环境要求

- Hexo 6.x / 7.x / 8.x
- Node.js 18+
- Plugins:

```bash
npm install hexo-renderer-ejs hexo-generator-index hexo-renderer-marked hexo-generator-archive
```

Installation / 安装

```bash
cd your-hexo-site/themes
git clone https://github.com/stream-source-wyf/Hexo-Theme-Glass-Island.git glass-island
```

站点 _config.yml：

```yaml
theme: glass-island
url: https://name.github.io/blog
root: /blog/   # 根站用 /
```

构建：

```bash
npm install
npx hexo clean
npx hexo generate
npx hexo server
```

Configuration / 配置

themes/glass-island/_config.yml：

```yaml
github: https://github.com/yourname
qq: https://wpa.qq.com/msgrd?v=3&uin=123456789&site=qq&menu=yes
start: 2026-12-25
softness: 1.0

weather:
  enable: true
  default_city: Ningbo
  language: zh
  refresh_minutes: 30
```

素材替换

· 背景：source/icons/background.png
· 头像：source/icons/avatar.svg
· 音乐：source/Music/*.mp3

转码：

```bash
ffmpeg -i input.flac -b:a 160k "source/Music/track.mp3"
```

Liquid Glass / 液态玻璃说明

Glass Island 的液态玻璃层由纯前端实现，不依赖重型 WebGL 框架：

· 背景模糊与色彩增强
· 边缘折射/高光带
· 指针跟随光源（--light-x / --light-y）
· 拖动速度形变与阻尼惯性
· 低性能/触屏设备自动降级为轻量模糊与静态高光

Weather / 天气

使用 Open-Meteo，无需 API Key：

· 浏览器 navigator.geolocation 获取经纬度
· 拒绝定位/超时/离线时回退默认城市或本地缓存
· 映射 WMO weather code 到纯绘制图标（无 emoji）
· 支持中英文文案

Interaction / 交互

· 按住标题栏拖动，松手惯性滑行
· 双击标题复位单窗
· Esc 复位全部
· 窗口限制在可视区域
· 改变视口宽度自动复位
· 手机竖屏单列；600–950px 横屏双列；>950px 桌面布局

License / 许可证

代码部分采用 GNU General Public License v2.0 (GPL-2.0)，详见 LICENSE。

source/Music、图片、字体等素材不自动继承代码许可证，仅允许上传你有权发布的素材；版权归各自作者所有。

Credits / 致谢

· Built with Hexo
· Theme concept & code: stream-source-wyf
· Powered by GPT-6.5 Astra / Claude pairing

```

---

### 写入并推
```bash
cd ~/Hexo/hexo-starter/themes/glass-island
nano README.md
# 粘贴全文保存
git add README.md
git commit -m "docs: restore full Glass Island README"
git push
