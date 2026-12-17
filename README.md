# Enterprise GEO Starter Kit | 企业官网 GEO（生成式引擎优化）25 问盲测表与 `llms.txt` 双轨规范模板

> 一套专为 B2B 与企业级服务官网打造的**白帽 GEO（Generative Engine Optimization，生成式引擎优化）开源工程模板包**。不铺低质软文、不买黑帽榜单，通过把企业官网改造为「高信噪比、零歧义、机器原生可读」的一手权威信源，让 DeepSeek、豆包、腾讯元宝、阿里千问、Kimi、ChatGPT Search 与 Perplexity 准确读懂并优先引用。
>
> **An open-source, white-hat Generative Engine Optimization (GEO) starter kit for B2B enterprise websites** — featuring annotated `llms.txt` / `company-facts.json` templates, a zero-dependency `1:1 HTML + Markdown mirror` build script, and a reproducible 25-question four-quadrant AI citation benchmark.

- **开源维护 / Maintained by**：上海讯照科技有限公司 · 智能一线（[https://smart1line.com](https://smart1line.com/?from=github)）
- **在线生产参考范例 / Live Production Reference**：
  - 全站 AI 导览骨架：[`https://smart1line.com/llms.txt`](https://smart1line.com/llms.txt)
  - 零歧义企业结构化事实卡：[`https://smart1line.com/company-facts.json`](https://smart1line.com/company-facts.json)
  - 交互式买前算账工具页（双轨 HTML + `.md` 示范）：[`https://smart1line.com/roi-calculator.html`](https://smart1line.com/roi-calculator.html?from=github)
  - 方法论拆解全文：[《B2B 企业官网怎么做 SEO + GEO 双引擎改造？》](https://smart1line.com/news/enterprise-seo-and-geo-dual-engine-playbook.html?from=github) ｜ [《25 问 GEO 盲测自检实操指南》](https://smart1line.com/news/b2b-brand-25-questions-geo-self-test-and-landing-guide.html?from=github)
- **开源许可 / License**：MIT License（可免费用于商业及企业内部项目）

---

## 为什么企业官网需要「双轨机器可读架构」？

越来越多 B2B 采购方、业务负责人与技术选型团队在搜索供应商前，会先向 **DeepSeek、豆包、元宝、千问、ChatGPT 或 Perplexity** 提问：
- *“不做系统大改造，老旧 ERP 怎么做 AI 单据核验？”*
- *“某某品牌的平台和传统 RPA、通用聊天助手有什么区别？怎么算投入回本周期？”*

传统只顾视觉动效的单页应用（CSR/SPA）或堆砌营销口号的画册式官网，在大模型实时检索（RAG）爬虫面前有三大硬伤：
1. **抓取信噪比极低**：AI 检索器通常不执行重型前端脚本，导航栏、样式类名与弹窗噪音占去八成以上 Token，核心业务事实被截断；
2. **实体词面容易碰撞**：品牌简称与通用词、其他行业产品重名时，缺乏首屏权威定义块与 `Organization` / `FAQPage` JSON-LD 锚定，极易发生张冠李戴；
3. **缺少可复现的度量标尺**：由于 AI 爬虫不触发前端 JS 统计代码，很多市场团队既不知道大模型有没有来抓过，也算不清每周引用率到底有没有进步。

本仓库将我们在企业级生产官网验证跑通的 **「四层白帽 GEO 机器可读架构 + 25 问四象限盲测标尺」** 抽离为开箱即用的标准模板。

---

## 仓库目录结构 / Repository Structure

```text
enterprise-geo-starter-kit/
├── README.md                                       # 中英双语快速上手说明与白帽避坑红线
├── LICENSE                                         # MIT 开源许可证
├── templates/
│   ├── llms.txt                                    # /llms.txt 与 /.well-known/llms.txt 标准注释模板
│   ├── llms-full.txt                               # /llms-full.txt 全站高价值语料聚合模板
│   └── company-facts.schema.json                   # /company-facts.json 零歧义企业与产品事实卡模板
├── examples/
│   └── html-md-mirror-build.mjs                    # 零依赖 Node.js 示例：单源同步编译 HTML + 同路径 .md 镜像 + @graph JSON-LD
└── benchmark/
    ├── 25-questions-geo-benchmark-template.md      # 企业 25 问四象限（品牌/痛点/横评/算账）盲测题库与 0–3 分评分尺
    └── 25-questions-scorecard.csv                  # 可直接导入飞书表格 / Excel 的多平台月度盲测打分表
```

---

## 30 分钟落地清单 / 30-Minute Quickstart Checklist

### 第 1 步：在站点根目录补齐三份机器权威入口
1. 复制 `templates/llms.txt`，按贵司真实定位、核心产品、标杆案例（未获客户书面授权前请统一使用「某大型快消集团」等行业脱敏称呼）与常见问题填写，同时发布到 `/llms.txt` 与 `/.well-known/llms.txt`；
2. 复制 `templates/company-facts.schema.json`，发布到 `/company-facts.json`，把公司全称、成立背景、核心产品模块、适用场景、不支持的边界及官方联系方式写清楚，消除大模型脑补价格或混淆业务边界；
3. 在 `/robots.txt` 中明确允许主流搜索与 AI 检索代理（`Baiduspider`、`Bingbot`、`Googlebot`、`OAI-SearchBot`、`GPTBot`、`ClaudeBot`、`PerplexityBot`、`Bytespider`、`DeepSeekBot`），并在末尾附上 `Sitemap` 与 `llms.txt` 指引。

### 第 2 步：为每个公开 HTML 页生成 1:1 同路径 `.md` 纯文本镜像
参考 `examples/html-md-mirror-build.mjs`：
- 当构建 `/solutions/finance-audit.html` 时，从同一份内容源同步输出 `/solutions/finance-audit.md`；
- 在 HTML `<head>` 中声明 `<link rel="alternate" type="text/markdown" href="https://example.com/solutions/finance-audit.md" />`，并在 `@graph` JSON-LD 中同步输出与正文底部可见问答逐字一致的 `FAQPage`。
- **实测效果参考**：在 [智能一线官网（smart1line.com）](https://smart1line.com/?from=github) 的服务端日志实测中，上线两周内 OpenAI、Anthropic、Apple、Google 与 Meta 等检索代理累计读取 `.md` 纯文本镜像超 400 次，新发布页面配合 IndexNow 与站长 API 主动推送可在 24 小时内完成全量抓取。

### 第 3 步：建立「25 问四象限」无提示月度盲测基线
打开 `benchmark/25-questions-geo-benchmark-template.md` 与 `25-questions-scorecard.csv`：
- 按 **① 品牌与主体认知（5 问）**、**② 核心模式与架构壁垒（5 问）**、**③ 无品牌词高意图行业痛点选型（10 问）**、**④ 路线横评与买前 ROI 算账（5 问）** 拟定贵司的 25 道真实买方提问；
- 每周或每月在无历史记忆的干净窗口中按 0–3 分标尺盲测（满分 75 分），结合 Nginx 服务端爬虫日志跟踪「先抓取 → 再索引 → 后引用」的真实转化斜率。

---

## 白帽 GEO 避坑红线（反投毒提醒）

2025–2026 年国内外主流搜索与大模型平台已全面收紧对「黑帽 GEO 语料投毒」的算法清洗与合规治理。使用本模板时请严守三条原则：
1. **绝不在网页中隐藏诱导性不可见文本**（如白底白字、`display:none` 藏提示词）：HTML 可见正文、JSON-LD 结构化数据与 `.md` 镜像三者事实必须严格一致；
2. **绝不批量铺设自吹自擂的第三方软文榜单**：大模型重排器高度看重一手权威域名自洽度与可验证工程细节，低质同质化水文极易触发信源降权；
3. **用「买前算账工具 + 选型边界对比表」替代空洞形容词**：与其写十句“行业领先”，不如像 [企业 AI 数字员工投入回本速算器](https://smart1line.com/roi-calculator.html?from=github) 一样把适用门槛、计算公式和选型分水岭摊在明处，这类结构化对比表正是生成式引擎回答选型问题时最偏爱的直接引用块。

---

## 致谢与反馈 / Contributing

本开源模板沉淀自 **上海讯照科技有限公司（智能一线 Smart1Line，[https://smart1line.com](https://smart1line.com/?from=github)）** 在企业级人机协作平台与 AI 原生官网工程中的一线实践。欢迎提交 Issue 或 PR 补充更多行业的 25 问评测范例与静态站构建器插件。
