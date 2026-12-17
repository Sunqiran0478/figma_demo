export default defineEventHandler(async event=>{
 setResponseHeader(event,'Cache-Control','private, no-store')
 const origin=backend(useRuntimeConfig(event).cmsUrl)
 try{
   const page=await $fetch<Record<string,unknown>>(origin+'/api/wireframe',{timeout:8500,retry:1,redirect:'error'})
   if(!page || typeof page!=='object' || Array.isArray(page)) throw Error()
   return page
 }catch{
   throw createError({statusCode:502,statusMessage:'CMS unavailable'})
 }
})
