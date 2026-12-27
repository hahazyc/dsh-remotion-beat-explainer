# v19 · 更短平快：一页四步清单 + 手机故事续集（当前最新交付）

## 0. 用户反馈 & 确认

用户看完 v18：
> 「逻辑还是复杂了一点，就是没那么短平快，比如说你后面的解决措施，一页列出来比每一项做一个动画好。就是把那几条弄一页，然后结合一些视觉效果。」

问清后用户确认：
- **顺势压短**；省下的时间用来**延续开头手机故事**（把四步用回「刚睡着了」那一刻）。
- 从三个方向里选了 **“回放开头‘刚睡着了’那一刻”**：“最好把开头钩子的故事延续下去。”
- **总长仍约100秒，音频不动**：100.0667s / 3002帧 / 30fps；v18音轨逐字节沿用（`public/audio/v18-full-mix.wav`）。

## 1. v19 只改了这一段：F1911–2614

| 段 | 帧 | 秒 | 时长 | 内容 |
|---|---:|---:|---:|---|
| 一页四步清单 | 1911–2165 | 63.70–72.17 | 254f / 8.47s | **同一页同时列 01觉察/02暂停/03命名/04选择**；四行全部一直在画面；暖红高亮框按拍点扫过；底部缓冲带进度条；细线环/呼吸脉冲；每行小线性图标。2张字幕。 |
| 手机故事续集 | 2165–2614 | 72.17–87.13 | 449f / 14.97s | 同一台手机、同一聊天延续 v17：刚睡着了→打「你到底在不在乎我？」→01觉察（想要回复？更想确认还被在乎）→02暂停（发送键变暂停，3次呼吸环在60帧内）→03命名（被丢下）→04选择（删质问，改「好，明天聊。」发出去）→把手机放下。左侧四步 rail 亮起/打勾；6张字幕。 |

- 旧 ToolsScene 四段独立动画 **23.43s / 703f / 6字幕** 不再是 v19 的一部分。254+449=703f 正好保留总长。 
- v19: `ToolsEpisodeV19`（`src/v19/ToolsEpisode.tsx`）：一个组件里含 `ToolsOnePage` 与 `PhoneEpilogue`；在 F2165 做页→手机交叉淡化。 
- **帧表**：0–490 hook；490–610 title；610–669 teaser；669–968 reward；968–1268 dopamine；1268–1582 prefrontal；1582–1911 attachment；**1911–2165 checklist；2165–2614 phone epilogue；2614–3002 outro**。前0–1911和后2614–3002与v18逐帧一致（除了进度条没加tick；实际画面前后相同）。 
- 关键拍点：checklist start F1911、caption boundary 2046、split F2165、caption boundaries 2255/2345/2405/2479/2539、outro F2614——全部落在 beat 帧（anchor .372616，period .4986524，且是rounded到int）。 

## 2. 新字幕（共28张连续；旧tools6张替换为新8张）

| from | to | text |
|---:|---:|---|
|1911|2046|下次上头时，先把这 4 步放在一页——给冲动加一条缓冲带。|
|2046|2165|觉察 → 暂停 → 命名 → 选择。不用一次做到满分，先停一下。|
|2165|2255|手机还亮着。你又想追问：「你到底在不在乎我？」|
|2255|2345|01 觉察：你想要的，是他的回复，还是「还被在乎」的确认？|
|2345|2405|02 暂停：先别发。慢慢呼吸 3 次。|
|2405|2479|03 命名：这一刻你怕的，是被丢下。|
|2479|2539|04 选择：删掉那句质问，回：「好，明天聊。」|
|2539|2614|把手机放下。你不必立刻不爱，但可以先不跟着冲动走。|

`src/v19/captions.ts`: `beforeTools = V18_CAPTIONS.filter(c=>c.to<=1911)` (20张) + `V19_NEW_CAPTIONS` (8张) = 28。字幕44px/1580宽/最多2行。2614以后隐藏。

## 3. checklist page设计细节（别又拆成四个场景）

- SVG 770×730，舞台 x575,y180。卡片 x24,y26,w722,h678,rx30；header “ONE PAGE / FOUR STEPS”+右上“给冲动一条缓冲带”+标题“**上头的时候，先想起这 4 步**”28px。 
- 四行 top=154+i*116, h104；`01 觉察/NOTICE`、`02 暂停/PAUSE`、`03 命名/NAME`、`04 选择/CHOOSE`，每行描述：
  1. 我在被什么吸引？是 TA，还是被在乎的感觉？
  2. 先别回那条消息。慢慢呼吸3次，给自己90秒。
  3. 我在害怕什么？被抛下，还是失去熟悉感？
  4. 等情绪过去，再决定怎么回应。
- 高亮：`prog=clamp01((frame-(START+8))/(254-18))` → active=floor(prog*4) clamp 0..3；暖红边框+渐变底+左线；其余行仍保留文字。 
- `StepGlyph`：01眼/02暂停双竖条/03标签/04分岔箭头。底部缓冲带条 fill width 646*prog；细环旋转；呼吸 pulse。行入场 stagger 4f。 
- `appear = EASE_OUT((frame-(START-9))/15)`；外层的旧 CardSweep toolsFade照旧（new=old+11）。 
- 圆环、页淡入/淡出属于同一页，不是另起场景。 

## 4. phone epilogue设计细节（延续钩子）

