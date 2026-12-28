# dsh-remotion-beat-explainer

把 **`remotion-beat-explainer` skill 本身**装进 DeepSeek Harness 的 DSH 插件。别人只要安装这一个插件，就同时得到：

1. **完整的 skill 与参考资料**（`SKILL.md` + `references/*.md`，共 17 个 Markdown 文件）——不需要再手动复制到 `~/.dsh/skills`；
> **v1.7.0：视觉形态多样化**：新片不能全片只有几何形、图标或图表；默认至少要有可辨认的现实场景、正在做事的小人、动物、太阳月亮、植物、日常物件或真实材质等具象元素，而且要参与叙事。几何与图表继续用，但作为混合视觉语言的一部分。此前的规则继续有效：画面删除“仅为示意”类免责声明小字；片尾保留 `made by hahazyc` 并加小字 `made with Deepseek V4.1-Flash 1214`；不默认观察室/电视包装。插件不含音乐，调用不会自动换成那首歌——需用户提供本地音频路径。

2. **输入框三行模板**——在 `/` 菜单选择它（或直接输入完整 `/remotion-beat-explainer`）时，输入框自动出现：

```text
/remotion-beat-explainer
主题：
主色调：
风格：
```

这三行只是快捷提示，可以改写、补行或删掉不填；能读到音频/工程时，模型会按主题和你的要求做设计，不必先填满。Host 会通过 skill 手势加载 `remotion-beat-explainer` 的完整指令。

## 这是什么 skill

爆火 vibe Remotion 卡点中文科普短片的制作方法：音乐优先 / 无配音、按实测拍点落切点、画面有真实动画主题、动态信息图与章节转场、工程与校验流程。**结构、视觉、配色、图表和结尾由每支片的主题决定，不套固定模板**；**画面默认混合具象形态与现实场景（人物动作、动物、太阳月亮、植物、日常物件等），不全片停留在几何图形和图标**；也不默认把内容装进观察室/电视/监控/旧屏幕界面。《恋爱脑》的炭黑红黑、居中舞台、九段顺序只是参考案例。新片画面不放“仅为示意/概念示意/非实测数据”等免责声明小字；片尾保留 `made by hahazyc`，并加小字 `made with Deepseek V4.1-Flash 1214`。安装插件后，模型会在匹配的任务里看到这份 skill；用户也可以直接用 `/remotion-beat-explainer` 显式调用。

> 插件带的是 skill 的**说明、规范和历史经验**，不包含作者的 `love-brain-10s` 成片工程、音乐、素材、字体或 `node_modules`。要实际做片，需要有自己的 Remotion 工程，以及 Node / Python / FFmpeg。原文里作者本机路径已换成（或保留为）`<your-project-root>`、`<path-to-Edge>` 之类的占位符，请按本机路径替换。

## 安装

### 从 tarball 安装（当前可直接分发的方式）

把 `dsh-remotion-beat-explainer-1.7.0.tgz` 发给对方。对方在 DSH 中：

1. 左侧 **插件 / Plugins → Add plugin**
2. 选第三方插件安装（若有下拉选项）
3. 在包名/路径框里填这个 `.tgz` 的**绝对路径**，如 `C:\Users\你\Downloads\dsh-remotion-beat-explainer-1.7.0.tgz`
4. 确认安装，等它显示已启用
5. 开一个新会话，输入 `/remotion`，选择 `remotion-beat-explainer`；输入框会自动出现模板。填好后发送即可。

安装完成后插件成为当前 profile 的一个 bundle，并自动加入 `dsh.profile.bundles`，其他会话和新会话都可用。

### 从 GitHub / 本地目录安装

- 把整个目录推到 Git 仓库后，在 **Add plugin** 填仓库地址/安装 spec（支持 GitHub address / tarball / 本地目录，由 DSH 的插件管理器处理）。
- 本地开发：Add plugin 填本目录的绝对路径；DSH 会以链接方式加载。改动 `index.js`/`client.js` 后，在插件页重新启用或重排即可重载。

