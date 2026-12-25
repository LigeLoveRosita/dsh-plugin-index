module.exports=(req,res)=>{
  const country=req.headers['x-vercel-ip-country']
  res.setHeader('Cache-Control','private, no-store')
  res.setHeader('Content-Type','text/plain; charset=utf-8')
  res.status(200).end(typeof country==='string'&&/^[A-Z]{2}$/.test(country)?country:'unknown')
}
