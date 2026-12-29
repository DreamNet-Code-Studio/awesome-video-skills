<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Claude से वीडियो माँगिए। पूरा बना हुआ वीडियो पाइए।**

**Awesome Video** Claude Code के लिए एक मुफ़्त वीडियो स्किल है। यह Claude को वीडियो की योजना बनाना, चित्र बनाना, ऐनिमेट करना, आवाज़ और संगीत देना और जाँचना सिखाती है।<br>ऊपर की हर हलचल Claude का लिखा कोड है, और पीछे की तस्वीरें पब्लिक डोमेन की हैं। न After Effects, न वीडियो मॉडल।

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **हिन्दी** · [नेपाली](README.ne.md)

</div>

## इंस्टॉल

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

या Claude Code के अंदर:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Codex या Cursor के लिए एजेंट का नाम दीजिए। स्किल आपके प्रोजेक्ट के `.agents/skills/awesome-video` में जाती है:

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

आपको [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org) और Chrome, Edge, Brave या Chromium चाहिए। आवाज़ और बोलने वाले वीडियो की कटिंग के लिए [uv](https://docs.astral.sh/uv/) भी लगाइए। न खाता, न API की, न वॉटरमार्क।

## फिर बस कहिए

> इस रेपो के लिए 30 सेकंड का लॉन्च वीडियो बनाओ। पहले README और ऐप देख लो।

> 40 सेकंड के वीडियो में, आवाज़ के साथ, समझाओ कि ख़राब हुआ QR कोड भी क्यों पढ़ा जाता है।

> `sales.csv` से हमारे सबसे अच्छे महीने पर एक वर्टिकल वीडियो बनाओ।

> मेरी साइट example.com पर 25 सेकंड की फ़िल्म बनाओ। असली स्क्रीन इस्तेमाल करो।

> इसमें मैं चार मिनट बोल रहा हूँ। रुकावटें और ग़लतियाँ काटो और कैप्शन वाला वर्टिकल शॉर्ट बनाओ।

> `interview.mov` से 0:40 से 1:25 तक का हिस्सा काटो, उसे वर्टिकल बनाओ और रंग थोड़े गर्म करो।

## फ़िल्में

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

## यह क्या कर सकती है

| | |
|---|---|
| **मोशन डिज़ाइन** | आकार बदलना, रास्ते पर चलना, मास्क, स्प्रिंग, चौड़ाई बदलते अक्षर, 3D, मोशन ब्लर |
| **कैमरा** | आगे बढ़ना, पैन, और जितनी चाहें उतनी परतों में गहराई |
| **एडिटिंग** | असली फ़ुटेज के सटीक फ़्रेम, स्पीड बदलना, नया फ़्रेम, J और L कट |
| **आपका प्रोडक्ट** | साइट या लोकल ऐप से असली स्क्रीन, रंग, फ़ॉन्ट और शब्द लेती है |
| **बोलने वाले वीडियो** | आपके कंप्यूटर पर ही बोली को टेक्स्ट में बदलती है, बताती है कि कौन-सी रुकावटें, "उम्" और अधूरे वाक्य काटे जाएँ, फिर हर शब्द के मापे हुए समय से कैप्शन लगाती है |
| **रंग** | लिफ़्ट, गामा और गेन, फ़िल्म ग्रेन, दोपहर से रात तक बदलते दृश्य |
| **आवाज़** | आपके कंप्यूटर पर चलने वाली स्वाभाविक आवाज़, कैप्शन के लिए हर शब्द का अनुमानित समय |
| **ध्वनि** | टाइमलाइन से बना संगीत और इफ़ेक्ट, आवाज़ के नीचे धीमा, -14 LUFS पर मिक्स |
| **आकार** | वाइड, वर्टिकल और स्क्वेयर, 4K तक |

## नतीजा अलग क्यों दिखता है

**बनाने से पहले फ़ैसला।** Claude पहले वह एक वाक्य लिखता है जो वीडियो को कहना है, विषय से दृश्य शैली चुनता है, और उन घिसी-पिटी चीज़ों की सूची बनाता है जो नहीं चलेंगी। बैंगनी ग्रेडिएंट उसी सूची में है।

**समय आवाज़ तय करती है।** आवाज़ पहले बनती है, इसलिए हर दृश्य की लंबाई असली आवाज़ से तय होती है।

**ध्वनि तस्वीर से निकलती है।** टाइमलाइन पर हर ठहराव एक निशान छोड़ता है, और साउंडट्रैक उन्हीं निशानों से बनता है।

**यह अपना काम ख़ुद जाँचती है।** `check.mjs` छोटे अक्षर, टकराते शब्द, न पढ़े जाने वाले रंग, जल्दी हटता टेक्स्ट, रुके हुए दृश्य, स्लाइड जैसे ठहरे सीन और आवाज़ का स्तर मापता है। फिर Claude सारे दृश्यों की शीट देखकर वह ठीक करता है जो नंबर नहीं दिखाते।

## सीमाएँ

- यह चित्र बनाती और एडिट करती है। असली जैसे लोग या जगहें नहीं बनाती; उसके लिए अपना फ़ुटेज या वीडियो मॉडल के क्लिप लाइए और यहाँ एडिट कीजिए।
- Claude ध्वनि माप सकता है, सुन नहीं सकता। पोस्ट करने से पहले एक बार सुन लीजिए।
- अंदर का संगीत सादा है। बड़े लॉन्च के लिए लाइसेंस वाला ट्रैक बेहतर है, और स्किल उसे मिक्स कर सकती है।
- बोलने वाले वीडियो के कट सिर्फ़ सुझाव हैं। Claude जानबूझकर दोहराई बात को ग़लती समझ सकता है, इसलिए हटाई गई चीज़ों की सूची पढ़ लीजिए। यह अभी सिर्फ़ अंग्रेज़ी में जाँचा गया है।
- आवाज़ अंग्रेज़ी में सबसे अच्छी है। दूसरी भाषाएँ चलती हैं, पर गुणवत्ता एक जैसी नहीं।

## योगदान

फ़िल्में, सुधार और बेहतर सलाह का स्वागत है। यह पेज Claude ने अनुवाद किया है, इसलिए हिंदी भाषियों के सुधार ख़ास काम के हैं। [CONTRIBUTING.md](CONTRIBUTING.md) देखिए या [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions) में अपना काम दिखाइए।

कोड [MIT](LICENSE) लाइसेंस पर है। यह स्वतंत्र प्रोजेक्ट है और Anthropic से जुड़ा नहीं है। ज़्यादा जानकारी [अंग्रेज़ी पेज](README.md) पर है।
