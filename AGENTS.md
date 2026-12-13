# AGENTS.md

## UI / UX 准则

- **Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.**
  （避免不必要的次要标签和描述，让布局本身来传达信息。）

适用范围：`tonight-site/index.html` 及后续所有界面改动。

执行方式：
- 删除纯解释性的副标题、重复标签、装饰性小字。
- 靠间距、分组、对齐、图标和视觉层级传达信息，而不是靠文字再解释一遍。
- 保留必要的结构标签（如「可用时间」「预算」，否则 chip 无从理解）。
- 保留关键转化信息（如「免费」「无需注册」），但移到不抢视觉的位置。

来源：Boss 2026-12-13 要求。
