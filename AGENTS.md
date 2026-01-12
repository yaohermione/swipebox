# AGENTS.md

本文件用于指导自动化 Agent/脚本在本仓库中进行可靠、可回滚的修改与验证（避免手工改错构建产物、遗漏校验等）。

## 项目概览

- **项目类型**：jQuery 插件（Swipebox）
- **主要入口**：`src/js/jquery.swipebox.js`
- **构建系统**：Grunt（构建文件位于 `grunt/`）

## 目录与“单一事实源”

- **源码（优先修改这里）**
  - **JS 源码**：`src/js/jquery.swipebox.js`
  - **SCSS 源码**：`scss/swipebox.scss`
  - **Demo 源码**：`demo/scss/style.scss`（构建输出为 `demo/style.css`）
- **构建产物（不要手工编辑；由 Grunt 生成）**
  - **CSS 产物**：`src/css/swipebox.css`、`src/css/swipebox.min.css`
  - **JS 压缩产物**：`src/js/jquery.swipebox.min.js`
  - **Demo CSS 产物**：`demo/style.css`

> 规则：如果你改了 `scss/` 或 `src/js/jquery.swipebox.js`，就应当通过 Grunt 重新生成对应的 `*.css` / `*.min.*` 文件，而不是直接编辑这些产物。

## 开发/构建命令（在 `grunt/` 目录执行）

首次安装依赖：

```bash
cd grunt
npm install
```

构建全部（SCSS 编译 + autoprefixer + CSS 压缩 + JSHint + JS 压缩 + demo SCSS）：

```bash
cd grunt
npx grunt
```

持续开发（会启动 watch；在需要时使用）：

```bash
cd grunt
npx grunt dev
```

## 代码风格与校验

- **JS 校验**：由 `grunt/.jshintrc` 驱动（例如：`curly`、`eqeqeq`、`undef/unused`、单引号等）。
- **改动要求**：
  - 修改 JS 后应确保 `npx grunt` 中的 `jshint` 通过。
  - 修改 SCSS 后应确保 `src/css/` 下的对应 CSS 与 minified 文件通过构建更新。

## 版本号/发布约定（仅在需要发布版本时）

`grunt/gruntfile.js` 提示：**发布版本时**需要同步更新版本号，至少包括：

- `bower.json` 的 `version`
- `grunt/package.json` 的 `version`

除非任务明确要求发布/升级版本，否则不要随意改动版本号与版权 banner。

## 修改建议（面向 Agent）

- **优先做最小改动**：只改与需求相关的源码文件，并用构建产出更新生成文件。
- **避免噪声 diff**：不要做纯格式化/重排（除非修复 lint/bug 必需）。
- **不要引入新依赖**（除非任务明确要求）；本仓库 Grunt 依赖较旧，升级可能导致不可预期的构建差异。
