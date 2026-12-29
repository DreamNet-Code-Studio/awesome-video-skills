<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Bitte Claude um ein Video. Du bekommst ein fertiges.**

**Awesome Video** ist ein kostenloser Video-Skill für Claude Code. Er bringt Claude bei, ein Video zu planen, zu zeichnen, zu animieren, zu sprechen, zu vertonen und zu prüfen.<br>Jede Bewegung oben ist Code, den Claude geschrieben hat, über gemeinfreien Fotos. Kein After Effects, kein Videomodell.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · **Deutsch** · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## Installation

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

Oder in Claude Code:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Für Codex oder Cursor gibst du den Agenten an. Der Skill landet in `.agents/skills/awesome-video` in deinem Projekt:

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

Du brauchst [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org) und Chrome, Edge, Brave oder Chromium. Für Sprecherstimmen und zum Schneiden gesprochener Videos kommt [uv](https://docs.astral.sh/uv/) dazu. Kein Konto, kein API-Schlüssel, kein Wasserzeichen.

## Dann einfach fragen

> Mach ein 30 Sekunden langes Launch-Video für dieses Repository. Sieh dir zuerst README und App an.

> Erkläre in 40 Sekunden mit Stimme, warum ein beschädigter QR-Code noch lesbar ist.

> Mach aus `sales.csv` ein Hochformat-Video über unseren besten Monat.

> Mach einen 25 Sekunden langen Film über meine Website example.com. Nimm die echten Ansichten.

> Hier rede ich vier Minuten lang. Schneide Pausen und Versprecher heraus und mach daraus ein Hochformat-Short mit Untertiteln.

> Schneide aus `interview.mov` den Teil von 0:40 bis 1:25, mach ihn hochkant und die Farben etwas wärmer.

## Filme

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

## Was Claude damit kann

| | |
|---|---|
| **Motion Design** | Formen verwandeln, Bewegungspfade, Masken, Federn, Schrift mit variabler Breite, 3D, Bewegungsunschärfe |
| **Kamera** | Fahrten, Schwenks und Parallaxe über beliebig viele Ebenen |
| **Schnitt** | Bildgenaues Realmaterial, Tempowechsel, neuer Bildausschnitt, J- und L-Cuts |
| **Dein Produkt** | Übernimmt echte Ansichten, Farben, Schriften und Texte aus einer Website oder lokalen App |
| **Gesprochene Videos** | Transkribiert auf deinem Rechner, schlägt vor, welche Pausen, Füllwörter und Fehlstarts wegfallen, und setzt Untertitel nach gemessenen Wortzeiten |
| **Farbe** | Tiefen, Mitten und Lichter, Filmkorn, Szenen von Mittag bis Nacht |
| **Stimme** | Natürliche Sprecherstimme auf deinem Rechner, mit geschätzten Wortzeiten für Untertitel |
| **Ton** | Musik und Effekte aus der Timeline, leiser unter der Stimme, gemischt auf -14 LUFS |
| **Formate** | Quer, hoch und quadratisch, bis 4K |

## Warum es anders aussieht

**Erst entscheiden, dann zeichnen.** Claude schreibt den einen Satz, den das Video sagen soll, wählt eine Bildwelt aus dem Thema und notiert die verbotenen Klischees. Lila Verläufe stehen auf der Liste.

**Die Stimme gibt die Zeit vor.** Die Sprecherstimme entsteht zuerst, deshalb richtet sich die Länge jeder Szene nach echter Sprache.

**Der Ton kommt aus dem Bild.** Jeder Aufprall hinterlässt eine Marke auf der Timeline, und aus diesen Marken entsteht die Tonspur.

**Es prüft sich selbst.** `check.mjs` misst zu kleine Schrift, Überschneidungen, unlesbare Farben, zu kurze Standzeiten, eingefrorene Stellen, Szenen, die wie Folien stillstehen, und Lautheit. Danach sieht Claude einen Kontaktbogen an und behebt, was Zahlen nicht zeigen.

## Grenzen

- Es zeichnet und schneidet. Fotorealistische Menschen oder Orte erzeugt es nicht: Bring eigenes Material oder Clips aus einem Videomodell mit und schneide sie hier.
- Claude kann den Ton messen, aber nicht hören. Hör vor dem Posten einmal rein.
- Die eingebaute Musik ist schlicht. Ein lizenzierter Titel hebt einen wichtigen Launch, und der Skill mischt ihn ein.
- Schnitte in gesprochenen Videos sind Vorschläge. Claude kann eine gewollte Wiederholung für einen Fehler halten, also lies die Liste der entfernten Stellen. Getestet ist das bisher nur auf Englisch.
- Die Stimmen sind auf Englisch am besten. Andere Sprachen gehen, aber in schwankender Qualität.

## Mitmachen

Filme, Korrekturen und bessere Ratschläge sind willkommen. Claude hat diese Seite übersetzt, Hinweise von Muttersprachlern helfen also besonders. Siehe [CONTRIBUTING.md](CONTRIBUTING.md), oder zeig dein Video in den [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions).

Code unter [MIT](LICENSE). Unabhängiges Projekt, nicht mit Anthropic verbunden. Mehr Details in der [englischen Fassung](README.md).
