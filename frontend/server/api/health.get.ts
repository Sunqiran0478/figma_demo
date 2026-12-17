export default defineEventHandler(async event=>{
 setResponseHeader(event,'Cache-Control','private, no-store')
 const page=await event.$fetch<Record<string,unknown>>('/api/wireframe')
 return {connected:true,published:Object.keys(page).length>0}
})
