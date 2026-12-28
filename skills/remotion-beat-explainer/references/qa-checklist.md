# 交付前验收清单（逐项打勾）

> **案例限定（v1.4.0）**：下面的固定帧号、字幕张数、配色和“必须三类图表/固定尾声”等条目是《恋爱脑》v16/v24 的历史验收项。做新片时请按新片的规格自建验收清单，保留拍点、字幕可读/连续、音画一致、响度/峰值、事实与概念标注等通用检查；不要把这些案例数字当成所有视频的及格线。修改《恋爱脑》对应版本时再逐项使用。


> 每次改完都跑。最终结论要能回溯到 `analysis/final_validation.json`、`analysis/audio_audit.json`、`analysis/timeline.json` 和渲染出的帧，不是口头保证。

## A. 需求与版本

- [ ] 只改本轮用户指出的问题；之前已通过的要求全部保留（见 `brief-style.md`）。
- [ ] 另开 `交付_恋爱脑_100秒正片_vN/` 与新文件名；旧目录 zip 没被覆盖（v1–v(N−1) 都在）。
- [ ] 版本号同步：报告标题/正文、README、export_timeline title/version/revision_note、encode metadata、所有 sheet 标题/文件名、package_source DELIVERY/ZIP_PATH、timeline.version。
- [ ] 报告/README 不把未做的事写成已做（真实读 LoveFilm/TransitionThemes/场景源码）。
- [ ] 没有向用户请求确认步骤；用户已授予完全权限。

## B. 内容与创意

- [ ] 新主题是“新对象 + 新构图 + 新动作”，不是给旧图加光点/粒子/环绕线；拿掉旧原画也能独立成立。
- [ ] 23–31 秒（reward）没有 `BrainNetwork` 大脑图形，不再是单一脑图撑 10 秒；现有三主题：电路板 → VTA/伏隔核信号快线 → TA 照片+fMRI 方格。
- [ ] 每个主题有独立入场/退场，有贯穿运动和拍点脉冲；无长时间静态画面。
- [ ] 1:26 前没有画面大字（母版只留《恋爱脑》片名）；没有把报告/标题文字堆到画面。
- [ ] 所有主体居中 (960,540)；没有右栏/左右图文布局；字幕安全区未被压。
- [ ] 1:26（F2603）起底部字幕隐藏；三幕大字水平+垂直居中；F2842 后只有红线+居中 `made by hahazyc`；无参考/免责声明/感谢/二维码。
- [ ] 底部字幕 44px、宽度1580、当前卡只显示一张、最多2行；仍为25张长字幕卡，平均约3.47s，最长6.50s。
- [ ] 没有多色霓虹/满屏故障条/廉价模板；颜色只用炭黑/象牙白/暖红系。
- [ ] 图内是概念示意的地方，画面里看得到「概念示意 / 非实测数据 / 群体平均」等小号标注；报告写清不是实测效应量。（这是 v24 历史验收；插件 v1.6.0 起新片删除画面里的免责声明小字，口径放报告，并加片尾模型署名。）
- [ ] 报告/口播式文字不把 fMRI、多巴胺、依恋研究说过头；措辞含“群体平均/不是诊断/不能说明个体”等边界。

## C. 图表与转场（v12 以后的硬要求）

- [ ] 至少有 **条形图**（想要 vs 喜欢，F1047–1137）、**方格图**（18格不确定回报 F1137–1257；24格 fMRI F853–957）、**折线图**（刹车水平 F1466–1571）；都有可读的坐标/网格/刻度或图例与说明。
- [ ] 三张/四张图表的入场、长出、翻格、陡降都落在对应拍点或主题边界；图表不是静态贴图。
- [ ] 六个章节边界都真正挂载了转场：658 HeroRing / 957 IrisBloom / 1257 ClockSweep / 1571 TwinOrbit / 1900 CardSweep / 2603 HaloBloom。
- [ ] 每个转场 30帧（±15，中点边界），位于场景上、字幕/HUD下；未遮挡底部字幕；无新增 SFX。
- [ ] 转场彼此不同、但同色系、同克制程度；没有六个都同一环或20帧快闪。
- [ ] `TransitionThemes` 在 LoveFilm 中使用；不是只创建文件没接线。

