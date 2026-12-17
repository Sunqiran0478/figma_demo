export default defineNuxtConfig({
 compatibilityDate:'2025-07-01',
 devtools:{enabled:false},
 runtimeConfig:{cmsUrl:''},
 app:{head:{htmlAttrs:{lang:'en'},title:'Wireframes',link:[{rel:'stylesheet',href:'/fonts.css'}]}},
 css:['~/figma.css','~/style.css']
})
