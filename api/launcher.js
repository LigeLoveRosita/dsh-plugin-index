module.exports=(req,res)=>{
  const v=req.query.version
  if(typeof v!=='string'||!/^\d+\.\d+\.\d+$/.test(v))return res.status(400).end()
  res.redirect(302,'https://github.com/LigeLoveRosita/dsh-plugin-updates/releases/download/launcher-v'+v+'/LiziDSH.exe')
}
