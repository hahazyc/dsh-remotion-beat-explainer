# v23 · 修掉旧机制图回闪 + 中段三个故事换成非手机静物（当前最新交付）

## 0. 用户反馈

1. “44秒的时候出现手机之前仪表盘突然蹦出来了，这个怎么回事，改掉。前面27秒也是，那个线路图也蹦出来了。其他地方也有这个问题，改掉。”
2. “而且中间穿插的故事不一定是要手机，可以是别的。全弄成手机容易视觉疲劳，丧失看的兴趣。”
3. 随后补充：“别太雷人，构图和视角得让人看着舒服。”

## 1. v23 的两处修复

### A. “蹦出来” bug（旧层透出/提前预淡）
- root cause：v21/v22 的 `MiddleStoryHooks` 根节点带 `opacity: fadeIn*fadeOut`（前7后8帧），背后旧 content layer 还在渲染 → 故事开头/结尾时旧机制图（VTA线路图、PFC仪表盘）从下面透出来；而且旧章节的 crossfade opacity 本来在 boundary−15 就起（`B1−HALF`等），所以下一章 UI 在故事开始前已淡入。
- v23 修复（`src/v23/LoveFilmV23.tsx`）：
  1. `const midStoryOn=isMiddleStoryFrame(frame)`（virtual old-frame是否在 [669,759) ∪[968,1058) ∪[1268,1357)）；给旧内容层 `zIndex:10` 加 `opacity: midStoryOn ? 0 : 1`。
  2. v23 的 `MiddleStoryHooks` 根节点 `AbsoluteFill` **没有 opacity 淡入淡出**，窗口内始终全不透明（含自己的 `OpeningBackdrop`）；内部元素可做 enter 动画。
  3. 在 v23 master 里，Reward / Dopamine / Prefrontal 三块的渲染 gate 从 `of >= B1-HALF` 等改成 `of >= B1` / `of >= B2` / `of >= B3`，不再提前淡入下一章机制图（否则会在故事之前露出）。
  4. 其余章节没改。Animation motion peak 仍全在边界帧 offset0（validation 30/30）。
- 验证：边界 stills：712 是新时钟静物（前帧711是 teaser reward circuit），807 是VTA（前806时钟），1030 是日历（前1029 Reward TA照片），1126 是想要vs喜欢柱状（前1125日历），1349 是night静物（前1347/1348仍是Dopamine，不是仪表盘），1444是PFC仪表（前1443night静物）。

### B. 中段三个故事改成非手机静物 + 构图别太雷人

| 窗口（旧virtual time→新frame） | 画面 | 接回机制 |
|---|---|---|
| 669–759→**712–807** | **桌钟、凉茶**：大圆钟从23:47→00:17；背景有茶蒸汽消散；左上小纸签「你发去／在干嘛？」，右上回签「TA 00:17／在忙，晚点聊。」；`STORY 01 / 等一条回复`标签。 | F807 RewardScene from VTA→伏隔核 theme. |
| 968–1058→**1030–1126** | **两日台历**：左页 周五23:47，消息「周末有空吗？」→「有啊，你想去哪？」+红「秒回」；右页 周六23:10，已读·昨天，09:00→23:10刻度线，一整天没消息，深夜才回「刚看到。周六可以。」+「再等五分钟…」。 | F1126 Dopamine wanting-vs-liking bars then uncertain wheel. |
| 1268–1357→**1349–1444** | **凌晨1:47床头静物**：平视居中：床头柜、圆钟(01:47)、水杯、合上的书、月亮；两个念头签「他什么意思？」「我是不是说错了？」；**没有脸、没有眼睛、没有手机**。 | F1444 PFC brake gauge then decline chart. |

- 用户补充“别太雷人，构图和视角舒服”后，**把之前设想的‘被窝里睁开的眼睛’删除**，改作床头柜静物；平视、居中、对称，左侧水杯右侧书；不画拟人角色。所有新场景仍然不用手机 UI。
- 第三段字幕改：“凌晨 1:47。你明知该睡，脑子里还在转那几条消息。”（旧是“又点开了对话框”）。其余30张字幕不变；`src/v23/captions.ts`基于V21_CAPTIONS map改一条；31张连续。
- 画面窗口静物有各自的入场小动画（clock arc/分钟指针，台历数字/Waiting dot, thought bubbles, etc），但都是静物，没有手机内 UI。

## 2. 技术参数/文件

- **v23 = v22 timing/audio**：3194f/106.4667s/30fps/1080p；−15.0 LUFS decoded /TP−2.3/LRA5.4；lag0ms/corr0.999569；BPM113.105。
- **Old content master** kept for attachments etc. New src: `src/v23/LoveFilmV23.tsx` copy of v22 + mid gate edits; `src/v23/MiddleStoryHooks.tsx` completely rewritten non-phone; `captions.ts` one text change; `ToolsEpisode.tsx` copied. Root new **LoveBrainV23** duration3194。
- **Important**: Still `rawFrame = useCurrentFrame(); frame = rawFrame*.94+.45`; `ScreenFinish frame={rawFrame}`! Do not pass float to grain filename.
- Validation from v22 copy: just paths v23-frames/v23-preview, audio same v22; captions31; boundary dict same new frames (712...2781); allpass30/30。
- New scripts: export_v23_timeline.py / render_v23_stills.mjs / encode_v23.py / validate_v23.py / make_v23_beatmap.py / make_v23_storyboard.py / make_v23_middle_sheet.py / make_v23_report.py / package_v23.py。
- Delivery `交付_恋爱脑_100秒正片_v23/` — MP4 205,245,261B, report, `v23_中段三个故事.jpg`, storyboard, beatmap, validation/timeline/audio stats, mp3 0.94x, wav same v22, etc, zip。
- **Re-render**: changed night visual after initial v23 render, used partial Remotion frames=1349-1443 (95f), then encode_v23/validate_v23 again. Full v23 render earlier okay. Always re-validate after partial.
- Old v22/v21/v20/v19/v18/v17/v16 preserved。

## 3. 注意

- 同一诉求不要整体重做；v23只动中段3个story窗口和相应字幕/透叠；audio/timing/全片都不变。
- 用户对“雷人”很敏感：静物/台历/钟表可以，别做拟人化眼睛之类。构图前视、稳定、均衡；避免猎奇角度。
- v21中的故事化中段思路继续保留：每段故事之后立即接机制图解释同一件事；不是放一个无关插片。
