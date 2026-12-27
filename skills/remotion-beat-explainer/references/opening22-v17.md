# v17 · 独立 22 秒开头（当前最新交付；旧 v16 99.7s 整片保留）

> **读这一份之前**：`references/brief-style.md` / `timeline-audio.md` / `animation-library.md` 里的 99.7 秒数字、F539 标题、12 cue/25层等，属于 **v13–v16 完整正片**；它们仍是旧整片的有效文档，但 **不是当前 v17 开头的时间轴**。本轮开始按用户重新规划，只做 22 秒开头。

## 1. 用户在 Q&A 里确认的方向

- **音源**：用户最初给的完整 `kitt - We Never [mqms2].mp3`，**从 0:00 原速播放**；不再用 62.203–161.903s 片段，**不保留 v16「把成片 1:06–1:10 搬到标题」换轨**。
- **这一轮只做 0–22 秒开头**；后面的正片内容以后再说（不要把旧 v16 的 99.7s 内容强行接在这22秒后）。
- **0–17秒钩子**：只用**手机故事**，情节更丰富；不用三套系统/大脑/其他内容。
- 原本要求“18秒出标题”；核对原曲后用户改选：**“改用原曲 16.0秒的 drop 当标题”**。实测 drop 首击=原曲 **16.325s**，所以钩子到 **F490/16.333s**，标题 **F490–F610/16.333–20.333s（4s）**。
- 最后 0–22s 的分配：用户选 **“标题4秒，最后2秒接入下一章引子”**，所以 F610–F660（20.333–22.0s）是 **01 奖赏回路** 电路板引子。 

## 2. 固定帧表（660f / 22.0s / 30fps）

| 段 | 帧 | 秒 | 内容 |
|---|---:|---:|---|
| hook | 0–490 | 0–16.3333 | **只有手机故事**；8 拍/8 张字幕；没有任何三套系统/大脑 |
| title | 490–610 | 16.3333–20.3333 | 《恋爱脑》标题；**原曲 16.325s 真实 drop 作为音乐**；248px / halo / 过冲 / 冲击环 / F549、F579 两次外拍脉冲；F580–610 退出 |
| teaser | 610–660 | 20.3333–22.0 | 01 奖赏回路 电路板（八边形 REWARD 芯片 / 8条走线 / 24电流点）；“TO BE CONTINUED”；字幕“下一章：奖赏回路——为什么偏偏是 TA？” |

- 总时长 22.0s = 660 帧；最后可见帧 F659。`src/opening/timing.ts` 中定义。
- 拍点：由原曲80.157s锚点外推；120.324 BPM，beat=0.4986524s；anchor=**0.372616s**；0–22s内44个完整拍点。 
- 钩子边界 `HOOK_BOUNDARIES=[0,56,116,176,236,296,356,416,490]`，每个都是音乐拍点（F56=beat3等，F490≈beat32）。
- 标题 drop：20ms RMS 15.6–16.30s约−20.7dB；16.32s−7.1dB；16.34s−3.7dB。validation 在解码成片测得 onset **16.325s**；F490=16.3333s → **+8.3ms**（<半帧）。

## 3. 钩子8张字幕（`OPENING_CAPTIONS`，44px / 底部 / 最多2行）

| 帧 | 字幕 |
|---|---|
| 0–56 | 你发去 **3 段小作文**，半小时后，只等来一个字：「嗯」。 |
| 56–116 | 你把这个「嗯」读了 **12 遍**：是困了、在敷衍，还是我哪句说错了？ |
| 116–176 | 你点开 TA 的主页又退出，从**三年前的点赞**，一直翻到昨晚的步数。 |
| 176–236 | 你写下「那我们算了吧」，删掉；又改成：**「刚刚是我太敏感了。」** |
| 236–296 | 手机一亮，你 **0.3 秒**抓起——结果只是电量提醒。 |
| 296–356 | 你决定不回了。把手机扣在桌上，**三分钟后**又翻回来。 |
| 356–416 | 你拉着朋友复盘：一个「嗯」，分析出**三种语气、八种走向**。 |
| 416–490 | TA 终于回了：「**刚睡着了**。」你盯着屏幕：那我这一晚，在跟谁演？ |
| 490–610 | 不是蠢：是**奖赏回路**劫持了注意力。 |
| 610–660 | 下一章：**奖赏回路**——为什么偏偏是 TA？ |

10 张字幕（8 hook + title + teaser）就是 v17 全部底部字幕；`SubtitleBar` 仍用 44px/1580宽/最多2行/当前卡淡入。

