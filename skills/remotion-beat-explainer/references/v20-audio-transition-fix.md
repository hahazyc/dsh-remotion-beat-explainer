# v20 · 只改音频：修 F2614（1:26–1:27）突兀的“结尾切换”

## 0. 用户反馈 & 根因

- 用户：「正片1:26–1:27秒处那个音乐怎么这么突兀，切的太突兀了。」
- 在 v18/v19 里，这个位置是 **F2614 = 87.1333s**：原曲主体到此处后 0.25s 等功率短交叉淡化接入原曲自然尾声（源148.9697–161.9030s），总长100.0667s。
- 根因：**0.25s 的过渡太短**，且旧版是 **centered on F2614**（淡化从F2610≈87.008s开始，到F2618≈87.258s已完）。自然尾声源149.0–150.0s本身有一个低谷（RMS约−12~−14dB），短融合结束就把它裸露出来；听感是硬切/音色换挡。不是拍点错位，是结尾音频剪接处理不够长。
- 解决：v20 仅改音频。**主体保持满电平到F2614**；然后从F2614起做 **4.0s（120帧 / 8拍）等功率交叉淡化**到自然尾声；F2614→F2734，之后只剩自然尾声，继续自然淡出到100.0667s。无pre-cut fade、无SFX、不变速/不降调、无v16换轨。

## 1. v20 的具体参数

- `scripts/build_v20_audio.py`（从build_v18_audio.py演化）：
  - TOTAL_FRAMES=3002; N=4,803,200 @48k stereo；CUT_S=2614/30=87.1333s；**XFADE_S=4.0**；GAIN_DB=**−4.6**（−4.5→−4.6：长融合使响度稍升，回到约−13.1 LUFS母带）；FADE_IN=0.004s；FADE_OUT=0.05s。 
  - main: `out[:main_end]=src[:main_end]`，main_end=cut+4s；tail_start_i=cut（不再cut−xfade/2）；`tail_src_start=148.9697`（不变）；tail_next=N−cut_i。
  - `out[x0:x1]=out[x0:x1]*cos(u*pi/2)+tail[:nxf]*sin(u*pi/2)`，x0=F2614，x1=F2734（120f）；`out[x1:]=tail[nxf:]`。 
  - 新的 `public/audio/v20-full-mix.wav`；旧 v18/v19 的 v18-full-mix.wav 保留未改。
- 成片 v20：`out/v20-preview.mp4`，**197,017,283B**，SHA256 **be499b0635e7af4ecf94e97be78651483639fea0548bf32011046f79d19a7646**。
- 视觉：**直接复用 v19 的3002帧**（not re-rendered）。新 composition `LoveBrainV20` 在 `src/v20/LoveFilmV20.tsx`，与V19画面组件相同，只引用 v20 audio；`src/v20/captions.ts`、`ToolsEpisode.tsx`从v19拷入用于导入。Root注册 `LoveBrainV20`。 

## 2. 效果（客观）

| 指标（86.25–90.25s，0.25s RMS） | v19（0.25s） | v20（4s） |
|---|---:|---:|
| 最低0.25s RMS | −17.8dBFS | **−14.94dBFS** |
| 峰谷差 | 8.21dB | **5.07dB** |
| 87.0–88.0s一秒平均 | −16.7dBFS | **−13.9dBFS** |
| 相邻0.25s最大落差 | 4.26dB | **3.66dB** |

- 图：`out/v20-transition-compare.png`（交付名 `v20_过渡对比_1分26到1分27.png`），波形/0.25s RMS叠加，标F2614→F2734。
- 最终尾段（解码）：last2s −27.79dB，last1s −40.67，last0.1s −43.97；接点无click（相邻sample jump 0.4069 < 基线0.4246）。
- 成片解码：**−13.2 LUFS / TP−1.3dBFS / LRA5.3**（母带−13.1 / TP−1.7）；lag0ms/corr0.999617。`all_passed=true`，**28/28** checks（加了long_crossfade_4s_starts_at_2614）。 
- 画面/字幕/总长同v19：3002f/100.0667s/30fps，28张字幕，七个边界运动峰全offset0（669/968/1268/1582/1911/2165/2614）；F490仍16.44全片第一。 
- `validate_v20.py` 是validate_v19的复制：O=analysis/v20；FRAMES仍是 out/v19-frames（复用）；VIDEO=out/v20-preview；master audio必须读 **v20-full-mix.wav**（一开始复制时漏改，会得到corr0.982的假警报；正确后0.999617）。 

## 3. 文件/命令

- 新脚本：`build_v20_audio.py`, `export_v20_timeline.py`, `encode_v20.py`, `validate_v20.py`, `make_v20_beatmap.py`, `make_v20_transition_plot.py`, `make_v20_report.py`, `package_v20.py`。 
- 交付 `交付_恋爱脑_100秒正片_v20/`：MP4、`节拍分析与制作报告.md`、`v20_过渡对比_1分26到1分27.png`、`节拍与声画同步图.png`、校验/时间轴/音频统计、`声音轨_最终混音.wav`、沿用v19的`全片分镜速览.jpg`/`v19_四步一页清单.jpg`/`v19_手机故事续集.jpg`/封面、`恋爱脑_v20_100秒完整工程包.zip`（130 entries，~268MiB）。 
- 沿用v19全部画面/文案/清单/手机续集；v19的0.25s音频版本还在，用于before对比。 
- 命令：build_v20_audio→export_v20_timeline→encode_v20→validate_v20→make_v20_beatmap→make_v20_transition_plot→make_v20_report→package_v20→复制zip。**v20无需重渲画面**（直接out/v19-frames + v20 audio）。

## 4. 教训（后续结尾音乐修改）

- 用户对“突兀”很敏感：**0.25s甚至1s的 crossfade都会被听成硬的**。如果结尾必须从某段跳入原曲自然尾声，用**从接点开始至少4s（2小节）的等功率重叠**，并让旧主体在接点前保持满电平；不要提前fade再暴露尾声低谷。 
- 不要只看节拍对齐和响度指标；要看 **0.25s RMS contour 的坑/相邻落差**。用 v19 vs v20 的对照图作证。 
- 修改 audio-only 时 v19 frames 可完全复用；只需新 audio+重新encode/validate。 
