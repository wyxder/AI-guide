
# 🤖 旅行家Pro · 多模态AI数字人导游与智慧运营平台
![Next.js](https://img.shields.io/badge/Next.js_16.2-black?style=flat-square&logo=next.js) ![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript) ![TailwindCSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat-square&logo=tailwindcss) ![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-4169E1?style=flat-square&logo=postgresql) ![Drizzle](https://img.shields.io/badge/Drizzle_ORM_0.45-C5F74F?style=flat-square) ![DeepSeek](https://img.shields.io/badge/DeepSeek_V4--Pro-00B4D8?style=flat-square) ![StepFun](https://img.shields.io/badge/StepFun_3.7--Flash-FF4500?style=flat-square) ![Vercel](https://img.shields.io/badge/Vercel-Deploy-000000?style=flat-square&logo=vercel) ![Bun](https://img.shields.io/badge/Bun_1.3-FBF0DF?style=flat-square&logo=bun) ![MCP](https://img.shields.io/badge/MCP_Protocol-7C3AED?style=flat-square) ![Live2D](https://img.shields.io/badge/Live2D-Cubism-FF6B9D?style=flat-square) ![Xmov](https://img.shields.io/badge/魔珐星云_3D-0E7490?style=flat-square) ![Framer Motion](https://img.shields.io/badge/Framer_Motion_12-BB4BFF?style=flat-square&logo=framer)

---

## 📋 项目简介
<img width="1919" height="1047" alt="image" src="https://github.com/user-attachments/assets/13193960-4d11-498e-bae7-d57051ea463a" />
<img width="1784" height="1021" alt="image" src="https://github.com/user-attachments/assets/6f71b070-208a-4fd5-94bb-b41cc062d927" />
<img width="1777" height="1013" alt="image" src="https://github.com/user-attachments/assets/42f5f3b7-774c-4dff-aaa4-4a864af76e2c" />
旅行家Pro 是一款面向智慧景区的全栈式AI伴游与数字化运营平台。项目基于 Next.js 16 + React 19 前沿技术栈构建，深度集成多模态大语言模型、流式语音合成(TTS/STT)、向量知识库检索(RAG)与 Live2D 数字人渲染技术，为游客提供沉浸式、个性化、全天候的智能导览服务，同时为景区运营方提供数据驱动的智慧管理决策平台。

### 🎯 三大产品矩阵
哔哩哔哩视频介绍：https://www.bilibili.com/video/BV1PMge6wE4G/
| 终端 | 核心定位 | 关键能力 |
| :--- | :--- | :--- |
| **🙋 游客伴游端 (C端)** | 7×24小时AI数字人导览 | 流式对话、VR即拍即识、智能路线规划、FM语音广播、足迹勋章、无障碍三模式适配 |
| **📊 运营管理后台 (B端)** | 景区智慧运营中枢 | 实时数据大屏、知识库管理、景点CRUD、数字人装扮、情感分析、热词统计 |
| **🔌 开放Agent接口** | MCP协议标准化接入 | 7个标准RPC工具，支持外部AI智能体挂载调用景区核心服务 |

### ✨ 核心技术亮点

- 🎯 **Hybrid RAG 混合检索**：0.7语义 + 0.3关键词重排算法，准确率&gt;95%，有效抑制大模型幻觉
- 🎭 **情感驱动数字人**：LLM输出情感标签驱动 Live2D/SVG 表情状态机，实现有温度的交互体验
- 🧑‍🎤 **双引擎数字人**：Live2D 2D 形象 + 魔珐星云 3D 具身智能体（默认「诗仙·李白」），支持语音通话式交互
- 🎙️ **低延迟语音链路**：本地录音 + 自适应 VAD（0.75s 尾音判定）+ TeleSpeechASR，说完即出识别结果
- 🗺️ **全国旅行足迹报告**：省级地图点亮 + 五维偏好雷达 + 一键生成分享海报
- ♿ **三模式无障碍**：普通/银发/儿童模式，从UI字号到Prompt人设全链路深度适配
- 🔗 **MCP生态互通**：行业首个景区场景的 MCP 协议实现，7个标准工具打通智能体生态
- ⚡ **端到端 &lt;1.8s**：SSE流式输出 + 三级降级容灾（StepFun→DeepSeek→本地Embedding）
- 🌐 **PWA离线支持**：Service Worker 缓存策略，弱网环境下核心功能可用
- 📱 **鸿蒙端方案**：ArkTS/ArkUI 一多部署 + 元服务卡片 + 分布式跨端接力，详见 [鸿蒙.md](./鸿蒙.md)

---

## 🛠️ 技术栈

### 💻 前端技术栈

| 技术 | 版本 | 说明 |
| :--- | :--- | :--- |
| **Next.js** | `16.2.4` (App Router) | 全栈React框架，SSR/SSG/ISR全模式支持，Turbopack极速编译 |
| **React** | `19.2.4` | 核心视图库，并发模式、Server Components、Actions全特性支持 |
| **TypeScript** | `5.x` | 类型安全层，严格编译时校验，Drizzle全链路类型推导 |
| **Tailwind CSS** | `v4` | 原子化CSS框架，零配置CSS变量，v4新引擎极速编译 |
| **Framer Motion** | `12.38.0` | 声明式动效引擎，数字人对话气泡、LIDAR扫描、FM频谱动画 |
| **Shadcn UI** | `4.3.1` | 无样式高品质组件库，WAI-ARIA无障碍标准 |
| **Base UI** | `1.4.0` | 底层无样式组件原语，高度可定制化 |
| **Lucide React** | `1.8.0` | 统一SVG图标系统，2000+精美图标 |
| **Live2D Cubism** | `Core 5.x` | 2D数字人实时渲染引擎，10+免费角色模型 |
| **魔珐星云 SDK** | `2.4.1` | 3D具身智能体渲染与语音驱动（诗仙·李白 / 小美），支持语音通话面板 |
| **next-themes** | `0.4.6` | 主题切换系统，明暗模式支持 |
| **Sonner** | `2.0.7` | 轻量Toast消息通知组件 |

### ⚙️ 后端与数据库技术栈

| 技术 | 版本 | 说明 |
| :--- | :--- | :--- |
| **Drizzle ORM** | `0.45.2` | 轻量SQL-like ORM，TypeScript全类型安全，极致性能 |
| **PostgreSQL** | `16` | 核心关系型数据库，JSONB支持向量存储，全文检索能力 |
| **Postgres.js** | `3.4.9` | 高性能原生PostgreSQL驱动，零依赖 |
| **Drizzle Kit** | `0.31.10` | 数据库迁移管理工具，自动SQL生成，Studio可视化面板 |
| **@turf/turf** | `7.3.5` | 地理空间计算库，球面距离测算、路线规划、地理围栏 |
| **Zod** | `4.3.6` | TypeScript优先的Schema验证库，运行时类型守卫 |
| **Mammoth** | `1.12.0` | Word文档(.docx)解析器，知识库文档提取 |
| **PDF.js** | `6.0.227` | PDF文档渲染与文本提取 |
| **qrcode** | `1.5.4` | QR二维码生成，景点分享与门票核销 |

### 🤖 AI 服务技术栈

| 服务/模型 | 提供商 | 核心职责 | 应用场景 |
| :--- | :--- | :--- | :--- |
| **DeepSeek-V4-Pro** | 深度求索 | 主对话大模型，128K上下文 | C端智能导览问答、情感标注、路线生成 |
| **Step-3.7-Flash** | 阶跃星辰 | 多模态视觉大模型 | VR拍照即拍即识、文物图像分析 |
| **DeepSeek-V3.1** | Eazo SDK内置 | 备用对话与多模态模型 | 异常热切换降级容灾 |
| **Eazo TTS** | Eazo AI平台 | 流式文本转语音 | 数字人语音播报、FM广播 |
| **Eazo STT** | Eazo AI平台 | 语音转文字 | 语音输入交互、免手持操作 |
| **SophNet CosyVoice-v2** | SophNet | 服务端语音合成（可配置音色） | AI 导游播报主通道 |
| **TeleSpeechASR** | SiliconFlow | 语音识别（16k 单声道 WAV） | 语音输入、语音通话 |
| **Text-Embedding-3** | Eazo API | 文本向量化 | RAG知识库语义检索 |
| **魔珐星云 Agent** | 魔珐科技 | 3D具身智能体驱动（E2E control） | 诗仙/小美形象渲染、SSML 播报、音色切换 |
| **Eazo SDK** | `0.19.0` | 一体化AI能力SDK | 授权、对话、语音、多模态统一接口 |
| **MCP SDK** | `1.29.0` | Model Context Protocol | 开放Agent工具接口标准 |

### ☁️ 部署与运维

| 技术 | 说明 |
| :--- | :--- |
| **Vercel** | Serverless部署平台，Edge Functions、Cron定时任务 |
| **Bun** | `1.3.9` 极速JavaScript运行时，包管理、测试、脚本一体化 |
| **Service Worker** | PWA离线缓存，弱网环境核心功能可用 |
| **Vercel Cron** | 每日定时数据归档与情感分析任务 |

### 📱 鸿蒙端技术方案（HarmonyOS NEXT）

面向鸿蒙生态的端侧技术适配方案，完整说明见 [鸿蒙.md](./doc/鸿蒙.md)。

| 分类 | 核心技术 | 对应能力 |
| :--- | :--- | :--- |
| **应用框架与UI** | ArkTS + ArkUI 声明式开发、一多部署 | 普通/银发/童趣三模式自适应界面、全链路无障碍 |
| **AI多模态交互** | Core Vision Kit + Core Speech Kit | VR即拍即识、语音提问、数字人语音播报 |
| **分布式协同** | 分布式软总线、跨端迁移、分布式数据对象 | 手机—平板—车机导览接力、断点续游 |
| **元服务与卡片** | 元服务（原子化服务）+ 万能卡片 | 免安装景区入口、客流与推荐景点桌面卡片 |
| **位置与地图** | Location Kit + Map Kit | 智能路线规划、地理围栏与偏航提醒 |

> 说明：仓库已包含独立的 [harmony/](./harmony/README.md) 鸿蒙适配工程（WebView 壳方案，详见 [鸿蒙1.md](./doc/鸿蒙1.md)），与 Web 项目完全隔离；上表为鸿蒙端技术方案与后续原生适配方向。

---

## 📁 目录结构

```
AI-guide/
├── harmony/                            # 鸿蒙端适配工程（HarmonyOS NEXT，与 Web 项目隔离）
│   ├── app/                            # DevEco Studio 工程（API 12+）
│   │   ├── AppScope/app.json5          # 应用级配置（包名、版本、图标）
│   │   ├── build-profile.json5         # 构建、签名与产品配置
│   │   ├── hvigorfile.ts               # 工程级构建脚本
│   │   └── entry/                      # 主 HAP 模块
│   │       ├── hvigorfile.ts           # 模块级构建脚本
│   │       ├── oh-package.json5        # 模块依赖声明
│   │       └── src/main/
│   │           ├── module.json5        # 模块与权限声明
│   │           ├── ets/
│   │           │   ├── entryability/EntryAbility.ets   # 应用入口 Ability
│   │           │   ├── config/ApiConfig.ets            # H5 地址与接口配置
│   │           │   └── pages/Index.ets                 # 鸿蒙首页（WebView 容器）
│   │           └── resources/base/     # 颜色/字符串/页面路由资源
│   ├── web-bridge/bridge.js            # H5 ↔ ArkTS 双向通信桥
│   ├── sync-resources.ps1              # public/ 静态资源同步到鸿蒙 rawfile
│   └── README.md                       # 鸿蒙工程说明与隔离声明
│
├── src/
│   ├── app/                            # Next.js App Router 路由层
│   │   ├── page.tsx                    # 欢迎落地页（高保真沉浸式动画）
│   │   ├── layout.tsx                  # 根布局（Provider、字体、SW注册）
│   │   ├── globals.css                 # 全局样式与主题变量
│   │   ├── opengraph-image.tsx         # 社交分享图（OG）
│   │   ├── twitter-image.tsx           # 社交分享图（Twitter）
│   │   ├── home/                       # 🏠 游客端首页 (HomeScreen)
│   │   ├── spots/                      # 📍 景点列表
│   │   │   └── [id]/                   # 景点详情页
│   │   ├── qa/                         # 🤖 AI数字人问答交互中心
│   │   ├── routes/                     # 🗺️ 游览行程规划
│   │   │   └── [id]/                   # 路线详情页
│   │   ├── profile/                    # 👤 个人资料与足迹中心
│   │   │   └── history/                # 浏览历史页面
│   │   ├── search/                     # 🔍 景区全局模糊检索
│   │   ├── vr-recognize/               # 📷 VR即拍即识导览模块
│   │   ├── fm/                         # 🎵 景区FM语音广播
│   │   ├── welcome/                    # 🎉 交互式欢迎引导
│   │   ├── login/                      # 🔐 安全登录入口
│   │   ├── ai-settings/                # ⚙️ AI个性化模式设置
│   │   ├── admin/                      # 🖥️ B端管理后台
│   │   │   ├── page.tsx                # 数据大屏看板
│   │   │   ├── analytics/              # 运营数据趋势详情
│   │   │   ├── knowledge/              # 知识库管理（RAG上传解析）
│   │   │   ├── spots/                  # 景点信息管理(CRUD)
│   │   │   ├── avatar/                 # 数字人装扮配置
│   │   │   └── login/                  # 管理员登录
│   │   │
│   │   └── api/                        # Next.js 后端 API 路由
│   │       ├── qa/                     # chat(SSE)、tts、stt、sessions、feedback、avatars、avatar-active
│   │       ├── spots/                  # 列表、详情、评分、recognize（图像识别）
│   │       ├── routes/                 # 列表、详情、generate（AI路线生成）
│   │       ├── search/                 # 全局模糊检索服务
│   │       ├── fm/audio/               # 景区FM音频流
│   │       ├── siliconflow/            # 语音 ASR / TTS 代理
│   │       ├── user/                   # profile、preferences、favorites、visits、greeting
│   │       ├── admin/                  # analytics各维度、knowledge、spots、avatar、qrcode
│   │       ├── upload/                 # 文件上传服务
│   │       ├── notifications/          # test、cron/daily-digest（Vercel Cron）
│   │       └── mcp/                    # MCP协议端点（GET/POST/DELETE）
│   │
│   ├── components/                     # 公共 UI 组件
│   │   ├── layout/                     # LayoutShell 响应式布局、Navigation、TopBar
│   │   ├── screens/                    # 核心业务大组件（16个主场景）
│   │   ├── ui/                         # 基础UI原子组件
│   │   │   ├── DigitalAvatar.tsx       # SVG数字人（5种情绪状态）+ 多引擎形象调度
│   │   │   ├── Live2DViewer.tsx        # Live2D模型渲染器
│   │   │   ├── CameraRecognize.tsx     # VR拍照识别组件（前后摄像头切换）
│   │   │   ├── StoryModePlayer.tsx     # 故事模式播放器
│   │   │   ├── VoiceCallDock.tsx       # 语音通话停靠面板（波形/视频小窗）
│   │   │   ├── FmExperience.tsx        # 伴游FM播放器核心（退出自动暂停）
│   │   │   ├── FmPlayerModal.tsx       # 首页FM弹层（与 /fm 同源内容）
│   │   │   ├── TravelReportVisuals.tsx # 全国足迹地图 + 五维偏好雷达图（纯SVG）
│   │   │   ├── PosterGenerator.tsx     # 海报生成器（三主题/保存/分享）
│   │   │   ├── QRCodePanel.tsx         # 景点二维码面板
│   │   │   ├── AvatarSelectorModal.tsx # 数字人形象切换
│   │   │   └── ...                     # 其他基础组件
│   │   ├── xingyun/                    # 魔珐星云3D数字人
│   │   │   └── XingyunAvatar.tsx       # 星云渲染容器（加载/重试/memo隔离）
│   │   ├── notifications/              # 消息通知系统
│   │   └── user-profile/               # 用户资料卡片与同步
│   │
│   ├── lib/                            # 公共服务库
│   │   ├── api/                        # API工具
│   │   │   ├── request.ts              # 统一请求封装
│   │   │   ├── embedding.ts            # 向量嵌入 + 余弦相似度计算
│   │   │   ├── rate-limit.ts           # IP速率限制器
│   │   │   ├── stepfun.ts              # StepFun调用封装
│   │   │   ├── xfyun-tts.ts            # 讯飞语音合成
│   │   │   └── user-profile.ts         # 用户资料API
│   │   ├── ai/                         # SiliconFlow 语音能力封装
│   │   ├── auth/                       # 鉴权与 JWT 解密
│   │   ├── db/                         # 数据库层
│   │   │   ├── client.ts               # 数据库连接单例
│   │   │   ├── schema/                 # 表结构定义（6个schema文件）
│   │   │   ├── queries/                # 数据查询封装
│   │   │   ├── migrations/             # SQL迁移文件
│   │   │   └── migrate.ts              # 迁移执行器
│   │   ├── deepseek-v4/                # DeepSeek-V4 对话封装
│   │   ├── live2d/                     # Cubism Core/Framework 与渲染管理器
│   │   ├── mcp/                        # MCP服务端实现
│   │   │   ├── server.ts               # MCP服务器构建器
│   │   │   └── tools/                  # 7个MCP工具实现
│   │   ├── stepfun/                    # StepFun 对话
│   │   ├── stepfun-audio/              # ASR / TTS
│   │   ├── stepfun-vision/             # 图像识别
│   │   ├── xingyun/                    # 魔珐星云3D数字人接入
│   │   │   ├── agent.ts                # 单例Agent、SSML播报、语音开始订阅、可自愈告警
│   │   │   └── preset.ts               # 「诗仙·李白」形象预设与判定
│   │   ├── data/                       # 静态预置景点数据
│   │   ├── protocol.ts                 # 协议与类型定义
│   │   └── scenic-image.ts             # 景点图片映射
│   │
│   ├── config/                         # 预留配置目录
│   ├── utils/                          # 基础辅助函数
│   └── instrumentation.ts              # Next.js运行时初始化
│
├── public/                             # 静态资源（约460个文件）
│   ├── sentio/                         # Live2D资源
│   │   ├── core/                       # Cubism Core渲染引擎
│   │   ├── characters/free/            # 10+免费角色模型
│   │   └── backgrounds/                # 动态/静态背景素材
│   ├── images/spots/                   # 景点图片（按景点ID命名）
│   ├── data/china-provinces.json       # 本地省级边界数据（足迹地图，离线可用）
│   ├── image/                          # 通用图片素材
│   ├── background/                     # 城市背景图
│   ├── uploads/                        # 用户上传文件
│   ├── sw.js                           # Service Worker脚本
│   ├── offline.html                    # 离线兜底页
│   ├── manifest.json                   # PWA应用清单
│   └── icon-192.png / icon-512.png     # PWA图标
│
├── scripts/                            # 运维与校验脚本
│   ├── cleanup-demo.ts                 # Demo数据清理
│   ├── sdk-watch.ts                    # SDK本地开发热同步
│   ├── search-knowledge.ts             # 知识库搜索测试
│   ├── verify-delivery.mjs             # 交付材料完整性自检（码道生成）
│   └── verify-scenic-images.mjs        # 景点图片完整性校验
│
├── doc/                                # 项目文档
│   ├── 交付/                            # 环境复现/功能验收/架构/专业创新
│   ├── prd/                            # 产品需求文档
│   ├── plan/                           # 商业计划书
│   ├── ai/                             # AI方案文档
│   ├── ok/                             # 作品说明、决赛与改进方案
│   ├── ppt/                            # 演示文稿
│   ├── cool/                           # 创意脑暴
│   ├── 鸿蒙.md                          # 鸿蒙（HarmonyOS）核心技术说明
│   └── 鸿蒙1.md                         # Web→HarmonyOS 跨端适配方案
│
├── codearts_proof/                     # 华为云码道使用证明材料
│   ├── README.md                       # 材料索引与评分点映射
│   ├── 01-全流程覆盖度证据表.md           # 14 阶段证据链
│   ├── 02-Prompt设计与AI交互记录.md       # Prompt 方法论与模板
│   ├── 03-代码生成过程记录.md
│   ├── 04-重构过程记录.md
│   ├── 05-排错过程记录.md
│   ├── 06-截图采集清单.md
│   └── screenshots/                    # 截图存放（按清单采集）
│
├── 区域赛评分.md                        # 区域赛五维自评与提升方案
├── run.ps1                             # Windows一键启动脚本
├── drizzle.config.ts                   # Drizzle ORM配置
├── vercel.json                         # Vercel部署配置（含Cron）
├── seed.ts                             # 数据库种子填充
├── next.config.ts                      # Next.js配置
├── components.json                     # Shadcn组件配置
├── postcss.config.mjs                  # PostCSS配置
├── eslint.config.mjs                   # ESLint配置
├── tsconfig.json                       # TypeScript配置
├── .env.example                        # 环境变量模板
└── package.json                        # 项目依赖配置
```

---

## ⚡ 核心功能模块和工作流程

### 1. 🤖 AI数字人导游 · RAG混合检索问答

数字人"小玉"是系统交互中枢。后台运行一套自研的**检索增强生成(RAG)引擎**加**混合重排算法**，有效解决大模型幻觉问题。

```mermaid
graph TD
    A[用户输入提问] --> B{IP速率限制?}
    B -- 是(429) --> C[友好限流提示]
    B -- 否 --> D[软鉴权 + 获取无障碍偏好]
    D --> E[查询知识库 vectorized=true 记录]
    E --> F[1. 余弦相似度 Cosine Similarity]
    E --> G[2. 关键词相关性评分 Keyword Score]
    F & G --> H[3. 混合重排 = 0.7×语义 + 0.3×关键词]
    H --> I[4. 阈值筛选 >0.2 + Top-3 片段]
    I --> J[拼装 System Prompt + 无障碍人设]
    J --> K[调用 DeepSeek-V4-Pro]
    K --> L{流式输出?}
    L -- 是(SSE) --> M[字符流推送 + 异步情感分析 + 写入QA库]
    L -- 否(Block) --> N[完整JSON回复 + 更新每日大屏]
```

**技术细节**：
- **向量维度**：1536维（text-embedding-3-small兼容）
- **降级策略**：Eazo API不可用时，自动切换本地确定性哈希嵌入
- **上下文窗口**：保留最近6轮对话历史，控制token消耗
- **情感标签**：LLM输出`[情感: 愉快/平静/伤感/思考]`前缀，驱动数字人表情

---

### 2. 📷 VR即拍即识 · 多模态视觉识别

游客在景区内拍摄雕塑、碑刻、建筑或古树，AI多模态模型毫秒级识别并输出文物解读。

```mermaid
sequenceDiagram
    autonumber
    游客C端->>UI: 开启摄像头/选择照片
    UI->>UI: LIDAR 3D拓扑扫描动效(4步加载)
    UI->>识别API: POST /api/spots/recognize (FormData)
    识别API->>识别API: 校验 STEP_API_KEY
    alt StepFun密钥可用
        识别API->>StepFun 3.7-Flash: 视觉分析大模型
    else 密钥不存在/失效
        识别API->>Eazo SDK DeepSeek-V3.1: 多模态备用接口
    end
    识别API-->>UI: { subject, story, tip }
    UI->>Eazo TTS: 自动语音朗读
    UI->>UI: 动态波形动画 + 语音精讲
```

**双模型降级策略**：
- **主模型**：Step-3.7-Flash（专业视觉理解）
- **备用模型**：DeepSeek-V3.1（多模态通用能力）
- **容错设计**：JSON解析失败时自动降级为纯文本截取

**拍摄交互**：支持前后摄像头切换（`facingMode` 热切换）；识别弹窗居中、科技蓝青配色 + 彩虹进度条；识别结果自动语音精讲。

---

### 3. 🗺️ 智能路线规划 · 空间距离测算

| 能力 | 技术实现 | 说明 |
| :--- | :--- | :--- |
| **兴趣标签筛选** | category + tags 双层匹配 | 历史/自然/文化/亲子四大维度 |
| **时长智能配比** | 景点duration字段累加 | 90min→2景 / 150min→3景 / 180min+→4景 |
| **路线描述生成** | DeepSeek-V4-Pro + JSON解析 | 诗意命名、东方园林风格简介 |
| **距离测算** | @turf/turf 球面距离公式 | Great Circle Distance 算法 |
| **地理围栏** | 经纬度实时监控 | 偏离路径动态纠偏提示 |
| **卡片就地定位** | 高德地图 `setZoomAndCenter` + InfoWindow | 点击顶部热门景点卡片在当前地图定位，不跳外链/详情页 |

---

### 4. 🎵 景区FM语音广播

FMScreen 与首页 `FmPlayerModal` 共用同一套 `FmExperience` 播放内核，实现播客式文化广播体验：
- 集成 TTS 流式语音合成，点击即出声（音频预取）
- 唱片机 + 节目单双区布局，可视化音频波形频谱动画（Framer Motion）
- **退出即静音**：关闭弹层、按 ESC 或离开 `/fm` 页面时自动 `pauseFm()`，避免后台继续出声
- 播放状态由 `<audio>` 的 `pause` 事件回写 store，重新打开不会出现"显示在播但没声音"

---

### 5. 🖥️ B端景区智慧运营管理后台

| 模块 | 核心功能 | 数据来源 |
| :--- | :--- | :--- |
| **📊 数据大屏** | 实时访客量、问答数、满意度、热门景点TOP、情感分布饼图 | `analytics_daily` + `qa_logs` 实时聚合 |
| **📚 知识库管理** | PDF/Word/文本上传，自动向量化Embedding，分类标签管理 | `knowledge_docs` 表，Embedding异步计算 |
| **📍 景点管理** | 景点增删改查，坐标定位，排序权重，语音导览配置 | `spots` 表，CRUD完整操作 |
| **🎭 数字人配置** | 形象风格（古风/现代/卡通）、音色、语速音调、欢迎语定制 | `avatar_configs` 表，多套配置切换 |
| **📈 数据分析** | 每日QA量趋势、情感分布、搜索热词词云、兴趣标签统计 | `qa_logs` 明细钻取 + Cron每日归档 |
| **🎫 景点二维码** | 景点分享QR码生成，扫码直达详情页 | `qrcode` 库动态生成 |

---

### 6. ♿ 无障碍多模态偏好系统

三种专属模式，从UI到AI人设全链路适配：

| 模式 | UI表现 | AI人设 | 回答长度 | 路线策略 |
| :--- | :--- | :--- | :--- | :--- |
| **普通模式** | 标准字号，温婉专业导览形象 | 温婉专业，富有历史典故 | ≤200字 | 综合推荐 |
| **银发模式** | 全局字号放大，高对比度 | 语速慢、语气温和、措辞简洁 | ≤150字 | 优先平缓无障碍路线 |
| **童趣模式** | 卡通风格界面，活泼配色 | 可爱拟人化（大树爷爷/石头将军） | ≤100字 | 故事性引导，神话传说 |

---

### 7. 🔌 MCP协议集成 · 开放Agent生态

基于 **Model Context Protocol** 标准协议，提供7个工具接口：

| 工具 | 类型 | 功能说明 |
| :--- | :--- | :--- |
| `list-spots` | 只读 | 获取景点列表（支持分类筛选） |
| `get-spot` | 只读 | 获取指定景点详情（含经纬度、音频导览） |
| `list-routes` | 只读 | 获取推荐游览路线列表 |
| `ask-question` | 只读 | 向AI导览提问（RAG增强问答） |
| `add-favorite` | 写入 | 添加景点到用户收藏 |
| `record-visit-rating` | 写入 | 记录游览足迹与评分 |
| `book-ticket` | 写入 | 模拟门票预订（预留真实票务接口） |

**架构特点**：
- 无状态Serverless模式，每次调用独立构建MCP Server实例
- Eazo SDK JWT鉴权，用户隔离数据安全
- 遵循 MCP 1.0 标准，兼容Claude Desktop等主流Agent客户端

---

### 8. 🎭 Live2D数字人渲染

| 特性 | 说明 |
| :--- | :--- |
| **渲染引擎** | Live2D Cubism Core 5.x（WebAssembly） |
| **免费角色** | 10+预置模型（Haru、Epsilon、Chitose、Mao等） |
| **表情系统** | 每个角色6-8种表情（开心、微笑、生气、惊讶、脸红等） |
| **动作系统** | 每角色10-30种动作（挥手、点头、叉腰等） |
| **SVG降级** | 无Live2D环境时自动降级为SVG数字人，5种情绪状态 |
| **口型同步** | 音频振幅驱动嘴型开合（Viseme基础实现） |

---

### 9. 🧑‍🎤 3D 数字人与语音通话

| 能力 | 实现 |
| :--- | :--- |
| **默认形象** | 「诗仙·李白」（魔珐星云 3D 具身智能体），可切换小美 / Live2D / SVG |
| **渲染与播报** | `@xmov/avatar` 单例 Agent，容器内绝对定位画布，`speak(SSML)` 走 E2E control 消息 |
| **有声兜底** | 订阅星云语音开始事件；3 秒未出声自动回退本地 TTS，规避服务端未配 TTS 的静默 |
| **语音输入** | 本地 MediaRecorder（16k 单声道 / 32kbps opus）+ 自适应 VAD（静音 0.75s 结束、最长 12s）→ `/api/siliconflow/asr` |
| **通话面板** | 仅「语音说话 + 挂断」两个按钮，声波只在录音时出现；视频小窗 9:16 可拖动、仅通话中开启 |

**流畅度保障（20008「连续 300 帧身体渲染数据缺失」治理）**：
- 星云 / Live2D / 视频形象关闭前端口型 rAF 循环，只保留内置 SVG 形象需要
- `XingyunAvatar` 使用 `memo` 隔离，消息流式更新不再重渲染 SDK 子树
- 星云画布不做位移/缩放与光晕动画；波形动画从 `height` 改为 `scaleY`，避免每帧重排
- `.xingyun-avatar-stage` 增加 `contain: layout style` + `isolation: isolate`
- SDK 的 20008 / 20009 / 60001 等可自愈告警只记录日志，不再弹出错误层打断用户

---

### 10. 🗺️ 旅行报告 · 全国足迹地图 / 雷达图 / 分享海报

- **入口**：我的 → 查看行程评估报告
- **地图**：优先加载本地 `public/data/china-provinces.json`（34 个省级边界），失败回退阿里 DataV，再失败降级为「足迹光点模式」
- **投影**：等比例等距投影（不拉伸），到访省份渐变蓝发光 + 城市金色光点
- **雷达**：历史文化 / 山水自然 / 亲子休闲 / 网红打卡 / 深度探索 五维，由到访景点分类与标签推导
- **分享**：`PosterGenerator` 生成海报（暖金 / 水墨 / 夜景三主题），支持保存相册与 `navigator.share`
- **兜底**：无真实数据时展示示例足迹并标注「示例数据」，打卡后自动切换真实统计

---

## ⚙️ 部署指南

### 方式一：Windows一键脚本部署（开发环境推荐）

项目根目录集成 `run.ps1` 自动化脚本，一键完成所有初始化：

```powershell
# 以管理员权限打开PowerShell，进入项目根目录运行
powershell -ExecutionPolicy Bypass -File .\run.ps1
```

**自动化流程**：
1. **包管理器检测**：优先Bun，降级npm
2. **环境变量配置**：自动从 `.env.example` 复制生成 `.env`
3. **依赖安装**：执行 `bun install` / `npm install`
4. **数据库迁移**：生成迁移 → 执行迁移 → 失败自动 `db:push` 兜底
5. **启动服务**：Turbopack热重载开发服务器

---

### 方式二：手动开发环境搭建

**前置要求**：
- Node.js ≥ 18 或 Bun ≥ 1.3
- PostgreSQL ≥ 14
- 各AI服务商API密钥

**安装步骤**：

```bash
# 1. 安装 Bun（推荐，如用npm可跳过）
powershell -c "irm bun.sh/install.ps1 | iex"

# 2. 安装依赖
bun install
# 或使用 npm
npm install

# 3. 配置环境变量
cp .env.example .env
```

**配置 `.env` 环境变量**：

```env
# === PostgreSQL 数据库 ===
DATABASE_URL="postgresql://username:password@localhost:5432/travel_db"

# === Eazo 开放平台 ===
EAZO_APP_ID="your_eazo_app_id"
EAZO_PRIVATE_KEY="your_eazo_private_key"

# === DeepSeek 主模型（可选，SDK内置也可） ===
DEEPSEEK_API_KEY="your_deepseek_api_key"
DEEPSEEK_PROXY_URL="your_deepseek_proxy_url"

# === StepFun 视觉模型（可选） ===
STEP_API_KEY="your_stepfun_api_key"

# === GLM 文本 / 视觉（SophNet 网关，可选） ===
GLM_API_KEY="your_glm_api_key"
GLM_BASE_URL="your_glm_base_url"
GLM_MODEL="glm-5.3-flash"

# === SophNet CosyVoice 语音合成（数字人播报） ===
SOPHNET_API_KEY="your_sophnet_api_key"
SOPHNET_TTS_URL="your_sophnet_tts_url"
SOPHNET_TTS_MODEL="cosyvoice-v2"
SOPHNET_TTS_VOICE="your_tts_voice"

# === SiliconFlow 语音识别（TeleSpeechASR） ===
SILICONFLOW_API_KEY="your_siliconflow_api_key"
SILICONFLOW_BASE_URL="https://api.siliconflow.cn/v1"

# === 魔珐星云 3D 数字人（诗仙 / 小美） ===
XINGYUN_APP_ID="your_xingyun_app_id"
XINGYUN_APP_SECRET="your_xingyun_app_secret"
XINGYUN_GATEWAY_SERVER="your_xingyun_gateway_server"

# === Vercel Cron 安全密钥 ===
CRON_SECRET="replace_with_a_long_random_string"
```

**初始化数据库**：

```bash
# 生成迁移文件
bun run db:generate

# 执行迁移
bun run db:migrate

# 填充种子数据
bun run seed.ts

# （可选）启动Drizzle Studio可视化面板
bun run db:studio
```

**启动开发服务器**：

```bash
bun run dev
# 或
npm run dev
```

访问 `http://localhost:3000` 即可使用。

---

### 方式三：Vercel生产部署

**一键部署**：

```bash
npm install -g vercel
vercel --prod
```

**Vercel后台配置**：
1. 在 **Environment Variables** 中填入所有 `.env` 变量
2. **Framework Preset** 选择 Next.js（自动识别）
3. Build Command 自动为 `next build`

**Cron定时任务**：

根据 `vercel.json` 配置，每日 **UTC 17:00**（北京时间凌晨 01:00）自动执行：

- 接口：`/api/notifications/cron/daily-digest`
- 鉴权：`CRON_SECRET` Bearer Token 校验
- 功能：昨日QA日志情感分类 + 满意度计算 → 写入 `analytics_daily` 归档表

---

## 📦 API 接口总览

### 🤖 1. AI对话与语音合成

| 接口名称 | 路径 | 方法 | 输入参数 | 响应格式 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 智能对话导览 | `/api/qa/chat` | `POST` | `question`, `history[]`, `stream(bool)` | SSE流 / `{answer, userId}` | 核心RAG对话，支持流式/非流式 |
| 获取历史记录 | `/api/qa/chat` | `GET` | Token鉴权 | `[{role, content}]` | 当前用户对话历史 |
| 文字转语音 | `/api/qa/tts` | `GET` | `text` | 音频流 | Eazo TTS数字人配音 |
| 语音转文字 | `/api/qa/stt` | `POST` | `audio(File)` | `{text}` | 语音输入转文字 |
| 语音识别（主链路） | `/api/siliconflow/asr` | `POST` | `file(File)` | `{text}` | TeleSpeechASR 识别，16k 单声道 |
| 语音合成代理 | `/api/siliconflow/tts` | `POST` | `text`, `voice` | 音频流 | 数字人播报兜底通道 |
| 满意度反馈 | `/api/qa/feedback` | `POST` | `qaLogId`, `rating(1/5)` | `{success}` | AI讲解好评/差评 |
| 数字人激活状态 | `/api/qa/avatar-active` | `GET` | - | `{isActive}` | 数字人在线状态查询 |
| 可用形象列表 | `/api/qa/avatars` | `GET` | - | `[{id, name, style}]` | 可切换的数字人形象 |
| 会话列表 | `/api/qa/sessions` | `GET` | Token鉴权 | `[{id, title}]` | 历史会话列表 |
| 会话详情 | `/api/qa/sessions/[id]` | `GET` | `id(path)` | `{messages[]}` | 指定会话消息记录 |

### 📍 2. 景点与视觉识别

| 接口名称 | 路径 | 方法 | 输入参数 | 响应格式 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 获取景点列表 | `/api/spots` | `GET` | `category`, `search` | `[{id, name, location}]` | 景点列表查询 |
| 景点详情 | `/api/spots/[id]` | `GET` | `id(path)` | `{id, name, description, tags}` | 景点详情数据 |
| 景点评分 | `/api/spots/[id]/rating` | `POST` | `rating` | `{success}` | 景点游览评分 |
| 景点二维码 | `/api/admin/spots/[id]/qrcode` | `GET` | `id(path)` | PNG图片 | 景点分享QR码 |
| VR即拍即识 | `/api/spots/recognize` | `POST` | `image(File)`, `spot` | `{subject, story, tip}` | 多模态图像识别 |

### 🗺️ 3. 行程规划与用户偏好

| 接口名称 | 路径 | 方法 | 输入参数 | 响应格式 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 获取推荐路线 | `/api/routes` | `GET` | `interest` | `[{id, name, spotIds}]` | 预置路线列表 |
| 路线详情 | `/api/routes/[id]` | `GET` | `id(path)` | `{spots, totalDuration}` | 路线详情与景点 |
| 生成定制路线 | `/api/routes/generate` | `POST` | `interests[]`, `duration`, `difficulty` | `{route}` | AI智能规划路线 |
| 更新个人偏好 | `/api/user/preferences` | `PUT` | `accessibilityMode`, `interests` | `{success}` | 切换普通/银发/童趣模式 |
| 用户资料 | `/api/user/profile` | `GET/PUT` | Token鉴权 | `{profile}` | 个人信息读写 |
| 足迹记录 | `/api/user/visits` | `POST/GET` | `spotId`, `rating` | `{success}` / `[{visit}]` | 游览足迹登记与查询 |
| 收藏管理 | `/api/user/favorites` | `GET/POST` | `spotId` | `[{spot}]` | 景点收藏列表与添加 |
| 取消收藏 | `/api/user/favorites/[id]` | `DELETE` | `id(path)` | `{success}` | 移除收藏 |
| 欢迎语配置 | `/api/user/greeting` | `GET` | - | `{greeting}` | 定制化欢迎语 |

### 🔍 4. 搜索与上传

| 接口名称 | 路径 | 方法 | 输入参数 | 响应格式 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 全局搜索 | `/api/search` | `GET` | `q` | `{spots[], docs[]}` | 景点+知识库联合检索 |
| 文件上传 | `/api/upload` | `POST` | `file(File)` | `{url, size}` | 通用文件上传接口 |

### 🖥️ 5. 后台运营管理

| 接口名称 | 路径 | 方法 | 权限 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- |
| 数据大屏概览 | `/api/admin/analytics` | `GET` | 管理员 | 大屏所有聚合指标 |
| 热门景点统计 | `/api/admin/analytics/hot-spots` | `GET` | 管理员 | TOP热门景点排行 |
| 兴趣标签分析 | `/api/admin/analytics/interests` | `GET` | 管理员 | 用户兴趣标签分布 |
| QA日志明细 | `/api/admin/analytics/qa-logs` | `GET` | 管理员 | QA对话记录钻取 |
| 推荐效果统计 | `/api/admin/analytics/recommendations` | `GET` | 管理员 | 推荐转化率分析 |
| 热词词云 | `/api/admin/analytics/wordcloud` | `GET` | 管理员 | 搜索热词词云数据 |
| 知识库列表/上传 | `/api/admin/knowledge` | `GET/POST` | 管理员 | 知识库文档管理 |
| 知识库删除 | `/api/admin/knowledge` | `DELETE` | 管理员 | 删除文档及向量 |
| 景点管理CRUD | `/api/admin/spots` | `GET/POST/PUT/DELETE` | 管理员 | 景点全量管理 |
| 数字人配置 | `/api/admin/avatar` | `GET/PUT` | 管理员 | 数字人形象/音色配置 |

### 🔌 6. MCP 协议接口

| 接口名称 | 路径 | 方法 | 协议 | 功能说明 |
| :--- | :--- | :--- | :--- | :--- |
| MCP端点 | `/api/mcp` | `GET/POST/DELETE` | JSON-RPC 2.0 | MCP标准协议入口 |

**MCP支持的工具调用**：
- `list-spots` - 景点列表
- `get-spot` - 景点详情
- `list-routes` - 路线列表
- `ask-question` - AI问答
- `add-favorite` - 添加收藏
- `record-visit-rating` - 记录评分
- `book-ticket` - 预订门票

### ⏰ 7. 定时任务

| 任务 | 路径 | 触发方式 | 功能说明 |
| :--- | :--- | :--- | :--- |
| 每日数据归档 | `/api/notifications/cron/daily-digest` | Vercel Cron (每日01:00北京时间) | QA日志情感分析、满意度计算、数据归档 |
| 通知测试 | `/api/notifications/test` | 手动调用 | 通知功能测试接口 |

## 🧭 华为云码道（CodeArts）在项目开发中的应用总结

本项目从环境搭建到部署复盘，全程使用**华为云码道（CodeArts）代码智能体**作为主要开发工具。码道不只承担片段补全，而是参与需求拆解、架构设计、代码生成、联调排错、重构优化、文档生成与交付校验。

### 一、全流程覆盖

| 开发阶段 | 码道承担的工作 | 主要产出 | 证据入口 |
| :--- | :--- | :--- | :--- |
| 环境搭建 | 一键启动脚本、环境变量模板、ORM 迁移与兜底 | `run.ps1`、`.env.example`、`drizzle.config.ts` | `doc/交付/01-环境搭建与复现指南.md` |
| 需求与架构 | 需求分层、验收口径、五层架构与降级链路 | `doc/prd/PRD.md`、架构图 | `codearts_proof/01` |
| 数据建模 | 6 个 Drizzle schema、迁移 SQL、种子数据 | `src/lib/db/schema/*`、`seed.ts` | `src/lib/db/migrations/` |
| 代码生成 | 42 个 API 路由、16 个业务大屏、UI 原子组件 | `src/app/api/**`、`src/components/**` | `codearts_proof/03` |
| 核心算法 | Hybrid RAG（0.7 语义 + 0.3 关键词）、降级嵌入 | `src/app/api/qa/chat/route.ts:99-118` | 代码锚点 |
| AI 集成 | DeepSeek / GLM / SophNet / SiliconFlow / 魔珐星云接入 | `src/lib/{deepseek-v4,stepfun,sophnet,xingyun}` | `codearts_proof/03` |
| 协议开放 | MCP Server 与 7 个标准工具 | `src/lib/mcp/server.ts:10-27` | `codearts_proof/03` |
| 联调排错 | 构建失败、密钥扫描、渲染丢帧、路由异常治理 | 20 个 fix 提交 | `codearts_proof/05` |
| 重构优化 | FM 播放内核抽取、音色预设化、渲染降载、资源 WebP 化 | 7 个 refactor/perf 提交 | `codearts_proof/04` |
| 文档生成 | README、PRD、鸿蒙方案、作品说明、交付文档矩阵 | `doc/**`、`doc/交付/**` | `codearts_proof/01` |
| 测试与交付 | 交付完整性自检、资源校验、知识库检索测试 | `scripts/verify-delivery.mjs` 等 | `npm run verify:delivery` |

> 14 个开发阶段中 12 个为"码道主导产出"，仅自动化测试为辅助级（项目以脚本校验 + 手工验收为主），已在 `区域赛评分.md` 中如实标注并给出补强计划。

### 二、Prompt 设计方法：R-C-C-A

所有关键 Prompt 采用统一结构，避免"生成能编译但不可维护"的代码：

| 要素 | 作用 | 示例约束 |
| :--- | :--- | :--- |
| **Role 角色** | 限定工程视角与仓库约定 | "熟悉 Next.js 16 App Router 与 Drizzle ORM，遵循现有目录与命名" |
| **Context 上下文** | 提供可验证事实 | 相关文件路径、类型定义、报错日志、现有实现片段 |
| **Constraint 约束** | 排除错误方向 | 不引入新依赖、不改对外契约、必须保留兜底逻辑 |
| **Acceptance 验收** | 定义完成标准 | `npm run lint`、`tsc --noEmit`、curl 示例、页面观察点 |

三条实践原则：
1. **先约束后生成**：技术栈版本、目录约定、类型要求写在最前面。
2. **先诊断后补丁**：排错先要 2–3 个根因假设与验证命令，确认后再改。
3. **小步可回滚**：单关注点单提交，便于 `git show` 复核与回滚。

### 三、证明材料

完整证据链见 [`codearts_proof/`](./codearts_proof/README.md)，包含：

- [全流程覆盖度证据表](./codearts_proof/01-全流程覆盖度证据表.md)：14 阶段 × 文件/提交锚点
- [Prompt 设计与 AI 交互记录](./codearts_proof/02-Prompt设计与AI交互记录.md)：8 类模板 + 真实交互摘要
- [代码生成过程记录](./codearts_proof/03-代码生成过程记录.md)：10 个模块的生成目标与验证方式
- [重构过程记录](./codearts_proof/04-重构过程记录.md)：5 个重构案例（含提交哈希与增删行数）
- [排错过程记录](./codearts_proof/05-排错过程记录.md)：9 类排错案例（现象→根因→修复→验证）
- [截图采集清单](./codearts_proof/06-截图采集清单.md)：12 组截图任务与命名规范

证据分三层可独立复核：**代码级**（`file:line`）、**提交级**（`git show <hash> --stat`）、**会话级**（Prompt 原文与截图）。

### 四、交付自检

```bash
npm run verify:delivery
```

校验交付文档、证明材料、README 章节、核心模块、关键实现锚点、配置项与项目规模阈值，输出 `PASS/WARN/FAIL` 统计并以退出码阻断缺失项。

### 五、边界说明

- 码道之外，运行时**尚未接入华为云其他云服务**；OBS/OCR/ModelArts/CES 的融合方案与改造点见 [工程质量与技术架构说明](./doc/交付/03-工程质量与技术架构说明.md) 第 5 章（明确标注为设计态，不宣称已接入）。
- 截图材料由参赛者按清单采集，不使用合成图，确保真实性可与会话历史交叉验证。

---

### 🚀 未来规划与演进方向

**🎨 1. Live2D高级口型同步（Viseme对齐）**
- 当前：基础音频振幅驱动嘴型开合
- 目标：分析TTS音频声谱，实时计算Viseme音素，驱动精确口型
- 技术：Web Audio API + 实时FFT频谱分析

**📶 2. WebXR离线AR实景导览**
- 当前：高精三维地图 + Turf.js坐标测算
- 目标：WebXR协议，手机对准建筑即出现AR讲解图层
- 技术：WebXR Device API + 陀螺仪/罗盘方向追踪

**📞 3. WebRTC 全双工实时语音对话（VoIP）**
- 当前：已上线「语音通话」面板（录音→ASR→LLM→TTS，单工，可打断播报）
- 目标：类微信通话的连续对话体验，随时插话、自动断句
- 技术：WebRTC + 流式ASR + 流式TTS

**🎫 4. 真实票务与商户生态打通**
- 当前：模拟优惠券与足迹卡片
- 目标：真实闸机核销、在线支付、积分商城、商户分佣
- 技术：动态加密QR码 + 支付网关对接

**🧠 5. 多景区SaaS化平台**
- 当前：单景区定制部署
- 目标：多租户SaaS平台，景区自助入驻配置
- 技术：多租户数据隔离 + 配置化引擎

**🤖 6. 更多AI Agent生态对接**
- 当前：MCP 7个基础工具
- 目标：对接更多Agent平台（Coze、Dify、扣子等）
- 技术：标准化OpenAPI + Webhook回调

---

## 📚 文档与交付材料索引

| 类别 | 文档 | 说明 |
| :--- | :--- | :--- |
| 评审 | [区域赛评分.md](./区域赛评分.md) | 五维自评、全流程覆盖度、失分诊断与提升清单 |
| 交付 | [环境搭建与复现指南](./doc/交付/01-环境搭建与复现指南.md) | 8 步复现、检查点、8 类故障处置 |
| 交付 | [功能验收清单](./doc/交付/02-功能验收清单.md) | 6 大链路逐项验收与降级行为 |
| 交付 | [工程质量与技术架构说明](./doc/交付/03-工程质量与技术架构说明.md) | 五层架构、稳定性设计、质量门禁、华为云融合方案 |
| 交付 | [专业贴合与创新说明](./doc/交付/04-专业贴合与创新说明.md) | 痛点量化、竞品矩阵、落地路径、行业洞察 |
| 证据 | [码道使用证明材料](./codearts_proof/README.md) | 全流程证据链与截图采集清单 |
| 产品 | [PRD](./doc/prd/PRD.md) | 需求、用户画像与验收口径 |
| 端侧 | [鸿蒙技术方案](./doc/鸿蒙.md) / [跨端适配方案](./doc/鸿蒙1.md) | HarmonyOS NEXT 方案与 WebView 壳工程 |
| 复盘 | [评委意见与改进方案](./doc/ok/后续的改进方案.md) / [试用反馈](./doc/建议.md) | 问题归因与优先级矩阵 |

---

<div align="center">

**🌿 旅行家Pro · 让每一次旅行都留下深刻记忆**

*Built with ❤️ by Eazo AI Platform · Powered by Next.js + DeepSeek + Live2D*

</div>
