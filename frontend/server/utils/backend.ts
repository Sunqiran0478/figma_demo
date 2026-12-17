export function backend(value:string) {
  if(!value) throw createError({statusCode:503,statusMessage:'NUXT_CMS_URL is missing'})
  const url=new URL(value)
  const local=['localhost','127.0.0.1'].includes(url.hostname)
  if((url.protocol!=='https:' && !(local&&url.protocol==='http:')) ||
     url.pathname!=='/'||url.search||url.hash||url.username||url.password)
    throw createError({statusCode:503,statusMessage:'Invalid CMS origin'})
  return url.origin
}
