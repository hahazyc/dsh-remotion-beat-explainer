# 渲染、校验、报告、打包管线（Windows / 作者原工程已跑通）

> **案例限定（v1.4.0）**：这份管线以作者的 `love-brain-10s`、v16/v24 工程和 Windows 工具链为例，里面的帧数、时长、文件名、脚本名和 31 项校验是案例参数。新片或别的工程应适配自己的目录、时长与检查项，但保留“实际渲染 → 实际校验 → 证据进报告”的原则。不要为了套这里的命令而改变新片设计，也不要在缺少对应文件时假造结果。


> 移植说明：文中 `<your-project-root>`、`<path-to-Edge>` 是占位符，请换成本机实际路径；这是作者原项目的实操记录，具体版本号/命令以你当前项目为准。

## 1. 环境与路径

- 项目根：`<your-project-root>\love-brain-10s`
- 工具：PowerShell（本机 pwsh 工具）、Node、Python（带 numpy/scipy/matplotlib/Pillow）、FFmpeg（系统）、Microsoft Edge：
  `<path-to-Edge>\msedge.exe`
- Remotion CLI：`node .\node_modules\@remotion\cli\remotion-cli.js`
- 本机有完整权限；不请求审批、不升级 sandbox。
- 输出根：`out/`；中间帧：`out/frames/`；关键帧：`out/stills/`；校验：`analysis/`；最终交付：`交付_恋爱脑_100秒正片_vN/`。
- 中文路径一切正常；注意 PowerShell 默认输出编码可能把中文路径显示乱码，但文件实际正常。Python 设 `$env:PYTHONUTF8='1'`。

## 2. 源码结构

```
src/
├─ Root.tsx                 # 注册 composition id "LoveBrain"，时长 DURATION=2991
├─ LoveFilm.tsx             # 总片：9 个场景 + TransitionThemes + HUD/Subtitle/Progress
├─ theme.ts                 # COLORS, FONTS, LAYOUT, DURATION
├─ motion.tsx               # SceneBackdrop, transP, TRANSITION_HALF=15
├─ Overlays.tsx             # ScreenFinish / Hud / SubtitleBar(44px,1580) / ProgressBar
├─ visuals.tsx              # 旧 BrainNetwork（v13 后 reward 不再用）、ChemicalStructure、背景图案等
├─ scenes/
│  ├─ HookScene.tsx         # 手机五拍（0–210）
│  ├─ TitleScene.tsx        # F539 标题 slam
├─ fullfilm/
│  ├─ captions.ts           # 25 张字幕唯一来源（只到 F2603）
│  ├─ PreludeScene.tsx      # 210–539
│  ├─ RewardScene.tsx       # 658–957；v13 三主题（电路板/双节点快线/照片+fMRI方格）
│  ├─ DopamineScene.tsx     # 957–1257；分子→条形图→转轮+18格
│  ├─ PrefrontalScene.tsx   # 1257–1571；仪表→折线图
│  ├─ AttachmentScene.tsx   # 1571–1900；乱线→我/TA 三带
│  ├─ ToolsScene.tsx        # 1900–2603；卡片+四个主题
│  ├─ OutroScene.tsx        # 2603–2991；三幕居中→made by hahazyc
│  ├─ shared.tsx            # HeroRingBridge 等
│  └─ TransitionThemes.tsx  # 六边界转场路由（v12 起真挂载）
└─ data/timeline.json       # 导出的 vN 时间轴（由 export_timeline.py 写）
```

`LoveFilm.tsx` 的章节边界常量：`B1=658, B2=957, B3=1257, B4=1571, B5=1900, B6=2603, END=2991`；`<TransitionThemes frame={frame}/>` 在场景层之上（zIndex 25），HUD/字幕在更上方。旧 `src/LoveBrain.tsx` 等顶层文件是更早版本，不要误 import。

`scripts/` 里各有：`analyze_beats.py`, `build_sfx.py`, `mix_audio.py`, `audit_audio.py`, `export_timeline.py`, `encode_final.py`, `validate_final.py`, `render_stills.mjs`, `make_beatmap.py`, `make_storyboard.py`, `make_title_sheet.py`, `make_hook_sheet.py`, `make_transition_sheet.py`, `make_report.py`, `package_source.py`, `detail_audio.py`, `explore_audio.py`, `gen_textures.py`。

## 3. 标准迭代流程（改画面）

### 3.1 改源码前

- 读 `README.md`、`analysis/BEAT_REPORT.md` 或上一版报告、`src/fullfilm/*` 对应场景。
- 找当前版本；复制交付目录名/脚本中的 vN 是最容易漏的：一起改 `export_timeline.py`(title/version/revision_note)、`encode_final.py`(metadata)、`make_storyboard.py` / `make_title_sheet.py` / `make_hook_sheet.py` / `make_transition_sheet.py` 的 OUT 与 header、`make_beatmap.py` 文案、`make_report.py`(OUT/copy_map)、`package_source.py`(DELIVERY/ZIP_PATH)、`README.md`。
- **帧号/cue/音频默认不动**；只有用户明确要求或重做音频时才动。

