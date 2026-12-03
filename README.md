# Talking Head Studio · 口播导演工作台

[![Talking Head Studio，稿件、提词、剪辑与成片](docs/media/cover.jpg)](https://dshdisk.acks.com.cn/releases/creator-skills/2026-11/index.html#case)

<p>
  <a href="https://github.com/shynloc/talking-head-studio/releases/tag/v3.22.0"><img src="docs/media/release.png" height="25" alt="Studio v3.22.0"></a>
  <a href="https://github.com/shynloc/talking-head-studio/releases/tag/v3.22.0"><img src="docs/media/platform.png" height="25" alt="Platform Windows / macOS"></a>
  <a href="https://github.com/shynloc/talking-head-studio/blob/main/SKILL.md"><img src="docs/media/agent.png" height="25" alt="Agent Codex / WorkBuddy"></a>
  <a href="https://github.com/shynloc/talking-head-studio/actions/workflows/visionbuddy-pair.yml"><img alt="两个仓库的素材兼容性检查" src="https://github.com/shynloc/talking-head-studio/actions/workflows/visionbuddy-pair.yml/badge.svg?branch=main"></a>
</p>

把稿子放进提词器，录完删掉多余的停顿，给讲操作的那一句加上演示，再导出 MP4。**已经有粗剪也能直接开始**，到字幕页改字、补画面就行。

**[下载 Windows x64 安装包](https://github.com/shynloc/talking-head-studio/releases/download/v3.22.0/talking-head-studio-v3.22.0-windows-x64.zip)**　·　**[下载通用 Skill ZIP](https://github.com/shynloc/talking-head-studio/releases/download/v3.22.0/talking-head-studio-v3.22.0.zip)**　·　[观看 90 秒案例](https://dshdisk.acks.com.cn/releases/creator-skills/2026-11/index.html#case)

## 看一条实际做出来的视频

**《讲到旋钮，镜头给谁？》** 开头让 Deecy 对着观众说话。讲到麦克风旋钮时，演示占满画面，人物退到角落。这个案例把工作台、VisionBuddy 的真实界面和最后的成片剪到了一起。点击动图可以看有声完整版。

[![案例节选，Deecy 从人物口播切到逐句配画面和镜头演示](docs/media/case-preview.gif)](https://dshdisk.acks.com.cn/releases/creator-skills/2026-11/index.html#case)

## 从你手上已有的东西开始

从当前 `main` 源码运行工作台时，导出成片后可以点 **「存为主题」**。选一段最有代表性的镜头，留下三张截图、风格提示词、动作规律和参考素材。下一个项目从顶栏打开 **「我的主题」**，看截图选回风格，输入新口播，即可复制或下载给本地 Agent 的制作单。工作台和独立 VisionBuddy 共用本机收藏。

| 手上有 | 在工作台里怎么走 |
| --- | --- |
| 一篇稿子，还没录 | 从「有稿件」开始，分好提词页，给难讲的句子留录制提醒，按页录制。 |
| 一段刚录完的原片 | 转写或导入字幕，听一遍建议剪掉的停顿，保留想要的呼吸，再统一校字。 |
| 已经剪好的视频 | 选「已剪好，只加字幕」保留原有节奏；需要演示时再进入完整编排。 |
| 一包 VisionBuddy 素材 | 在时间线选「导入 VisionBuddy」，按时间码或原句检查摆放，确认后加入草稿。 |

**三种构图可以直接用日常语言指定。** 人物为主时，演示贴在口播画面上；演示为主时，讲述者退到小窗，绿幕素材可去背；两种穿插时，可以点名某几句，把其余镜头交给助手。

> 开场和总结让我出镜。说到“轻轻拧一下旋钮”时，把麦克风放大，我在右下角。其余你来安排。

## 在时间线上核对落点

从 VisionBuddy 导入时，先看这句对应哪一段、动画出现在哪一侧，再点加入。下图是上面案例里实际使用的工程。

![工作台时间线，麦克风画面放在贴图轨，原口播与字幕保留在各自轨道](docs/media/timeline.webp)

<details>
<summary>查看导入前的摆放检查截图</summary>

![导入 VisionBuddy ZIP 时的摆放检查，列出原句、剪后时间和人物小窗位置](docs/media/import-check.webp)

</details>

导出 MP4 前可以从这一句开始试看。要交给剪辑师，可以导出剪辑素材包；配置对应工具后，还能交接给 ChatCut 或生成剪映草稿。

## 安装与第一次使用

| 环境 | 首次安装 |
| --- | --- |
| Windows x64 | [下载带 Python 安装程序的 ZIP](https://github.com/shynloc/talking-head-studio/releases/download/v3.22.0/talking-head-studio-v3.22.0-windows-x64.zip)，完整解压，双击 `安装并打开工作台.cmd`。 |
| 已有 Python 3.10–3.13 的 Windows 或 macOS | [下载通用 ZIP](https://github.com/shynloc/talking-head-studio/releases/download/v3.22.0/talking-head-studio-v3.22.0.zip)。Windows 运行 `安装工作台.cmd`，macOS 在解压目录运行 `/bin/bash ./install_macos.command`。 |
| 让 Codex 调用 Skill | 在通用包内，Windows 双击 `安装更新Skill.cmd`；macOS 用已安装的受支持 Python 运行 `python3 -X utf8 scripts/install.py`。重新打开 Codex 对话。 |

试试对助手说 **“用 `$talking-head-studio` 打开工作台。我有一段剪好的口播和 SRT，先带我校对第一句。”** [发行说明与 SHA-256](https://github.com/shynloc/talking-head-studio/releases/tag/v3.22.0) · [文件站备用下载](https://dshdisk.acks.com.cn/releases/creator-skills/2026-11/index.html#studio-dl)

已有粗剪，只想制作演示动画？[VisionBuddy 独立 Skill](https://github.com/shynloc/acks-video-visionbuddy) 可以逐句选画面、导出透明素材，再导回这里。

## 操作手册与技术参考

<details>
<summary><strong>画面主次、素材词库与 VisionBuddy 时间线导入</strong></summary>

## 这条视频主要看谁

运行 V3.22.0 工作台时，可以选择「人物画面为主」「演示动画为主」或「两种穿插」。比如，直接告诉助手：“开场和总结看我，中间导入素材时看屏幕，其余你来定。”助手会保留点名的段落，在操作画面上安排人物小窗。也可以在「构图与字幕设置」改整片方向，或在时间线上打开画面片段，单独改「这段主要看什么」。方向随工程保存。

## 只做口播素材

想先试效果，可以点首页「浏览动效词库」里的「本次新增」，或直接搜「修图前后」「长按」「调档」。点卡片选动作，在「看搭配」里改文字、换图并试看，满意后点「导出这组动画」。解压即可得到透明 MOV 和定格 PNG，试贴的背景图仅供预览。以后要改，在「用稿件做素材」里打开导出的 ZIP。

打开「只做口播素材」，粘贴整篇稿件就会发起推荐。手动输入完稿后点「推荐配画面的原句」。助手通读全文，选出最多五句值得配图的原话，说明理由，并为每句配好可以播放的透明小样。你可以直接采用、换效果或跳过，再点「导出已采用的 N 款」。需要补配别的句子，展开「从全部原句手动挑」。

### 切换素材来源

首次打开「只做口播素材」或素材册时，工作台会尝试接入最新兼容在线库。连接失败时可继续使用随工作台安装的素材。可以在「素材来源」改成本地库，下载或导入 ZIP 后可离线使用。本地库会检查更新，由创作者决定何时安装。采用的素材在导出清单中记录库版本，旧项目可以按原版本导出。[VisionBuddy 网站](https://videobuddy.acks.com.cn/) · [VisionBuddy 源码与离线包](https://github.com/shynloc/acks-video-visionbuddy/releases)

### 把 VisionBuddy 画面导入时间线

在独立 VisionBuddy 采用画面后，导出带透明 PNG 或 MOV 的素材 ZIP。在工作台打开工程，展开「精细调整」，点「导入 VisionBuddy」并选择 ZIP。先检查摆放，再把能定位的已采用画面加入时间线草稿。

有原片时间码时，工作台按保留片段换算剪后位置。也可切换为按当前工程原句定位。「画面：无」和跳过项会保留纯口播。重复导入会提示已经放入的画面。加入后在轨道上选中片段，点「预览当前位置」即可试看。

### 在稿件里指定画面

接入 VisionBuddy 1.3.0 后，打开「找一套口播搭配」，按白话搜索，调整动作、颜色、文字和贴纸。上传演示可以换成本机截图，声音对照可以换为两段本机录音的同尺度波形。点「复制到稿件」，把标注贴到原句后，在原句卡准备小样并采用。可导出透明 MOV、定格 PNG 和可编辑源件。

在动效词库或「风格与素材册」选好后，点「复制到稿件」。让标注独占一行，放在要配画面的一段后面。想只配一句，就紧跟在那句话后面。可以在同一个括号里放素材和动效编号，也可以把素材标注和动效标注分两行连续粘贴。

```text
先把麦克风靠近。我们试一段声音。
（画面：用桌面麦克风 OBJ-017@PAL-013，配「慢慢显出来」FX-001。说到「试一段声音」时出现。）

这一句留给我直接说。（画面：无）
```

- 指定画面会出现在对应原句卡，采用后可导出。可写「时长 3 秒」调整小样时长。「说到」的位置会进入原句对照，供剪辑时对齐。
- 写「（画面：无）」的原句保留口播和字幕。助手只从未标注的原句中推荐。
- 编号有误、出现位置有歧义或动效无法叠到所选物件时，原句卡会提示修改该标注。提词和字幕使用拆去画面标注后的正文。

从 Codex 开始做素材时，可让当前对话打开专属素材页。Skill 在本机运行 `python scripts/studio.py agent-motion-desk`，验证原对话后返回工作台链接。用此链接贴稿，工作台向同一对话投递。直接从首页进入时，首次可用「复制待办给 Codex」，也可一次连接原对话。WorkBuddy 通过任务卡领取。已配置模型服务的用户可以主动选择直接发送整稿。在等待期间可以先采用标有「本机初选」的搭配，助手回复时会保留你的决定。

从首页点「浏览动效词库」可以直接看 17 类、108 个动效。把鼠标移到卡片上或点播放键看片，点卡片搭配效果。底部的「我的 AI 提示词」可以编辑、展开和复制。「看搭配」会播放组合效果，也可以停在某一帧下载透明 PNG。需要给自己的整篇稿配画面时，点页面顶部的「用稿件做素材」。

想统一整篇的外观，点「挑整篇风格」。接入 VisionBuddy 1.2.0 后，「整站设计」可以滚动查看导航、首屏、功能区、问答和页脚，切换桌面和手机宽度。原来的单屏搭配可在「口播画面版式」找到。进入「配色」可以试莫兰迪等命名色系，或点选一至两个主题色生成色卡。「试到网页上」会更新预览和网页 HTML，「复制色卡」会复制十六进制色值和 CSS。库内 3D 与贴纸选用有固定编号的现成色系。

「换效果」也能只改当前句。助手结合原话决定用现成动效、库内物件、现画图片、逐步演示或动态贴纸。图片和演示逐个做好后回到各自的原句卡，能切底色、暂停动画、拖到单帧，或选一帧自己的录像试摆。

从动效预览页点「风格与素材册」，可筛选本次新增，按名称、用途或固定编号搜索。选好后，点「透明叠加」查看实际导出的 PNG，点「网页排版」查看同一套素材放入版式的效果。点「用这套搭配做稿件」会把选择带进原句工作台。比如桌面麦克风 `OBJ-017`、声音波形 `STK-026`、配色 `PAL-013` 和节目单 `WEB-012` 可以配在同一句上。导出包的「素材搭配.json」可查每句的 `assetRefs`。同一物件或贴纸的具体颜色版本也有完整编号，例如 `OBJ-017@PAL-013`，可直接搜索或交给助手。库内模型附 GLB，贴纸附 SVG，选了版式时还附可离线打开的 `layout.html`。

点原句卡的「换效果」，先看这句话可用的做法。量杯能标刻度或演示加水，电子秤能看最后读数、放大归零键或演示称重，长尾夹能看夹口或演示夹纸，背包能标侧袋或演示取瓶。点一项就会在原句卡准备透明小样。看好后点「采用新版」，也可以保留已用版、恢复上一版。展开「更多做法与风格」可以自由挑选。颜色、可用部位和模型源件沿用素材册，数值取自原句。

解压后，把透明 PNG 或带 Alpha 的 ProRes 4444 MOV 放在视频上方的轨道，按「原句对照.txt」对齐。现成动效由工作台按 960 × 360、25 fps 绘制；现做素材保留自己的画幅。动画的移动和缩放可直接在剪辑软件里调整。要修改字、模型或动作时，使用随包的素材搭配或相应源件。换电脑时在「打开已有搭配」选择整个 ZIP，恢复后可再次导出。

</details>

<details>
<summary><strong>功能总览、实现原理与运行依赖</strong></summary>

## 功能

| 阶段 | 可以做什么 |
| --- | --- |
| **1. 稿件与录制** | 首页可以从稿件、已有录音或视频、空白项目开始。Markdown 编辑器支持对比并采用 AI 建议。口播、展示、演示和停顿页可增删与排序，可给句子加制作标记。提词器支持整页适配、镜像、滚动、重录标记和可选的麦克风跟读。 |
| **2. 粗剪与校准** | 从实际录音转写，或导入已有字幕。根据静音和相似重录提出剪点，在确认前可以调整保留区间。已有粗剪可以直接采用，原素材文件保留。 |
| **3. 精剪与交付** | 在时间线上安排字幕、贴纸、动画、额外视频和声音。既可试看某个素材在口播里的效果，也可查看一段综合预览，再选 MP4、通用剪辑素材包、ChatCut 或剪映草稿。 |

## 实现原理

```mermaid
flowchart LR
    A["浏览器工作台"] <-->|本机接口| B["Python 服务"]
    C["主 Skill / Agent CLI"] <-->|项目与待办| B
    B <--> D["本机项目、时间线、素材"]
    B --> E["Whisper 转写 / sherpa-onnx 跟读"]
    B --> F["Playwright / FFmpeg / GIF 工厂"]
    F --> G["样片 → 用户选择出片方式"]
```

- **稿件、实际转写和字幕分开保存。** 提词页用页面和句子 ID 关联制作标记。前期用预计时间做编排，后期以实际转写和剪点映射为准，把标记校准到成片时间线。
- **粗剪记录保留和删除区间。** 渲染粗剪时根据记录读取原片，用户可以恢复被剪掉的片段。精剪则从当前主轨和辅助轨道重新合成。变更字幕、素材或剪辑后，旧样片的确认会失效。
- **从 HTML 渲染透明叠加层。** 内嵌 HTML Creator Studio 的帧函数驱动流程动画，Playwright 按帧截取画面，FFmpeg 合成视频、字幕和音轨。GIF 工厂轻动效把用户提供的 PNG 转为 GIF。
- **工作台在本机运行。** 服务默认监听 `127.0.0.1:8765`。项目、原片引用、导出和模型配置由本机管理。AI 润稿可以由用户选择的 Agent 领取待办，也可配置兼容的 Chat Completions 服务，将稿件发往指定模型。

</details>

<details>
<summary><strong>分平台安装、升级、录制与导出步骤</strong></summary>

## 安装部署

### Windows

下载文件名带 `windows-x64.zip` 的安装包，完整解压并双击「安装并打开工作台.cmd」。首次安装可能需要几分钟。打开浏览器后点「有稿件」即可开始。以后从开始菜单打开「口播导演工作台」。

### macOS

如果所选发行版提供 DMG，打开映像，把「口播导演工作台」拖入「应用程序」并打开。如果需要 Python，跟随系统安装窗口操作。标有 `macos-preview` 的映像是本地签名预览构建，Developer ID 签名与 Apple 公证的版本使用 `macos.dmg` 文件名。系统阻止预览版时，可使用通用 ZIP 并从解压目录运行 `/bin/bash ./install_macos.command`。

### 通用 ZIP

下载不带平台后缀的 ZIP，适用于安装 Agent Skill 或自行运行源码。这个包需要已有 Python 3.10–3.13。Windows 可双击「安装工作台.cmd」，macOS 可打开「install_macos.command」。缺少 FFmpeg 时可先写稿提词；想处理录像时，工作台可以调用本机 winget 或 Homebrew 准备视频组件。

<details><summary>准备视频工具和其他安装方式</summary>

处理视频需要完整 FFmpeg（含 ffprobe、libass、libx264）。Windows 可运行 `winget install --exact --id Gyan.FFmpeg`。已安装 Homebrew 的 Mac 可运行 `brew install ffmpeg-full`。装好后再次运行同一个工作台安装器，它会补全视频依赖、安装 Chromium 并检查实际编码。macOS 也可以从解压目录运行 `/bin/bash ./install_macos.command`。

</details>

### 更新旧版

下载并完整解压新 ZIP，从新目录运行和首次安装一样的入口。默认应用安装位置和项目数据目录与原来相同。若旧版本使用了自定义项目目录，请在首次升级时传入原来的 `--data` 和 `--port`，后续安装会记住它们。旧应用代码会备份到应用目录旁的 `backups`。若有文件或任务正在处理，请等它结束后再运行安装器。

```powershell
.\安装工作台.cmd --data "D:\TalkingHeadStudio" --port 8767
```

默认项目目录都是 `Documents/TalkingHeadStudio`。独立应用代码和项目数据可分别指定。端口冲突时可传入 `--port 0` 自动选空闲端口。同一数据目录由一个工作台服务使用。要停止独立工作台，用安装后提供的应用 Python 运行安装目录的 `scripts/launch.py --data <项目目录> --stop`。

### 安装或更新 Codex Skill

独立工作台的用户可以另外安装 Skill。Windows 双击「安装更新Skill.cmd」，macOS 在解压目录运行 `python3.12 -X utf8 scripts/install.py`。已启动的独立工作台可以直接继续用。只登记 Skill 时，可给脚本加 `--no-launch`。Skill 安装到 Codex 的 `skills/talking-head-studio` 目录，并将旧版备份到项目目录里的 `install-backups`。安装后重新打开 Codex，使用 `$talking-head-studio` 调用。

从旧版 Skill 转到独立工作台时，先停止旧工作台，再把同一项目目录传给独立安装入口。Windows 的 V2.0.2 如果在运行，可先用新版的「安装更新Skill.cmd」更新旧服务。

### 源码运行

开发或试用时也可在解压后的目录自行创建 Python 环境，运行 `scripts/setup.py --install --smoke` 和 `scripts/launch.py`。可选组件应安装到运行工作台的同一个 Python 环境。安装器会显示「应用 Python」的完整路径。

### 按需启用

| 功能 | 如何启用 |
| --- | --- |
| 录音转写与自动字幕 | 选入视频后，按提示同意准备本地识别组件和语音模型。已有 SRT / VTT 可随视频一起导入。手动部署可运行 `.\.venv\Scripts\python.exe scripts/setup.py --speech`。 |
| 麦克风跟读 | 运行 `.\.venv\Scripts\python.exe scripts/setup_speech.py`，约下载 190 MiB 中文/英文流式模型。自定义了项目目录时，给这条命令传入相同的 `--data`。安装好后可本地识别。 |
| AI 润稿与语义分页 | 默认提交 Codex 待办，由 Agent 领取。也可在首页配置自己的 Chat Completions 地址、模型和密钥。手动编辑和基础规则排页可以直接使用。 |
| GIF 工厂轻动效 | 随仓库提供所需导出器。第三阶段导入透明 PNG，再生成 GIF。 |
| HTML Creator Studio | 授权嵌入文档提取与逐帧动画模块，无需另行安装。安装了 `pdftotext` 时使用 HTML Creator Studio 的 PDF 路径，否则使用内置 pypdf 提取。 |
| 剪映草稿 | 运行 `.\.venv\Scripts\python.exe -m pip install pyJianYingDraft==0.3.1`。Windows 剪映专业版 11.8 已实测打开、保存和重新导出。其他版本与 macOS 待验收。 |
| 用 ChatCut 继续剪 | 安装并启动 ChatCut 桌面版，连接 Codex 或 WorkBuddy 的本地 ChatCut 工具。 [ChatCut 桌面 Agent 指南](https://chatcut.io/docs/desktop-agent-workflows) |

Whisper 用于录制后的转写。提词器的实时跟读使用另一套本地模型，可以分别安装。

## 使用步骤

首页可以选择「有稿件」「有录音或视频」「只做口播素材」或「从空白开始」。点「继续创作」回到上次的项目和步骤，示例可以单独展开。

### 1. 写稿与录制

选择文件或粘贴稿件，检查分页预览，点「使用这些提词页」。在项目里可以调整页序、补画面备注。想改稿时点「想先润色稿件？」。使用 Codex 待办时可先用现稿，返回的建议由你决定是否采用。

点「打开提词器」，先在手机或相机上开始录像。右方向键或向前按钮先读下一屏，本页读完再翻页。需要时打开自动滚动或「跟我读」。最后点「录好了，导入视频」。

### 2. 整理视频

导入未剪的视频时选「原始录像」。点「连看这几处」依次观看停顿前后的画面和原声。点「看这段原片」对照，点「恢复这处停顿」立即重看，也可以撤销。想看完整效果就点「从头看整版」。满意后点一次「用这版，继续加字幕」。没有需要缩短的停顿时会直接打开字幕预览。录音文件可以识别成文字后转为提词页。

### 3. 字幕与导出

导入已剪的视频时选「已剪好，加字幕和画面」或「已剪好，只加字幕」。工作台会自动准备字幕预览。识别时避开明显的长静音，自动断句结合标点、停顿和上下句长度。随视频选入 SRT 或 VTT 时直接使用文件里的文字和时间，保留原有分句。逐句试听、改字，需要添加素材时在「这里加画面」中选择放图片、放演示、强调文字或加声音。需要拖动位置和调整多轨时再展开「精细调整」。

点「看成片效果」自动准备当前预览，已有有效预览可直接播放。「换一段预览」可以指定位置。「导出完整 MP4」保存完整视频，「用剪辑软件继续」展开外部剪辑入口。

回到首页可以继续提词、查看停顿、校对字幕或下载成片。视频正在处理时，首页显示进度，用原来的项目即可继续。用同一浏览器再次查看剪点或校字幕时，会回到上次的位置。关闭窗口后完成的导出可从首页下载。修改剪点、字幕或画面后，先更新预览，确认后再导出新版。

| 出片方式 | 之后还能改什么 |
| --- | --- |
| **直接导出完整视频** | 生成可发布的 MP4。要继续改字幕、音乐或动画内部，在工作台编辑后重新导出。 |
| **下载剪辑素材包** | 解压后按「打开素材包.md」导入。原素材、主画面、SRT、透明 MOV、独立音频和摆放时间表分开放。可在支持这些格式的编辑器里组装。 |
| **用 ChatCut 继续剪** | 点「存为剪辑待办」，把任务卡交给已连接 ChatCut 的 AI 助手。Windows 的 Codex 和 WorkBuddy 都已在 ChatCut 0.10.2 用本机工具实测组装、保存和导出，可继续剪主画面、改字幕、移动透明动画和调整音量。 |
| **生成剪映草稿** | 下载并解压，按包内「打开草稿.md」放到剪映专业版的草稿位置，再在剪映里继续剪。Windows 版剪映 11.8 实测确认字幕和声音可分开改，两个透明动画是独立片段。 |

外部编辑器里的透明动画可以移动、缩放和裁短，内部文字和关键帧在工作台改。更换编辑器时可参照预览，调整字幕外观和背景乐自动避让。ChatCut 和剪映由各自的导出设置决定分辨率。

继续修改时，重新生成与当前时间线对应的样片。点击顶部「打包工程」可导出稿件、字幕、轨道和素材。跨电脑继续剪辑时，勾选「同时打包当前原片和已有粗剪文件」。使用轻量包时，请在目标工作台重新关联原片。

### 使用自己的助手

在项目顶栏点「交给 AI」，选择助手、写要求、选择随任务带出的稿件或字幕。交给 ChatGPT、Grok 或「其他助手」时，可复制所选内容，回到工作台粘贴结果。工作台不会将原片附在任务卡上。

| 助手 | 如何接着原对话做 | 从新对话开始 |
| --- | --- | --- |
| Codex | 绑定过的项目可投递到已核验的会话 ID，失败时保留待办。 | 在项目目录启动新的 Codex，再粘贴任务卡。 |
| Claude Code | 在「选择原对话或新对话」记住会话 ID，按提示在项目目录执行 `claude --resume ID`。 | 启动 `claude` 后粘贴任务卡。 |
| Claude 客户端、ChatGPT、Grok Bot | 记住当前项目对应的私有对话网址。回到同一账号打开链接，再粘贴所选资料。 | 从指定服务的新对话入口打开。 |
| WorkBuddy、TRAE、TraeWork、其他助手 | 把任务卡粘贴进选定的原聊天。本机可用 CLI 或 MCP 时可以直接领取和回写。 | 在该应用点新对话，粘贴同一任务卡。 |

Claude Code、Claude 客户端及支持本地 stdio MCP 的编辑器，可运行 `python scripts/studio.py agent-config --agent claude-code` 获取当前电脑绝对路径的 MCP 配置。将助手名分别替换为 `claude-desktop`、`workbuddy`、`trae` 或 `traework`。使用自定义端口时，在子命令前传入 `--url http://127.0.0.1:端口`。工作台只在本机保存原对话地址。关于会话 ID 可参考 [Claude Code CLI](https://code.claude.com/docs/en/cli-reference)。

</details>

<details>
<summary><strong>Codex、WorkBuddy 与外部剪辑工具交接</strong></summary>

## 与 Agent 协作

本仓库根目录包含 [主 Skill](SKILL.md)。你可以直接使用浏览器工作台，也可以把整个仓库作为本地 Skill 安装到 Codex，并保持本机工作台运行。

### 把项目交给 Codex 或 WorkBuddy

1. 在项目上方点「交给 AI」，选 Codex 或 WorkBuddy，写下要处理的事，存为待办。
2. 点「复制任务卡」，粘贴到要继续的原对话。能访问本机工作台的 Agent 可以领取、读取任务当时的稿件和字幕，再把文字建议写回来。工具连不上时，可直接在原对话继续，回来点「粘贴 AI 的结果」保存。
3. 回首页的「AI 待办」查看结果。建议供你校对并复制使用。项目在这期间有改动时会提示先对照当前版本。

Codex 用户还可点「连接 Codex 原对话」，把连接指令粘贴到项目原来的 Codex 对话。核验成功后可点「继续原对话」，把任务排入该会话。项目待办会依次显示「已排队」「AI 已领取」「结果已返回」。WorkBuddy 可在原对话粘贴任务卡，使用本机工具领取并回写。

### 可选的本机工具连接

任务卡包含可供 Agent 执行的终端命令。也可以将 `scripts/agent_mcp.py` 配置为 stdio MCP，命令使用工作台的 Python，参数如下。Codex 选 `codex`，WorkBuddy 选 `workbuddy`。使用自定义端口时替换地址。 [WorkBuddy MCP 配置](https://www.codebuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Function-Description/MCP-Guide)

```text
/绝对路径/scripts/agent_mcp.py --agent workbuddy --url http://127.0.0.1:8765
```

稿件编辑器中原有的润稿和分页建议也可继续使用。提交这类待办后，可在 Codex 聊天内让它处理，再回到稿件编辑器确认采用。

```powershell
.\.venv\Scripts\python.exe scripts/studio.py status
.\.venv\Scripts\python.exe scripts/studio.py agent-list --agent codex
.\.venv\Scripts\python.exe scripts/studio.py drafts
.\.venv\Scripts\python.exe scripts/studio.py --help
```

使用自定义端口时，把 `--url http://127.0.0.1:8767` 放在子命令之前。项目编号与任务编号由 CLI 返回。

</details>

<details>
<summary><strong>常见问题、实测范围和第三方组件</strong></summary>

## FAQ

### 这句一直显示等助手，怎么继续？

量杯、电子秤、长尾夹和背包的配套演示由本机渲染，需要 Chromium，动画还需要 FFmpeg。若界面提示这版未生成，可以重新选择，或展开「更多做法与风格」改搭库内物件。对于交给宿主现做的素材，在原句卡点「复制制作待办」，粘到有相应工具的本机助手对话。图片需要宿主提供生图，逐步演示使用内嵌 HTML Creator Studio 与 Chromium，动态贴纸使用内嵌 GIF 工厂。助手交付真实文件后，原卡会显示可采用的小样；也可点「换效果」立即挑现成动效或库里的物件。已配置的纯文本模型可以选句和拟定制作要求。

### 换了一版，导出的是哪一版？

原句卡点「采用新版」才更新素材包。试新效果时可以保留已用版，采用后也可以恢复上一版。跳过的卡不进包。图像生成保留 PNG 和宿主提供的源件；HTML 演示可改网页源文件，库内模型可改 GLB，矢量贴纸可改 SVG。MOV 保存已渲染的画面。


**为什么先看到「本机初选」，接下来要做什么？**

粘贴整篇稿后，本机先按句式生成一批可用的小样。通过原对话专属入口进入时，可以直接等 Codex 回复。普通入口首次使用时，点「复制待办给 Codex」并粘贴到要继续的对话。回来后页面会自动更新，之前采用或跳过的选择会保留。只有清楚的问候和结束语时，助手也可以建议保留纯口播。


### 没有模型密钥，能工作吗？

可以手动编稿、用规则分页、编辑时间线，并用已有字幕出片。AI 润稿可以由当前 Agent 处理待办；本地转写和实时跟读各自使用本地模型。

### 麦克风有音量，但文字不亮怎么办？

先检查跟读模型是否安装，然后在「麦克风与语音测试」里选择实际使用的设备并试读一句。若内嵌浏览器无法采集，改用 Edge 或 Chrome 打开工作台的本机网址。长段稿件可手动定位或翻页。

### 剪短的地方太急，怎样改回来？

在「连看」里点「看这段原片」，会从同一处停顿前开始播放，方便对照说话和演示动作。点「恢复这处停顿」就能马上看保留后的效果；点「撤销恢复」再试短版。选择会保存在项目里。回看全部改动后，点一次「用这版，继续加字幕」即可。

### 为何不能直接点「导出成片」？

点「看成片效果」会自动准备当前预览。改过剪点时，就地更新剪辑预览并试听。遇到待补画面时，可以选择文件，也可以在本次导出中略过。满意后点「导出完整 MP4」。

### 我的原片会被覆盖或上传吗？

工作台生成新的粗剪和成片文件，原素材保留在本机。使用外部模型服务进行润稿或分页时，提交的稿件会发送至自行配置的服务地址。使用其他 Agent 的在线工具时，按需明确选择要交接的资料。

### 已经有精剪软件，能继续在那里编辑吗？

可以下载「剪辑素材包」，在你的软件里按时间表摆放字幕、动效和声音。已配置 ChatCut 的用户可以交给助手搭建可编辑项目。剪映专业版用户可以选择草稿。

### 换一台 Windows 或 Mac，怎样带走整个项目？

在项目菜单点「备份项目」。选择完整包会带上原片和已有粗剪。轻量包包含稿件、剪点、字幕、时间线和素材，换机后再选择原片。打开另一台电脑的工作台首页，点「导入工程包」，选择 ZIP。新轻量包会核对原片的文件内容。遇到旧包时，请选回原来的文件并试看确认。迁移后先看新预览，再确认导出成片。

打包时可以勾选「附带 AI 文字待办和已返回的建议」。已返回的建议可在迁入工程的「AI 待办」里查看。未完成的待办先点「重新交接」，再连接原对话或复制任务卡。原设备的对话绑定和领取凭证保存在原设备。

### 装完后找不到项目，或者提示端口被占用？

确认打开的是原来的项目目录。以前用过 `--data` 的，请继续传入同一个路径。如果两个工作台入口都在运行，先从原入口停止使用该目录的实例。其他程序占用端口时可用 `--port 0`。服务日志保存在项目目录的 `server.stderr.log`。macOS 启动入口另写入 `launcher.log`。

### WorkBuddy 怎么把任务交给 ChatCut？

先在同一台电脑打开 ChatCut 桌面版，并连接 WorkBuddy 的本机 ChatCut 工具。在工作台的预览后选「用 ChatCut 继续剪」，选择 WorkBuddy，把任务卡粘贴回原对话。WorkBuddy 领取后读取本机素材与时间线，完成后可把 ChatCut 项目名和 ID 写回待办。如果缺少本机 ChatCut 工具，可保留待办和素材包，连接后再试。 [ChatCut 官方 WorkBuddy 指南](https://chatcut.io/workbuddy)

### 这次实测了哪些电脑和功能？

V3.10 在 Windows 浏览器里用同一条 26 秒口播连看了两处剪点，对照原片、恢复停顿并撤销，再保留第一处停顿。校对字幕后导出 22.03 秒。已剪视频直接进入字幕预览，导出 26.00 秒。两份成片均为原画幅 480 × 640。

V3.9 在 Windows 浏览器用同一份录制验证了两条路径的疑点试听、片头到片尾连续改字、同名词替换与撤销、刷新后继续以及一次集中试看。原片里「以上是我的初代贾维斯」整句从 13.35 秒显示到 16.15 秒。剪掉长停顿后，同一句出现在 8.65–11.45 秒。

V3.8 在 Windows 浏览器用同一段 26 秒中文口播走完两条路径。只加字幕保留 26.00 秒；原始录像在试听确认后剪去停顿，导出 21.30 秒。两次都用本机 Whisper medium 识别，在首句附近打开 10 秒预览，点一次导出并下载完整 MP4。两份成片均通过音视频完整解码。

V3.7 的 Windows 浏览器验收用了真实口播节选和配套字幕。由录前备注先试文字、再把 PNG 做成动图，只在采用后写入时间线。随后生成从中段开始的短预览，改当前字幕、替换画面并导出；同一段视频也从「已经剪好，只加字幕」直接导出。两份 MP4 均已完整解码。

| 环境 | 已实测 | 待实测 |
| --- | --- | --- |
| Windows x64 | 全新环境用安装包内的 Python 启动工作台。ZIP 安装和升级、中文渲染、三阶段与工程迁移均已跑通。本机用 Whisper 转写中文后完成粗剪、校字幕和导出。C920 实体麦克风有输入电平，识别服务已连接，停止后释放设备。 | 其他麦克风型号和用户的实际录音环境。 |
| macOS 15 Apple 芯片 | 在 GitHub Mac 虚拟机挂载 DMG，安装随包的 Python，从映像运行应用并读取工作台版本。通用 ZIP 另测了升级、三阶段和工程迁移，使用带时间戳的测试素材完成实际剪切与编码。 | 实体 Mac 的 Finder 首启、麦克风授权与跟读、本机 Whisper、ChatCut 和剪映。 |
| Intel Mac 和 Windows 11 ARM | 两种架构的虚拟机均已从稿件创建项目并导出独立 HTML 提词页。 | 原生安装包的完整安装体验和视频三阶段。Windows 桌面包目标为 x64。 |
| Windows 上的 WorkBuddy 与 ChatCut | V3.5 在 WorkBuddy 原对话领取待办，在 ChatCut 装配主画面、字幕、两条透明动画和独立音效，改字、保存、导出 MP4 并回写。V3.6 另测了工作台待办、回写与交接包。 | Mac 上的相同组合、其他客户端版本。 |

Windows 与 Apple 芯片 macOS 已用完整包、轻量包和 v1 旧包做双向迁移，每次都保留稿件、剪点、时间线和校对过的字幕并重新导出 MP4。验收使用合成素材，在 GitHub Actions 执行。 [双向迁移验收记录](https://github.com/shynloc/talking-head-studio/actions/runs/46023618284)

### 怎样从正在看的那句话开始改？

预览中的「有几处建议听一下」可直接听剪后对应的口播。选择一句，听原声、改错字，或确认原文后继续；下拉框也可跳到全片任意一句。改字会自动保存。多处名称写法相同时可点「统一改一个名称」，核对匹配的句子后一起改，也可以撤销。点「改完了，一起试看」会一次生成带新字幕的完整预览，连播修改处，还可切回连续播放。满意后点「导出完整 MP4」，工作台保存刚看过的完整视频。画面仍可从暂停位置单独调整。

### 录制前留的画面备注在哪里？

写稿时展开「加画面备注」，为一句口播选类型、填写内容。生成字幕后，能对应到口播的备注会出现在那句字幕旁。点「试看」看实际短片，再选「采用」「换一个」或「跳过」。漏说、重复或改词导致定位不准时，先选一句。可选已导入的图片、视频或声音，用 PNG 做轻动图，或试步骤动画及文字提示。单独的「录制提醒」供录制者阅读。

### 已经剪好、只想加字幕怎么办？

在导入窗口选择「已剪好，只加字幕」，选入或拖入视频。已有 SRT 或 VTT 时可与视频一起放入，工作台直接使用里面的文字和时间。自动字幕优先使用本机模型，缺少工具或模型时会先询问，准备好后继续。预览从第一句附近开始，同时显示预览区间和完整时长。满意后点「导出完整 MP4」。只加字幕保留主画面与原声，隐藏额外画面和配乐。在字幕页取消勾选可恢复完整编排。

## 第三方组件

- [GIF 工厂](https://github.com/WoYun520/gif-factory) 的轻动效导出器，保留 [MIT 许可](vendor/gif-factory/LICENSE)。
- [Vditor](https://github.com/Vanessa219/vditor) 的本地静态资源，保留 [MIT 许可](assets/workbench/vendor/vditor/LICENSE) 及其分发文件中的第三方声明。
- HTML Creator Studio 核心模块经维护者授权嵌入，来源和版本见 [NOTICE](vendor/html-creator-studio-core/NOTICE)。
- 字幕、GIF、流程卡片和提词器使用随工程分发的 Noto Sans CJK SC。字体来源见 [NOTICE](assets/workbench/fonts/NOTICE)，许可见 [OFL 1.1](assets/workbench/fonts/OFL.txt)。分享离线提词时请使用完整 ZIP。
- Whisper 模型、sherpa-onnx 模型、FFmpeg 和 Chromium 按需从各自渠道安装。

第三方组件的许可适用于对应文件。主项目的源码公开可查看，主项目许可由维护者另行声明。


### 如何重新制作系统安装包？

从已提交的发行源码运行 `python scripts/package_release.py --output dist`，再运行 `python packaging/build_installers.py windows --archive dist/talking-head-studio-v3.22.0.zip --out native`。Mac 构建时将平台参数改为 `macos`。构建器使用 Python 官方安装程序及固定 SHA-256。Mac 应用包含 Intel 和 Apple 芯片可执行文件。[Python 安装程序来源](https://www.python.org/downloads/release/python-31314/)

有 Developer ID 的发布者可在 Mac 钥匙串中配置签名身份和 notarytool 配置，构建时提供 `--identity` 与 `--notary-profile`。发布流程会分别签署应用和磁盘映像，等待 Apple 接受并附加公证票据。GitHub Actions 可通过仓库 Secrets 配置相同流程。[Apple 公证说明](https://developer.apple.com/documentation/security/notarizing-macos-software-before-distribution)

</details>
