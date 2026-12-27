# v18 · 约100秒完整正片（当前最新交付；在v17开头后继续完成）

## 0. 用户确认 & 本轮决定

- 用户看完 v17 说「挺好的，继续做吧」。问清后确认：
  - 总长：**约一百秒**；「你要适当修改音乐结尾，让音乐结束自然不突兀」。
  - 22秒后：**沿用旧版内容/主题，按新音轨重新卡点**。
- 结果：v18 总长 **100.0667s / 3002帧 / 30fps**。前22s保留v17，后段复用v16 reward→outro；结尾用原曲自己的自然尾声。

## 1. v18 帧表（新时间）

| 段 | 帧 | 秒 | 来源 / 说明 |
|---|---:|---:|---|
| 手机钩子 | 0–490 | 0–16.333 | v17原样 |
| 标题 | 490–610 | 16.333–20.333 | v17原样，原曲 drop；F490 |
| 奖赏回路引子 | 610–669 | 20.333–22.30 | v17的50f teaser 延到59f（+9f）接到拍点 |
| 01 reward | 669–968 | 22.30–32.27 | old RewardScene；old frame = new frame − 11，因此 old658 映射 new669 |
| 02 dopamine | 968–1268 | 32.27–42.27 | old DopamineScene |
| 03 prefrontal | 1268–1582 | 42.27–52.73 | old PrefrontalScene |
| 04 attachment | 1582–1911 | 52.73–63.70 | old AttachmentScene |
| 05 tools | 1911–2614 | 63.70–87.13 | old ToolsScene |
| outro | 2614–3002 | 87.13–100.07 | old OutroScene；字幕隐藏；原曲自然尾声 |

旧边界→新边界：658→**669**，957→**968**，1257→**1268**，1571→**1582**，1900→**1911**，2603→**2614**，2991→**3002**。所有旧场景/转场/字幕原帧号 **+11**。 
- 因为 11f =0.3667s ≈ **124个拍周期−3.5ms**，同一120.324 BPM拍网格下相位基本不变；旧素材仍卡拍。 
- v18 开头 0–610 与 v17 完全一致；610–660 一致；仅610–669 teaser 多9f。独立 v17 仍为660f/22s（50f teaser），不要改它。 
- v18 主文件 `src/v18/LoveFilmV18.tsx`，`src/v18/captions.ts`；Root里新增 `LoveBrainV18` (3002f)。旧 `LoveBrain` (2991f) 与 `LoveBrainOpening22` (660f) 仍在。

## 2. 字幕

- `V18_CAPTIONS = OPENING_CAPTIONS(teaser to=669) + FILM_CAPTIONS.filter(from>=658).map(+11)`。 
- 共 **26张连续**（10张 v17 开头 8钩子+标题字幕+下一章；16张旧版 reward..tools）。全部 from/to 首尾连续；首张 from0，最后一张 to2614。 
- 2614起隐藏底部字幕（和旧版 outro 规则一致）。画内大字的尾声仍是三幕（恋爱脑不是错 / 愿…保有自己 / made by hahazyc）。 
- 注意：旧版正文里部分长字幕在44px/1580宽下会自然折成2行，如 reward 首句末尾「想要。」折到第二行；这是旧版原样，最大2行。

## 3. 新音轨（v18 本轮最重要）

