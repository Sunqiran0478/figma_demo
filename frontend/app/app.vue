<script setup lang="ts">
import Artwork from './artwork.vue'
import defaults from './defaults.json'
type Content = Record<string,Record<string,string>>
const {data,refresh}=await useFetch<Content>('/api/wireframe',{retry:0,default:()=>({})})
const copy=computed(()=>{
 const result:Content={}
 for(const [section,fields] of Object.entries(defaults)){
   result[section]={...fields,...data.value?.[section]}
 }
 return result
})
const viewport=ref<HTMLElement>()
let observer:ResizeObserver
function sync(){ refresh() }
onMounted(()=>{
 observer=new ResizeObserver(([entry])=>viewport.value!.style.setProperty('--ratio',String(entry.contentRect.width/1440)))
 observer.observe(viewport.value!)
 window.addEventListener('focus',sync)
})
onUnmounted(()=>{observer?.disconnect();window.removeEventListener('focus',sync)})
</script>
<template>
 <main class="viewport" ref="viewport">
  <div class="artboard"><Artwork :copy="copy"/></div>
 </main>
</template>
