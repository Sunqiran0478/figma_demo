const defaults=require('../../../wire-defaults.json')
const media={hero:['banner'],benefits:['photo'],ads:['leftImage','rightImage']}
for(let i=1;i<=8;i++)media['card'+i]=['photo']
const populate=Object.fromEntries(Object.keys(defaults).map(g=>[g,media[g]?{populate:media[g]}:true]))
module.exports={async index(ctx){
 const record=await strapi.documents('api::wireframe.wireframe').findFirst({status:'published',populate})
 const result={}
 for(const [section,fields] of Object.entries(defaults)){
   const row=record?.[section]
   if(!row)continue
   const out=result[section]={}
   for(const key of Object.keys(fields))if(typeof row[key]==='string')out[key]=row[key]
   for(const key of media[section]||[]){
     const url=row[key]?.url
     if(url&&/^\/uploads\/[a-zA-Z0-9_-]+\.(jpe?g|webp|gif|png|avif)$/i.test(url))out[key]=url
   }
 }
 ctx.set('Cache-Control','no-store')
 ctx.body=result
}}