`scripts/build_v18_audio.py`：
- `TOTAL_FRAMES=3002`，N=4,803,200 @48k stereo。
- **主体**：原曲从0:00连续到约87.258s（含 0–16 intro、16.325 drop、48 breakdown、62 build、80 第二 drop）。
- **自然尾声接法**：`CUT_S=2614/30=87.1333`；0.25s equal-power crossfade 中心在F2614；crossfade 后使用原曲自然尾段 **源148.9697→161.9030**（12.933s）；全片结束源≈161.903，自然淡出已结束。`
  - 实际代码：main 从 source0→cut+0.125s；tail 从 t=cut−0.125s 用 source `TAIL_SRC_START_AT_CUT - XFADE/2`=148.8447；重叠0.25s；结果 total 100.0667s。`audio_stats.edit.tail_source_start_at_cut=148.9697` 是 cut 时刻对应的源时间；crossfade 实际从源148.8447（new87.0083）开始，到源161.903结束。 
- **GAIN_DB=−4.5**：让全片−13.1 LUFS；比 v17 的−4.1 低0.4dB（v17独立版仍是−4.1；全片前22s与v17 fade-out前相关度0.999793，相对增益−0.41dB）。4ms淡入、50ms末端淡出；没有EQ/没有变速/没有SFX/没有旧v16换轨。 
- **v18 没有 SFX**（不要复制旧 v16 的12cue/25层）；只保留旧版画面与转场。 
- 结果（validation来自成片解码）：**−13.1 LUFS / TP−1.0 dBFS / LRA5.3**；lag0ms/corr0.999631；音频/视频时长100.0667s；MP4 204,353,029B（约194.9MiB）。 
- 尾部（成片解码）：last4s−15.65，last2s−27.69，last1s−40.58，last0.5s−41.02，last0.1s−43.89 dBFS；最后50ms峰值0.0166。交叉点相邻采样最大跳变0.4358 vs 前基线0.4383（无click）。 
- title drop仍然：解码onset16.325s→F490=16.3333，+8.3ms。 

## 4. v18 校验 (scripts/validate_v18.py → analysis/v18/validation.json)

- 均 **all_passed=true**。关键项：
  - duration100.07s/3002f/30fps/1920×1080/High yuv420p/AAC48k stereo/16:9。
  - corr0.999631 lag0；LUFS−13.1；TP−1.0；LRA5.3。
  - title_on_drop_within_half_frame true；title_peak_on_490 true；title_is_top_motion true。
  - top motion：F49016.44，F49112.29，F4927.35，F1268 5.68，F6105.35，F1267 4.55，F6084.40，F1269 4.28，F6074.23，F1270 4.10… 
  - 章节转场运动峰都 offset0：reward669 3.46 / dopamine968 3.59 / prefrontal1268 5.68 / attachment1582 3.29 / tools1911 2.83 / outro2614 2.67。 
  - natural_ending_fades true; tail_edit_not_a_click true; opening_audio_same_source_as_v17 true; captions_continuous_26 true; frame_file_count true。 
- **Remotion序列**：3002帧现在是4位补零 `element-0000.jpeg`…`element-3001.jpeg`；编码脚本`encode_v18.py`用 `element-%04d.jpeg`。（660帧时是3位，不要混。）
- 新 validate 与旧 `validate_final.py` 不冲突：旧v16文件还在、旧validation未改。 
- `analysis/v18/timeline.json` 含 sections/captions26/beat_grid/audio/edit；旧 `analysis/timeline.json` 仍是v16，不要覆盖。 
- `analysis/opening22/*`的v17 timeline/validation仍保留。

## 5. 文件与命令

- 交付：`交付_恋爱脑_100秒正片_v18/` 内：`恋爱脑_100秒正片_v18_1080p30.mp4`、`节拍分析与制作报告.md`、`恋爱脑_100秒正片封面.jpg`（F550）、`全片分镜速览.jpg`（45格）、`节拍与声画同步图.png`、`校验报告.json`、`节拍时间轴.json`、`音频统计.json`、`声音轨_最终混音.wav`、`恋爱脑_v18_100秒完整工程包.zip`（109 entries，~263MiB，含README/新旧src/scripts/audio）。 
- 新脚本：`build_v18_audio.py`、`export_v18_timeline.py`、`render_v18_stills.mjs`、`encode_v18.py`、`validate_v18.py`、`make_v18_beatmap.py`、`make_v18_storyboard.py`、`make_v18_report.py`、`package_v18.py`。 
- 全量渲染：`node .\node_modules\@remotion\cli\remotion-cli.js render src/index.ts LoveBrainV18 out/v18-frames --sequence --frames=0-3001 --image-format=jpeg --jpeg-quality=100 --browser-executable="<path-to-Edge>\msedge.exe" --concurrency=4 --log=info --overwrite`；然后 encode_v18.py → validate_v18.py → beatmap → storyboard → report → package → 复制zip进交付目录。 
- 音频改动但画面不改时：重建audio → encode_v18 → validate_v18 → 重出beatmap/report/package；不用重渲3002帧。 

## 6. 保底 / 下一次

- 旧 v16整片 & v17独立22秒开头 仍保留。不要覆盖旧交付目录/旧 composition。 
- 没做/没改的：旧v16完整SFX/旧标题换轨不用于v18；片尾科学边界沿用旧报告；没有新增图表/文字。之后改某一段只改该段；重新渲染后一定要新validate、媒体报告数字动态读取。 
- 任何新时长/结尾改动先问用户或明确 propose；此版的 ~100s 与自然结尾是用户确认过的。
