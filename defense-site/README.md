# 校园论坛答辩演示网站

这是已验证的校园论坛演示版，数据仅保存在当前浏览器，不连接正式后端或数据库。

部署本分支 `deploy/campus-defense-20261130` 时，将项目 Root Directory 设置为 `defense-site`。
构建命令、输出目录及跳过依赖安装的配置由 `vercel.json` 提供，无需安装项目根目录的全栈依赖。

`node build.mjs` 将经过 gzip 压缩的演示产物还原到 `public/index.html`。
本地已验证还原结果与原演示产物逐字节一致。

学生账号：student / student123。管理员账号：admin / admin123。
页面顶部提供快捷角色切换、操作指南和数据重置。
