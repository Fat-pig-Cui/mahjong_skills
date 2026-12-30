# replay-editor 算法副本迁移记录

本文件记录历史上的 `third_party/replay_editor/` 离线 TypeScript 源码副本。去重已完成，源码副本已移除，当前唯一规则核心是父仓库 `majsoul_replay_builder`。历史问题与修复状态迁移到 [replay-editor 问题记录](replay_editor_known_rule_issues.md)，当前 CLI 和测试入口见 [去重记录](../dedup_todo.md)。

2026-11-08 对照源目录当前工作树后，同步了 `core/core.ts`、`core/exported_utils.ts`、`core/fan_search.ts`、`core/settlement.ts` 和新增的 `core/tile_vector.ts`。这些修改覆盖错和赔打、临时结算向量、听牌缓存、固定牌面向量和无序／红5顺子中间牌处理。源目录这些改动仍未提交，因此本记录以文件内容为同步依据，不宣称对应某个新的源提交号。

## 覆盖范围

- `core/calc_fan.ts`：立直、古役和活动规则的普通算番路径。
- `core/calc_fan_chuanma.ts`：赤羽之战算番与查大叫路径。
- `core/calc_fan_guobiao.ts`：国标番种、排除关系和计番路径。
- `core/fan_search.ts`：手牌划分、符数与等待相关辅助。
- `core/chuanma_settlement.ts`、`core/settlement.ts`：赤羽花猪和逐笔台账辅助。
- `core/wildcard.ts`：百搭候选评分与可复现顺序。

当前仓库的 `scripts/build_replay_editor.mjs` 调用父仓库
`tools/build_replay_runtime.mjs`，构建结果写入父仓库被忽略的
`tools/.generated/replay_editor/`。CLI 支持 `ranked`、`guyi`、`activity`、
`chuanma` 和 `guobiao` 模式，并可通过 `--detail-rule` 传入活动规则开关。

## 离线验收

```sh
node scripts/build_replay_editor.mjs
node --test tests/replay_editor_runtime.test.mjs
```

固定合成案例覆盖国标九莲、古役大车轮、活动百搭开关和赤羽算番入口。上述结果证明父仓库构建产物可执行，不替代当前客户端或服务器牌谱验证。
