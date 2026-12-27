# replay-editor 算法副本

本仓库的 `third_party/replay_editor/` 是历史迁移的离线 TypeScript 源码副本。自整合入父仓库起，以 `majsoul_replay_builder` 为唯一核心，本副本只作为待去重的过渡依赖保留，迁移安排见 [去重待办](../dedup_todo.md)。副本保留原目录的 `LICENSE`、`NOTICE`、作者署名、来源说明和 `known_rule_issues.md`，不包含浏览器 UI、网络重写、游戏资源、账号数据或生成物。

2026-11-08 对照源目录当前工作树后，同步了 `core/core.ts`、`core/exported_utils.ts`、`core/fan_search.ts`、`core/settlement.ts` 和新增的 `core/tile_vector.ts`。这些修改覆盖错和赔打、临时结算向量、听牌缓存、固定牌面向量和无序／红5顺子中间牌处理。源目录这些改动仍未提交，因此本记录以文件内容为同步依据，不宣称对应某个新的源提交号。

## 覆盖范围

- `core/calc_fan.ts`：立直、古役和活动规则的普通算番路径。
- `core/calc_fan_chuanma.ts`：赤羽之战算番与查大叫路径。
- `core/calc_fan_guobiao.ts`：国标番种、排除关系和计番路径。
- `core/fan_search.ts`：手牌划分、符数与等待相关辅助。
- `core/chuanma_settlement.ts`、`core/settlement.ts`：赤羽花猪和逐笔台账辅助。
- `core/wildcard.ts`：百搭候选评分与可复现顺序。

当前仓库新增 `scripts/build_replay_editor.mjs` 和
`scripts/replay_editor_cli.mjs`。构建结果写入 `.cache/replay_editor`；CLI
支持 `ranked`、`guyi`、`activity`、`chuanma` 和 `guobiao` 模式，并可通过
`--detail-rule` 传入活动规则开关。

## 离线验收

```sh
tsc -p third_party/replay_editor/tsconfig.json --noEmit
node scripts/build_replay_editor.mjs
node --test tests/replay_editor_runtime.test.mjs
```

固定合成案例覆盖国标九莲、古役大车轮、活动百搭开关和赤羽算番入口。上述结果证明副本可构建并执行，不替代当前客户端或服务器牌谱验证。