### 3.2 TypeScript

```powershell
Set-Location '<your-project-root>\love-brain-10s'
$env:PYTHONUTF8='1'
node .\node_modules\typescript\bin\tsc --noEmit
```

`tsc_exit=0` 才能 render。`React.CSSProperties` 的 opacity 可选会导致比较报错：给 helper 明确 `{opacity:number; transform:string; ...}` 返回类型。常见：忘了 import `EASE_IN_OUT`、`activeBandCount` 未使用（不报错，但清理）。

### 3.3 关键帧试拍（先看再全量）

```powershell
node scripts\render_stills.mjs 658 700 748 770 853 900 957
```

输出 `out/stills/fNNN.png`（三位补零；如 f658）。可用 Python/Pillow 拼 review sheet 看图；只看关键帧：主题入场中点、完成态、主题结束、是否有遮挡/文字重叠/小字太小。推荐先用 12–20 帧，不急着全量渲染。 

### 3.4 全量 JPEG 序列

```powershell
# 先确认 out/frames 的绝对路径是项目下要清的目录；清空它
New-Item -ItemType Directory -Force -Path .\out\frames | Out-Null
node .\node_modules\@remotion\cli\remotion-cli.js render src/index.ts LoveBrain out/frames `
  --sequence --frames=0-2990 --image-format=jpeg --jpeg-quality=100 `
  --browser-executable="<path-to-Edge>\msedge.exe" `
  --concurrency=4 --log=info --overwrite
