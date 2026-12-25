## 功能看板

要做什么、谁在做、做完没，以远端主分支上的 [`backlog/`](backlog/README.md) 为唯一真相，
由 `backlog` skill 管理（多 Agent 并行时靠它认领加锁）。
- 开工前先看板（`backlog board`），认领后到它建的独立工作区里干活
- 卡片状态只用 skill 的命令改，别在 feature 分支上改卡；看板外顺手做掉的事也要补一张卡

本仓库的主分支是 `master`。功能分支通过 PR 合入 `master`，由用户合并。合并后回到主仓库运行 `backlog done --task N` 收尾。

在本机 PowerShell 中，先设置 UTF-8 编码，再用 Python 3.12 运行看板脚本。将 `N` 替换为卡片编号。

```powershell
$env:PYTHONUTF8 = "1"
$backlogScript = "$env:USERPROFILE/.codex/skills/backlog/scripts/backlog.py"
python3.12 $backlogScript board
python3.12 $backlogScript claim --task N --who codex
```