### 手机故事真正在屏幕上发生的事

- **P1 0–56 发送/等回**：3 个红色发出气泡“今天好累…”/“你在干嘛？”/“晚安。”依次发送→“已读”→“对方正在输入”三点→收到「嗯」气泡（轻微脉冲）；23:47。
- **P2 56–116 读12遍**：「嗯」放大居中；计数器 “第 N 遍” 从1滚到12；“同一个字，越读越不像字”；三个解读标签依次出现：是困了？/在敷衍？/是我说错了？（最后一个暖红描边）。02:17。
- **P3 116–176 翻主页**：换成 TA 的主页（cover / 头像 / 128关注·36粉丝 / 1,204次访问 / 动态·点赞·步数 tab）。“3年前→昨晚”的时间轴红点滑动；左卡“3年前·点赞”+红心（“你翻到最下面那条”），右卡“昨晚·步数”7根柱（12,364步）。“越翻，越像在找什么”。
- **P4 176–236 草稿**：聊天框里逐字打出“那我们算了吧”，又逐字删掉；重打成“刚刚是我太敏感了。”；最后以红色气泡 SENT。 
- **P5 236–296 电量提醒**：手机在屏幕内抖动；锁屏02:17，“电量不足9%”通知卡从上方滑入；出现大号“0.3 秒 / 你就抓起了手机”；“SWIPE UP TO CHECK · STILL NO REPLY”。
- **P6 296–356 手机扣桌**：手机翻面成背壳（3枚镜头），右侧“3′”计时环从0走到满；之后翻回聊天（“3 分钟 / 像三个小时”，嗯气泡仍在）；InputBar“我该说什么？”。
- **P7 356–416 朋友复盘**：变成通话界面“朋友 / 复盘热线·通话中 / 03:12·免提”，头像“友”，22根波形条，静音/免提/挂断三键；手机左边3个语气标签，右边8个分支圈01–08（07红圈亮），标题“走向×8”。
- **P8 416–490 反转**：“对方正在输入…”→信息“刚睡着了。”到达（红冲击环 + 飘z z z）；“你等了一整晚的答案”；下方只打得出“……”；“02:17 / 'I JUST FELL ASLEEP.'”。

**视觉主体只有一个**：一台350×694的手机，位于770×730舞台中央（屏幕 x226..544,y33..697；动态岛; home indicator）；底色/暗角/灰粒子与旧片一致。没有大脑、没有三套系统、没有图表、没有第二主体。 

## 4. 标题和引子

- 标题：复用旧 `TitleScene`，但传 `at=490, exitFrame=610, pulseAt1=549, pulseAt2=579`。视觉与v13标题一致：248px 居中片名，顶部只用《恋爱脑》三字，光环蓄势从约F480开始；F490 slam（缩放从1.26过冲回弹、11px模糊→清晰、冲击环/射线/闪白）；F580→610 字向外散开退场。
  - `TitleScene` 内部旧的 `beatPulse`（基于老整片anchor）只影响很细的光晕呼吸；真正关键的 slam、两拍脉冲都是按 v17 传参/帧精确（F490/F549/F579）。若要彻底原生，可另建 opening title helper；目前验证F490为全片运动峰18.05。 
  - 标题的爆炸音完全来自**原曲16.325s drop**；**没有任何 SFX**。 
- 引子（F610–660）：`OpeningTeaser.tsx`，与v13奖赏电路板同源的视觉但压成50帧：8条走线在F612–F630画出→pad亮→3点/线电流脉冲→芯片0.82→1.0充电→F637起红环扩散→F651→660整体淡出；芯片“REWARD / 奖赏回路 / SWITCH ON”。中心385,365。
  - 底部字幕“下一章：奖赏回路——为什么偏偏是 TA？”；结束“TO BE CONTINUED / 01 · REWARD CIRCUIT”。 
  - 此 teaser 不是完整奖赏章；用户在22秒处只要“下一章引子”。不要把旧 v13 的全部奖赏章节（电路板→VTA→fMRI）塞进来。

## 5. 音频（v17 最重要）

