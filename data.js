/**
 * ============================================================================
 * 学术个人主页数据配置文件 (data.js)
 * ----------------------------------------------------------------------------
 * 你只需要修改本文件即可更新主页的全部中英文内容，无需改动 HTML 或 CSS。
 * 已同步你的照片、清华邮箱、全部 4 篇 Google Scholar 论文与官方架构缩略图、
 * 以及图形学组 & 清华 AIR-DREAM 实验室两段科研经历。
 * ============================================================================
 */

window.SITE_DATA = {
  meta: {
    defaultLang: "en", // "en" 或 "zh"
    lastUpdated: {
      en: "Dec 2026",
      zh: "2026 年 12 月"
    }
  },

  ui: {
    en: {
      pageTitle: "Pei-Lin Li (李沛霖) — Tsinghua University",
      langSwitch: "中文",
      nav: [
        { id: "about", label: "About" },
        { id: "news", label: "News" },
        { id: "publications", label: "Publications" },
        { id: "experience", label: "Experience" },
        { id: "service", label: "Service" },
        { id: "hobby", label: "Hobby" }
      ],
      sections: {
        about: "About",
        interests: "Research Interests",
        news: "News",
        publications: "Publications",
        experience: "Education & Experience",
        eduSub: "Education",
        researchExpSub: "Research Experience",
        industryExpSub: "Industry Experience",
        service: "Social Service",
        hobby: "Hobbies",
        hobbyLitSub: "Literature & Creative Writing"
      },
      filters: {
        all: "All",
        conference: "Conference",
        preprint: "Preprint"
      },
      buttons: {
        abstract: "Abstract",
        bibtex: "BibTeX",
        copyBib: "Copy",
        copiedBib: "BibTeX copied to clipboard",
        copiedEmail: "Email copied to clipboard",
        zoomHint: "Click to enlarge"
      },
      footerRight: ""
    },
    zh: {
      pageTitle: "李沛霖 (Pei-Lin Li) — 清华大学学术主页",
      langSwitch: "EN",
      nav: [
        { id: "about", label: "简介" },
        { id: "news", label: "动态" },
        { id: "publications", label: "论文成果" },
        { id: "experience", label: "教育与经历" },
        { id: "service", label: "社会服务" },
        { id: "hobby", label: "兴趣爱好" }
      ],
      sections: {
        about: "个人简介",
        interests: "研究兴趣",
        news: "最新动态",
        publications: "论文成果",
        experience: "教育、科研与实习经历",
        eduSub: "教育背景",
        researchExpSub: "实验室科研经历",
        industryExpSub: "工业界实习经历",
        service: "社会服务",
        hobby: "兴趣爱好",
        hobbyLitSub: "文学阅读与创作"
      },
      filters: {
        all: "全部",
        conference: "会议论文",
        preprint: "预印本"
      },
      buttons: {
        abstract: "摘要",
        bibtex: "BibTeX",
        copyBib: "复制",
        copiedBib: "BibTeX 已复制到剪贴板",
        copiedEmail: "邮箱地址已复制",
        zoomHint: "点击查看大图"
      },
      footerRight: ""
    }
  },

  profile: {
    avatar: "assets/avatar.jpg",
    name: {
      en: "Pei-Lin Li",
      zh: "李沛霖"
    },
    altName: {
      en: "李沛霖",
      zh: "Pei-Lin Li"
    },
    role: {
      en: "Undergraduate (Class of 2024)<br>B.Eng. in CS &amp; B.Econ. in Finance",
      zh: "2024 级本科生<br>计算机与金融双学位（工学 · 经济学）"
    },
    affiliation: {
      en: "Tsinghua University",
      zh: "清华大学"
    },
    location: {
      en: "Beijing, China",
      zh: "中国 · 北京"
    },
    email: "lpl24@mails.tsinghua.edu.cn",
    cvUrl: "", // 不提供 CV，留空自动隐藏按钮
    links: [
      { label: "Scholar", url: "https://scholar.google.com.hk/citations?user=He2xRl8AAAAJ", icon: "scholar" },
      { label: "GitHub", url: "https://github.com/peilin717", icon: "github" }
    ]
  },

  about: {
    paragraphs: {
      en: [
        "I am a third-year undergraduate student (Class of 2024) at <strong>Tsinghua University</strong>, pursuing dual bachelor’s degrees in <strong>Computer Science &amp; Technology (B.Eng.)</strong> and <strong>Finance (B.Econ.)</strong>.",
        "I am currently an undergraduate research intern at the <a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">Graphics &amp; Geometric Computing Group</a> (advised by Prof. <a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Shi-Min Hu</a>, Dr. <a href=\"https://menghaoguo.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">Meng-Hao Guo</a>, and <a href=\"https://www.cs.tsinghua.edu.cn/info/1258/7050.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Shuojin Yang</a>) and the <a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM Lab</a> at the Institute for AI Industry Research (AIR), Tsinghua University (advised by Prof. <a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">Xianyuan Zhan</a>).",
        "My research centers on two main directions: (1) <strong>Control and In-Context Learning in LLMs and MLLMs</strong>, investigating how foundation models reliably acquire contextual rules, arbitrate rule boundaries, and achieve controllable decision-making; and (2) <strong>In-Context Embodied Foundation Models</strong>, exploring unified representations and in-context generalization for real-world robotic adaptation."
      ],
      zh: [
        "我是<strong>清华大学</strong> 2024 级本科生，攻读<strong>计算机科学与技术（工学学士）</strong>与<strong>金融学（经济学学士）</strong>双学位。",
        "我目前在清华大学<a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">图形学与几何计算组</a>（指导教师：<a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">胡事民</a>教授、<a href=\"https://menghaoguo.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">国孟昊</a>、<a href=\"https://www.cs.tsinghua.edu.cn/info/1258/7050.htm\" target=\"_blank\" rel=\"noopener noreferrer\">杨烁今</a>）以及清华大学智能产业研究院（AIR）<a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM 实验室</a>（指导教师：<a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">詹仙园</a>教授）担任本科生科研实习生。",
        "我的研究围绕两条主线展开：一是<strong>大模型与多模态大模型的控制与上下文学习（In-Context Learning）</strong>，探索模型如何可靠地从上下文习得新规则、判别规则边界并实现可控决策；二是 <strong>In-Context 具身基模</strong>，探索借助通用表征与上下文泛化能力，使具身智能体在真实物理世界中高效适应新任务。"
      ]
    },
    interests: {
      en: [
        { text: "In-Context Learning", accent: false },
        { text: "LLM & MLLM Control", accent: false },
        { text: "In-Context Embodied Foundation Models", accent: false }
      ],
      zh: [
        { text: "上下文学习 (ICL)", accent: false },
        { text: "大模型与多模态控制", accent: false },
        { text: "In-Context 具身基模", accent: false }
      ]
    }
  },

  news: [
    {
      date: "2026-12",
      badge: { en: "Accept", zh: "录用" },
      text: {
        en: "Our first-author paper <strong>When Context Misleads</strong> (FakeContextBench &amp; J-ICL) has been accepted to <strong>ICLR 2027</strong>! (<a href=\"https://openreview.net/forum?id=FX6Hfxok1S\" target=\"_blank\" rel=\"noopener noreferrer\">OpenReview</a>, <a href=\"https://arxiv.org/abs/2609.27603\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>, <a href=\"https://github.com/peilin717/FakeContext-Bench\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>)",
        zh: "第一作者论文 <strong>When Context Misleads</strong>（FakeContextBench &amp; J-ICL）被 <strong>ICLR 2027</strong> 录用！（<a href=\"https://openreview.net/forum?id=FX6Hfxok1S\" target=\"_blank\" rel=\"noopener noreferrer\">OpenReview</a>，<a href=\"https://arxiv.org/abs/2609.27603\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>，<a href=\"https://github.com/peilin717/FakeContext-Bench\" target=\"_blank\" rel=\"noopener noreferrer\">代码</a>）"
      }
    },
    {
      date: "2026-11",
      badge: { en: "Paper", zh: "论文" },
      text: {
        en: "Released <strong>ICLWorld</strong>, an online benchmark evaluating in-context learning of agents from digital to physical worlds (<a href=\"https://arxiv.org/abs/2611.32649\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2611.32649</a>).",
        zh: "发布 <strong>ICLWorld</strong>，面向从数字世界到物理世界的智能体在线上下文学习基准（<a href=\"https://arxiv.org/abs/2611.32649\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2611.32649</a>）。"
      }
    },
    {
      date: "2026-10",
      badge: { en: "Lab", zh: "实习" },
      text: {
        en: "Joined <a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM Lab</a> at the Institute for AI Industry Research (AIR), Tsinghua University, advised by Prof. <a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">Xianyuan Zhan</a>.",
        zh: "加入清华大学智能产业研究院（AIR）<a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM 实验室</a>实习，师从<a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">詹仙园</a>教授。"
      }
    },
    {
      date: "2026-10",
      badge: { en: "Intern", zh: "实习" },
      text: {
        en: "Joined <strong>ComindX</strong> as an Algorithm Research Intern.",
        zh: "加入 <strong>ComindX</strong> 担任算法研究实习生。"
      }
    },
    {
      date: "2026-09",
      badge: { en: "Paper", zh: "论文" },
      text: {
        en: "Released our first-author paper <strong>When Context Misleads</strong> (FakeContextBench &amp; J-ICL) on context authority in LLM in-context learning (<a href=\"https://arxiv.org/abs/2609.27603\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>, <a href=\"https://github.com/peilin717/FakeContext-Bench\" target=\"_blank\" rel=\"noopener noreferrer\">Code</a>).",
        zh: "发布一作论文 <strong>When Context Misleads</strong>，提出 FakeContextBench 与 J-ICL 框架研究大模型上下文学习中的语境权威性（<a href=\"https://arxiv.org/abs/2609.27603\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv</a>，<a href=\"https://github.com/peilin717/FakeContext-Bench\" target=\"_blank\" rel=\"noopener noreferrer\">代码</a>）。"
      }
    },
    {
      date: "2026-03",
      badge: { en: "Paper", zh: "论文" },
      text: {
        en: "Released <strong>PresentBench</strong>, a fine-grained rubric-based benchmark for automated slide generation (<a href=\"https://arxiv.org/abs/2603.07244\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2603.07244</a>).",
        zh: "发布 <strong>PresentBench</strong>，面向自动幻灯片生成的细粒度评分标准评测基准（<a href=\"https://arxiv.org/abs/2603.07244\" target=\"_blank\" rel=\"noopener noreferrer\">arXiv:2603.07244</a>）。"
      }
    },
    {
      date: "2025-09",
      badge: { en: "Paper", zh: "论文" },
      text: {
        en: "<strong>RBench-V</strong> published in <strong>NeurIPS 2025 (Datasets and Benchmarks Track)</strong> (<a href=\"https://evalmodels.github.io/rbenchv\" target=\"_blank\" rel=\"noopener noreferrer\">Project</a>).",
        zh: "<strong>RBench-V</strong> 发表在 <strong>NeurIPS 2025 (Datasets and Benchmarks Track)</strong>（<a href=\"https://evalmodels.github.io/rbenchv\" target=\"_blank\" rel=\"noopener noreferrer\">项目主页</a>）。"
      }
    },
    {
      date: "2025-02",
      badge: { en: "Lab", zh: "进组" },
      text: {
        en: "Joined the <a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">Graphics &amp; Geometric Computing Group</a> at Tsinghua University (Prof. <a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Shi-Min Hu</a>’s group).",
        zh: "加入清华大学<a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">图形学与几何计算组</a>（<a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">胡事民</a>教授课题组）开展本科生科研。"
      }
    },
    {
      date: "2024-08",
      badge: { en: "Edu", zh: "入学" },
      text: {
        en: "Started undergraduate studies at <strong>Tsinghua University</strong>, pursuing dual bachelor’s degrees in Computer Science &amp; Technology (B.Eng.) and Finance (B.Econ.).",
        zh: "进入<strong>清华大学</strong>攻读计算机科学与技术（工学学士）与金融学（经济学学士）双学位。"
      }
    }
  ],

  publications: [
    {
      id: "pub-when-context-misleads-2027",
      category: "conference",
      featured: true,
      venueShort: "ICLR 2027",
      thumbnail: "assets/papers/jicl.jpg?v=20261220",
      venueFull: {
        en: "International Conference on Learning Representations (ICLR), 2027",
        zh: "ICLR 2027 (International Conference on Learning Representations)"
      },
      tag: { en: "LLM · In-Context Learning", zh: "大模型 · 上下文学习" },
      title: {
        en: "When Context Misleads: In-context Learning with Jurisdiction in Large Language Models",
        zh: "When Context Misleads: In-context Learning with Jurisdiction in Large Language Models"
      },
      authors: [
        { name: "Pei-Lin Li", self: true },
        { name: "Qingle Liu", self: false },
        { name: "Junyang Feng", self: false },
        { name: "Siyu Li", self: false },
        { name: "Sunqi Fan", self: false },
        { name: "Xin-Sheng Chen", self: false },
        { name: "Shuojin Yang", self: false }
      ],
      links: [
        { label: "OpenReview", url: "https://openreview.net/forum?id=FX6Hfxok1S" },
        { label: "arXiv", url: "https://arxiv.org/abs/2609.27603" },
        { label: "PDF", url: "https://arxiv.org/pdf/2609.27603" },
        { label: "Code", url: "https://github.com/peilin717/FakeContext-Bench" }
      ],
      abstract: {
        en: "Existing In-Context Learning (ICL) post-training methods excel at extracting patterns from demonstrations while often neglecting context authority—the ability to determine whether contextual information should govern the final answer. We introduce FakeContextBench across seven domains and show that prevalent ICL fine-tuning can reduce reality accuracy by up to 14.95 percentage points. We propose Jurisdiction In-Context Learning (J-ICL), incorporating context validation into the training objective: across four backbones, J-ICL improves ICLEval by +5.84 points and reality accuracy by +9.20 points over base models, and raises Reality Rate by +18.09 points over MetaICL and Symbol Tuning.",
        zh: "现有上下文学习（ICL）后训练方法擅长从示例中抽取模式，却常忽视“语境权威性”（判断上下文是否应当主导最终回答）。本文提出覆盖七个领域的伪科学语境基准 FakeContextBench，发现常见 ICL 微调反而会令真实性准确率下降最高 14.95 个百分点；为此提出带上下文校验目标的后训练框架 Jurisdiction In-Context Learning（J-ICL），在四个基座模型上同时提升了 ICLEval（+5.84）与真实性准确率（+9.20），较 MetaICL 和 Symbol Tuning 将 Reality Rate 平均提升 18.09 个百分点。"
      },
      bibtex: `@inproceedings{li2027whencontextmisleads,
  title     = {When Context Misleads: In-context Learning with Jurisdiction in Large Language Models},
  author    = {Li, Pei-Lin and Liu, Qingle and Feng, Junyang and Li, Siyu and Fan, Sunqi and Chen, Xin-Sheng and Yang, Shuojin},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`
    },
    {
      id: "pub-iclworld-2026",
      category: "preprint",
      venueShort: "arXiv 2026",
      thumbnail: "assets/papers/iclworld.png",
      venueFull: {
        en: "arXiv preprint arXiv:2611.32649, Nov 2026",
        zh: "arXiv 预印本 arXiv:2611.32649，2026 年 11 月"
      },
      tag: { en: "Agents · Robotics", zh: "智能体 · 机器人" },
      title: {
        en: "ICLWorld: Benchmarking In-Context Learning of Agents from Digital to Physical Worlds",
        zh: "ICLWorld: Benchmarking In-Context Learning of Agents from Digital to Physical Worlds"
      },
      authors: [
        { name: "Qingle Liu", self: false },
        { name: "Jieming Li", self: false },
        { name: "Pei-Lin Li", self: true },
        { name: "Shenghan Zheng", self: false },
        { name: "Ruize Yang", self: false },
        { name: "Sunqi Fan", self: false },
        { name: "Deyao Hong", self: false },
        { name: "Huan-ang Gao", self: false },
        { name: "Meng-Hao Guo", self: false },
        { name: "Shuojin Yang", self: false }
      ],
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2611.32649" },
        { label: "PDF", url: "https://arxiv.org/pdf/2611.32649" }
      ],
      abstract: {
        en: "In-context learning (ICL) lets agents acquire new rules from context and adapt to user-specific requirements at inference time. We present ICLWorld, an online benchmark that evaluates the ICL of agents from digital to physical worlds, covering computer use and robot use, together with UIverse, a unified harness that turns every environment into a user interface. We build 30 environments, record 630 demonstration videos (10+ hours), and design 160 tasks with customized, often counter-intuitive rules across text and video modalities to test generalization from demonstration replay to new instances and unseen environments.",
        zh: "上下文学习（ICL）使智能体能够在推理阶段根据上下文掌握新规则并适应定制化需求。本文提出面向数字世界（计算机操作）到物理世界（机器人操作）的在线基准 ICLWorld 以及统一环境接口框架 UIverse，构建了 30 个环境、630 段演示视频（10+ 小时）与 160 项反直觉自定义规则任务，系统评测前沿智能体在文本与视频模态下从演示复现到新实例与未知环境的泛化能力。"
      },
      bibtex: `@article{liu2026iclworld,
  title   = {ICLWorld: Benchmarking In-Context Learning of Agents from Digital to Physical Worlds},
  author  = {Liu, Qingle and Li, Jieming and Li, Pei-Lin and Zheng, Shenghan and Yang, Ruize and Fan, Sunqi and Hong, Deyao and Gao, Huan-ang and Guo, Meng-Hao and Yang, Shuojin},
  journal = {arXiv:2611.32649},
  year    = {2026}
}`
    },
    {
      id: "pub-presentbench-2026",
      category: "conference",
      badgeTheme: "sky",
      venueShort: "CVM 2027",
      thumbnail: "assets/papers/presentbench.png",
      venueFull: {
        en: "Computational Visual Media (CVM), 2027",
        zh: "CVM 2027 (Computational Visual Media)"
      },
      tag: { en: "Benchmark · Generation", zh: "评测基准 · 内容生成" },
      title: {
        en: "PresentBench: A Fine-Grained Rubric-Based Benchmark for Slide Generation",
        zh: "PresentBench: A Fine-Grained Rubric-Based Benchmark for Slide Generation"
      },
      authors: [
        { name: "Xin-Sheng Chen", self: false },
        { name: "Jiayu Zhu", self: false },
        { name: "Pei-Lin Li", self: true },
        { name: "Hanzheng Wang", self: false },
        { name: "Shuojin Yang", self: false },
        { name: "Meng-Hao Guo", self: false }
      ],
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2603.07244" },
        { label: "PDF", url: "https://arxiv.org/pdf/2603.07244" }
      ],
      abstract: {
        en: "Existing evaluations of automated slide generation are often coarse-grained and rely on holistic judgments. We propose PresentBench, a fine-grained, rubric-based benchmark for evaluating real-world slide generation containing 238 evaluation instances supplemented with background materials. Each instance is paired with an average of 54.1 manually designed binary checklist items, enabling verifiable, instance-specific evaluation with significantly stronger alignment to human preferences.",
        zh: "现有自动幻灯片生成评测往往粒度粗糙、依赖笼统打分。本文提出基于细粒度评分标准的真实场景评测基准 PresentBench，包含 238 个附带背景资料的评测实例，平均为每个实例人工设计 54.1 条二元核查清单条目，实现可验证、实例级的精准评估，并与人类偏好展现出显著更高的一致性。"
      },
      bibtex: `@inproceedings{chen2027presentbench,
  title     = {PresentBench: A Fine-Grained Rubric-Based Benchmark for Slide Generation},
  author    = {Chen, Xin-Sheng and Zhu, Jiayu and Li, Pei-Lin and Wang, Hanzheng and Yang, Shuojin and Guo, Meng-Hao},
  booktitle = {Computational Visual Media (CVM)},
  year      = {2027}
}`
    },
    {
      id: "pub-rbenchv-neurips",
      category: "conference",
      venueShort: "NeurIPS 2025",
      thumbnail: "assets/papers/rbenchv.png",
      venueFull: {
        en: "Advances in Neural Information Processing Systems 38 (NeurIPS 2025, Datasets and Benchmarks Track)",
        zh: "NeurIPS 2025 (Advances in Neural Information Processing Systems 38, Datasets & Benchmarks Track)"
      },
      tag: { en: "Multimodal Reasoning", zh: "多模态视觉推理" },
      title: {
        en: "RBench-V: A Primary Assessment for Visual Reasoning Models with Multimodal Outputs",
        zh: "RBench-V: A Primary Assessment for Visual Reasoning Models with Multimodal Outputs"
      },
      authors: [
        { name: "Meng-Hao Guo", self: false },
        { name: "Xuanyu Chu", self: false },
        { name: "Qianrui Yang", self: false },
        { name: "Zhe-Han Mo", self: false },
        { name: "Yiqing Shen", self: false },
        { name: "Pei-Lin Li", self: true },
        { name: "Xinjie Lin", self: false },
        { name: "Jinnian Zhang", self: false },
        { name: "Xin-Sheng Chen", self: false },
        { name: "Yi Zhang", self: false },
        { name: "Kiyohiro Nakayama", self: false },
        { name: "Zhengyang Geng", self: false },
        { name: "Houwen Peng", self: false },
        { name: "Han Hu", self: false },
        { name: "Shi-Min Hu", self: false }
      ],
      links: [
        { label: "Proceedings", url: "https://proceedings.neurips.cc/paper_files/paper/2025/hash/f0430903a14db90e5ce96f101902d6d7-Abstract-Datasets_and_Benchmarks_Track.html" },
        { label: "PDF", url: "https://proceedings.neurips.cc/paper_files/paper/2025/file/f0430903a14db90e5ce96f101902d6d7-Paper-Datasets_and_Benchmarks_Track.pdf" },
        { label: "Project", url: "https://evalmodels.github.io/rbenchv" }
      ],
      abstract: {
        en: "Existing multimodal benchmarks focus largely on multimodal inputs with text-only reasoning while overlooking reasoning through multimodal outputs (multimodal chain of thought, M-CoT). We present RBench-V, comprising 803 hand-picked questions across math, physics, counting, and games that require image manipulation such as drawing auxiliary lines or generating intermediate images. Even top models such as o3 achieve only 25.8% accuracy compared to 82.3% human performance, revealing major headroom in vision-indispensable reasoning.",
        zh: "现有多模态基准多关注“多模态输入 + 纯文本推理”，忽视了依托多模态输出进行视觉思考（M-CoT）的能力。本文提出包含 803 道精选数学、物理、计数与博弈题目的评测基准 RBench-V，要求模型借助画辅助线、生成中间图像等视觉操作完成推理。评测显示即便是最强模型 o3 准确率也仅为 25.8%，远低于人类的 82.3%。"
      },
      bibtex: `@inproceedings{guo2025rbenchv,
  title     = {RBench-V: A Primary Assessment for Visual Reasoning Models with Multimodal Outputs},
  author    = {Guo, Meng-Hao and Chu, Xuanyu and Yang, Qianrui and Mo, Zhe-Han and Shen, Yiqing and Li, Pei-Lin and Lin, Xinjie and Zhang, Jinnian and Chen, Xin-Sheng and Zhang, Yi and Nakayama, Kiyohiro and Geng, Zhengyang and Peng, Houwen and Hu, Han and Hu, Shi-Min},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS) Datasets and Benchmarks Track},
  volume    = {38},
  year      = {2025}
}`
    }
  ],

  education: [
    {
      period: "2024 – 2028",
      logo: "assets/logos/tsinghua.svg",
      logoAlt: "Tsinghua University",
      title: {
        en: "Tsinghua University",
        zh: "清华大学"
      },
      org: {
        en: "B.Eng. in Computer Science &amp; Technology &amp; B.Econ. in Finance (Dual Degree) · Beijing, China",
        zh: "计算机科学与技术（工学学士）与金融学（经济学学士）双学位 · 北京"
      },
      detail: ""
    }
  ],

  experience: [
    {
      period: "Oct. 2026 – Present",
      logo: "assets/logos/air_dream.png",
      logoAlt: "AIR-DREAM Lab",
      title: {
        en: "<a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM Lab</a>, Institute for AI Industry Research (AIR), Tsinghua University",
        zh: "清华大学智能产业研究院（AIR）<a href=\"https://air-dream.netlify.app/\" target=\"_blank\" rel=\"noopener noreferrer\">AIR-DREAM 实验室</a>"
      },
      org: {
        en: "Undergraduate Research Intern · Advisor: <a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">Prof. Xianyuan Zhan</a>",
        zh: "本科生科研实习生 · 指导教师：<a href=\"https://zhanxianyuan.xyz/\" target=\"_blank\" rel=\"noopener noreferrer\">詹仙园</a>教授"
      },
      detail: {
        en: "In-Context Embodied Foundation Models.",
        zh: "研究方向：In-Context 具身基模研究。"
      }
    },
    {
      period: "Feb. 2025 – Present",
      logo: "assets/logos/cg_lab.svg",
      logoAlt: "Graphics & Geometric Computing Group",
      title: {
        en: "<a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">Graphics &amp; Geometric Computing Group</a>, Tsinghua University",
        zh: "清华大学<a href=\"https://cg.cs.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noopener noreferrer\">图形学与几何计算组</a>"
      },
      org: {
        en: "Undergraduate Research Intern · Advisors: <a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Prof. Shi-Min Hu</a>, <a href=\"https://menghaoguo.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">Meng-Hao Guo</a>, <a href=\"https://www.cs.tsinghua.edu.cn/info/1258/7050.htm\" target=\"_blank\" rel=\"noopener noreferrer\">Shuojin Yang</a>",
        zh: "本科生科研实习生 · 指导教师：<a href=\"https://cg.cs.tsinghua.edu.cn/shimin.htm\" target=\"_blank\" rel=\"noopener noreferrer\">胡事民</a>教授、<a href=\"https://menghaoguo.github.io/\" target=\"_blank\" rel=\"noopener noreferrer\">国孟昊</a>、<a href=\"https://www.cs.tsinghua.edu.cn/info/1258/7050.htm\" target=\"_blank\" rel=\"noopener noreferrer\">杨烁今</a>"
      },
      detail: {
        en: "Multimodal Large Language Models.",
        zh: "研究方向：多模态大模型。"
      }
    }
  ],

  industry: [
    {
      period: "Oct. 2026 – Present",
      logo: "assets/logos/comindx.png",
      logoAlt: "ComindX",
      title: {
        en: "ComindX",
        zh: "ComindX（无为而智科技）"
      },
      org: {
        en: "Algorithm Research Intern · Beijing, China",
        zh: "算法研究实习生 · 北京"
      },
      detail: {
        en: "Algorithm research on intelligent agents, context-aware systems, and LLM reasoning.",
        zh: "从事大模型智能体、上下文感知系统与推理相关算法研究。"
      }
    },
    {
      period: "Jun. 2026 – Aug. 2026",
      logo: "assets/logos/deloitte.svg",
      logoAlt: "Deloitte Consulting",
      title: {
        en: "Deloitte Consulting (Shanghai) Co., Ltd., Beijing Branch",
        zh: "德勤管理咨询（上海）有限公司北京分公司"
      },
      org: {
        en: "Intern, Technology &amp; Transformation Department · Beijing, China",
        zh: "技术与转型部实习生 · 北京"
      },
      detail: {
        en: "Participated in research on enterprise digital employees and supported the collection, organization, and synthesis of relevant materials for the project team.",
        zh: "参与企业级数字员工课题研究，协助项目团队完成相关资料的搜集、整理与归纳分析。"
      }
    },
    {
      period: "Aug. 2025 – Sep. 2025",
      logo: "assets/logos/icbc.png",
      logoFullBleed: true,
      logoAlt: "ICBC Software Development Center",
      title: {
        en: "Industrial and Commercial Bank of China (ICBC) Software Development Center",
        zh: "中国工商银行软件开发中心"
      },
      org: {
        en: "Software Development Intern (Beijing R&amp;D Department) · Beijing, China",
        zh: "软件开发实习生（北京研发部）· 北京"
      },
      detail: {
        en: "Assisted the team in developing conversational agents for mobile banking applications; deployed critical functions including intent recognition models to enhance user interaction experience.",
        zh: "协助团队开发手机银行对话式智能体应用，部署意图识别模型等核心功能以提升用户交互体验。"
      }
    }
  ],

  service: [
    {
      period: "2025 – Present",
      logo: "assets/logos/rdfz.svg",
      logoAlt: "RDFZ",
      role: {
        en: "Vice President, RDFZ Tsinghua Alumni Association",
        zh: "人大附中清华校友会副会长"
      },
      note: {
        en: "",
        zh: ""
      }
    },
    {
      period: "2025 – 2027",
      logo: "assets/logos/tsinghua.svg",
      logoAlt: "Tsinghua University",
      role: {
        en: "Volunteer, Beijing Admissions Team, Tsinghua University",
        zh: "清华大学北京招生组志愿者"
      },
      note: {
        en: "",
        zh: ""
      }
    },
    {
      period: "2024 – 2025",
      logo: "assets/logos/rdfz_thu.jpg",
      logoAlt: "RDFZ-THU Outreach Team",
      role: {
        en: "Activity Group Leader, RDFZ \"Back to Alma Mater\" Outreach Team",
        zh: "人大附中情系母校支队活动组组长"
      },
      note: {
        en: "Bronze Award, Tsinghua \"Back to Alma Mater\" Program",
        zh: "情系母校活动铜奖"
      }
    }
  ],

  hobby: {
    intro: {
      en: "Beyond AI research and finance, I am deeply fond of literature and creative writing. Below are three of my Chinese short stories made public for reading:",
      zh: "在科研与学习之外，我热爱文学阅读与小说创作。这里公开三篇我近期创作的短篇小说，欢迎点开阅读："
    },
    works: [
      {
        id: "turtle",
        url: "reading.html?story=turtle",
        year: "2026",
        genre: { en: "Short Fiction · CN", zh: "短篇小说 · 约 1.2 万字" },
        title: {
          en: "The Secret Life of a Turtle",
          zh: "《乌龟的隐秘生活》"
        },
        titleSub: {
          en: "《乌龟的隐秘生活》",
          zh: ""
        },
        blurb: {
          en: "A five-voice relay narrative orbiting an ordinary pond turtle—deadpan comedy over a quiet meditation on misunderstanding and communication.",
          zh: "一场围绕人工湖堤岸一只乌龟展开的五人接力叙事——冷面喜剧的壳下，藏着关于误解、执念与沟通边界的静默凝视。"
        },
        cta: { en: "Read Full Story", zh: "阅读全文" }
      },
      {
        id: "aquarium",
        url: "reading.html?story=aquarium",
        year: "2026",
        genre: { en: "Short Fiction · CN", zh: "短篇小说 · 约 4,100 字" },
        title: {
          en: "Flying Over the Aquarium",
          zh: "《飞越海洋馆》"
        },
        titleSub: {
          en: "《飞越海洋馆》",
          zh: ""
        },
        blurb: {
          en: "\"A tortoise that stays above water too long will suffocate.\" A cool, surreal fable set inside an aquarium where tortoises live beneath the glass.",
          zh: "“陆龟露出水面太久，就会窒息而亡。”一则发生在海洋馆玻璃水缸里的冷峻寓言，讲述被驯化在水底的陆龟与破顶而飞的瞬间。"
        },
        cta: { en: "Read Full Story", zh: "阅读全文" }
      },
      {
        id: "traceless",
        url: "reading.html?story=traceless",
        year: "2026",
        genre: { en: "Short Fiction · CN", zh: "短篇小说 · 约 1,350 字" },
        title: {
          en: "Without a Trace",
          zh: "《了无痕》"
        },
        titleSub: {
          en: "《了无痕》",
          zh: ""
        },
        blurb: {
          en: "A dreamlike vignette moving from a sunlit school corridor to an ocean-sized glass tank and an alligator snapping turtle as wide as the earth.",
          zh: "一则凝练的梦境超现实短章：从阳光流淌的校园走廊出发，跌入容纳大洋与“与地球等径的鳄龟”的玻璃容器，直至醒来回眸。"
        },
        cta: { en: "Read Full Story", zh: "阅读全文" }
      }
    ],
    extras: [
      {
        id: "natural-history",
        subtitle: {
          en: "Natural History & Exotic Pets",
          zh: "博物观察与异宠饲养"
        },
        text: {
          en: "I have a long-standing passion for natural history, wildlife observation, and caring for reptiles, amphibians, and arthropods. Over the years, I have gained hands-on husbandry experience raising razor-backed musk turtles, spotted pond turtles, two-spotted assassin bugs, Chinese fire-bellied newts, and leopard geckos—observing living creatures across different habitats has also quietly shaped the imagery in my writing.",
          zh: "我长期热爱博物观察与自然生态，对龟鳖、两栖爬行动物及节肢动物尤为着迷。在日常饲养中，我积累了剃刀龟、斑点池龟、双斑猎蝽、东方蝾螈与豹纹守宫的饲养经验——观察不同生境与习性的活生命，也悄然成了我文学创作里的灵感底色。"
        },
        tags: {
          en: [
            "Razor-backed Musk Turtle",
            "Spotted Pond Turtle",
            "Two-spotted Assassin Bug",
            "Chinese Fire-bellied Newt",
            "Leopard Gecko"
          ],
          zh: [
            "剃刀龟",
            "斑点池龟",
            "双斑猎蝽",
            "东方蝾螈",
            "豹纹守宫"
          ]
        },
        image: "assets/hobby/razorback_turtle.jpg",
        imageFit: "cover",
        imageCaption: {
          en: "Razor-backed Musk Turtle (Sternotherus carinatus)",
          zh: "剃刀龟（刀背麝香龟）"
        }
      }
    ]
  }
};
