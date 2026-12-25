# LigeLoveRosita 的 DeepSeek Harness 插件索引

## DSH Desktop 社区插件市场

打开「来源 → 添加标准来源」，在「来源清单 URL」填入下面的地址，然后切换至「LigeLoveRosita 的插件」。

```text
https://dsh.lizi.click/catalog-source.json
```

Vercel 从 main 自动部署。插件数据维护在 `catalog.json`，清单和查询接口分别由 `api/source.js` 与 `api/plugins.js` 提供。下方的 index.json 用于另一种客户端索引格式。

## 会话删除 · lizi-clean 1.2.1

[下载 Windows 图形启动器](https://github.com/LigeLoveRosita/dsh-plugin-updates/releases/latest/download/LiziDSH.exe) · 启动器 1.4.0 支持搜索、跨商店查看已安装插件和批量管理。

[查看插件动态](https://dsh.lizi.click/updates) · 点击启动器右上角可直接更新单个插件或全部更新。

启动时和每 10 分钟检查 dsh.lizi.click 及 npm 维护者 lige90098 的公开 DSH 插件。新插件需由用户勾选后安装。npm 搜索收录可能有延迟。

「已安装」每 5 秒读取当前 DSH Desktop 配置，不依赖安装来源。仅在本机发现的插件可卸载，更新请回原商店。独立商店私有目录和其他配置文件中的插件不在此列表内。安装、卸载前请先保存工作，运行中的 DSH 会重启。

点击会话旁的「…」或右键选择「删除」，确认后永久删除本地对话记录。 删除后无法恢复。

[安装与使用说明](https://github.com/LigeLoveRosita/lizi-clean) · [Windows 安装包](https://github.com/LigeLoveRosita/lizi-clean/releases/download/v1.2.1/lizi-clean-windows.zip) · [npm](https://www.npmjs.com/package/lizi-clean)

## Bilibili 解析

[下载 Windows 安装包](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver/archive/refs/heads/main.zip) · [插件代码和安装说明](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver)

可选安装位置的用户请解压后运行 `Install-DSH-Desktop.cmd`，完全重启客户端后在「插件 → 已安装」查看。安装器会创建独立虚拟环境。

市场安装使用 [`lizi-bli@1.6.4`](https://www.npmjs.com/package/lizi-bli)。Windows 需已安装 Python 3.10+ 和 Python Launcher。首次启动会自动安装 Python 依赖。

## 自定义插件索引

支持「自定义插件索引」的版本可使用以下地址。

```
https://dsh.lizi.click/
```

