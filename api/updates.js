module.exports=async (_req,res)=>{
  try {
    const data=await Promise.any([
      'https://raw.githubusercontent.com/LigeLoveRosita/dsh-plugin-updates/main/updates.json',
      'https://api.github.com/repos/LigeLoveRosita/dsh-plugin-updates/contents/updates.json'
    ].map(async url=>{
      const upstream=await fetch(url,{headers:{Accept:'application/vnd.github.raw+json','User-Agent':'LiziDSH'},signal:AbortSignal.timeout(8000)})
      if(!upstream.ok)throw Error()
      const data=await upstream.json()
      if(data.schema!==1||!Array.isArray(data.entries))throw Error()
      return data
    }))
    res.setHeader('Cache-Control','public, max-age=60, s-maxage=120, stale-while-revalidate=300')
    res.status(200).json({schema:1,entries:data.entries.slice(0,300)})
  } catch {res.status(502).json({error:'更新记录暂时不可用'})}
}
