<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Pídele un vídeo a Claude. Recibe uno terminado.**

**Awesome Video** es una skill de vídeo gratuita para Claude Code. Enseña a Claude a planear, dibujar, animar, narrar, sonorizar y revisar un vídeo.<br>Cada movimiento de arriba es código escrito por Claude, sobre fotografías de dominio público. Sin After Effects y sin modelo de vídeo.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Español** · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## Instalación

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

O dentro de Claude Code:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Para Codex o Cursor, indica el agente. La skill se instala en `.agents/skills/awesome-video`, dentro de tu proyecto:

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

Necesitas [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org) y Chrome, Edge, Brave o Chromium. Para la narración y para cortar vídeos hablados, añade [uv](https://docs.astral.sh/uv/). No hay cuenta, ni clave de API, ni marca de agua.

## Después, solo pídelo

> Haz un vídeo de lanzamiento de 30 segundos para este repositorio. Mira antes el README y la app.

> Explica en 40 segundos, con voz, por qué un código QR dañado se sigue leyendo.

> Convierte `sales.csv` en un vídeo vertical sobre nuestro mejor mes.

> Haz una película de 25 segundos sobre mi web, example.com. Usa las pantallas reales.

> Aquí estoy hablando cuatro minutos. Corta las pausas y los errores, y haz un short vertical con subtítulos.

> Corta `interview.mov` y deja la parte de 0:40 a 1:25, ponla en vertical y dale un tono un poco más cálido.

## Películas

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

## Qué puede hacer

| | |
|---|---|
| **Animación** | Formas que se transforman, trayectorias, máscaras, muelles, letras que cambian de ancho, 3D y desenfoque de movimiento |
| **Cámara** | Acercamientos, recorridos y paralaje con las capas que quieras |
| **Montaje** | Material real fotograma a fotograma, cambios de velocidad, reencuadre, cortes en J y en L |
| **Tu producto** | Captura pantallas, colores, tipografía y textos reales de una web o una app local |
| **Vídeos hablados** | Transcribe en tu equipo, propone qué pausas, muletillas y frases repetidas cortar, y pone subtítulos con tiempos medidos por palabra |
| **Color** | Sombras, medios y luces, grano, escenas que pasan del mediodía a la noche |
| **Voz** | Narración natural en tu propio equipo, con tiempos estimados por palabra para los subtítulos |
| **Sonido** | Música y efectos creados desde la línea de tiempo, que bajan con la voz, a -14 LUFS |
| **Formatos** | Horizontal, vertical y cuadrado, hasta 4K |

## Por qué se ve distinto

**Decide antes de dibujar.** Claude escribe la frase que el vídeo debe decir, elige un mundo visual que sale del tema y anota los tópicos que no usará. Los degradados morados están en esa lista.

**La voz marca el tiempo.** La narración se hace primero, así que la duración de cada escena sale de la voz real.

**El sonido nace de la imagen.** Cada golpe en la línea de tiempo deja una marca, y la banda sonora se construye con ellas.

**Se revisa a sí mismo.** `check.mjs` mide textos pequeños, palabras que chocan, colores ilegibles, frases que se van antes de tiempo, momentos congelados, escenas quietas como diapositivas y volumen. Luego Claude mira una hoja de contactos y corrige lo que los números no ven.

## Límites

- Dibuja y monta. No genera personas ni lugares realistas: para eso, trae tu material o usa un modelo de vídeo y móntalo aquí.
- Claude puede medir el sonido, pero no oírlo. Escúchalo una vez antes de publicar.
- La música incluida es sencilla. Una pista con licencia mejora un lanzamiento serio, y la skill sabe mezclarla.
- Los cortes de un vídeo hablado son propuestas. Claude puede tomar una repetición intencionada por un error, así que lee la lista de lo que quitó. Solo lo hemos probado en inglés.
- La voz suena mejor en inglés. Otros idiomas funcionan, con calidad menos pareja.

## Colabora

Películas, arreglos y mejores consejos son bienvenidos. Claude tradujo esta página, así que agradecemos mucho las correcciones. Lee [CONTRIBUTING.md](CONTRIBUTING.md) o enseña lo que hiciste en [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions).

Código con licencia [MIT](LICENSE). Proyecto independiente, sin relación con Anthropic. Más detalles en la [versión en inglés](README.md).
