<div align="center">

<a href="https://github.com/awesome-video-skills/awesome-video-skills/releases/download/v1.1.0/launch.mp4"><img src="media/launch.webp" width="100%" alt="The words Awesome Video rise behind a mountain at dawn. A request is typed into a box, the box opens into a timeline, and a coffee advert plays"></a>

# Awesome Video Skills

**Claude सँग भिडियो माग्नुहोस्। तयार भिडियो पाउनुहोस्।**

**Awesome Video** Claude Code का लागि निःशुल्क भिडियो स्किल हो। यसले Claude लाई भिडियोको योजना बनाउन, चित्र कोर्न, एनिमेट गर्न, आवाज र संगीत हाल्न र जाँच्न सिकाउँछ।<br>माथिको हरेक चाल Claude ले लेखेको कोड हो, र पछाडिका तस्बिर सार्वजनिक डोमेनका हुन्। After Effects छैन, भिडियो मोडेल पनि छैन।

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [हिन्दी](README.hi.md) · **नेपाली**

</div>

## इन्स्टल

```bash
npx skills add awesome-video-skills/awesome-video-skills
```

वा Claude Code भित्र:

```
/plugin marketplace add awesome-video-skills/awesome-video-skills
/plugin install awesome-video@awesome-video-skills
```

Codex वा Cursor का लागि एजेन्टको नाम दिनुहोस्। स्किल तपाईंको प्रोजेक्टको `.agents/skills/awesome-video` मा बस्छ:

```bash
npx skills add awesome-video-skills/awesome-video-skills -a codex
npx skills add awesome-video-skills/awesome-video-skills -a cursor
```

