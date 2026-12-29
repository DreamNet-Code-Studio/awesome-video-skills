<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Claude に動画を頼むと、完成した動画が届く。**

**Awesome Video** は、Claude Code 用の無料の動画スキルです。企画、作画、アニメーション、ナレーション、音楽、そして確認までを Claude に教えます。<br>上の動きはすべて Claude が書いたコードです。背景の写真はパブリックドメインです。After Effects も動画生成モデルも使っていません。

[English](README.md) · [简体中文](README.zh-CN.md) · **日本語** · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## インストール

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

Claude Code の中なら：

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Codex や Cursor ではエージェント名を指定します。スキルはプロジェクトの `.agents/skills/awesome-video` に入ります。

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

[Node 20 以上](https://nodejs.org)、[ffmpeg](https://ffmpeg.org)、そして Chrome、Edge、Brave、Chromium のいずれかが必要です。ナレーションと、話している動画のカットには [uv](https://docs.astral.sh/uv/) も使います。アカウントも API キーも要らず、透かしも入りません。

## あとは頼むだけ

> このリポジトリの 30 秒の紹介動画を作って。まず README とアプリを見て。

> QR コードが傷ついても読める理由を、ナレーション付きの 40 秒の動画で説明して。

> `sales.csv` を、いちばん売れた月についての縦動画にして。

> 自分のサイト example.com の 25 秒の動画を作って。実際の画面を使って。

> 4 分間話している動画です。間と言い間違いを切って、字幕付きの縦型ショートにして。

> `interview.mov` の 0:40 から 1:25 までを切り出して、縦型にして、少し暖かい色にして。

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

## できること

| | |
|---|---|
| **モーション** | 図形の変形、パスに沿った動き、マスク、ばね、幅が変わる文字、3D、シャッター式モーションブラー |
| **カメラ** | 寄り、パン、何層でも重ねられる視差 |
| **編集** | フレーム単位で正確な実写、速度変化、構図の取り直し、J カットと L カット |
| **あなたの製品** | サイトやローカルのアプリから、実際の画面、色、書体、文言を取り込みます |
| **話している動画** | パソコン上で文字に起こし、切るべき間、つなぎ言葉、言い直しを提案。測った単語の時間で字幕を付けます |
| **色** | リフト、ガンマ、ゲイン、フィルム粒子、昼から夜への変化 |
| **声** | パソコン上で動く自然なナレーション。単語ごとの推定時間も字幕に使えます |
| **音** | タイムラインから作る音楽と効果音。声の下では下がり、-14 LUFS に仕上げます |
| **サイズ** | 横、縦、正方形。最大 4K |

## 仕上がりが違う理由

**描く前に決める。**動画が伝える一文を書き、題材から見た目の世界を選び、使わない定番を書き出します。紫のグラデーションもその一つです。

**声が時間を決める。**ナレーションを先に作るので、各シーンの長さは実際の声で決まります。

**音は絵から生まれる。**何かが着地するたびに印が残り、その印から音が作られます。

**自分で確かめる。**`check.mjs` が、小さすぎる文字、重なり、読めない色、短すぎる表示、止まった画面、スライドのように動かないシーン、音量を測ります。そのあと Claude が一覧画像を見て、数字に出ない問題を直します。

## できないこと

- 描画と編集はしますが、写真のような人物や場所は生成しません。必要なら素材や動画モデルの映像を持ち込んで、ここで編集してください。
- Claude は音を測れますが、聞くことはできません。公開前に一度聞いてください。
- 内蔵の音楽は簡素です。大事な発表には、許諾を得た曲のほうが映えます。ミックスはスキルに任せられます。
- 話している動画のカットは提案です。意図した繰り返しを言い間違いと見なすことがあるので、削った部分の一覧を確認してください。この機能は英語でしか試していません。
- ナレーションは英語がいちばん自然です。ほかの言語も使えますが、質にむらがあります。

## 参加する

作品、修正、より良い助言を歓迎します。このページは Claude が翻訳しました。母語の方の訂正は特に助かります。[CONTRIBUTING.md](CONTRIBUTING.md) と [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions) をご覧ください。

コードは [MIT](LICENSE) です。Anthropic とは関係のない独立したプロジェクトです。詳しくは [英語版](README.md) へ。
