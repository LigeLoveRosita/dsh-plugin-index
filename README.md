# LigeLoveRosita 的 DeepSeek Harness 插件索引

## DSH Desktop 社区插件市场

打开「来源 → 添加标准来源」，在「来源清单 URL」填入下面的地址，然后切换至「LigeLoveRosita 的插件」。

```text
https://dsh-plugin-index-amber.vercel.app/catalog-source.json
```

Vercel 从 main 自动部署。插件数据维护在 `catalog.json`，清单和查询接口分别由 `api/source.js` 与 `api/plugins.js` 提供。下方的 index.json 用于另一种客户端索引格式。

## Bilibili 解析

[下载 Windows 安装包](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver/archive/refs/heads/main.zip) · [插件代码和安装说明](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver)

可选安装位置的用户请解压后运行 `Install-DSH-Desktop.cmd`，完全重启客户端后在「插件 → 已安装」查看。安装器会创建独立虚拟环境。

市场安装适用于 Windows 默认 desktop 配置。请先安装 Python 3.10+、Git 和 Python Launcher，下载并解压插件后在插件目录执行 `py -3 -m pip install -r requirements-bridge.txt`。请勿重复安装两个版本。

## 自定义插件索引

支持「自定义插件索引」的版本可使用以下地址。

```
https://raw.githubusercontent.com/LigeLoveRosita/dsh-plugin-index/main/index.json
```