```

- 输出 `element-0000.jpeg` … `element-2990.jpeg`（**4 位**）。`--frames=0-2990` 必须全量；如果只渲染局部，Remotion 可能写成 `element-123.jpeg`（3 位），编码脚本读的 `%04d` 会找不到；需改名/补齐或直接全量。
- 本机全量约 4–6 分钟；日志最后显示 Rendered 2991/2991；文件数 2991。
- 不要把 render 的 stdout 塞进内存巨量；重定向到 `out\render-frames-vN.log`。不要再并发启动另一份全量 render。

### 3.5 编码成片

```powershell
python scripts\encode_final.py
```

`encode_final.py` 用系统 FFmpeg 读取 `out/frames/element-%04d.jpeg` + `public/audio/preview-mix.wav`，输出 `out/love-brain-preview.mp4`。H.264 High yuv420p BT.709 CRF16、AAC 320k 48k stereo、99.7s。Remotion 内置 FFmpeg 管道在本机曾经 “write EOF” 失败，所以采用“序列 + 系统 FFmpeg”的路线。编码约 1–2 分钟。

### 3.6 校验与声音审计

```powershell
python scripts\validate_final.py
python scripts\audit_audio.py
```

- 产物：`analysis/final_validation.json`、`analysis/final-audio-decoded.wav`、`analysis/audio_audit.json`。
- 不要颠倒：`audit_audio.py` 会读取 validation 解码出的音频；若改动时间轴/混音，先 validate 再 audit。
- 查看（不用 `type` 原始大 JSON）：读关键字段、motion_windows、top frames、alignments、loudness、sync、`all_passed`。
- 期望（v16）：`all_passed=true`；时长99.700000、帧2991；loudness **−13.1 LUFS，TP −1.4，LRA 5.6**（validation 解码）；lag 0.0ms；corr≈0.999723；cut max13.0ms，action max14.7ms；motion peak frames（±7窗）在拍点±4以内（当前 11 个0、F1047 +1）；`audio_audit.current.full_beats_with_relative_onset_preserved=200/200`；`full_beats_with_onset_in_final=196/200`（4个本来就是 drop 前1拍+尾部3个弱拍；不要当失败）；min relative flux ratio **0.418**（v13为0.518；开场gain contour后）。`all_full_beats_present_in_final_onset_envelope=false` 是正常的，别误报。
- 如果失败：检查是否 local→global y 坐标错误、转场/主题切换使 motion peak 偏移超过±4、是否误改音频、是否 `Remotion` 没重渲染（缓存/帧数不齐）、是否 preview-mix 长度不匹配。修源码后重跑全量，不要改校验阈值。

## 4. 图片/报告/打包

全部生成器读最新帧与 `analysis`：

```powershell
python scripts\make_beatmap.py             # out/beat_map.png
python scripts\make_storyboard.py          # out/storyboard-vN.jpg（48格）
python scripts\make_title_sheet.py         # out/title-slam-vN.jpg
python scripts\make_hook_sheet.py          # out/hook-vN.jpg
python scripts\make_transition_sheet.py    # out/transitions-vN.jpg（v13–v15:17行）
python scripts\make_report.py              # 交付_..._vN/ + analysis/BEAT_REPORT.md
python scripts\package_source.py           # out/恋爱脑_vN_完整工程包.zip
Copy-Item .\out\恋爱脑_vN_完整工程包.zip .\交付_恋爱脑_100秒正片_vN\恋爱脑_vN_完整工程包.zip -Force
```

- `make_report.py` 的 copy_map 必须有：成片、封面（`out/frames/element-0560.jpeg`）、title/hook/storyboard/transitions 图、beat_map、final_validation、audio_audit、timeline、sfx stem、preview-mix。 
- 交付文件：`恋爱脑_100秒正片_vN_1080p30.mp4`、`节拍分析与制作报告.md`、`恋爱脑_封面.jpg`、`标题重拍分解图.jpg`、`开场结构分解图.jpg`、`全片章节分镜速览.jpg`、`章节转场分解图.jpg`、`节拍与声画同步图.png`、`校验报告.json`、`声音审计.json`、`节拍时间轴.json`、`声音轨_原创音效.wav`、`声音轨_最终混音.wav`、`恋爱脑_vN_完整工程包.zip`。
- `package_source.py` 当前 zip 89 entries、约 312–329 MiB；包含 README、src、scripts、tsconfig、package*.json、public/fonts、public/textures、public/audio/preview-mix.wav、原始 MP3、相关 analysis & stems、交付目录除 zip 外。**不要把旧交付夹进去**。打包完要检查 `zipfile.testzip() is None`；用 python 读 `namelist` 确认新场景源文件/README/报告路径。
- 交付包目录里 MP4 大小（v16 = 206,294,501 bytes；v15=206,299,273；v14=206,297,553；v13=206,306,243）；最后可算 SHA-256 记录。
- 更新 README/报告时版本号要一致（vN）。v13 报告 14 KB；v12 报告 23 KB；不是越大越好，但必须覆盖本轮改动、保留项、图表口径、参考文献、校验。

## 5. 常见坑清单（血泪）

1. **报告与代码不一致**：v11 报告声称六个边界都用了 HeroRing，实际 `LoveFilm.tsx` 只挂了 F658。每次必须读 `LoveFilm.tsx`/`TransitionThemes.tsx` 确认；改哪个边界就挂哪个。
2. **只用 `transition` 的组件但没接线**：新组件必须先被 `<TransitionThemes>` 调用。
3. **partial render 文件名 3 位**：只有全量渲染才稳定 `%04d`；不要直接拿 partial 补帧后不检查就 encode。
4. **忘记改输出脚本版本**：v12 进 v13 时，storyboard/sheet OUT、deliver目录、zip都会还指 v12；统一搜索 `v12` / `_v11` 后逐个替换。同时先确保旧交付 zip 没被覆盖。
5. **文字在画内变大字**：图表标题也保持小号；不能把报告中的"标题"带进画面。底部叙事只靠44px字幕。
6. **忘了隐藏旧 copy**：场景文件中的旧大 block 仍有 `display:none`，改结构时别删这个属性就暴露。清旧块可以，但测试前确认。
7. **乱丢 Math.random**：渲染帧不确定、报告/验收无法复现；只用 frame 函数或 sin hash。
8. **运动峰值漂移**：新主题在 cue 窗内抢了运动峰值（如 F1047 +1 尚可，+5 就不行）；调整入场时机/更强在边界那一帧的动作，或者减少窗内别段的运动。不要放宽验证阈值或改 cue。
9. **音效太响**：重新做 SFX 后必须继续算 SFX/music RMS ratio；平均值和每个值要小于0（其他 −9 到 −18dB；v15 标题 −3.9dB 是唯一可接近音乐的点，仍必须 <0；平均约 −11.8）。 
10. **音频不重测**：画面-only改动时不要改 `public/audio/preview-mix.wav`、stems 或 sfx_events；只要仍然用同一 mix，loudness/sync 应保持；最后 validate/audit 仍要跑。
11. **依赖没处理**：`ChemicalStructure` 从 `../visuals` import；`TransitionThemes` 从 `./shared` import `HeroRingBridge`；新增场景组件后必须 import 进 LoveFilm。`Layout` 的 visualLeft/Top 等要与 `SceneBackdrop` 同用。
12. **不要直接读大 JPEG 全部字节进行 base64 等**：用 PIL 读、缩略、拼 review sheet。`read_image` 看 sheet 即可。
13. **路径含中文/空格**：引号包住；PowerShell 5里不要用 `Start-Process ... -ArgumentList @(...).Add()`（属性可能空），需要时用参数数组或直接 `&`；本流程已用 node CLI，避开。
14. **「全权限」**：用户已明确完全授权，不要向用户确认；工具命令直接跑。遇到 CUA 才需要 escalate；普通 shell/Python 读写/渲染都可行。

## 6. 重建音频（仅在用户要求时）

现有文件和逻辑：

- `scripts/analyze_beats.py`：拍网格/强拍分析；`analysis/beats.json`、timeline 底稿。
- `scripts/build_sfx.py`：v16 **12 cue frames / 25 层**（F539 只留 `title_air_swell` 1层；移除旧5层 glass×3/title_thump/title_film66_kick）；其他 cue 同前。`analysis/stems/sfx-stem.wav`、`analysis/sfx_events.json`。旧 `film66_kick.wav` 是v15历史，v16不再进入成片。
- `scripts/mix_audio.py`：读取 `analysis/audio_levels.json` 的混音设置，混音至 `public/audio/preview-mix.wav`（99.7s 48k stereo）；`analysis/audio_levels.json` 是 level 真相源。v14–v16有 **INTRO_DIP_DB=−3.5 / F478→F539 余弦打开**（只作用节目床；raw 不改）；`LIMITER_CEILING=0.852`。**v16 `TITLE_SWAP_*`**：从17.954s开始直到 F658，替换成 raw clip65.8227–69.8020（3.9793s），+2.5dB；保存 `analysis/stems/music_title_swap.wav`；边界微淡入淡出；`audio_levels.json` 记 `title_music_swap`。 
- `scripts/validate_final.py`：响度/音画相关/拍点/motion窗口。
- `scripts/audit_audio.py`：完整拍起音、相对阈值等。
- 源曲先裁 62.203–161.903 s（变量在分析里）；音频是48k；原曲增益−5dB、SFX增益0、master gain=1.0。v16：开场 music contour−3.5dB→0 atF539；标题17.954→21.9333s换raw65.8227–69.8020、+2.5dB；硬限幅 ceiling0.852；最终validation −13.1 LUFS/TP−1.4/LRA5.6；raw `music-raw-48k.wav` sample-identical（只用于审计）；programme `music-preview.wav`含开场contour+标题替换。改任何参数要同时更新报告/level JSON/README并重新校验。 

**只改音频时的最短迭代**（v14 已走过）：

1. `python scripts/build_sfx.py`（若改 SFX）→ `python scripts/mix_audio.py`（若改 gain/限幅/包络）→ `python scripts/encode_final.py`（复用 `out/frames`，无需重渲画面）。
2. `python scripts/validate_final.py` → `python scripts/audit_audio.py`；确认 `all_passed=true`、TP ≤−1.0、LRA/响度在阈值内、200/200 相对起音保留。
3. 注意 `audit_audio.py` 的 `quiet_absolute_flux_beats_note`/conclusion 以及报告不要写死旧的最小比/静音范围；v14 已改动态 weak-beat 统计并注明“raw 不变、节目床有 gain contour”。 
4. 只更新音频时，画面帧/运动校验不变；仍要重出图片/报告/zip并新建 vN 目录。v14 备份在 `analysis/backup_v13_audio/`；v15 采样改动前的 v14 音频备份在 `analysis/backup_v14_audio/`。 
5. **不要写“0–F539 完全没有任何 SFX”**：标题自带的 `title_air_swell` 从 F528.8（offset −0.34s）低电平预卷到 F539；应写“没有独立 cue；唯一提前进入是标题的0.34s反向气流预卷”。7秒钩子与引言是真正的 SFX 数字静音。
6. **v15「成片1:06采样鼓点」定位**：用户说成片66秒处，实际爆炸鼓点起音 ≈65.835s（F1975.1，高频爆点+低频大鼓）、峰 ≈65.876s（F1976.3）；采样 raw clip65.832→66.292（0.46s，含尾音）→ `title_film66_kick` slice起 F538.9、attack F539、尾音 F552.7，全在标题镜头 F539–F658 内；替换 v14 的合成 sub-boom；原段落不剪（one-shot叠加）；不要取多次鼓点/跨下一镜。 `title_film66_kick` 在 `analysis/sfx_events.json` 中 peak .30。

## 7. 新增数字/命名速查

- 成片长度 99.7s / 2991f = 99.7*30；全片最后可见 F2990，总帧数2991。
- 9 段分隔帧：0,210,539,658,957,1257,1571,1900,2603,2991。
- 标题 pre-roll 约 F524；标题退场 F643→673；转场窗口 ±15。
- 标题 in-frame 只有「恋爱脑」；结尾 `made by hahazyc`。
- SFX cue：539,658,853,957,1047,1257,1466,1571,1900,2124,2364,2603。
- 25 张字幕，44px，1580px 宽，最多2行，F2603 后不显示。
- 交付/报告文件名带 vN；旧版保留。
