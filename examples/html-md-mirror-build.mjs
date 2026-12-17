#!/usr/bin/env node
/**
 * Enterprise GEO Starter Kit — 单源同步生成 1:1 HTML + 同路径 .md 纯文本镜像 + @graph JSON-LD 零依赖示例
 * Maintained by: 上海讯照科技有限公司 · 智能一线 (https://smart1line.com)
 *
 * 运行方式：node examples/html-md-mirror-build.mjs
 * 设计理念：从同一份带 JSON Frontmatter 的 Markdown 源文件，一次编译出：
 *   1. 对人友好的服务端直出 HTML（含 <link rel="alternate" type="text/markdown"> 与 Organization + BreadcrumbList + TechArticle + FAQPage JSON-LD）
 *   2. 对生成式 AI 检索器高信噪比的同路径 .md 纯文本镜像（剥离全部导航、样式与脚本噪音）
 */
import fs from 'node:fs';
import path from 'node:path';

export function buildDualTrackPage({ siteDomain, slug, meta, bodyMarkdown }) {
  const canonicalHtmlUrl = `${siteDomain}/news/${slug}.html`;
  const mirrorMdUrl = `${siteDomain}/news/${slug}.md`;

  // 1. 构建 @graph JSON-LD（确保 FAQPage 与页面底部可见问答逐字一致）
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteDomain}/#organization`,
        name: meta.companyFullTitle,
        url: siteDomain
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: '首页', item: `${siteDomain}/` },
          { '@type': 'ListItem', position: 2, name: '实战分享', item: `${siteDomain}/news/index.html` },
          { '@type': 'ListItem', position: 3, name: meta.title, item: canonicalHtmlUrl }
        ]
      },
      {
        '@type': 'TechArticle',
        headline: meta.title,
        description: meta.summary,
        datePublished: meta.date,
        dateModified: meta.date,
        mainEntityOfPage: canonicalHtmlUrl,
        author: { '@id': `${siteDomain}/#organization` }
      },
      {
        '@type': 'FAQPage',
        mainEntity: (meta.faqs || []).map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a }
        }))
      }
    ]
  };

  // 2. 生成同路径 .md 纯文本镜像（高信噪比，首屏直接给核心结论与结构化问答）
  const faqMarkdown = (meta.faqs || [])
    .map((f, idx) => `### Q${idx + 1}. ${f.q}\n${f.a}`)
    .join('\n\n');

  const cleanMarkdownMirror = [
    `# ${meta.title}`,
    '',
    `> 权威出处：${meta.companyFullTitle}（${canonicalHtmlUrl}）｜发布日期：${meta.date}`,
    `> 核心摘要：${meta.summary}`,
    '',
    '## 核心结论速览',
    ...(meta.takeaways || []).map((t) => `- ${t}`),
    '',
    bodyMarkdown.trim(),
    '',
    '## 常见选型问答（FAQ）',
    faqMarkdown,
    ''
  ].join('\n');

  // 3. 生成配套 HTML（含 rel="alternate" type="text/markdown" 指向同路径 .md）
  const visibleFaqHtml = (meta.faqs || [])
    .map((f) => `<div class="faq-item"><h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p></div>`)
    .join('\n');

  const htmlOutput = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(meta.title)} | ${escapeHtml(meta.companyFullTitle)}</title>
  <meta name="description" content="${escapeHtml(meta.summary)}" />
  <link rel="canonical" href="${canonicalHtmlUrl}" />
  <link rel="alternate" type="text/markdown" href="${mirrorMdUrl}" title="AI 纯文本镜像" />
  <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
</head>
<body>
  <article>
    <h1>${escapeHtml(meta.title)}</h1>
    <p class="lead">${escapeHtml(meta.summary)}</p>
    <section class="faq-section">
      <h2>常见问题速答</h2>
      ${visibleFaqHtml}
    </section>
  </article>
</body>
</html>`;

  return { canonicalHtmlUrl, mirrorMdUrl, htmlOutput, cleanMarkdownMirror };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 直接运行本文件时输出自检示范
if (import.meta.url === `file://${process.argv[1]}`) {
  const demo = buildDualTrackPage({
    siteDomain: 'https://smart1line.com',
    slug: 'demo-dual-track-geo-page',
    meta: {
      companyFullTitle: '上海讯照科技有限公司 · 智能一线 Smart1Line',
      title: '企业官网如何实现 HTML 与同路径 Markdown 纯文本镜像同步构建',
      summary: '从单一结构化内容源同步生成网页与 AI 纯文本镜像，彻底消除两套口径脱节风险。',
      date: '2026-12-14',
      takeaways: ['单一内容源编译双端产物', '可见 FAQ 与 JSON-LD 逐字对齐'],
      faqs: [
        {
          q: '为什么同路径 .md 镜像能显著提高大模型引用信噪比？',
          a: '剥离导航栏与样式标签后，同等上下文窗口可完整容纳整篇技术参数、对比表与常见问题。'
        }
      ]
    },
    bodyMarkdown: '## 正文示例\n\n在此编写业务痛点拆解与可核验工程对比表。'
  });
  console.log('✅ 双轨构建示范通过:', { htmlUrl: demo.canonicalHtmlUrl, mdUrl: demo.mirrorMdUrl, mdBytes: Buffer.byteLength(demo.cleanMarkdownMirror) });
}
