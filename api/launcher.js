const crypto=require('node:crypto')
module.exports=async(req,res)=>{
  const v=req.query.version
  if(typeof v!=='string'||!/^\d{1,5}\.\d{1,5}\.\d{1,5}$/.test(v))return res.status(400).end()
  const project='LigeLoveRosita/dsh-plugin-updates'
  const tag='launcher-v'+v
  try{
    const metadata=await fetch('https://api.github.com/repos/'+project+'/releases/tags/'+tag,{headers:{'User-Agent':'LiziDSH'},signal:AbortSignal.timeout(6000)})
    if(!metadata.ok)return res.status(metadata.status===404?404:502).end()
    const release=await metadata.json()
    const asset=release.assets.find(a=>a.name==='LiziDSH.exe')
    if(!asset?.digest||asset.size>4400000||release.draft||release.prerelease)throw Error()
    const sources=[]
    const mirror=process.env.GITEE_MIRROR
    if(mirror&&/^[a-zA-Z0-9_-]+\/[a-zA-Z0-9_.-]+$/.test(mirror))
      sources.push('https://gitee.com/'+mirror+'/raw/main/releases/'+v+'/LiziDSH.exe')
    sources.push('https://github.com/'+project+'/releases/download/'+tag+'/LiziDSH.exe')
    for(const url of sources){
      try{
        const upstream=await fetch(url,{signal:AbortSignal.timeout(15000)})
        if(!upstream.ok)continue
        const bytes=Buffer.from(await upstream.arrayBuffer())
        if(bytes.length!==asset.size||'sha256:'+crypto.createHash('sha256').update(bytes).digest('hex')!==asset.digest)continue
        res.setHeader('Content-Type','application/octet-stream')
        res.setHeader('Content-Disposition','attachment; filename="LiziDSH-'+v+'.exe"')
        res.setHeader('Cache-Control','public, max-age=3600, s-maxage=86400')
        return res.status(200).end(bytes)
      }catch{}
    }
  }catch{}
  res.status(502).end()
}
