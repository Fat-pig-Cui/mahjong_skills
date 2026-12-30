# 参考资料索引

主题文档属于根目录完整技能包，不是独立安装的技能。按 [入口的任务路由](../skill.md) 读取所需章节。

| 章节 | 正文 | 职责 |
|---|---|---|
| 1 | [基本构成](topics/01_basic_composition.md) | 牌组、编码、牌山、面子与和牌型 |
| 2 | [游戏流程](topics/02_game_flow.md) | 摸打、立直、振听、流局和连庄 |
| 3 | [役种](topics/03_yaku_han.md) | 役的成立、番数、门清与复合 |
| 4 | [计分](topics/04_scoring.md) | 符、基本点、支付、本场、供托与罚符 |
| 5 | [特殊规则](topics/05_special_rules.md) | 宝牌与责任支付 |
| 6 | [术语](topics/06_terminology.md) | 简短定义和速查 |
| 7 | [规则边界](topics/07_edge_cases.md) | 限制、例外和行动优先级 |
| 8 | [赛制](topics/08_match_rules.md) | 四种玩法的终局算法与排名 |
| 9 | [鸣牌与杠](topics/09_call_kan_rules.md) | 行动条件、抢杠、补牌与翻宝牌时序 |
| 10 | [牌效率](topics/10_shanten_efficiency.md) | 向听、受入与待牌质量 |
| 11 | [防守](topics/11_defense_danger.md) | 现物、筋、壁与押回依据 |
| 12 | [顺位策略](topics/12_strategy_placement.md) | 点数局面与攻守目标 |
| 13 | [三麻差异](topics/13_sanma.md) | 三麻参数、拔北、支付与四麻差异 |
| 14 | [雀魂古役](topics/14_guyi.md) | 可选古役的成立条件、番数、门清、复合与行动时点 |
| 15 | [可选房规](topics/15_room_options.md) | 友人房、比赛房设置、责任选项与包杠 |
| 16 | [活动玩法](topics/16_event_modes.md) | 修罗、川麻、强夺之战、宝牌双刃及其他活动的流程、加成与支付 |
| 17 | [国标模式](topics/17_guobiao.md) | 8番资格、番种目录、计番原则与编辑器扩展 |

| 支持材料 | 用途 |
|---|---|
| [四麻规则索引](rules_sources.md)、[三麻索引](sanma_rules_sources.md) | 正文归属、稳定规则编号与证据状态 |
| [古役证据索引](guyi_rules_sources.md) | 可选古役的官方配置、本地材料与实现差异 |
| [扩展规则证据索引](replay_editor_rules_sources.md) | 原README覆盖清单、活动公开配置、国标平台与实现差异 |
| [和牌牌例](examples/hands.md)、[计分实例](examples/scoring.md)、[流程示例](examples/gameplay.md) | 有具体输入和可核对结果的示例 |
| [赤羽流局夹具](examples/chuanma_draw_2026_11.json) | 全员未听、多名花猪和已和牌排除的转账预期 |
| [replay-editor 问题记录](evidence/replay_editor_known_rule_issues.md) | 历史问题、修复状态与父仓库回归入口 |
| [去重记录](dedup_todo.md) | 规则核心迁移结果与轻量校验边界 |
| [历史算法副本迁移记录](evidence/replay_editor_copy_2026_11.md) | 旧副本的来源、范围和迁移结果 |
| [扩展规则版本夹具](examples/versioned_rule_fixtures_2026_11.json) | 古役、活动和国标的版本化结构案例 |
| [验证状态](pending_verification.md) | 当前验证状态与已完成结论 |
| [能力矩阵](capability_matrix.md) | 脚本能力、CLI和未实现边界 |
| [历史确认笔记](evidence/user_confirmations_2026_10_07.md)、[2026-10-07核验记录](evidence/verification_2026_10_07.md) | 当日来源与确认范围 |
| [公开配置复现](evidence/reproduce_config.md) | 获取、解码、提取与证据限制 |
| [2026-10-09包牌确认](evidence/pao_confirmations_2026_10_09.md) | 复合役满、本场划分、本地来源的房规范围 |
| [2026-10-09完成确认](evidence/completion_confirmations_2026_10_09.md) | 终局／第四杠实际验证完成、流局满贯本场／供托、无自摸损役满 |
| [2026-10-11振听确认](evidence/furiten_confirmations_2026_10_11.md) | 舍牌与杠／拔北响应的判定范围、放过加杠后仍可荣和的例子 |
| [2026-10-17补充确认](evidence/user_confirmations_2026_10_17.md) | 古役复合、活动罚符、卡片效果、百搭同分、头跳与活动倍率 |
| [2026-10-18天和确认](evidence/user_confirmations_2026_10_18.md) | 天和同时满足相关牌型时取上位役满 |
| [2026-10-19赤羽整理与补充](evidence/chuanma_notes_2026_10_19.md) | 22项番型来源、抢杠／杠上炮时序、扣根确认及9组离线输出；当前核验项见验证状态 |
| [2026-10-19脚本差异裁定](evidence/js_audit_confirmations_2026_10_19.md) | JS问题归类、宝牌联动、下克上瞬时点数、连环名称细分及暂定的补花人和 |
| [2026-11-03最后一张与开杠确认](evidence/user_confirmations_2026_11_03.md) | 摸到最后一张可摸的牌后不得开杠；立直、赤羽、国标同一界 |
| [2026-11-18新活动场规则材料](evidence/user_provided_activity_rules_2026_11_18.md) | 强夺之战与宝牌双刃的用户提供规则、来源边界和未确定交互 |
| [兼容索引](report.md) | 旧汇总文件迁移后的导航 |
| [维护约定](maintenance.md) | 唯一维护位置、验证命令与历史迁移 |
