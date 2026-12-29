<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Claude에게 영상을 부탁하면 완성본이 나옵니다.**

**Awesome Video**는 Claude Code용 무료 영상 스킬입니다. 기획, 그림, 애니메이션, 음성, 음악, 검수까지 Claude에게 가르칩니다.<br>위의 모든 움직임은 Claude가 쓴 코드이고, 배경 사진은 퍼블릭 도메인입니다. After Effects도, 영상 생성 모델도 쓰지 않았습니다.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · **한국어** · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## 설치

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

Claude Code 안에서는:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Codex나 Cursor에서는 에이전트 이름을 지정하세요. 스킬은 프로젝트의 `.agents/skills/awesome-video`에 설치됩니다.

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

[Node 20 이상](https://nodejs.org), [ffmpeg](https://ffmpeg.org), 그리고 Chrome, Edge, Brave, Chromium 중 하나가 필요합니다. 내레이션과 말하는 영상 편집에는 [uv](https://docs.astral.sh/uv/)를 추가하세요. 계정도, API 키도, 워터마크도 없습니다.

## 이제 말만 하세요

> 이 저장소의 30초 출시 영상을 만들어 줘. README와 앱을 먼저 봐.

> QR 코드가 손상돼도 읽히는 이유를 음성이 있는 40초 영상으로 설명해 줘.

> `sales.csv`로 우리가 가장 잘한 달을 다룬 세로 영상을 만들어 줘.

> 내 사이트 example.com을 소개하는 25초 영상을 만들어 줘. 실제 화면을 써.

> 내가 4분 동안 말하는 영상이야. 멈춤과 실수를 잘라 내고 자막이 있는 세로 쇼츠로 만들어 줘.

> `interview.mov`에서 0:40부터 1:25까지 잘라서 세로로 만들고, 색을 조금 따뜻하게 해 줘.

## 작품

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

## 할 수 있는 일

| | |
|---|---|
| **모션 디자인** | 도형 변형, 경로 이동, 마스크, 스프링, 너비가 변하는 글자, 3D, 셔터 방식 모션 블러 |
| **카메라** | 밀기, 이동, 원하는 만큼 겹친 레이어의 시차 |
| **편집** | 프레임 단위로 정확한 실사, 속도 변화, 재구도, J컷과 L컷 |
| **내 제품** | 사이트나 로컬 앱에서 실제 화면, 색, 글꼴, 문구를 가져옵니다 |
| **말하는 영상** | 내 컴퓨터에서 받아쓰고, 잘라 낼 멈춤, 군말, 다시 말한 부분을 제안한 뒤 측정한 단어 시간으로 자막을 넣습니다 |
| **색** | 리프트, 감마, 게인, 필름 입자, 한낮에서 밤으로 바뀌는 장면 |
| **음성** | 내 컴퓨터에서 돌아가는 자연스러운 내레이션과 자막용 단어 추정 시간 |
| **소리** | 타임라인에서 만든 음악과 효과음, 음성 아래로 자동 감소, -14 LUFS 믹스 |
| **크기** | 가로, 세로, 정사각형, 최대 4K |

## 결과가 다른 이유

**그리기 전에 결정합니다.** 영상이 말할 한 문장을 쓰고, 주제에서 시각 세계를 고르고, 쓰지 않을 상투적 표현을 적습니다. 보라색 그라데이션도 그중 하나입니다.

**음성이 시간을 정합니다.** 내레이션을 먼저 만들기 때문에 각 장면의 길이가 실제 음성에 맞춰집니다.

**소리는 그림에서 나옵니다.** 무언가 멈출 때마다 표시가 남고, 그 표시로 사운드를 만듭니다.

**스스로 검사합니다.** `check.mjs`가 작은 글자, 겹친 글자, 읽기 어려운 색, 너무 짧은 표시, 멈춘 화면, 슬라이드처럼 가만히 있는 장면, 음량을 잽니다. 그다음 Claude가 전체 장면표를 보고 숫자로 보이지 않는 문제를 고칩니다.

## 한계

- 그리고 편집하지만, 사진 같은 사람이나 장소를 생성하지는 않습니다. 필요하면 촬영본이나 영상 모델의 결과를 가져와 여기서 편집하세요.
- Claude는 소리를 잴 수는 있어도 들을 수는 없습니다. 올리기 전에 한 번 들어 보세요.
- 내장 음악은 단순합니다. 중요한 출시에는 사용 허락을 받은 곡이 낫고, 믹스는 스킬이 해 줍니다.
- 말하는 영상의 컷은 제안입니다. Claude가 의도한 반복을 실수로 볼 수 있으니 잘라 낸 목록을 확인하세요. 이 기능은 영어로만 시험했습니다.
- 음성은 영어가 가장 좋습니다. 다른 언어도 되지만 품질이 고르지 않습니다.

## 참여

작품, 수정, 더 나은 조언을 환영합니다. 이 페이지는 Claude가 번역했으니 원어민의 교정을 특히 환영합니다. [CONTRIBUTING.md](CONTRIBUTING.md)와 [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions)를 보세요.

코드는 [MIT](LICENSE)입니다. Anthropic과 관련 없는 독립 프로젝트입니다. 자세한 내용은 [영어판](README.md)에 있습니다.
