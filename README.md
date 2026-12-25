# OKXX — Beyond the Code

[个人主页](https://okxx.github.io/) · [GitHub](https://github.com/okxx)

![OKXX 粒子雕塑](public/cover.jpg)

Vite 与 TypeScript 构建的双语静态站。字标、粒子雕塑、互动实验和程序化音效都在此仓库中实现。无需后端、账户或访问令牌。

## 本地运行

使用 Node.js 24 和 npm。在仓库根目录执行以下命令。

```sh
npm ci
npm run dev
```

- `npm test` 运行 GitHub 缓存、降级、光尘资源和实验绘制测试。
- `npm run build` 先检查类型，再将站点写入 `dist/`。用 `npm run preview` 预览生产版本。
- `npm run render` 重新计算三张粒子底图、星尘和 Open Graph 封面。资源已经提交，日常构建无需重复渲染。修改曲线时同步更新 `src/scene/curve.ts` 与 `src/scene/flow.vert`。

## 体验

- 首次进入时选择 Skip intro、按 Esc 或 Tab 均可提前结束开场。右下角箭头切换形态。使用系统的减少动态效果选项可关闭实时粒子与滚动动画。
- 顶栏切换中英文，链接也可使用 `?lang=zh` 或 `?lang=en`。声音默认关闭，选择 Sound On 后由 Web Audio 生成滤波噪声和短促反馈。记住开启状态后，再次访问仍需首次用户交互才能开始播放。
- 作品展收录本站及两个可直接体验的站内实验。通过 `#phase` 调相位，通过 `#field` 改变最近邻投票数或重排样本。
- 按反引号键或选择页脚 Terminal 唤出终端。支持 `help`、`whoami`、`projects`、`skills`、`github`、`theme` 和 `clear`。上下键选择历史命令，Esc 关闭。输入只经过本地命令分派，历史记录不持久化。

## 维护

| 文件                                               | 用途                                                                                       |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/config.ts`、`src/content.ts`                  | 个人信息、链接、双语文案、作品、技术关联、兴趣和 GitHub 降级快照                           |
| `src/brand.ts`、`src/ui.ts`、`src/style.css`       | 字标、图标和设计变量                                                                       |
| `src/scene/`                                       | 相机、Three.js、GLSL、形态切换及静态降级                                                   |
| `src/exhibits.ts`、`src/lab/`                      | 画廊与独立绘图实验。添加实验时按同一顺序在 works 和 studies 注册，并设置对应锚点和源码路径 |
| `src/activity.ts`、`src/repositories.ts`           | 接近视口时查询 GitHub，最先显示内置快照                                                    |
| `src/motion.ts`、`src/sound.ts`、`src/terminal.ts` | GSAP、ScrollTrigger、Lenis、声音和终端                                                     |
| `scripts/`                                         | 在 Node 中生成视觉资源                                                                     |

GitHub 动态使用公开 REST API，列出最近推送的五个仓库并注明 Fork，统计本次响应中的仓库和星标数（最多 100 个仓库）。本地缓存 30 分钟，网络超时 5.5 秒，失败时保留缓存或随站快照。快照于 2026-12-25 从 OKXX 的公开仓库列表整理。语言、声音和开场偏好保存在浏览器本地。Manrope 和 IBM Plex Mono 来自 Fontsource，随构建自托管。

## 部署与协作

GitHub Pages 的发布源为 GitHub Actions，站点部署在域名根路径。工作流见 [pages.yml](.github/workflows/pages.yml)。提交到 master 的 PR 执行安装、测试与生产构建。master 收到站点代码变更或在 master 上手动运行工作流后，上传并发布 dist。单独更新看板或 Markdown 文件跳过自动发布。

遵循 [AGENTS.md](AGENTS.md) 和 [功能看板](backlog/README.md) 约定，在任务工作区提交改动并通过 PR 交付，合并由维护者完成。
