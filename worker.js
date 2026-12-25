const manifest={"manifestVersion":"1.0.0","providerId":"github.ligeloverosita.dsh","name":"LigeLoveRosita 的插件","attribution":{"name":"LigeLoveRosita","url":"https://github.com/LigeLoveRosita/dsh-plugin-index"},"transport":{"kind":"https-json","method":"GET","endpoint":"https://ligeloverosita-dsh-index.brainywallaby32.chatgpt.site/v1/plugins"},"query":{"supported":["q","limit"],"defaultLimit":50,"maxLimit":50,"sorts":[]}};
const catalog={"schemaVersion":"1.0.0","items":[{"id":"dsh-plugin-bili-resolver","name":"dsh-plugin-bili-resolver","displayName":"Bilibili 解析","summary":"B 站视频、热评、搜索与下载。Windows 市场版需预装 Python 依赖，详见主页。","latestVersion":"1.6.0","keywords":["bilibili","astrbot_plugin_bili_resolver","B站"],"homepage":"https://github.com/LigeLoveRosita/dsh-plugin-index","repository":{"url":"https://github.com/LigeLoveRosita/astrbot_plugin_bili_resolver"},"installSource":{"kind":"github","commit":"068eee9a8a39d246dab99798f237525a32b63144"},"publisher":{"name":"LigeLoveRosita"}},{"id":"dsh-plugin-lizi-clean","name":"lizi-clean","displayName":"会话删除","summary":"点击会话旁的「…」或右键选择「删除」，确认后永久删除本地对话记录。","latestVersion":"1.1.0","keywords":["清理","会话","删除","workspace"],"homepage":"https://github.com/LigeLoveRosita/lizi-clean","repository":{"url":"https://github.com/LigeLoveRosita/lizi-clean"},"publisher":{"name":"LigeLoveRosita"},"package":{"registry":"npm","name":"lizi-clean"}}],"page":{"total":2}};
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/catalog-source.json" || url.pathname === "/")
      return Response.json({...manifest, transport:{...manifest.transport,endpoint:url.origin+"/v1/plugins"}});
    if (url.pathname !== "/v1/plugins") return Response.json({error:"Not found"},{status:404});
    const q=(url.searchParams.get("q")||"").trim().toLowerCase();
    const matches=catalog.items.filter(item=>JSON.stringify(item).toLowerCase().includes(q));
    return Response.json({...catalog,items:matches.slice(0, Number(url.searchParams.get("limit"))||50),page:{total:matches.length}});
  }
};