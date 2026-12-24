# LigeLoveRosita 的 DeepSeek Harness 插件索引

## Bilibili 解析

[下载 Windows 安装包](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver/archive/refs/heads/main.zip) · [插件代码和安装说明](https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver)

可选安装位置的用户请解压后运行 `Install-DSH-Desktop.cmd`，完全重启客户端后在「插件 → 已安装」查看。安装器会创建独立虚拟环境。

市场安装适用于 Windows 默认 desktop 配置。请先安装 Python 3.10+、Git 和 Python Launcher，下载并解压插件后在插件目录执行 `py -3 -m pip install -r requirements-bridge.txt`。请勿重复安装两个版本。

## 自定义插件索引

支持「自定义插件索引」的版本可使用以下地址。

```
https://raw.githubusercontent.com/LigeLoveRosita/dsh-plugin-index/main/index.json
```

## 社区插件市场

「添加标准来源」使用另一套协议。清单为 `catalog-source.json`，同源查询接口为 `/v1/plugins`。需要 HTTPS 并返回 application/json。部署 `worker.js` 后使用部署域名下的 `/catalog-source.json`。GitHub 网页地址不能作为来源清单。