तपाईंलाई [Node 20+](https://nodejs.org), [ffmpeg](https://ffmpeg.org) र Chrome, Edge, Brave वा Chromium चाहिन्छ। आवाज र बोलेको भिडियो काट्नका लागि [uv](https://docs.astral.sh/uv/) पनि हाल्नुहोस्। खाता, API की वा वाटरमार्क केही चाहिँदैन।

## अनि भन्नुहोस् मात्र

> यो रेपोका लागि ३० सेकेन्डको लन्च भिडियो बनाऊ। पहिले README र एप हेर।

> बिग्रिएको QR कोड पनि किन पढिन्छ, आवाजसहित ४० सेकेन्डको भिडियोमा बुझाऊ।

> `sales.csv` बाट हाम्रो सबैभन्दा राम्रो महिनाबारे ठाडो भिडियो बनाऊ।

> मेरो साइट example.com बारे २५ सेकेन्डको फिल्म बनाऊ। वास्तविक स्क्रिन प्रयोग गर।

> यसमा म चार मिनेट बोलिरहेको छु। रोकावट र गल्ती काट, अनि क्याप्सनसहितको ठाडो सर्ट बनाऊ।

> `interview.mov` को ०:४० देखि १:२५ सम्मको भाग काट, त्यसलाई ठाडो बनाऊ र रङ अलि न्यानो बनाऊ।

## फिल्महरू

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

## यसले के गर्न सक्छ

| | |
|---|---|
| **मोसन डिजाइन** | आकार बदल्ने, बाटोमा हिँड्ने, मास्क, स्प्रिङ, चौडाइ बदलिने अक्षर, 3D, मोसन ब्लर |
| **क्यामेरा** | अगाडि बढ्ने, दायाँबायाँ सर्ने, र जति पनि तहको गहिराइ |
| **सम्पादन** | वास्तविक फुटेजका ठ्याक्कै फ्रेम, गति परिवर्तन, नयाँ फ्रेमिङ, J र L कट |
| **तपाईंको प्रडक्ट** | साइट वा लोकल एपबाट वास्तविक स्क्रिन, रङ, फन्ट र शब्द लिन्छ |
| **बोलेको भिडियो** | तपाईंकै कम्प्युटरमा बोली लेखाइमा बदल्छ, कुन रोकावट, "अँ" र अधुरा वाक्य काट्ने भनेर सुझाउँछ, अनि हरेक शब्दको नापिएको समयअनुसार क्याप्सन राख्छ |
| **रङ** | लिफ्ट, गामा र गेन, फिल्म ग्रेन, दिउँसोदेखि रातसम्म बदलिने दृश्य |
| **आवाज** | तपाईंकै कम्प्युटरमा चल्ने स्वाभाविक आवाज, क्याप्सनका लागि हरेक शब्दको अनुमानित समय |
| **ध्वनि** | टाइमलाइनबाट बनेको संगीत र इफेक्ट, बोल्दा आफैं घट्ने, -14 LUFS मा मिक्स |
| **आकार** | तेर्सो, ठाडो र वर्गाकार, 4K सम्म |

## नतिजा किन फरक देखिन्छ

**कोर्नुअघि निर्णय।** Claude ले भिडियोले भन्नुपर्ने एउटा वाक्य लेख्छ, विषयबाटै दृश्य शैली छान्छ, र प्रयोग नगर्ने घिसिपिटी कुराको सूची बनाउँछ। बैजनी ग्रेडिएन्ट त्यही सूचीमा छ।

**समय आवाजले तय गर्छ।** आवाज पहिले बन्छ, त्यसैले हरेक दृश्यको लम्बाइ वास्तविक आवाजबाट तय हुन्छ।

**ध्वनि चित्रबाट आउँछ।** टाइमलाइनमा हरेक ठक्करले चिह्न छोड्छ, र साउन्डट्र्याक तिनै चिह्नबाट बन्छ।

**आफ्नो काम आफैं जाँच्छ।** `check.mjs` ले साना अक्षर, जुधेका शब्द, पढ्न नसकिने रङ, छिट्टै हराउने लेखाइ, रोकिएका दृश्य, स्लाइडजस्तै अडिएका सिन र आवाजको स्तर नाप्छ। त्यसपछि Claude ले सबै दृश्यको पाना हेरेर अंकले नदेखाएका कुरा मिलाउँछ।

## सीमा

- यसले कोर्छ र सम्पादन गर्छ। वास्तविकजस्ता मानिस वा ठाउँ बनाउँदैन; त्यसका लागि आफ्नै फुटेज वा भिडियो मोडेलका क्लिप ल्याएर यहाँ सम्पादन गर्नुहोस्।
- Claude ले ध्वनि नाप्न सक्छ, सुन्न सक्दैन। पोस्ट गर्नुअघि एकपटक सुन्नुहोस्।
- भित्रको संगीत साधारण छ। ठूलो लन्चका लागि लाइसेन्स भएको ट्र्याक राम्रो हुन्छ, र स्किलले त्यसलाई मिक्स गर्न सक्छ।
- बोलेको भिडियोका कट सुझाव मात्र हुन्। Claude ले जानीजानी दोहोर्‍याएको कुरालाई गल्ती ठान्न सक्छ, त्यसैले हटाइएका कुराको सूची पढ्नुहोस्। यो अहिलेसम्म अङ्ग्रेजीमा मात्र जाँचिएको छ।
- आवाज अङ्ग्रेजीमा सबैभन्दा राम्रो छ। अहिले नेपाली आवाज छैन, तर आफ्नै रेकर्डिङ प्रयोग गर्न सकिन्छ।

## योगदान

फिल्म, सुधार र राम्रा सुझावलाई स्वागत छ। यो पाना Claude ले अनुवाद गरेको हो, त्यसैले नेपाली भाषीका सच्याइ विशेष उपयोगी हुन्छन्। [CONTRIBUTING.md](CONTRIBUTING.md) हेर्नुहोस् वा [Discussions](https://github.com/awesome-video-skills/awesome-video-skills/discussions) मा आफ्नो काम देखाउनुहोस्।

कोड [MIT](LICENSE) लाइसेन्समा छ। यो स्वतन्त्र परियोजना हो र Anthropic सँग सम्बन्धित छैन। थप जानकारी [अङ्ग्रेजी पाना](README.md) मा छ।
