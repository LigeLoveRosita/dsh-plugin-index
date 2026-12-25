const catalog=require('../catalog.json')
const crypto=require('node:crypto')
const get=async url=>{
  const r=await fetch(url,{headers:{'User-Agent':'LiziDSH'},signal:AbortSignal.timeout(5000)})
  if(!r.ok)throw Error()
  return r.json()
}
module.exports=async(req,res)=>{
  const [release,npm,feed]=await Promise.all([
    get('https://api.github.com/repos/LigeLoveRosita/dsh-plugin-updates/releases/latest').catch(()=>null),
    get('https://registry.npmjs.org/-/v1/search?text=maintainer:lige90098&size=250').catch(()=>null),
    get('https://raw.githubusercontent.com/LigeLoveRosita/dsh-plugin-updates/main/updates.json').catch(()=>null)
  ])
  const packages=npm?.objects?.map(x=>x.package.name+'@'+x.package.version).sort()
  const stamp=crypto.createHash('sha256').update(JSON.stringify([catalog,packages,feed])).digest('hex')
  const version=release?.tag_name?.match(/^launcher-v(\d+\.\d+\.\d+)$/)?.[1]
  const asset=release?.assets?.find(a=>a.name==='LiziDSH.exe')
  const digest=asset?.digest?.match(/^sha256:([a-f0-9]{64})$/)?.[1]
  res.setHeader('Cache-Control','public, max-age=15, s-maxage=60, stale-while-revalidate=30')
  res.status(200).json({version:digest?version:null,digest,stamp,notes:(release?.body||"").slice(0,3000)})
}
