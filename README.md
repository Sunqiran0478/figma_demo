# Wireframes ｜ Vercel 官网 + Railway 管理后台

适用于 Mac 和 GitHub 的部署说明。此包独立于本机 Docker 项目，不用执行旧版 start.sh 或 update.sh。保留左侧 Figma 1:32 画板。仅含展示与 CMS 内容发布，搜索、登录、预订和付款没有接入真实业务。

## 1　先选一个上传方式

推荐解压完整包，用 GitHub Desktop 将包含 frontend、cms 和本说明的文件夹作为一个私有仓库发布。检查 GitHub 仓库首页能直接看到 frontend 和 cms，避免再嵌套一层。先上传代码，再生成密钥。不要把 ZIP 本身、原项目 .env、数据库备份、上传文件或 node_modules 提交到 GitHub。

如果使用两个独立压缩包，分别将解压后包含 package.json 的文件夹作为仓库根目录。下表的路径以 GitHub 仓库根目录为起点。

| 设置 | 一个仓库 | 两个独立仓库 |
|---|---|---|
| Railway 后台 Root Directory | /cms | 留空 |
| Railway Config File | /cms/railway.json | /railway.json |
| Vercel 官网 Root Directory | frontend | 默认根目录 |
| 生成配置的命令 | sh cms/prepare-railway.sh | 在后台仓库运行 sh prepare-railway.sh |

## 2　先部署 Railway 后台

1. 打开 [Railway](https://railway.com/)，新建项目，添加一个全新的 MySQL 服务，名称保持 MySQL，等待可用。不要连接已有生产数据库。该版本已去掉旧租车模型，不适合直接连接旧库。MySQL 使用私网，不需要公开 TCP 端口。
2. 同一项目中添加一个连接 GitHub 仓库的服务，命名为 cms。按表设置 Root Directory 和 Config File。使用仓库中的 Dockerfile，Start Command 留空。已有健康检查 /api/wireframe。自动构建若在变量配置前失败，完成下列配置后重新部署。
3. 给 cms 服务添加独立 Volume，挂载到 /app/public/uploads。不要挂到 /app 或 /app/public。后台保持单副本。此卷保留图片，MySQL 则保存页面内容和账号，两者均需备份。
4. 在 Mac 终端进入解压后的仓库，按表运行生成配置的命令并输入你的管理员邮箱。脚本生成隐藏文件 .env.railway，位置与脚本相同。命令仅需运行一次。完整包用户可运行下面两条命令。第一条只在自己的电脑上查看，把 FIRST_ADMIN_PASSWORD 的值存到密码管理器中。第二条复制所有变量。

```sh
open -a TextEdit cms/.env.railway
pbcopy < cms/.env.railway
```

独立后台包用户请删掉上述命令的 cms/ 前缀。不要发送变量给他人。在 Railway 的 **cms 服务** 打开 Variables → Raw Editor，按 ENV 格式粘贴，保留平台原有变量。确认五条 MYSQL 引用都指向同一项目中的 MySQL。若数据库服务改名，替换双花括号内点号前的 MySQL。提交后可用 pbcopy < /dev/null 清空剪贴板。不要为官网添加这些变量。

5. 在 cms 的 Settings → Networking → Generate Domain 获取 HTTPS 域名。服务监听 Railway 注入的 PORT，无此变量时使用 1337。若平台要求选择目标端口，请选实际监听端口。应用会读取 RAILWAY_PUBLIC_DOMAIN。使用自定义域名时将 PUBLIC_URL 设置为完整的后台 HTTPS 根地址。保存并部署。TRUST_PROXY=true 适用于 Railway 代理环境。
6. 打开后台域名加 /admin，用脚本中的邮箱和临时密码登录。首次启动已创建超级管理员，空数据库缺少首次账号变量时服务会拒绝启动。登录后修改密码，移除 Railway 的 FIRST_ADMIN_EMAIL、FIRST_ADMIN_PASSWORD，保留其余密钥及数据库变量，重新部署并验证登录。不要重复生成密钥。不要向员工发送超级管理员凭据，在 Settings 中为内容编辑人员分配独立账号和必要权限。
7. 打开后台域名加 /api/wireframe，预期能看到 hero、navigation 等 JSON 字段。首次启动写入原稿示例数据。空对象表示还没有可供前台读取的发布内容。只提供公开展示数据，后台管理通过 Strapi 身份验证。

## 3　再部署 Vercel 官网

1. [Vercel](https://vercel.com/new) → Import Git Repository，选择官网所在仓库。按表选择 Root Directory。使用 Nuxt 预设和 Node.js 24.x，保留默认 Output Directory。使用动态服务端渲染，请勿改为静态导出。
2. 在 Environment Variables 添加 NUXT_CMS_URL，值为刚生成的 Railway 后台根地址，例如 https://你的实际域名.up.railway.app 。不含 /admin、/api、路径、引号或末尾空格。对 Production 生效，如需预览也勾选 Preview。域名变更后需在 Vercel 重新部署。
3. 点击 Deploy。部署完成后，官网链接是 Vercel 项目的生产域名。员工后台链接是 Railway 的 HTTPS 域名加 /admin。两者独立，关闭本地 Docker 不影响云端网站。向访客发送链接前用无痕窗口确认访问权限。

## 4　验收

- 打开官网域名加 /api/health，预期 connected 和 published 均为 true。遇到后台不可达时，首页仍可能显示默认稿，请用检查接口判断连接。出现 503 时检查 NUXT_CMS_URL，502 时检查后台域名和 Railway 日志。
- 在 Strapi → Content Manager → Single Types → 线框首页 → hero 中改 headline。先 Save，刷新官网应仍为旧标题。再 Publish，刷新后应显示新标题，无需重建前端。
- 上传英文文件名的 JPG、PNG 或 WebP，建议小于 2 MB。发布 hero.banner 后检查官网。再次部署 cms，确认图片仍能访问。如丢图，先核对 Volume。媒体地址可公开访问，勿上传机密内容。清空图片字段会恢复占位图。
- 卡片字段 card1 至 card8 按先上排后下排排列。保留画板尺寸和等比缩放，建议控制文本长度。官网只读已发布内容，上传媒体走官网同源的 /uploads/ 路由。
- 本机 Strapi 账号、媒体和已修改内容未随代码迁移。使用新的云数据库和媒体卷。若需保留本地内容，先备份原库和媒体，按相同字段逐项迁入，不要将旧数据库直接覆盖新库。

## 5　测试范围和资料

已验证 Nuxt 的 Vercel 构建、Strapi 管理面板生产构建、两份平台配置的 JSON Schema、临时 SQLite 下的管理员初始化与重启、草稿、发布及图片代理。没有实际创建云服务或验证 Railway MySQL、Volume 和公网登录。平台可能产生费用。正式商用前检查套餐、权限、安全更新和可恢复的备份。

[Vercel 项目目录](https://vercel.com/docs/monorepos) · [Railway 项目目录](https://docs.railway.com/guides/monorepo) · [MySQL](https://docs.railway.com/databases/mysql) · [持久卷](https://docs.railway.com/volumes) · [Strapi 配置](https://docs.strapi.io/cms/configurations/server)
