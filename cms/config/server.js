module.exports=({env})=>{
 const domain=env('RAILWAY_PUBLIC_DOMAIN')
 const origin=env('PUBLIC_URL',domain?'https://'+domain:'').replace(/\/+$/,'')
 return {
   host:'0.0.0.0',port:env.int('PORT',1337),
   ...(origin?{url:origin}:{}),
   proxy:{koa:env.bool('TRUST_PROXY',!!domain)},
   app:{keys:env.array('APP_KEYS')}
 }
}
