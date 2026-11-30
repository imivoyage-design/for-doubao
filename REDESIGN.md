# 校园论坛视觉改版

本分支 `design/campus-refresh-20261130` 从 `main` 的
`ac0c672071ecb63843788245a6d49ed7b3ea2a0c` 完整复制，原版保留在 `main`。

## 视觉方向

深海蓝、青绿色与白色构成校园社区的主色。首页重新组织为欢迎区、分类导航、
帖子信息流和社区提示；移动端将分类折叠。登录与注册采用共同的双栏布局，
个人中心、详情、后台与 404 页面使用一致的配色、间距及控件样式。

校园插画和图标均为本地 SVG；无需访问图片或字体服务。

## 保留的业务

沿用原来的后端、数据模型、认证流程以及发帖、搜索、排序、分类、分页、
点赞、评论、收藏和管理操作。没有添加演示帖子或替换真实数据。

## 主要文件

- `client/src/campus.css`：全站视觉变量、响应式布局和减少动态效果设置。
- `client/src/components/CampusArtwork.tsx`：校园矢量插画。
- `client/src/components/AuthShell.tsx`：登录、注册共用布局。
- `client/src/components/Layout.tsx`：导航、页脚及键盘跳转入口。
- `client/src/pages/HomePage/HomePage.tsx`：首页布局与帖子卡片。

## 检查与运行

沿用原仓库的后端及数据库配置。此分支没有部署到新的托管服务。

```bash
npm run type:check:client
npm run dev
```

在 Windows 上，可用 `node node_modules/vite/bin/vite.js --config vite.config.ts`
启动前端，以避免原脚本中 POSIX 环境变量赋值语法的兼容问题。

原锁文件存在平台依赖缺项。如果 `npm ci` 报锁文件不同步，可用
`npm install --ignore-scripts --legacy-peer-deps --no-package-lock` 安装本地检查依赖；
这不会更新依赖清单或锁文件。部署时仍需原来的后端运行环境。

使用上述兼容安装方式后，还需在本地补装工具包的配套依赖：

```bash
npm install --no-save --ignore-scripts --legacy-peer-deps --no-package-lock antd@5.26.6 styled-jsx@5.1.7
node node_modules/vite/bin/vite.js build --config vite.config.ts
```

## 本次验证

- 前端 TypeScript 检查通过。
- Vite 生产构建通过；有原工具链的模块格式与大体积文件提示。
- `git diff --check` 通过。
- 本机浏览器窗口读取两次超时（`get_window_state`），未完成浏览器视觉验收。
- 未连接正式数据库，登录、发帖及管理操作未做真实数据的端到端验证。
