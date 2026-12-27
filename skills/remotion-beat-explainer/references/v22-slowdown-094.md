# v22 · 0.94×整体慢放（当前最新交付）

## 0. 用户需求 & 选择

用户：「整体上来说，画面切的太快了，把音轨的节奏放慢，就是背景音乐的节奏稍微放慢一点，然后画面也随之变慢。先把放慢的音轨生成我来听。」
→ 先做了 **0.94×/0.92×/0.90×** 三条 Rubber Band 慢放试听（pitch保留，统一 −14.9 LUFS）→ 用户选 **0.94×**。
→ v22：把v21全部内容整体按0.94×变速，音轨 + 画面 + 字幕 + 转场 + HUD 一起。没有删内容。

## 1. 数字

- old v21 3002f / 100.066667s / 120.324 BPM → new **3194f / 106.466667s / 113.105 BPM**；倍率0.94；音高不变。
- old→new frame = round(old/0.94) for boundaries；新帧时钟：`old = new * 0.94 + 0.45`（+0.45是为了让所有边界对到最近整数帧，误差<半帧；不加会让关键时刻最多晚1帧31ms）。 
- `LoveBrainV22` duration3194; `src/v22/LoveFilmV22.tsx` 复制v21画面，`useCurrentFrame`→`const rawFrame=useCurrentFrame(); const frame=rawFrame*0.94+0.45;` 所有子组件都用这个虚拟frame。**`ScreenFinish`要传 `rawFrame`**，因为它的 grain−{frame%6}.png 只能是整数；传浮点frame会404。 
- 新 audio `public/audio/v22-full-mix.wav`：直接用用户已听的 `交付_恋爱脑_慢放音轨试听_v22/恋爱脑_音轨慢放0.94x_试听.wav`（−14.9 LUFS, TP WAV−1.8），末尾补 **613 samples=13ms** 零静音到3194帧长度。总长106.466667s。 
- 成片解码：−15.0 LUFS / TP−2.3 / LRA5.4；lag0ms / corr0.999569；样本5,110,400。
- 标题：原drop onset慢放后实测17.37s；标题F521=17.3667s → −3.3ms。 
- 尾段过渡原v20的4.0s→**4.2553s**，cut F2781=92.7s；整体慢放并自然收尾。 
- 边界新帧：reward712 / wait_end807 / dopamine1030 / intermittent_end1126 / prefrontal1349 / night_end1444 / attachment1683 / checklist2033 / epilogue2303 / outro2781。全部motion peak offset0（validation验证）。 
- 标题运动峰值F52116.38全片第一（原v21 F490→new521）。31张字幕连续；`all_passed=true` 30/30；MP4 **208,735,046B**。 
- 全片分镜/章节：0–521 hook；521–649 title；649–712 teaser；712–1030 reward；1030–1349 dopamine；1349–1683 prefrontal；1683–2033 attachment；2033–2303 checklist；2303–2781 epilogue；2781–3194 outro。内容同v21（故事化中段/一页清单/手机续集），只是整体变慢。

## 2. 用户先选音轨的流程

- `scripts/build_slow_audio_preview.py` 用 Rubber Band (`tempo=0.94`, `pitch=1.0`, `pitchq=quality`, `transients=crisp`, `window=standard`, `smoothing=off`)；三条0.94/0.92/0.90 都统一归一化到 **−14.9 LUFS**（不同tempo使TP上升到−0.9/−0.6/−0.3，所以统一压到−14.9才保证TP≤−1）。输出到 `交付_恋爱脑_慢放音轨试听_v22/`（三个WAV+MP3+说明）。 
- 0.94 106.45s/113.1BPM；0.92 108.77s/110.7；0.90 111.19s/108.3。推荐0.92但用户选0.94。 
- 用户选择后才着手画面；v22使用0.94试听WAV原封不动，只补13ms。 

## 3. 校验/文件

- `validate_v22.py` 是从validate_v21复制修改：检查3194帧/106.4667s；title drop探测范围改16.0–19.5s（慢放后onset17.37）；title frame521；tail_edit frame2781；boundaries全部新帧；删掉与v17同源对比；TPreport读 `v22-full-mix.wav`；有check `slowdown_094_scaled_4s_crossfade`（A.original_edit_scaled）与`slowdown_is_the_chosen_094_preview`。all_passed30/30。
- v22 MP4 208,735,046B；SHA256 computed on delivery (not necessary in ref). 
- 交付目录 `交付_恋爱脑_100秒正片_v22/`：mp4（file名还是“100秒正片_v22_1080p30.mp4”，是命名习惯；实际106.4667s）、报告、`v22_0.94x音轨_完整.mp3`、`v22_中段三个故事.jpg`、`全片分镜速览.jpg`、`节拍与声画同步图.png`、校验/时间轴/音频统计、`声音轨_最终混音.wav`、沿用v19图（清单/手机续集/封面）、`恋爱脑_v22_100秒完整工程包.zip`（160 entries, ~302MiB）。 
- 新脚本：`build_v22_audio.py`, `export_v22_timeline.py`, `render_v22_stills.mjs`, `encode_v22.py`, `validate_v22.py`, `make_v22_beatmap.py`, `make_v22_storyboard.py`, `make_v22_middle_sheet.py`, `make_v22_report.py`, `package_v22.py`。 
- 试听文件夹`交付_恋爱脑_慢放音轨试听_v22/`保留（用户选0.94）。 
- v21(原速)、v20、v19、v18、v17、v16 都保留。

## 4. 教训

- 用户说慢、要“音轨先给我听”时：只生成音轨，不要提前改画面；给 3 个倍率 +统一响度，等用户选。 
- 全局慢放最好用**虚拟时钟**重渲，不要用ffmpeg setpts（会重复帧、破坏流畅）。Remotion所有frame-based组件用同一虚拟frame；唯一要传真实整数帧的是依赖 `frame % 6` 选grain图的`ScreenFinish`。 
- 缩放边界取整要选偏移，让每个caption/chapter边界落在最近整数帧；v22 δ=0.45（可行区间0.42–0.48）。之后validate全部边界motion peak要offset0。 
- 如果改倍率，按同样流程重生成音轨/时间轴/渲染/validate；不要直接套旧帧号。