## D. 音频与拍点（每次重新验证）

- [ ] 音乐仍是99.7s原速；未增删cue帧：539,658,853,957,1047,1257,1466,1571,1900,2124,2364,2603；**v16 SFX 25层**；F539–F658 **没有任何SFX**，配乐已是搬入的1:06–1:10鼓点轨；F539只剩air_swell1层（预卷结束于F539），旧glass×3/thump/film66_kick 5层已从build_sfx删除。raw music-raw-48k.wav仍sample-identical；节目床带开场gain contour + 标题替换。
- [ ] **v16 标题搬轨**：替换从17.954s（比F539画面早13ms、原重拍，拿掉旧drop首音）到F658/21.9333s；素材是raw clip65.8227–69.8020（3.9793s）；首击attack（素材65.8354s）映射到F539；**+2.5dB**（常规音乐−5→−2.5dB）；F658回原片配乐；边界淡入淡出；`analysis/audio_levels.json` 有 `title_music_swap`；`analysis/stems/music_title_swap.wav` 已写/交付；原66–70区段仍存在（复制复用）。
- [ ] SFX低于音乐：F539现在只有air预卷（ratio−27.5dB，不用于衡量标题响度）；其余11个普通cue平均约−12.5dB；标题响度由搬来的音乐轨：首0.43s−9.33dB/1s窗−11.08dB/2s窗−9.22dB，是全片最响区间。F539前无独立cue（只有air swell从F528.8低电平预卷到F539结束；钩子/引言无SFX）。
- [ ] **v14/v15 开场对比**：mix_audio.py 的 INTRO_DIP_DB=−3.5、INTRO_OPEN_START_FRAME=478、INTRO_OPEN_END_FRAME=539；钩子/引言/前段 RMS 比v13低约3.5dB；F539处增益=0dB。raw不动；radio mix / audio_levels 有 `intro_gain_contour`。不要写“0–F539没有SFX”——有标题air swell预卷−0.34s。 
- [ ] **原曲高潮对齐**：最大drop已实测为源80.155s（约−6.8 vs前拍−19.3dB；2s窗+8.2dB），F539=17.967s（+14.7ms）仍在它上；没有把标题挪到别的拍。
- [ ] `final_validation.json`：`all_passed == true`；`specs` 全 true（1920×1080, 30fps, 2991帧, 时长99.7, H.264 High yuv420p, 16:9, AAC48k stereo）。
- [ ] v16 loudness **−13.1 LUFS，TP −1.4 dBFS，LRA 5.6 LU**（在validate的−16.5<LUFS<−13.0与TP≤−0.9阈内）；v15为−13.2/−1.1/5.5。限幅ceiling0.852；pre-master peak0.791；**硬限幅0次**。
- [ ] 音画 lag 0.0ms / corr≈0.999723；切场max≤16.67ms（当前13.0）；动作max≤16.67ms（当前14.7）。
- [ ] 12 cue 的 ±7帧运动窗峰值偏移全部在 ±1 约（当前11个0、F1047+1）；未超过±4；若有变化，报告中如实写。
- [ ] 全片 motion top：F539≈16.27、F540≈11.82、F541≈7.11 是前3；F1257 ClockSweep≈5.73 可第4但不得压过标题；F658 约3.48。
- [ ] `audio_audit.current.full_beats_with_relative_onset_preserved == 200` 且 checked=200；v14 min ratio≈**0.418**（v13 0.518）；absolute 196/200（4个本来弱，不是失败，其相对比约0.57–0.684）；`all_full_beats_present_in_final_onset_envelope=false` 不必误报为错。`quiet_absolute_flux_beats_note`必须是动态数据（v14已修），不要残留“0.57–0.72 / minimum0.518”的旧文案。
- [ ] 若只改画面，没有重写 `public/audio/preview-mix.wav`、`analysis/stems`、`sfx_events.json`；若改了音频，已重新mix/validate/audit。**只改音频时无需重渲画面**（v14–v16复用v13的2991张帧），但要重编 `encode_final.py`、重出报告/图表/zip。v16 标题音乐替换可重建（`mix_audio.py` 的 `TITLE_SWAP_*`）。

## E. 技术回归

