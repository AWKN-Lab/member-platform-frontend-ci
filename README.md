# member-platform-frontend-ci

会员空间平台 · GitHub Actions 前端 CI（S2-INFRA-013 交付物）。

## 结构

- `.github/workflows/frontend-ci.yml` — 两个作业：
  - **web**（路径过滤 `web/**`）：Node 20 + pnpm（lockfile 缓存）→ ESLint → `tsc --noEmit` → Vitest → Vite 构建 → 主包体积门禁（`BUNDLE_MAX_KB`，默认 800 KB，超限失败并打印实际体积）→ `dist/` artifact 保留 7 天。
  - **miniprogram**（路径过滤 `miniprogram/**`）：`tsc --noEmit` + ESLint + project.config.json appid 占位值校验（仅允许 `touristappid`，真实 appid 只在发布流程注入）。
- `web/` — 最小工作台示例工程（React + TypeScript + TDesign + Vite，一个页面 + 一个 Vitest 用例）。
- `miniprogram/` — 最小小程序示例工程（微信原生 + TypeScript，一个页面）。

## 安全约定

- 两个作业均不打印环境变量；`permissions` 只授 `contents: read`。
- 第三方 action 全部固定到提交 SHA。
- `concurrency` 同分支新提交取消旧运行。

## 体积阈值调整方法

仓库 Settings → Variables → Actions 新建变量 `BUNDLE_MAX_KB`（KB 整数）即可覆盖默认 800；工作流步骤日志会打印「main chunk = X KB (BUNDLE_MAX_KB=Y KB)」便于核对。

## 本地验证

```bash
corepack enable && corepack prepare pnpm@9.15.9 --activate
cd web && pnpm install --frozen-lockfile && pnpm lint && pnpm typecheck && pnpm test --run && pnpm build
cd ../miniprogram && pnpm install --frozen-lockfile && pnpm typecheck && pnpm lint
```
