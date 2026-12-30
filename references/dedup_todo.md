# 规则核心去重记录与剩余边界

目标是让 `third_party/majsoul_replay_builder` 成为唯一的规则核心，同时保留本仓库面向文档和证据的轻量校验。

## 已完成

| 项目 | 完成结果 |
| --- | --- |
| `third_party/replay_editor/` 源码副本 | 已移除。历史问题记录迁移到 [replay-editor 问题记录](evidence/replay_editor_known_rule_issues.md)，规则源码只从父仓库构建产物加载。 |
| `scripts/replay_editor_cli.mjs`、`scripts/build_replay_editor.mjs` | 已改为调用父仓库 `tools/build_replay_runtime.mjs`。默认解析同级 `majsoul_replay_builder`，也可用 `MAJSOUL_REPLAY_BUILDER_ROOT` 指定位置。 |
| 运行时回归 | `tests/replay_editor_runtime.test.mjs` 直接导入父仓库 `.generated/replay_editor/`，父仓库 `tools/tests/` 负责规则核心和川麻结算回归。 |

## 保留的轻量校验

- `scripts/mahjong_checks.py`、`scripts/riichi_combination_check.py` 和 `scripts/mahjong_cli.py` 继续服务文档实例、证据表和无第三方依赖的基础检查，不承担第二套完整规则核心。
- 规则说明、证据索引和示例保留面向解释的内容，构造器文档保留 API 和实现边界。冲突时必须同步来源和验证范围。
- Python 文档夹具与父仓库合成回归允许覆盖同一边界，但职责分别是文档一致性和规则核心验证。

## 约束

- 运行 Node CLI 前必须初始化固定提交的 `third_party/majsoul_replay_builder`，缺少时给出明确错误并停止。
- 生成运行时只能写入父仓库被忽略的 `tools/.generated/`，不得复制转译源码或提交生成物。
- 离线回归仍不能替代服务器裁定或客户端画面验收。
