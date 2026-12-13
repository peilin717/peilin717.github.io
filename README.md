# Peilin Li (李沛霖) — Academic Homepage

纯静态零依赖、中英双语、支持浅色/深色主题切换的现代极简学术个人主页（清华紫 × 学术深蓝配色），可直接部署至 **GitHub Pages**。

## 文件结构

```text
academic-homepage/
├── index.html                  # 主页面骨架
├── styles.css                  # 浅色/深色双主题与响应式样式
├── data.js                     # ★ 唯一需要日常编辑的内容配置文件（中英双语）
├── app.js                      # 语言切换、主题切换、论文筛选、摘要/BibTeX 交互
├── assets/
│   └── avatar-placeholder.svg  # 默认头像占位（可替换为 avatar.jpg，并放入 CV.pdf）
└── README.md                   # 本说明文档
```

## 快速自定义（3 步）

1. **替换头像与简历**：
   - 将你的证件照/生活照放进 `assets/avatar.jpg`，并在 `data.js` 中把 `profile.avatar` 改为 `"assets/avatar.jpg"`。
   - 将英文简历 PDF 放进 `assets/CV_Peilin_Li.pdf`，并把 `profile.cvUrl` 改为 `"assets/CV_Peilin_Li.pdf"`。
2. **填写个人学术信息**：
   - 打开 `data.js`，按中文注释替换邮箱、Google Scholar/GitHub 链接、个人简介、研究兴趣、News、Publications（自带 Abstract 展开和一键复制 BibTeX）、Projects、Education/Experience 与 Honors。
   - 默认语言可在 `meta.defaultLang` 中设为 `"en"` 或 `"zh"`。
3. **本地预览**：
   - 直接双击打开 `index.html` 即可在浏览器查看效果，无需安装任何 Node/Python 环境。

## 部署到 GitHub Pages（免费绑定 `https://<用户名>.github.io`）

1. 在 GitHub 新建公开仓库，命名为 **`<你的GitHub用户名>.github.io`**。
2. 将本目录内全部文件推送至仓库的 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "Initial academic homepage"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
   git push -u origin main
   ```
3. 打开仓库 **Settings → Pages**，确认 Source 为 `Deploy from a branch`、`main` 分支 `/ (root)`，等待约 1 分钟即可访问 `https://<你的用户名>.github.io`。