- 仍是 `OpeningPhoneHook` 的同一机身/屏幕几何：stage x575,y180；phone body x210,y18,w350,h694,rx54；screen x226,y33,w318,h664,rx42；屏幕内 UI：header TA / 02:18、气泡「嗯」y173/「刚睡着了。」y225、输入条y642。 
- 局部时间 `local=frame-2165`；阶段 local: 0–90 提问草稿；90–180 觉察；180–240 暂停；240–314 命名；314–374 选择；374–449 放下手机。 
- 草稿 `你到底在不在乎我？` 在 local10–55 逐字打出；314–332 删除；334–350 逐字打 `好，明天聊。`；354(约F2519)发出；sent bubble right y286；input bar cleared placeholder “……”; `PhoneInput`在 phaseC 用暂停 icon。 
- 左侧 `RAIL_STEPS` 四格：activeStep = phaseB→0,C→1,D→2,E→3，F→−1；完成数在 C起1,D起2,E起3,F起4；完成后红色勾。 
- 右侧每次只一个核心注记：B两个小标签“想要他的回复”/“更想确认：还被在乎”；C“呼吸 n/3 + PAUSE / 90 SEC”；D“I AM AFRAID OF / 被丢下”；E“REPLY, NOT REACT / 等情绪过去”；旁注 y~244–390，x584..760。 
- 3次呼吸：local180–240，60f内 `breathLocal=((local-180)%20)/20`；每次红/奶白圆环由154/122半径扩张淡出；旁边呼吸1/3→2/3→3/3。 
- 最后 local374–449: `finalP=EASE_IN_OUT(clamp01((local-374)/75))`；电话下移18px、缩0.978、屏幕暗幕0.28；四勾全部亮起；等待旧 HaloBloom 于F2614接 outro。 
- 组件在 frame 到 2614后（到 outer toolsFade消失约2629）仍能渲染：local>449 以clamp状态保持；不要把新场景裁在2614。 
- `ToolsEpisodeV19`: 根组件含 OpeningBackdrop；pageOpacity =1−EASE_IN_OUT(clamp01((frame-(2165−9))/18))；phoneOpacity = 同 EASE_IN_OUT；页 render while frame<2165+9，phone render while frame>=2165−9；F2156–2174 crossfade；外部 v19 master 的 `toolsFade` wrapper照旧。 
- In-page副字：DRAFT/还没发出去、中心随phase变化的短句（“你想要的，不止是那条回复”/“把90秒还给自己”/“先给这种感觉一个名字”/“不是反应，是选择”/“你仍然可以喜欢他”），保持小号，不是新大字。 

## 5. 验证（`analysis/v19/validation.json`：all_passed=true，27/27）

- 3002f/100.0667s/30fps/1080p/H.264 High yuv420p/AAC48k stereo/16:9；−13.1 LUFS / TP−1.0 / LRA5.3；lag0ms/corr0.999631；drop16.325→F490+8.3ms。 
- title仍是全片运动量第一：F49016.44，F49112.29，F4927.35，F1268 5.68，F6105.35… 
- boundary peaks全offset0：reward669 3.46、dopamine968 3.59、prefrontal1268 5.68、attachment1582 3.29、**checklist1911 2.73、epilogue2165 1.93**、outro2614 3.07。 
- `captions_continuous_28` true；frame_file_count3002；tail/natural ending/no click/opening-v17-同源全部true。 
- v19 MP4 197,021,880B。SHA256 `3e85cce4bc3c90e4a84240b2dfd74104a94dccda6a9997da84b34ce02c1fb0d2`。 
- 音频不变（用v18的audio_stats与音轨）；不要改/重跑audio；如只改这后半，只需 rerender 全片（或至少1896–2629）→encode_v19→validate_v19→图/报告/打包。 

## 6. 文件/命令

- `src/v19/LoveFilmV19.tsx`, `src/v19/captions.ts`, `src/v19/ToolsEpisode.tsx`；Root新增 `LoveBrainV19` 3002f。 
- 新脚本：`export_v19_timeline.py`, `render_v19_stills.mjs`, `encode_v19.py`, `validate_v19.py`, `make_v19_beatmap.py`, `make_v19_storyboard.py`, `make_v19_report.py`, `package_v19.py`。 
- 交付：`交付_恋爱脑_100秒正片_v19/` — mp4、报告、封面(F550)、`v19_四步一页清单.jpg`(F2030)、`v19_手机故事续集.jpg`(F2385)、全片分镜、节拍图、校验/时间轴/音频统计json、声音轨wav、`恋爱脑_v19_100秒完整工程包.zip`（117 entries，~250MiB）。 
- `analysis/v19`含timeline(28caps)/audio_stats(v18 copied)/validation/REPORT。 
- v18/17/16及更早仍保留。 

## 7. 原则备忘

- 用户对后段的核心不满不是“时间太长”本身，而是**逻辑结构太碎**；四步要给成一页，不要每项换场景；文字全部开场即出现，再做轻量视觉。 
- 省下的时间可接回**开头手机故事**；新故事延续同一台手机/同一聊天/同一夜晚，把清单用一次；不是引入新人物或新概念。 
- **一页 ≠ 没视觉**：统一高亮扫词、缓冲条、呼吸环、小图标、rail勾；仍要拍点。 
- 总长/尾奏/开始/音频都是用户已经验收的，除非明确要求，不要动。 