### 发布到 npm 之后

维护者在仓库内执行：

```powershell
npm login
npm publish
```

之后任何人只要在 **Add plugin** 里输入下面这一行即可安装：

```text
dsh-remotion-beat-explainer
```

## 工作原理

- **Host 半**（`index.js`）：读取包内的 `skills/remotion-beat-explainer/SKILL.md` 与 frontmatter，通过 `ctx.skills.register(...)` 把它注册成 `modelInvocable + userInvocable` 的运行时 skill；`resourceBase` 指向插件包内的 `skills/remotion-beat-explainer/`，`references/*.md` 的相对引用照常可用。`ctx.effect` 负责停机/卸载时注销。
- **Client 半**（`client.js`，纯浏览器 JS）：监听当前 DSH 会话输入框的 `InputState`；当草稿末尾恰好是 `/remotion-beat-explainer`（允许后面只有空白）时，用一次 `setDraft` 追加三行字段。它不发送消息、不调用网络。
- 模板只针对这个 skill 的精确 token；其他 skill、普通文本里提到该 token 后继续写字、以及已经填写过模板的草稿都不会被改动。

### 本地已有同名 skill 时

我在本机 DSH Desktop `0.4.0-rc.1` 实测：如果 `~/.dsh/skills/remotion-beat-explainer` 这份**本地同名 skill 仍在**，`skill` 工具加载的是本地版；把本地目录临时移出 `~/.dsh/skills` 后，`skill` 工具立刻改为加载本插件打包的版本（base directory 指向插件的 `skills/remotion-beat-explainer/`）。

所以：

- **别人没装过这个 skill**：安装这个插件即可，自带一份完整 skill。
- **你自己已有本地版**：本地版继续可用、优先加载，插件与本地互不覆盖；如果要验证/使用插件版本，把本地同名目录临时移出 `~/.dsh/skills` 即可（测试后已恢复原状）。
- 更新插件里的 skill 内容：修改 `skills/remotion-beat-explainer/` 并提升版本 / 重新安装。禁用或卸载插件后，本地同名 skill（若有）会继续照常工作。

## 兼容性

- **v1.7.0 兼容 DSH 0.4.0-rc.1**。Host/Client 代码沿用 v1.3.0，已在 DSH Desktop **0.4.0-rc.1**（Windows / profile `desktop`）实测：Host 行 active，`/remotion` 技能菜单可用，选择后输入框自动补出三行。
- `engines.dsh` 设为 `^0.4.0-rc.1`。旧版 `1.0.0`（`engines.dsh: ^0.3.0-rc.5`）适用于 DSH 0.3.0-rc.5；`1.1.0`、`1.2.0`、`1.3.0`、`1.4.0`、`1.5.0`、`1.6.0`、`1.6.1` 是 0.4.0-rc.1 的早期版本；请使用当前的 **1.7.0**。
- 浏览器模板只在带有 Web 客户端的 DSH 中显示；skill 注册在 DSH Host 中，不依赖浏览器。

## 文件

```text
dsh-remotion-beat-explainer/
├─ package.json          DSH bundle/client manifest + engines.dsh
├─ cordis.patch.yml      插入 remotion-beat-explainer 行
├─ index.js             Host：ctx.skills.register 打包的 skill
├─ client.js            Client：输入框三行模板
├─ locale/{zh,en}.json  插件管理页标题与说明
├─ icon.svg             三行模板图标
├─ README.md / LICENSE
└─ skills/remotion-beat-explainer/
   ├─ SKILL.md
   └─ references/*.md   16 份：反八股创意变奏、具象视觉形态（场景/人物/动物/自然物）、视觉 brief、时间轴、动画库、渲染/校验/打包、迭代记录、节奏卡点复用等
```

## 许可证

MIT。可自由安装、修改、再分发；如要把作者原有的成片、素材或字体另行发布，请先确认你自己对这些内容的使用授权（本插件不包含它们）。
