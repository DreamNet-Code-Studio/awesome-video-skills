<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Demandez une vidéo à Claude. Recevez-la terminée.**

**Awesome Video** est une skill vidéo gratuite pour Claude Code. Elle apprend à Claude à préparer, dessiner, animer, raconter, sonoriser et vérifier une vidéo.<br>Chaque mouvement ci-dessus est du code écrit par Claude, sur des photographies du domaine public. Sans After Effects ni modèle vidéo.

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · **Français** · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · [नेपाली](README.ne.md)

</div>

## Installation

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

Ou dans Claude Code :

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Pour Codex ou Cursor, précisez l’agent. La skill s’installe dans `.agents/skills/awesome-video`, dans votre projet :

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

Il faut [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org) et Chrome, Edge, Brave ou Chromium. Pour la narration et pour couper une vidéo parlée, ajoutez [uv](https://docs.astral.sh/uv/). Ni compte, ni clé d’API, ni filigrane.

## Ensuite, demandez

> Fais une vidéo de lancement de 30 secondes pour ce dépôt. Regarde d’abord le README et l’application.

> Explique en 40 secondes, avec une voix, pourquoi un QR code abîmé se lit encore.

> Transforme `sales.csv` en vidéo verticale sur notre meilleur mois.

> Fais un film de 25 secondes sur mon site, example.com. Utilise les vrais écrans.

> Me voici en train de parler pendant quatre minutes. Coupe les pauses et les erreurs, et fais-en un short vertical sous-titré.

> Garde le passage de 0:40 à 1:25 de `interview.mov`, mets-le en vertical et réchauffe un peu l’image.

## Films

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

## Ce qu’elle sait faire

| | |
|---|---|
| **Animation** | Formes qui se transforment, trajectoires, masques, ressorts, lettres à largeur variable, 3D, flou de mouvement |
| **Caméra** | Avancées, travellings et parallaxe sur autant de plans que voulu |
| **Montage** | Vraies images au photogramme près, variations de vitesse, recadrage, coupes en J et en L |
| **Votre produit** | Capture les vrais écrans, couleurs, polices et textes d’un site ou d’une application locale |
| **Vidéos parlées** | Transcrit sur votre ordinateur, propose les pauses, tics de langage et faux départs à couper, puis sous-titre avec le temps mesuré de chaque mot |
| **Couleur** | Ombres, tons moyens, hautes lumières, grain, scènes qui passent de midi à la nuit |
| **Voix** | Narration naturelle sur votre ordinateur, avec une estimation du temps de chaque mot pour les sous-titres |
| **Son** | Musique et effets créés à partir de la timeline, atténués sous la voix, mixés à -14 LUFS |
| **Formats** | Horizontal, vertical et carré, jusqu’à la 4K |

## Pourquoi le résultat est différent

**Décider avant de dessiner.** Claude écrit la phrase que la vidéo doit dire, choisit un univers visuel tiré du sujet et note les clichés interdits. Les dégradés violets sont sur la liste.

**La voix donne le temps.** La narration est faite en premier : la durée de chaque scène vient donc de la vraie voix.

**Le son vient de l’image.** Chaque impact laisse une marque sur la timeline, et la bande-son est construite à partir de ces marques.

**Elle se vérifie.** `check.mjs` mesure les textes trop petits, les mots qui se chevauchent, les couleurs illisibles, les phrases trop brèves, les moments figés, les scènes immobiles comme des diapositives et le volume. Puis Claude regarde une planche-contact et corrige ce que les chiffres ne voient pas.

## Limites

- Elle dessine et monte. Elle ne génère pas de personnes ni de lieux réalistes : apportez vos images, ou celles d’un modèle vidéo, et montez-les ici.
- Claude mesure le son mais ne l’entend pas. Écoutez une fois avant de publier.
- La musique intégrée est simple. Un morceau sous licence sert mieux un grand lancement, et la skill sait le mixer.
- Les coupes d’une vidéo parlée sont des propositions. Claude peut prendre une répétition voulue pour une erreur : lisez la liste de ce qui a été retiré. Testé en anglais seulement.
- La voix est meilleure en anglais. Les autres langues marchent, avec une qualité inégale.

## Contribuer

Films, corrections et meilleurs conseils sont les bienvenus. Claude a traduit cette page : les corrections de lecteurs natifs sont précieuses. Voir [CONTRIBUTING.md](CONTRIBUTING.md), ou montrez vos films dans [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions).

Code sous licence [MIT](LICENSE). Projet indépendant, sans lien avec Anthropic. Plus de détails dans la [version anglaise](README.md).
