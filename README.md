# 保利艾庐班车

在 [Supabase 表格编辑器](https://supabase.com/dashboard/project/rywzzcluqsdmtnilhkkf/editor/252566) 维护 public.baoli_bus_schedule。每行对应一班往返车，按北京时间填写，秒数为零。同一线路的小区发车时间不能重复。保存后刷新 [班车网页](https://bus.tinks.app/) 即可，无需部署。

| 字段 | 内容 |
| --- | --- |
| line | 16 为周浦东，11 为康新公路 |
| departure_time | 小区发车时间，准确 |
| return_time | 地铁站发车时间，周浦东准确，康新公路随到随走 |

## 开发与部署

在 .env.local 和 Vercel Production 设置 SUPABASE_URL 与 SUPABASE_PUBLISHABLE_KEY。使用 npm run dev 启动，通过 npx tsc --noEmit 和 npm run build 验证。Next.js 服务端按请求读取时刻表。网站只需只读权限。

supabase/migrations 下的建表脚本含初始时刻表，已在共享的 Tink 项目上单独执行。仅在新环境初始化时执行一次。不要向共享项目批量推送迁移。

[两条线路的时刻表草稿](docs/ui/drafts/schedule/index.html) 已于 2026-12-13 确认（approved）。保留小区发车、地铁站返程、发车状态。
