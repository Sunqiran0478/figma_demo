export default defineEventHandler(async event=>{
 const file=getRouterParam(event,'file')||''
 if(!/^[a-zA-Z0-9_-]+\.(jpg|jpeg|webp|png|avif|gif)$/i.test(file))throw createError({statusCode:404})
 const origin=backend(useRuntimeConfig(event).cmsUrl)
 const upstream=await fetch(origin+'/uploads/'+file,{redirect:'error',signal:AbortSignal.timeout(12000)})
 const mime=upstream.headers.get('content-type')||''
 if(!upstream.ok || !/^image\/(jpeg|png|webp|avif|gif)\b/i.test(mime)) throw createError({statusCode:404})
 setResponseHeader(event,'Content-Type',mime)
 setResponseHeader(event,'X-Content-Type-Options','nosniff')
 setResponseHeader(event,'Cache-Control','public, max-age=3600')
 return upstream.body
})
