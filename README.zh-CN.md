<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**向 Claude 要一支视频，拿到的就是成片。**

**Awesome Video** 是一个免费的 Claude Code 视频技能，它教 Claude 策划、绘制、制作动画、配音、配乐并检查一支视频。<br>上面的每一个动作都是 Claude 用代码写的，背景照片属于公共领域。没有 After Effects，也没有视频模型。

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## 安装

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

或者在 Claude Code 里：

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

用 Codex 或 Cursor 时，请写明代理名称。技能会装进项目里的 `.agents/skills/awesome-video`：

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

需要 [Node 20+](https://nodejs.org)、[ffmpeg](https://ffmpeg.org)，以及 Chrome、Edge、Brave 或 Chromium。需要旁白或剪辑口播时再装 [uv](https://docs.astral.sh/uv/)。不用注册账号，不用 API 密钥，也没有水印。

## 然后直接说

> 给这个仓库做一支 30 秒的发布视频，先看看 README 和应用。

> 用 40 秒的视频加旁白，讲清楚二维码破损了为什么还能扫。

> 把 `sales.csv` 做成竖屏视频，讲讲我们业绩最好的那个月。

> 给我的网站 example.com 做一支 25 秒的影片，用真实的页面。

> 这是我讲了四分钟的视频。剪掉停顿和口误，做成带字幕的竖屏短片。

> 把 `interview.mov` 的 0:40 到 1:25 剪出来，改成竖屏，色调暖一点。

## 作品

<!-- films -->
<table>
<tr>
<td colspan="2"><a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch-2.webp" width="100%" alt="A list of skills stops on Colour grading, a slider recolours a red sky, and the frame changes shape for YouTube, Shorts and the feed"></a><br><b>Launch film</b> · 0:32 · 60 fps · <a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4">▶ MP4</a> · <a href="examples/launch">&lt;/&gt;</a></td>
</tr>
<tr>
<td width="50%"><a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/solar-shadow.mp4"><img src="media/solar-shadow.webp" width="100%" alt="A solar panel casts a long shadow that shrinks as the years pass"></a><br><b>Solar shadow</b> · 0:30 · <a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/solar-shadow.mp4">▶ MP4</a> · <a href="examples/solar-shadow">&lt;/&gt;</a></td>
<td width="50%"><a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/broken-tiles.mp4"><img src="media/broken-tiles.webp" width="100%" alt="A wrecking ball smashes a QR code made of tiles, and a scanner still reads it"></a><br><b>Broken tiles</b> · 0:37 · <a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/broken-tiles.mp4">▶ MP4</a> · <a href="examples/broken-tiles">&lt;/&gt;</a></td>
</tr>
<tr>
<td align="center"><a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/sky-pinball.mp4"><img src="media/sky-with.webp" width="62%" alt="The sky drawn as a pinball machine"></a><br><b>Sky pinball</b> · 0:22 · <a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/sky-pinball.mp4">▶ MP4</a> · <a href="examples/sky-pinball">&lt;/&gt;</a></td>
<td align="center"><a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/one-dot.mp4"><img src="media/one-dot.webp" width="100%" alt="A dot becomes shapes, a path, mountains and type"></a><br><b>One dot</b> · 0:30 · <a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.0.0/one-dot.mp4">▶ MP4</a> · <a href="examples/one-dot">&lt;/&gt;</a></td>
</tr>
</table>
<!-- /films -->

## 它能做什么

| | |
|---|---|
| **动态设计** | 形状变形、路径动画、遮罩、弹性、可变宽度字体、3D、快门式运动模糊 |
| **镜头** | 推、拉、摇，多图层视差 |
| **剪辑** | 逐帧精确的实拍素材、变速、重新构图、J 切与 L 切 |
| **你的产品** | 从网站或本地应用抓取真实的画面、颜色、字体和文案 |
| **口播视频** | 在本机转写，建议剪掉哪些停顿、口头禅和说错重来的地方，再按测得的逐词时间加字幕 |
| **调色** | 暗部、中间调、亮部，胶片颗粒，从正午到深夜的场景 |
| **人声** | 在本机运行的自然旁白，带估算的逐词时间，可用于字幕 |
| **声音** | 根据时间线生成音乐和音效，人声出现时自动压低，混音到 -14 LUFS |
| **画幅** | 横屏、竖屏、方形，最高 4K |

## 为什么看起来不一样

**先决定，再动手。**技能会让 Claude 先写出视频要说的那一句话，从主题里找到视觉世界，再列出不许用的套路。紫色渐变就在名单上。

**声音决定节奏。**先做旁白，每个场景的长度都来自真实的语音。

**声音来自画面。**时间线上每一次落点都会留下标记，配乐就按这些标记生成。

**自己检查自己。**`check.mjs` 会打开影片逐项测量：字太小、文字重叠、颜色看不清、停留太短、画面静止、场景像幻灯片一样停住、响度不对。之后 Claude 再看缩略图总表，修掉数字看不出来的问题。

## 它做不到的

- 它负责绘制和剪辑，不会生成逼真的人物或场景。需要这些时，请用自己的素材或视频模型，再拿到这里剪。
- Claude 能测量声音，但听不见。发布前请自己听一遍。
- 内置音乐比较简单。重要的发布最好用有授权的曲子，技能可以帮你混进去。
- 口播的剪辑只是建议。Claude 可能把有意的重复当成口误，请看一遍它删掉的内容。这项功能目前只用英语测试过。
- 英语旁白效果最好，其他语言可用，但质量不一。

## 参与

欢迎提交作品、修复和更好的建议。本页由 Claude 翻译，欢迎母语读者指正。请看 [CONTRIBUTING.md](CONTRIBUTING.md)，或到 [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions) 分享作品。

代码采用 [MIT](LICENSE) 许可。独立项目，与 Anthropic 无关联。更多说明见 [英文版](README.md)。