- [ ] `tsc --noEmit` 退出0。
- [ ] 全量渲染：`out/frames` 清空后重新生成 2991 张 `element-%04d.jpeg`（4位）；没有 partial 3位文件混入。
- [ ] 关键帧试拍已检查：主题中点、完成态、每张新图表的满格态、所有转场的中点。重点看：不遮字幕、不叠满、文字在小号可读、主体居中、无残留旧大脑。
- [ ] 新图表的动态是帧驱动、无 Math.random；文字标签在 SVG 画布内不溢出；底部字幕在正确 z-order。
- [ ] 所有新主题切点常量与 timeline/报告一致（v13/v14画面: 748、853、1047、1137、1466、1646、2005、2124、2244、2364、2483、2603）。
- [ ] v13 `RewardScene.tsx` 没有 `BrainNetwork` import/引用（read grep 确认）；只有电路板、双节点、照片+fMRI方格。
- [ ] 旧 v12/v13/v14/v15目录、旧音频交付未改；只是新增 vN（v14备份在 `analysis/backup_v13_audio/`，v15前在 `analysis/backup_v14_audio/`，v16前在 `analysis/backup_v15_audio/`）。

## F. 资产、报告、打包

- [ ] 新图：`storyboard-vN.jpg`、`title-slam-vN.jpg`、`hook-vN.jpg`、`transitions-vN.jpg`、`beat_map.png` 已生成且含更新后的文案/帧；storyboard 48格、transition sheet 17行（v16头部标注标题整段用1:06–1:10鼓点轨/25层）。v14–v16图用的还是v13帧（out/frames没重渲）。
- [ ] `make_report.py` 成功写 `交付_..._vN/节拍分析与制作报告.md` 与 `analysis/BEAT_REPORT.md`；报告数字读自最新 JSON；有本轮新主题/图表口径/参考/cue 表/运动窗表/文件清单。
- [ ] `package_source.py` 生成 zip（89 entries，约 312–329MiB），复制到交付目录；zip 完整（testzip None）；包含新场景源、README、报告、成片、脚本、时间轴、stems；不含旧交付目录与 zip 自身。
- [ ] 交付目录列表完整且大小合理：mp4 ~196–199MiB、zip ~312–329MiB、report、封面、5图、3JSON、sfx/final mix wav。
- [ ] 报告、README 中“文件名、版本号、日期/长度、cue列表、motion结果”无自相矛盾；最终摘要中文、先讲新增内容，再讲卡点和保留项。 
- [ ] `present` 交付 MP4 + 关键图 + 完整工程包；给出视频绝对路径、报告/图/zip 链接。

## G. 最后的报告口径（可照抄并替换数值）

```
✅ 全量 2991 帧 / 99.700 s / 1920×1080 / 30fps
✅ 响度 −13.1 LUFS，TP −1.4 dBFS，LRA 5.6 LU，音频 lag 0.0 ms
✅ cut max 13.0 ms，action max 14.7 ms
✅ 12 个带 SFX 的 cue 峰值均在拍点 ±1 帧（11个0，F1047 +1）
✅ F539/540/541 仍为全片运动量前三（16.27 / 11.82 / 7.11）
✅ 200/200 完整拍保留相对起音（min 0.418）；196/200 超绝对阈值（4个原曲本来弱）
✅ v16: 标题F539–F658整段用成片1:06–1:10鼓点轨；旧5层标题SFX撤掉；12 cue frames/25层
✅ v16: 搬轨raw65.8227–69.8020，+2.5dB；首击F539；F658回原配乐；标题首0.43s−9.33dB（全片最响）
✅ all_passed = true
```

- 不要写“所有峰值偏移为0”（F1047是+1）。
- 不要写“全部200拍都超过绝对阈值”（是196）；但要解释4个是预先存在弱拍，不是丢失。
- 没有重新测过就别把旧报告数值当成本轮结果；跑 validate/audit。

## H. 新主题的快速自查三问

1. **把旧图全拿掉，新动画还成立吗？** 不成立 → 仍然只是装饰，返工。
2. **用户能说出这 3 秒在发生什么变化吗？** 只有光点在转，没有对象/状态改变 → 加对象层与叙事动作。
3. **它落在拍点上了吗？** 看 motion window 与边界帧；再把主题入场、爆发、结果分别对齐。
