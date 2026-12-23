# Glass Island

已有 Hexo 站点可只复制 themes/glass-island 到相同位置，安装 hexo-renderer-ejs、hexo-generator-index、hexo-renderer-marked 和 hexo-generator-archive。站点 _config.yml 设 theme 为 glass-island，按实际地址设置 url 和 root，例如 https://name.github.io/blog 与 /blog/。根站用 / 。建议每页 5 篇。更换资源后执行 npx hexo clean && npx hexo generate。

主题目录内可自由修改、使用和再分发本包原创代码、图画与音乐。依赖遵循各自许可。
- _config.yml 中 github、qq 请填写个人主页完整链接，留空隐藏。start 是启用时间，softness 控制形变。
- source/icons 内替换 background.png 和 avatar.svg。使用其他头像格式需同步修改 layout 里的文件名。
- source/Music 中放入有权发布的 MP3，构建时自动扫描。其他格式建议先执行 ffmpeg -i input.flac -b:a 160k "source/Music/曲名.mp3"。切换文章会停止播放。
- 手机或电脑按住标题栏拖动，松手后惯性滑行。正文可单独滚动。双击标题复位单个窗口，点击恢复布局或按 Esc 复位全部。窗口在可视区域内移动，底部预留复位空间。改变视口宽度会自动复位。手机竖屏单列，600 至 950 像素横屏双列，更窄时保持单列，宽于 950 像素使用桌面布局。语言切换只影响界面。玻璃采用背景模糊、指针高光、速度形变和阻尼滑行。
