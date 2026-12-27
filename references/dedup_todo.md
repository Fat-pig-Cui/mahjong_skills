# 重复实现与去重待办

目标：以父仓库的 `third_party/majsoul_replay_builder` 作为唯一规则核心，本仓库逐步只保留规则文档、证据、轻量校验和查询。

## 当前重复项

| 重复项 | 现状 | 目标 |
| --- | --- | --- |
| `third_party/replay_editor/` 源码副本 | 历史移植的 TypeScript 算番、结算与规则源码，与 `majsoul_replay_builder/src/core/` 同源但文件名、修复进度和接口已分叉 | 迁移 `replay_editor_cli.mjs` 和运行时测试直接调用 `majsoul_replay_builder` 的构建产物，删除本仓库副本；迁移前只作为过渡依赖 |
| `scripts/replay_editor_cli.mjs`、`scripts/build_replay_editor.mjs` | 仅为本仓库副本服务的构建与算番 CLI | 改为调用 `majsoul_replay_builder` 的导出 API 或父仓库转换器，复用统一构建与测试 |
| `scripts/mahjong_checks.py`、`scripts/riichi_combination_check.py`、`scripts/mahjong_cli.py` | 文档实例用到的牌形、听牌、符番、结算和组合检查 | 保留必要的文档自检；通用规则、判役与结算逐步由 `majsoul_replay_builder` 校验，避免与 TypeScript 核心产生第二套口径 |
| 规则说明与构造器文档 | 本仓库主题正文与 `majsoul_replay_builder/docs/` 对计分、活动场、古役、国标等有重叠描述 | 本仓库保留面向规则解释与证据的正文；构造器侧重编写 API 和实现边界，冲突处注明来源并同步 |
| 测试数据与回归用例 | Python 实例、`mahjong_checks` 用例与构造器 `tools/tests/` 的合成回归存在同类场景 | 共享的规则边界优先用子模块测试覆盖；本仓库只保留文档实例和面向证据的独立夹具 |

## 约束

- 去重前不得删除 `third_party/replay_editor/` 或改变现有 CLI 输出，以免破坏已通过校验的文档和固定案例。
- 迁移到唯一核心时必须保留固定输入下的回归覆盖，并记录接口变化；不能只做删除。
- 规则文档中的证据边界不因去重而扩大；离线验证仍不能替代服务器或客户端画面验证。