- `scripts/build_opening22_audio.py`：从 `assets/source-music.mp3` 用 ffmpeg 解 **0–22.000s** 至 `analysis/opening22/source-0-22-raw.wav`（48k stereo float）。
- 处理：整体 **−4.1 dB**（`GAIN_DB`），**4ms淡入**，**350ms淡出**，无EQ/变速/拼接/无SFX、无v16 swap。输出 `public/audio/opening22-mix.wav` 16-bit，1,056,000 samples=22.0s。 
- 成片（validation解码）**−13.0 LUFS / TP −2.7 dBFS / LRA 3.5 LU**；音画 lag **0.0ms**、corr **0.999757**；文件10,488,940B。 
- 原曲结尾自然还没结束（22s就是被截在 drop 中段），所以末尾350ms做淡出；不是自然全曲结尾。 
- **不要**把旧标题 SFX 或 v16 的 `music_title_swap.wav` 带进来；v17没有 `sfx-stem` 或 cue。`analysis/opening22/audio_stats.json`记下全部。 
- 「0–17秒钩子」的最终实现是 **0–16.333s**（因为用户改选了原曲16s drop 当标题）；在报告里写清这一点，不要把17秒硬塞到22秒里。

## 6. 校验（`scripts/validate_opening22.py` → `analysis/opening22/validation.json`）

- 规格：22.000s / 660帧 / 1920×1080 /30fps/16:9/ H.264 High yuv420p / AAC48k stereo；`all_passed=true`。
- 音画：lag0ms，corr .999757；loudness −13.0 LUFS、TP−2.7、LRA3.5。 
- drop：validation 解码成片测 onset 16.325s；标题F490=16.3333；**+8.3ms**；`title_on_drop_within_half_frame=true`。 
- 运动峰（JPEG 帧缩到160×90 Luma MAE）：**F490=18.05 全片第一**，F491=13.25，F492=7.91，F610=5.69（引子启动），F608=4.53，F607=4.31，F609=4.08，F606=3.91，F493=3.66，F605=3.31。 
- `title_motion_peak_on_490=true`; `title_is_top_motion=true`; frame file count660。
- 没有旧整片的“12 SFX cue 运动窗”校验：v17音乐直出无SFX。不要照抄旧验收项。 
- **Remotion sequence格式**：660帧（<1000）输出 `element-000.jpeg`…`element-659.jpeg` **3位补零**；`encode_opening22.py`要用 `element-%03d.jpeg`。旧2991帧整片才是4位。 

## 7. 文件/渲染

- 新源码：`src/opening/timing.ts`, `OpeningChrome.tsx` (OpeningBackdrop/OpeningHud), `OpeningPhoneHook.tsx`, `OpeningTeaser.tsx`, `Opening22.tsx`; 在 `src/Root.tsx` 注册 `LoveBrainOpening22`（duration660），旧 `LoveBrain`仍存在。 
- 新脚本：`build_opening22_audio.py`→`export_opening22_timeline.py`→`render_opening_stills.mjs`（检查frame）→全量render→`encode_opening22.py`→`validate_opening22.py`→`make_opening22_beatmap.py`→`make_opening22_storyboard.py`→`make_opening22_report.py`→`package_opening22.py`→copy zip。
- 全量渲染：
  `node .\node_modules\@remotion\cli\remotion-cli.js render src/index.ts LoveBrainOpening22 out/opening22-frames --sequence --frames=0-659 --image-format=jpeg --jpeg-quality=100 --browser-executable="<path-to-Edge>\msedge.exe" --concurrency=4 --log=info --overwrite`
- 交付：`交付_恋爱脑_22秒开头_v17/`：`恋爱脑_22秒开头_v17_1080p30.mp4`、报告、封面（F550）、`手机钩子与标题分镜速览.jpg`（38格）、`节拍与声画同步图.png`、`校验报告.json`、`节拍时间轴.json`、`音频统计.json`、`声音轨_最终混音.wav`、`声音轨_原曲0到22秒_浮点原始.wav`、`恋爱脑_v17_22秒开头完整工程包.zip`（95 entries, ~60.5MiB）。 
- 旧 v16 整片及其全部文件保留；不要覆盖它。不要把旧交付包进 v17 zip。 

## 8. 如果用户继续改这22秒开头

- 先读 `src/opening/timing.ts` + 对应组件；所有时间用帧常量。
- 如果想改钩子长度：钩子必须结束在标题前 F490；标题落点原曲drop首击16.325s不随意动；边界字幕要从拍点重算。
- 若改音频：只需重新 `build_opening22_audio.py` → encode→validate（画面不用重渲）。不要引入旧 v16 的 swap / 合成标题SFX，除非用户明确要求。
- 若用户说“从头”：就是原曲0:00，不是62.2秒clip；这一行必须保持。
