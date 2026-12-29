<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Peça um vídeo ao Claude. Receba um vídeo pronto.**

**Awesome Video** é uma skill de vídeo gratuita para o Claude Code. Ela ensina o Claude a planejar, desenhar, animar, narrar, sonorizar e revisar um vídeo.<br>Cada movimento acima é código escrito pelo Claude, sobre fotografias de domínio público. Sem After Effects e sem modelo de vídeo.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Português** · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## Instalação

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

Ou dentro do Claude Code:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Para Codex ou Cursor, informe o agente. A skill vai para `.agents/skills/awesome-video`, dentro do seu projeto:

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

Você precisa do [Node 20+](https://nodejs.org), do [ffmpeg](https://ffmpeg.org) e de Chrome, Edge, Brave ou Chromium. Para narração e para cortar vídeos falados, instale o [uv](https://docs.astral.sh/uv/). Não há conta, chave de API nem marca d’água.

## Depois é só pedir

> Faça um vídeo de lançamento de 30 segundos para este repositório. Veja o README e o app antes.

> Explique em 40 segundos, com voz, por que um QR code danificado ainda funciona.

> Transforme `sales.csv` em um vídeo vertical sobre o nosso melhor mês.

> Faça um filme de 25 segundos sobre o meu site, example.com. Use as telas reais.

> Aqui estou eu falando por quatro minutos. Corte as pausas e os erros e faça um short vertical com legendas.

> Corte `interview.mov` de 0:40 a 1:25, deixe na vertical e com a cor um pouco mais quente.

## Filmes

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

## O que ele faz

| | |
|---|---|
| **Animação** | Formas que se transformam, trajetórias, máscaras, molas, letras que mudam de largura, 3D e desfoque de movimento |
| **Câmera** | Aproximações, movimentos laterais e paralaxe com quantas camadas quiser |
| **Montagem** | Filmagens com quadros exatos, variação de velocidade, reenquadramento, cortes em J e em L |
| **Seu produto** | Captura telas, cores, fontes e textos reais de um site ou app local |
| **Vídeos falados** | Transcreve no seu computador, sugere quais pausas, vícios de fala e recomeços cortar, e põe legendas com o tempo medido de cada palavra |
| **Cor** | Sombras, médios e luzes, grão, cenas que vão do meio-dia à noite |
| **Voz** | Narração natural no seu computador, com o tempo estimado de cada palavra para as legendas |
| **Som** | Música e efeitos criados a partir da linha do tempo, que abaixam sob a voz, em -14 LUFS |
| **Formatos** | Horizontal, vertical e quadrado, até 4K |

## Por que o resultado é diferente

**Decide antes de desenhar.** O Claude escreve a frase que o vídeo precisa dizer, escolhe um mundo visual que vem do assunto e lista os clichês que não vai usar. Degradê roxo está na lista.

**A voz define o tempo.** A narração vem primeiro, então a duração de cada cena vem da voz real.

**O som nasce da imagem.** Cada impacto na linha do tempo deixa uma marca, e a trilha é feita dessas marcas.

**Ele confere o próprio trabalho.** `check.mjs` mede texto pequeno, palavras que se chocam, cores ilegíveis, frases que somem cedo demais, momentos parados, cenas imóveis como slides e volume. Depois o Claude olha uma folha de contato e corrige o que os números não mostram.

## Limites

- Ele desenha e monta. Não gera pessoas nem lugares realistas: para isso, traga filmagens ou use um modelo de vídeo e monte aqui.
- O Claude mede o som, mas não ouve. Escute uma vez antes de publicar.
- A música incluída é simples. Uma faixa licenciada melhora um lançamento importante, e a skill sabe mixá-la.
- Os cortes de um vídeo falado são sugestões. O Claude pode confundir uma repetição proposital com um erro, então leia a lista do que ele tirou. Só testamos isso em inglês.
- A voz é melhor em inglês. Outros idiomas funcionam, com qualidade irregular.

## Contribua

Filmes, correções e conselhos melhores são bem-vindos. Esta página foi traduzida pelo Claude; correções de falantes nativos ajudam muito. Veja [CONTRIBUTING.md](CONTRIBUTING.md) ou mostre o que fez em [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions).

Código sob a licença [MIT](LICENSE). Projeto independente, sem ligação com a Anthropic. Mais detalhes na [versão em inglês](README.md).
