<script setup lang="ts">
defineProps<{ copy:Record<string,Record<string,string>> }>()
</script>
<template>
<div class="bg-white relative size-full" data-node-id="1:32" data-name="Wireframes">
      <div class="absolute bg-[#f3f3f3] h-[550px] left-0 top-[3878px] w-[1440px]" data-node-id="1:33"/>
      <div class="absolute bg-white h-[360px] left-[60px] overflow-clip rounded-[10px] top-[3973px] w-[640px]" data-node-id="1:34" data-name="Ads 1">
        <div class="absolute left-[320px] size-[60px] top-[150px]" data-node-id="1:35" data-name="vuesax/bold/gallery" v-if="!copy.ads.leftImage">
          <div class="absolute contents inset-0" data-node-id="I1:35;1285:8029" data-name="vuesax/bold/gallery">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery.svg"/>
          </div>
        </div>
      <img v-if="copy.ads.leftImage" :src="copy.ads.leftImage" class="replacement " alt=""/></div>
      <div class="absolute bg-white h-[360px] left-[calc(50%+12px)] overflow-clip rounded-[10px] top-[3973px] w-[640px]" data-node-id="1:36" data-name="Ads 2">
        <div class="absolute left-[320px] size-[60px] top-[150px]" data-node-id="1:37" data-name="vuesax/bold/gallery" v-if="!copy.ads.rightImage">
          <div class="absolute contents inset-0" data-node-id="I1:37;1285:8029" data-name="vuesax/bold/gallery">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery.svg"/>
          </div>
        </div>
      <img v-if="copy.ads.rightImage" :src="copy.ads.rightImage" class="replacement " alt=""/></div>
      <div class="absolute bg-[#f6f7f9] h-[145px] left-0 top-[833px] w-[1440px]" data-node-id="1:38"/>
      <div class="absolute bg-[#ced7e4] h-[833px] left-0 top-0 w-[1440px]" data-node-id="1:39"/>
      <div class="absolute bg-[#aab5c3] h-[679.552px] left-[calc(50%-9px)] rounded-tl-[63px] top-[177.17px] w-[729px]" data-node-id="1:40"><img v-if="copy.hero.banner" :src="copy.hero.banner" class="replacement " alt=""/></div>
      <div class="absolute bg-[#aab5c3] h-[528px] left-[67px] top-[3310px] w-[566px]" data-node-id="1:41"><img v-if="copy.benefits.photo" :src="copy.benefits.photo" class="replacement " alt=""/></div>
      <div class="absolute left-[calc(58.33%+64.54px)] size-[348px] top-[290.85px]" data-node-id="1:42" data-name="vuesax/bold/gallery" v-if="!copy.hero.banner">
        <div class="absolute contents inset-0" data-node-id="I1:42;1285:8029" data-name="vuesax/bold/gallery">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery1.svg"/>
        </div>
      </div>
      <div class="absolute left-[calc(8.33%+110px)] size-[240px] top-[3454px]" data-node-id="1:43" data-name="vuesax/bold/gallery" v-if="!copy.benefits.photo">
        <div class="absolute contents inset-0" data-node-id="I1:43;1285:8029" data-name="vuesax/bold/gallery">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery2.svg"/>
        </div>
      </div>
      <div class="absolute bg-[#fafbfd] h-[1430px] left-0 overflow-clip top-[1589px] w-[1440px]" data-node-id="1:44" data-name="Content">
        <div class="absolute content-stretch flex flex-col items-start left-[72.48px] top-[424.09px]" data-node-id="1:45" data-name="Catalogue Car">
          <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:46" data-name="Catalog 1">
            <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:47" data-name="Button Rental">
              <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:48">
                <p class="leading-[1.5]">{{ copy.card1.button }}</p>
              </div>
            </div>
            <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:49" data-name="vuesax/linear/heart">
              <div class="absolute contents inset-0" data-node-id="I1:49;1175:39057" data-name="vuesax/linear/heart">
                <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
              </div>
            </div>
            <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:50" data-name="Car Name">
              <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:51">
                <p class="leading-[1.5]">{{ copy.card1.title }}</p>
              </div>
            </div>
            <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:52" data-name="Car"><img v-if="copy.card1.photo" :src="copy.card1.photo" class="replacement contain" alt=""/></div>
            <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:53" data-name="price">
              <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:54">
                <p>
                  <span class="leading-[normal] text-[20px]">{{ copy.card1.price }}&nbsp;</span>
                  <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card1.unit }}</span>
                </p>
              </div>
            </div>
            <div class="absolute left-[113.52px] size-[60px] top-[148.91px]" data-node-id="1:55" data-name="vuesax/bold/gallery" v-if="!copy.card1.photo">
              <div class="absolute contents inset-0" data-node-id="I1:55;1285:8029" data-name="vuesax/bold/gallery">
                <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[72.48px] top-[844px]" data-node-id="1:56" data-name="Catalogue Car">
          <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:57" data-name="Catalog 1">
            <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:58" data-name="Button Rental">
              <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:59">
                <p class="leading-[1.5]">{{ copy.card5.button }}</p>
              </div>
            </div>
            <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:60" data-name="vuesax/linear/heart">
              <div class="absolute contents inset-0" data-node-id="I1:60;1175:39057" data-name="vuesax/linear/heart">
                <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
              </div>
            </div>
            <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:61" data-name="Car Name">
              <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:62">
                <p class="leading-[1.5]">{{ copy.card5.title }}</p>
              </div>
            </div>
            <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:63" data-name="Car"><img v-if="copy.card5.photo" :src="copy.card5.photo" class="replacement contain" alt=""/></div>
            <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:64" data-name="price">
              <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:65">
                <p>
                  <span class="leading-[normal] text-[20px]">{{ copy.card5.price }}&nbsp;</span>
                  <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card5.unit }}</span>
                </p>
              </div>
            </div>
            <div class="absolute left-[113.52px] size-[60px] top-[148.91px]" data-node-id="1:66" data-name="vuesax/bold/gallery" v-if="!copy.card5.photo">
              <div class="absolute contents inset-0" data-node-id="I1:66;1285:8029" data-name="vuesax/bold/gallery">
                <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[408px] top-[424.09px]" data-node-id="1:67" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:68" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:69" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:70" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:71">
                  <p class="leading-[1.5]">{{ copy.card2.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:72" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:72;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:73" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:74">
                  <p class="leading-[1.5]">{{ copy.card2.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:75" data-name="Car"><img v-if="copy.card2.photo" :src="copy.card2.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:76" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:77">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card2.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card2.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:78" data-name="vuesax/bold/gallery" v-if="!copy.card2.photo">
                <div class="absolute contents inset-0" data-node-id="I1:78;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[408px] top-[844px]" data-node-id="1:79" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:80" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:81" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:82" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:83">
                  <p class="leading-[1.5]">{{ copy.card6.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:84" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:84;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:85" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:86">
                  <p class="leading-[1.5]">{{ copy.card6.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:87" data-name="Car"><img v-if="copy.card6.photo" :src="copy.card6.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:88" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:89">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card6.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card6.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:90" data-name="vuesax/bold/gallery" v-if="!copy.card6.photo">
                <div class="absolute contents inset-0" data-node-id="I1:90;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[743.52px] top-[424.09px]" data-node-id="1:91" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:92" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:93" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:94" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:95">
                  <p class="leading-[1.5]">{{ copy.card3.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:96" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:96;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:97" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:98">
                  <p class="leading-[1.5]">{{ copy.card3.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:99" data-name="Car"><img v-if="copy.card3.photo" :src="copy.card3.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:100" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:101">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card3.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card3.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:102" data-name="vuesax/bold/gallery" v-if="!copy.card3.photo">
                <div class="absolute contents inset-0" data-node-id="I1:102;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[743.52px] top-[844px]" data-node-id="1:103" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:104" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:105" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:106" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:107">
                  <p class="leading-[1.5]">{{ copy.card7.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:108" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:108;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:109" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:110">
                  <p class="leading-[1.5]">{{ copy.card7.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:111" data-name="Car"><img v-if="copy.card7.photo" :src="copy.card7.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:112" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:113">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card7.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card7.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:114" data-name="vuesax/bold/gallery" v-if="!copy.card7.photo">
                <div class="absolute contents inset-0" data-node-id="I1:114;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[1079.04px] top-[424.09px]" data-node-id="1:115" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:116" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:117" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:118" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:119">
                  <p class="leading-[1.5]">{{ copy.card4.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:120" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:120;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:121" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:122">
                  <p class="leading-[1.5]">{{ copy.card4.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:123" data-name="Car"><img v-if="copy.card4.photo" :src="copy.card4.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:124" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:125">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card4.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card4.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:126" data-name="vuesax/bold/gallery" v-if="!copy.card4.photo">
                <div class="absolute contents inset-0" data-node-id="I1:126;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[1079.04px] top-[844px]" data-node-id="1:127" data-name="Catalogue Car">
          <div class="content-stretch flex flex-col items-start relative shrink-0" data-node-id="1:128" data-name="Catalogue Car">
            <div class="bg-[#dee5ed] h-[388px] overflow-clip relative rounded-[10px] shrink-0 w-[304px]" data-node-id="1:129" data-name="Catalog 1">
              <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[24px] rounded-[4px] top-[320px] w-[116px]" data-node-id="1:130" data-name="Button Rental">
                <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[76px]" data-node-id="1:131">
                  <p class="leading-[1.5]">{{ copy.card8.button }}</p>
                </div>
              </div>
              <div class="absolute left-[256px] size-[24px] top-[24px]" data-node-id="1:132" data-name="vuesax/linear/heart">
                <div class="absolute contents inset-0" data-node-id="I1:132;1175:39057" data-name="vuesax/linear/heart">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxLinearHeart.svg"/>
                </div>
              </div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[24px]" data-node-id="1:133" data-name="Car Name">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[20px] tracking-[-0.6px] w-[128px]" data-node-id="1:134">
                  <p class="leading-[1.5]">{{ copy.card8.title }}</p>
                </div>
              </div>
              <div class="absolute h-[100px] left-[40px] top-[122px] w-[224px]" data-node-id="1:135" data-name="Car"><img v-if="copy.card8.photo" :src="copy.card8.photo" class="replacement contain" alt=""/></div>
              <div class="absolute content-stretch flex flex-col items-start left-[24px] top-[330px]" data-node-id="1:136" data-name="price">
                <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[0px] w-[128px]" data-node-id="1:137">
                  <p>
                    <span class="leading-[normal] text-[20px]">{{ copy.card8.price }}&nbsp;</span>
                    <span class="leading-[normal] text-[#1a202c] text-[14px]">{{ copy.card8.unit }}</span>
                  </p>
                </div>
              </div>
              <div class="absolute left-[113.52px] size-[60px] top-[133.91px]" data-node-id="1:138" data-name="vuesax/bold/gallery" v-if="!copy.card8.photo">
                <div class="absolute contents inset-0" data-node-id="I1:138;1285:8029" data-name="vuesax/bold/gallery">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxBoldGallery3.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex gap-[438px] items-center left-[642px] top-[1297px]" data-node-id="1:139" data-name="Show More">
          <div class="bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] relative rounded-[4px] shrink-0 w-[156px]" data-node-id="1:140" data-name="Show More">
            <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#486284] text-[16px] text-center tracking-[-0.32px] w-[116px]" data-node-id="1:141">
              <p class="leading-[1.5]">{{ copy.catalogue.more }}</p>
            </div>
          </div>
          <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[14px] text-right tracking-[-0.28px] w-[140px]" data-node-id="1:142">
            <p class="leading-[1.5]">{{ copy.catalogue.total }}</p>
          </div>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[720.5px] text-[#486284] text-[48px] text-center top-[136.35px] tracking-[-0.96px] whitespace-nowrap" data-node-id="1:143">
          <p class="leading-[1.5]">{{ copy.catalogue.title }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[67.417px] justify-center leading-[0] left-[701.43px] text-[#1a202c] text-[18px] text-center top-[224.06px] w-[529.478px]" data-node-id="1:144">
          <p class="leading-[1.5]">{{ copy.catalogue.subtitle }}</p>
        </div>
        <div class="absolute contents left-[72.48px] top-[308.43px]" data-node-id="1:145">
          <div class="absolute h-0 left-[72.48px] top-[376.42px] w-[1312px]" data-node-id="1:146">
            <div class="absolute inset-[-1px_0_0_0]">
              <img alt="" class="block max-w-none size-full" src="/imgLine4.svg"/>
            </div>
          </div>
          <div class="absolute h-0 left-[72.48px] top-[376.42px] w-[304px]" data-node-id="1:147">
            <div class="absolute inset-[-4px_0_0_0]">
              <img alt="" class="block max-w-none size-full" src="/imgLine5.svg"/>
            </div>
          </div>
          <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[184.48px] text-[#1a202c] text-[22px] top-[324.93px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:148">
            <p class="leading-[1.5]">{{ copy.catalogue.tabOne }}</p>
          </div>
          <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[559.98px] opacity-60 text-[#1a202c] text-[22px] text-center top-[324.93px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:149">
            <p class="leading-[1.5]">{{ copy.catalogue.tabTwo }}</p>
          </div>
          <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[896.98px] opacity-60 text-[#1a202c] text-[22px] text-center top-[324.93px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:150">
            <p class="leading-[1.5]">{{ copy.catalogue.tabThree }}</p>
          </div>
          <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[1238.48px] opacity-60 text-[#1a202c] text-[22px] text-center top-[324.93px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:151">
            <p class="leading-[1.5]">{{ copy.catalogue.tabFour }}</p>
          </div>
        </div>
      </div>
      <div class="absolute h-[132px] left-[64px] overflow-clip rounded-[10px] top-[773px] w-[602px]" data-node-id="1:152" data-name="Pick - Up">
        <div class="absolute bg-[#dee1e4] h-[136px] left-0 rounded-[10px] shadow-[0px_4px_4px_0px_#00000026] top-0 w-[594.044px]" data-node-id="1:153" data-name="bg"/>
        <div class="absolute content-stretch flex gap-[8px] items-center left-[48px] top-[24px]" data-node-id="1:154" data-name="Pick - Up">
          <div class="relative shrink-0 size-[16px]" data-node-id="1:155" data-name="mark">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgMark.svg"/>
          </div>
          <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[68px]" data-node-id="1:157">
            <p class="leading-[1.5]">{{ copy.searchBox.pickup }}</p>
          </div>
        </div>
        <div class="absolute content-stretch flex gap-[24px] items-start left-[48px] top-[60px]" data-node-id="1:158" data-name="Pick - Up">
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:159" data-name="Locations">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[77px]" data-node-id="1:160">
              <p class="leading-[1.5]">{{ copy.searchBox.cityLabel }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:161" data-name="Select your city">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.24px] w-[104px]" data-node-id="1:162">
                <p class="leading-[normal]">{{ copy.searchBox.city }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:163" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:163;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="flex h-[48px] items-center justify-center relative shrink-0 w-0" data-node-id="1:164">
            <div class="flex-none rotate-90">
              <div class="h-0 relative w-[48px]">
                <div class="absolute inset-[-1px_0_0_0]">
                  <img alt="" class="block max-w-none size-full" src="/imgLine2.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:165" data-name="Date">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]" data-node-id="1:166">
              <p class="leading-[1.5]">{{ copy.searchBox.dateLabel }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:167" data-name="Select your date">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.24px] w-[112px]" data-node-id="1:168">
                <p class="leading-[normal]">{{ copy.searchBox.dateHint }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:169" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:169;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="flex h-[48px] items-center justify-center relative shrink-0 w-0" data-node-id="1:170">
            <div class="flex-none rotate-90">
              <div class="h-0 relative w-[48px]">
                <div class="absolute inset-[-1px_0_0_0]">
                  <img alt="" class="block max-w-none size-full" src="/imgLine2.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:171" data-name="Time">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]" data-node-id="1:172">
              <p class="leading-[1.5]">{{ copy.searchBox.timeLabel }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:173" data-name="Select your time">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.24px] w-[108px]" data-node-id="1:174">
                <p class="leading-[normal]">{{ copy.searchBox.timeHint }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:175" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:175;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="absolute h-[977.639px] left-[calc(33.33%+25px)] top-0 w-[1432.439px]" data-node-id="1:176" data-name="2017-kia-sorento-sx-at-4wd-suv-angular-front-800x546-3 2"/>
      <div class="absolute h-[132px] left-[calc(41.67%+39px)] overflow-clip rounded-[10px] top-[773px] w-[737px]" data-node-id="1:177" data-name="Drop - Off">
        <div class="absolute bg-[#dee1e4] h-[136px] left-[-27.58px] rounded-[10px] top-0 w-[771.761px]" data-node-id="1:178" data-name="bg"/>
        <div class="absolute content-stretch flex gap-[8px] items-center left-[48px] top-[24px]" data-node-id="1:179" data-name="Drop - Off">
          <div class="relative shrink-0 size-[16px]" data-node-id="1:180" data-name="mark">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgMark1.svg"/>
          </div>
          <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[80px]" data-node-id="1:182">
            <p class="leading-[1.5]">{{ copy.searchBox.dropoff }}</p>
          </div>
        </div>
        <div class="absolute content-stretch flex gap-[24px] items-start left-[48px] top-[60px]" data-node-id="1:183" data-name="Drop - Off">
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:184" data-name="Locations">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[77px]" data-node-id="1:185">
              <p class="leading-[1.5]">{{ copy.searchBox.returnLocation }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:186" data-name="Select your city">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.12px] w-[104px]" data-node-id="1:187">
                <p class="leading-[2]">{{ copy.searchBox.returnCity }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:188" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:188;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="flex h-[48px] items-center justify-center relative shrink-0 w-0" data-node-id="1:189">
            <div class="flex-none rotate-90">
              <div class="h-0 relative w-[48px]">
                <div class="absolute inset-[-1px_0_0_0]">
                  <img alt="" class="block max-w-none size-full" src="/imgLine2.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:190" data-name="Date">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]" data-node-id="1:191">
              <p class="leading-[1.5]">{{ copy.searchBox.returnDate }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:192" data-name="Select your date">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.24px] w-[112px]" data-node-id="1:193">
                <p class="leading-[normal]">{{ copy.searchBox.returnDateHint }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:194" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:194;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="flex h-[48px] items-center justify-center relative shrink-0 w-0" data-node-id="1:195">
            <div class="flex-none rotate-90">
              <div class="h-0 relative w-[48px]">
                <div class="absolute inset-[-1px_0_0_0]">
                  <img alt="" class="block max-w-none size-full" src="/imgLine2.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="content-stretch flex flex-col gap-[8px] items-start relative shrink-0" data-node-id="1:196" data-name="Time">
            <div class="[word-break:break-word] flex flex-col jakarta font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[48px]" data-node-id="1:197">
              <p class="leading-[1.5]">{{ copy.searchBox.returnTime }}</p>
            </div>
            <div class="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="1:198" data-name="Select your time">
              <div class="[word-break:break-word] flex flex-col jakarta font-medium h-[20px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[12px] tracking-[-0.24px] w-[108px]" data-node-id="1:199">
                <p class="leading-[normal]">{{ copy.searchBox.returnTimeHint }}</p>
              </div>
              <div class="relative shrink-0 size-[14px]" data-node-id="1:200" data-name="vuesax/outline/arrow-down">
                <div class="absolute contents inset-0" data-node-id="I1:200;1478:6051" data-name="vuesax/outline/arrow-down">
                  <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgVuesaxOutlineArrowDown.svg"/>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[45px] rounded-[4px] top-[46px] w-[110px]" data-node-id="1:201" data-name="Button Rent">
          <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[106.969px]" data-node-id="1:202">
            <p class="leading-[1.5]">{{ copy.searchBox.search }}</p>
          </div>
        </div>
      </div>
      <div class="absolute bg-[#ffffff00] border border-[#486284] border-solid h-[100px] left-0 overflow-clip top-0 w-[1440px]" data-node-id="1:203" data-name="Nav Bar Top">
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold h-[44px] justify-center leading-[0] left-[65px] text-[#1a202c] text-[32px] top-[49px] tracking-[-0.96px] w-[174.165px]" data-node-id="1:204">
          <p class="leading-[1.5]">{{ copy.navigation.logo }}</p>
        </div>
        <div class="absolute contents left-[581.7px] top-[30px]" data-node-id="1:205">
          <div class="[word-break:break-word] absolute contents leading-[0] left-[582.7px] text-[16px] top-[37.5px] tracking-[-0.48px]" data-node-id="1:206">
            <div class="-translate-y-1/2 absolute flex flex-col jakarta font-semibold justify-center left-[582.7px] text-[#1a202c] top-[49.5px] w-[45.998px]" data-node-id="1:207">
              <p class="leading-[1.5]">{{ copy.navigation.home }}</p>
            </div>
            <div class="-translate-y-1/2 absolute flex flex-col jakarta font-medium justify-center left-[666.86px] opacity-90 text-[#486284] top-[49.5px] w-[87.881px]" data-node-id="1:208">
              <p class="leading-[1.5]">{{ copy.navigation.how }}</p>
            </div>
            <div class="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col jakarta font-medium justify-center left-[842.52px] opacity-90 text-[#486284] text-center top-[49.5px] w-[99.239px]" data-node-id="1:209">
              <p class="leading-[1.5]">{{ copy.navigation.rental }}</p>
            </div>
            <div class="-translate-y-1/2 absolute flex flex-col jakarta font-medium justify-center left-[930.3px] opacity-90 text-[#486284] top-[49.5px] w-[113.957px]" data-node-id="1:210">
              <p class="leading-[1.5]">{{ copy.navigation.why }}</p>
            </div>
            <div class="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col jakarta font-medium justify-center left-[1126.09px] opacity-90 text-[#486284] text-center top-[49.5px] w-[87.332px]" data-node-id="1:211">
              <p class="leading-[1.5]">{{ copy.navigation.testimonial }}</p>
            </div>
          </div>
          <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[1206.24px] opacity-75 text-[#486284] text-[16px] top-[49.5px] tracking-[-0.48px] whitespace-nowrap" data-node-id="1:212">
            <p class="[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid leading-[1.5] underline">{{ copy.navigation.register }}</p>
          </div>
          <div class="absolute flex h-[21px] items-center justify-center left-[1188.25px] top-[39.5px] w-0" data-node-id="1:213">
            <div class="flex-none rotate-90">
              <div class="h-0 relative w-[21px]">
                <div class="absolute inset-[-1px_0_0_0]">
                  <img alt="" class="block max-w-none size-full" src="/imgLine3.svg"/>
                </div>
              </div>
            </div>
          </div>
          <div class="absolute bg-[#486284] h-[38px] left-[1294.5px] rounded-[4px] top-[31px] w-[81.997px]" data-node-id="1:214"/>
          <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[1316px] text-[14px] text-white top-[50px] tracking-[-0.42px] whitespace-nowrap" data-node-id="1:215">
            <p class="leading-[1.5]">{{ copy.navigation.login }}</p>
          </div>
        </div>
      </div>
      <div class="absolute contents left-[64px] top-[252.65px]" data-node-id="1:216">
        <div class="absolute bg-white content-stretch flex h-[44px] items-center justify-center px-[20px] right-[calc(83.33%+26px)] rounded-[4px] top-[576.85px] w-[150px]" data-node-id="1:217" data-name="Button Rent">
          <div class="[word-break:break-word] flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] relative shrink-0 text-[#1a202c] text-[16px] text-center tracking-[-0.32px] w-[106.969px]" data-node-id="1:218">
            <p class="leading-[1.5]">{{ copy.hero.booking }}</p>
          </div>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold h-[24px] justify-center leading-[0] left-[calc(8.33%+179.99px)] text-[#1a202c] text-[16px] text-center top-[598.85px] tracking-[-0.32px] w-[106.969px]" data-node-id="1:219">
          <p class="leading-[1.5]">{{ copy.hero.more }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[64px] opacity-45 text-[#1a202c] text-[16px] top-[482.98px] tracking-[-0.32px] w-[534px]" data-node-id="1:220">
          <p class="leading-[1.6]">{{ copy.hero.description }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-extrabold justify-center leading-[0] left-[64px] text-[#1a202c] text-[46px] top-[363.98px] uppercase w-[574.664px]" data-node-id="1:221">
          <p class="leading-[1.212]">{{ copy.hero.headline }}</p>
        </div>
        <div class="absolute contents left-[64px] top-[252.65px]" data-node-id="1:222">
          <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[64px] text-[#1a202c] text-[14px] top-[261.15px] w-[350.563px]" data-node-id="1:223">
            <p class="leading-[1.212]">{{ copy.hero.eyebrow }}</p>
          </div>
        </div>
      </div>
      <div class="absolute contents left-[77.76px] top-[1020.89px]" data-node-id="1:224">
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[calc(25%+117px)] text-[#486284] text-[48px] top-[1056.89px] tracking-[-0.96px] whitespace-nowrap" data-node-id="1:225">
          <p class="leading-[1.5]">{{ copy.process.heading }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[124.54px] text-[#1a202c] text-[24px] top-[1385.51px] tracking-[-0.48px] whitespace-nowrap" data-node-id="1:226">
          <p class="leading-[1.5]">{{ copy.process.stepOne }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[216px] text-[#1a202c] text-[14px] text-center top-[1452.11px] tracking-[-0.28px] w-[276.484px]" data-node-id="1:227">
          <p class="leading-[1.75]">{{ copy.process.bodyOne }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal justify-center leading-[0] left-[calc(25%+343.93px)] text-[#1a202c] text-[18px] text-center top-[1150.89px] w-[529.478px]" data-node-id="1:228">
          <p class="leading-[1.5]">{{ copy.process.intro }}</p>
        </div>
        <div class="absolute left-[calc(8.33%+43px)] size-[106px] top-[1232.36px]" data-node-id="1:229">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgGroup34.svg"/>
        </div>
        <div class="absolute contents left-[calc(33.33%+101.76px)] top-[1232.36px]" data-node-id="1:232">
          <div class="absolute contents left-[calc(33.33%+101.76px)] top-[1232.36px]" data-node-id="1:233">
            <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[calc(41.67%+123.54px)] text-[#1a202c] text-[24px] text-center top-[1385.51px] tracking-[-0.48px] whitespace-nowrap" data-node-id="1:234">
              <p class="leading-[1.5]">{{ copy.process.stepTwo }}</p>
            </div>
            <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[calc(33.33%+240px)] text-[#1a202c] text-[14px] text-center top-[1452.11px] tracking-[-0.28px] w-[276.484px]" data-node-id="1:235">
              <p class="leading-[1.75]">{{ copy.process.bodyTwo }}</p>
            </div>
            <div class="absolute contents left-[calc(41.67%+67px)] top-[1232.36px]" data-node-id="1:236">
              <div class="absolute bg-[#486284] left-[calc(41.67%+67px)] opacity-14 rounded-[30px] size-[106px] top-[1232.36px]" data-node-id="1:237"/>
              <div class="absolute flex h-[44px] items-center justify-center left-[calc(41.67%+97.5px)] top-[1263.36px] w-[45px]" data-node-id="1:238">
                <div class="-scale-y-100 flex-none rotate-180">
                  <div class="h-[44px] relative w-[45px]" data-name="ant-design:calendar-filled">
                    <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgAntDesignCalendarFilled.svg"/>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute contents left-[calc(75%+3.76px)] top-[1232.36px]" data-node-id="1:240">
          <div class="absolute contents left-[calc(75%+3.76px)] top-[1232.36px]" data-node-id="1:241">
            <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[calc(75%+145.54px)] text-[#1a202c] text-[24px] text-center top-[1385.51px] tracking-[-0.48px] whitespace-nowrap" data-node-id="1:242">
              <p class="leading-[1.5]">{{ copy.process.stepThree }}</p>
            </div>
            <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[calc(75%+142px)] text-[#1a202c] text-[14px] text-center top-[1452.11px] tracking-[-0.28px] w-[276.484px]" data-node-id="1:243">
              <p class="leading-[1.75]">{{ copy.process.bodyThree }}</p>
            </div>
            <div class="absolute contents left-[calc(83.33%-31px)] top-[1232.36px]" data-node-id="1:244">
              <div class="absolute bg-[#486284] left-[calc(83.33%-31px)] opacity-14 rounded-[30px] size-[106px] top-[1232.36px]" data-node-id="1:245"/>
            </div>
          </div>
        </div>
        <div class="absolute h-[49px] left-[calc(83.33%-1.5px)] top-[1260.86px] w-[47px]" data-node-id="1:246" data-name="bi:car-front-fill">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgBiCarFrontFill.svg"/>
        </div>
        <div class="absolute h-[83.264px] left-[calc(16.67%+54px)] top-[1241.25px] w-[354.593px]" data-node-id="1:248">
          <div class="absolute inset-[-0.6%_-0.14%_-0.6%_0]">
            <img alt="" class="block max-w-none size-full" src="/imgVector5.svg"/>
          </div>
        </div>
        <div class="absolute h-[83.264px] left-[calc(50%+71.37px)] top-[1241.25px] w-[354.593px]" data-node-id="1:249">
          <div class="absolute inset-[-0.6%_-0.14%_-0.6%_0]">
            <img alt="" class="block max-w-none size-full" src="/imgVector5.svg"/>
          </div>
        </div>
      </div>
      <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-medium justify-center leading-[0] left-[calc(25%+324.98px)] text-[#486284] text-[48px] text-center top-[3155px] tracking-[-0.96px] whitespace-nowrap" data-node-id="1:250">
        <p class="leading-[1.5]">{{ copy.benefits.heading }}</p>
      </div>
      <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[67.417px] justify-center leading-[0] left-[calc(25%+305.91px)] text-[#1a202c] text-[18px] text-center top-[3242.71px] w-[529.478px]" data-node-id="1:251">
        <p class="leading-[1.5]">{{ copy.benefits.intro }}</p>
      </div>
      <div class="absolute contents left-[calc(58.33%+8px)] top-[3394.31px]" data-node-id="1:252">
        <div class="absolute contents left-[calc(58.33%+8px)] top-[3395.31px]" data-node-id="1:253">
          <div class="absolute flex items-center justify-center left-[calc(58.33%+8px)] size-[51.452px] top-[3395.31px]" data-node-id="1:254">
            <div class="-scale-y-100 flex-none rotate-180">
              <div class="bg-[#c4c4c4] relative rounded-[10px] size-[51.452px]"/>
            </div>
          </div>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[22px] top-[3410.81px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:255">
          <p class="leading-[1.5]">{{ copy.benefits.first }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[16px] top-[3464.23px] tracking-[-0.32px] w-[431.635px]" data-node-id="1:256">
          <p class="leading-[1.75]">{{ copy.benefits.firstText }}</p>
        </div>
      </div>
      <div class="absolute contents left-[calc(58.33%+8px)] top-[3535.23px]" data-node-id="1:257">
        <div class="absolute contents left-[calc(58.33%+8px)] top-[3536.23px]" data-node-id="1:258">
          <div class="absolute flex items-center justify-center left-[calc(58.33%+8px)] size-[51.452px] top-[3536.23px]" data-node-id="1:259">
            <div class="-scale-y-100 flex-none rotate-180">
              <div class="bg-[#c4c4c4] relative rounded-[10px] size-[51.452px]"/>
            </div>
          </div>
          <div class="absolute h-[16px] left-[calc(58.33%+23.73px)] top-[3553.96px] w-[20px]" data-node-id="1:260" data-name="icomoon-free:price-tags">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgIcomoonFreePriceTags.svg"/>
          </div>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[22px] top-[3551.73px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:263">
          <p class="leading-[1.5]">{{ copy.benefits.second }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[16px] top-[3605.14px] tracking-[-0.32px] w-[431.635px]" data-node-id="1:264">
          <p class="leading-[1.75]">{{ copy.benefits.secondText }}</p>
        </div>
      </div>
      <div class="absolute contents left-[calc(58.33%+8px)] top-[3676.15px]" data-node-id="1:265">
        <div class="absolute flex items-center justify-center left-[calc(58.33%+8px)] size-[51.452px] top-[3677.15px]" data-node-id="1:266">
          <div class="-scale-y-100 flex-none rotate-180">
            <div class="relative size-[51.452px]">
              <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgGroup35.svg"/>
            </div>
          </div>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[22px] top-[3692.65px] tracking-[-0.44px] whitespace-nowrap" data-node-id="1:269">
          <p class="leading-[1.5]">{{ copy.benefits.third }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-normal h-[62.004px] justify-center leading-[0] left-[calc(58.33%+84.3px)] text-[#1a202c] text-[16px] top-[3746.06px] tracking-[-0.32px] w-[431.635px]" data-node-id="1:270">
          <p class="leading-[1.75]">{{ copy.benefits.thirdText }}</p>
        </div>
      </div>
      <div class="absolute left-[calc(58.33%+20px)] size-[28px] top-[3405px]" data-node-id="1:271" data-name="fluent:call-24-filled">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgFluentCall24Filled.svg"/>
      </div>
      <div class="[word-break:break-word] absolute contents leading-[0] left-[calc(25%+95.26px)] text-center top-[4528px]" data-node-id="1:273">
        <div class="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col rubik font-medium justify-center left-[calc(33.33%+240px)] text-[#486284] text-[35px] top-[4578px] whitespace-nowrap" data-node-id="1:274">
          <p class="leading-[50px] mb-0 whitespace-pre">{{ copy.reviews.title }}&nbsp;</p>
          <p class="leading-[50px] whitespace-pre">{{ copy.reviews.title2 }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col jakarta font-normal h-[67.417px] justify-center left-[calc(25%+360px)] text-[#1a202c] text-[18px] top-[4681.71px] w-[529.478px]" data-node-id="1:275">
          <p class="leading-[1.5]">{{ copy.reviews.intro }}</p>
        </div>
      </div>
      <div class="absolute left-[130px] size-[15px] top-[5078.95px]" data-node-id="1:276">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse172.svg"/>
      </div>
      <div class="absolute left-[calc(8.33%+40px)] size-[15px] top-[5078.95px]" data-node-id="1:277">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse172.svg"/>
      </div>
      <div class="absolute left-[calc(8.33%+70px)] size-[15px] top-[5078.95px]" data-node-id="1:278">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse172.svg"/>
      </div>
      <div class="absolute h-[15px] left-[70px] top-[5078.95px] w-[45px]" data-node-id="1:279" data-name="Union">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgUnion.svg"/>
      </div>
      <div class="absolute left-[calc(75%+5px)] size-[30px] top-[5071.45px]" data-node-id="1:283" data-name="eva:arrow-back-fill">
        <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEvaArrowBackFill.svg"/>
      </div>
      <div class="absolute flex items-center justify-center left-[calc(83.33%-35px)] size-[30px] top-[5071.45px]" data-node-id="1:285">
        <div class="-scale-y-100 flex-none rotate-180">
          <div class="relative size-[30px]" data-name="eva:arrow-back-fill">
            <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEvaArrowBackFill1.svg"/>
          </div>
        </div>
      </div>
      <div class="absolute bg-[#d3dce7] h-[480px] left-0 overflow-clip top-[5217.18px] w-[1440px]" data-node-id="1:287" data-name="Footer">
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[60px] text-[#1a202c] text-[16px] top-[408.82px] tracking-[-0.32px] w-[328px]" data-node-id="1:288">
          <p class="leading-[1.5]">{{ copy.footer.copyright }}</p>
        </div>
        <div class="-translate-x-full -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[1380px] text-[#1a202c] text-[16px] text-right top-[408px] tracking-[-0.32px] w-[144px]" data-node-id="1:289">
          <p class="leading-[1.5]">{{ copy.footer.terms }}</p>
        </div>
        <div class="-translate-x-full -translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold justify-center leading-[0] left-[1176px] text-[#1a202c] text-[16px] text-right top-[408px] tracking-[-0.32px] w-[144px]" data-node-id="1:290">
          <p class="leading-[1.5]">{{ copy.footer.privacy }}</p>
        </div>
        <div class="[word-break:break-word] absolute contents leading-[0] left-[1228px] text-[#1a202c] top-[80px]" data-node-id="1:291" data-name="Socials">
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-medium h-[188px] justify-center left-[1228px] text-[16px] top-[230px] tracking-[-0.32px] w-[152px] whitespace-pre-wrap" data-node-id="1:292">
            <p class="leading-[1.5] mb-0">{{ copy.footer.socialLink }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.socialLink2 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.socialLink3 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5]">{{ copy.footer.socialLink4 }}</p>
          </div>
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-semibold h-[32px] justify-center left-[1228px] text-[20px] top-[96px] tracking-[-0.4px] w-[152px]" data-node-id="1:293">
            <p class="leading-[1.5]">{{ copy.footer.socials }}</p>
          </div>
        </div>
        <div class="[word-break:break-word] absolute contents leading-[0] left-[925.14px] text-[#1a202c] top-[80px]" data-node-id="1:294" data-name="Community">
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-medium h-[188px] justify-center left-[925.14px] text-[16px] top-[230px] tracking-[-0.32px] w-[152px] whitespace-pre-wrap" data-node-id="1:295">
            <p class="leading-[1.5] mb-0">{{ copy.footer.communityLink }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.communityLink2 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.communityLink3 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5]">{{ copy.footer.communityLink4 }}</p>
          </div>
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-semibold h-[32px] justify-center left-[925.14px] text-[20px] top-[96px] tracking-[-0.4px] w-[152px]" data-node-id="1:296">
            <p class="leading-[1.5]">{{ copy.footer.community }}</p>
          </div>
        </div>
        <div class="[word-break:break-word] absolute contents leading-[0] left-[622.29px] text-[#1a202c] top-[80px]" data-node-id="1:297" data-name="About">
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-medium h-[188px] justify-center left-[622.29px] text-[16px] top-[230px] tracking-[-0.32px] w-[152px] whitespace-pre-wrap" data-node-id="1:298">
            <p class="leading-[1.5] mb-0">{{ copy.footer.aboutLink }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.aboutLink2 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5] mb-0">{{ copy.footer.aboutLink3 }}</p>
            <p class="leading-[1.5] mb-0">​</p>
            <p class="leading-[1.5]">{{ copy.footer.aboutLink4 }}</p>
          </div>
          <div class="-translate-y-1/2 absolute flex flex-col jakarta font-semibold h-[32px] justify-center left-[622.29px] text-[20px] top-[96px] tracking-[-0.4px] w-[152px]" data-node-id="1:299">
            <p class="leading-[1.5]">{{ copy.footer.about }}</p>
          </div>
        </div>
        <div class="absolute flex h-0 items-center justify-center left-[60px] top-[360px] w-[1320px]" data-node-id="1:300">
          <div class="flex-none rotate-180">
            <div class="h-0 relative w-[1320px]" data-name="Line">
              <div class="absolute inset-[-1px_0_0_0]">
                <img alt="" class="block max-w-none size-full" src="/imgLine.svg"/>
              </div>
            </div>
          </div>
        </div>
        <div class="absolute content-stretch flex flex-col items-start left-[60px] top-[160.86px]" data-node-id="1:301" data-name="Logo">
          <p class="[word-break:break-word] jakarta font-medium leading-[1.5] relative shrink-0 text-[#1a202c] text-[16px] tracking-[-0.32px] w-[292px]" data-node-id="1:302">{{ copy.footer.intro }}</p>
        </div>
        <div class="absolute contents left-[60px] top-[96px]" data-node-id="1:303">
          <div class="absolute contents left-[60px] top-[96px]" data-node-id="1:304">
            <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col jakarta font-semibold h-[44px] justify-center leading-[0] left-[60px] text-[#1a202c] text-[32px] top-[118px] tracking-[-0.96px] w-[174.165px]" data-node-id="1:305">
              <p class="leading-[1.5]">{{ copy.footer.logo }}</p>
            </div>
          </div>
        </div>
        <div class="absolute left-[60px] size-[33.6px] top-[239px]" data-node-id="1:306" data-name="Socmed/Facebook">
          <div class="absolute inset-[-14.88%_-53.57%_-92.26%_-53.57%]">
            <img alt="" class="block max-w-none size-full" src="/imgSocmedFacebook.svg"/>
          </div>
        </div>
        <div class="absolute left-[113.6px] size-[33.6px] top-[239px]" data-node-id="1:309" data-name="Socmed/Twitter">
          <div class="absolute inset-[-14.88%_-53.57%_-92.26%_-53.57%]">
            <img alt="" class="block max-w-none size-full" src="/imgSocmedTwitter.svg"/>
          </div>
        </div>
        <div class="absolute left-[167.2px] size-[33.6px] top-[239px]" data-node-id="1:312" data-name="Socmed/Instagram">
          <div class="absolute inset-[-14.88%_-53.57%_-92.26%_-53.57%]">
            <img alt="" class="block max-w-none size-full" src="/imgSocmedInstagram.svg"/>
          </div>
        </div>
      </div>
      <div class="absolute contents left-[70px] top-[4766.45px]" data-node-id="1:315">
        <div class="absolute bg-[#486284] blur-[57px] h-[300.806px] left-[110.82px] opacity-6 rounded-[10px] top-[4766.45px] w-[318.353px]" data-node-id="1:316"/>
        <div class="absolute bg-[#d3dce7] h-[230px] left-[70px] rounded-[10px] top-[4766.45px] w-[400px]" data-node-id="1:317"/>
        <div class="absolute left-[100px] size-[50px] top-[4796.45px]" data-node-id="1:318">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse175.svg"/>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-medium h-[18px] justify-center leading-[0] left-[calc(8.33%+106px)] text-[#486284] text-[18px] text-center top-[4811.95px] w-[112px]" data-node-id="1:319">
          <p class="leading-[30px]">{{ copy.review1.name }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[14px] justify-center leading-[0] left-[calc(8.33%+101.5px)] text-[#486284] text-[14px] text-center top-[4832.95px] w-[101px]" data-node-id="1:320">
          <p class="leading-[30px]">{{ copy.review1.location }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[100px] justify-center leading-[0] left-[100px] text-[#486284] text-[16px] top-[4916.45px] w-[340px]" data-node-id="1:321">
          <p class="leading-[30px]">{{ copy.review1.quote }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[16px] justify-center leading-[0] left-[calc(25%+30px)] text-[#486284] text-[16px] top-[4821.8px] w-[24px]" data-node-id="1:322">
          <p class="leading-[30px]">{{ copy.review1.score }}</p>
        </div>
        <div class="absolute left-[111px] size-[40px] top-[4796px]" data-node-id="1:323">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse2519.svg"/>
        </div>
      </div>
      <div class="absolute contents left-[calc(33.33%+40px)] top-[4766.45px]" data-node-id="1:324">
        <div class="absolute bg-[#486284] blur-[57px] h-[300.806px] left-[calc(33.33%+80.82px)] opacity-6 rounded-[10px] top-[4766.45px] w-[318.353px]" data-node-id="1:325"/>
        <div class="absolute bg-[#d3dce7] h-[230px] left-[calc(33.33%+40px)] rounded-[10px] top-[4766.45px] w-[400px]" data-node-id="1:326"/>
        <div class="absolute left-[calc(33.33%+70px)] size-[50px] top-[4796.45px]" data-node-id="1:327">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse175.svg"/>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-medium h-[18px] justify-center leading-[0] left-[calc(41.67%+76px)] text-[#486284] text-[18px] text-center top-[4811.95px] w-[112px]" data-node-id="1:328">
          <p class="leading-[30px]">{{ copy.review2.name }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[14px] justify-center leading-[0] left-[calc(41.67%+71.5px)] text-[#486284] text-[14px] text-center top-[4832.95px] w-[101px]" data-node-id="1:329">
          <p class="leading-[30px]">{{ copy.review2.location }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[100px] justify-center leading-[0] left-[calc(33.33%+70px)] text-[#486284] text-[16px] top-[4916.45px] w-[340px]" data-node-id="1:330">
          <p class="leading-[30px]">{{ copy.review2.quote }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[16px] justify-center leading-[0] left-[58.33%] text-[#486284] text-[16px] top-[4821.8px] w-[24px]" data-node-id="1:331">
          <p class="leading-[30px]">{{ copy.review2.score }}</p>
        </div>
        <div class="absolute left-[calc(33.33%+81px)] size-[40px] top-[4796px]" data-node-id="1:332">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse2519.svg"/>
        </div>
      </div>
      <div class="absolute contents left-[calc(66.67%+10px)] top-[4766.45px]" data-node-id="1:333">
        <div class="absolute bg-[#486284] blur-[57px] h-[300.806px] left-[calc(66.67%+50.82px)] opacity-6 rounded-[10px] top-[4766.45px] w-[318.353px]" data-node-id="1:334"/>
        <div class="absolute bg-[#d3dce7] h-[230px] left-[calc(66.67%+10px)] rounded-[10px] top-[4766.45px] w-[400px]" data-node-id="1:335"/>
        <div class="absolute left-[calc(66.67%+40px)] size-[50px] top-[4796.45px]" data-node-id="1:336">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse175.svg"/>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-medium h-[18px] justify-center leading-[0] left-[calc(75%+46px)] text-[#486284] text-[18px] text-center top-[4811.95px] w-[112px]" data-node-id="1:337">
          <p class="leading-[30px]">{{ copy.review3.name }}</p>
        </div>
        <div class="-translate-x-1/2 -translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[14px] justify-center leading-[0] left-[calc(75%+41.5px)] text-[#486284] text-[14px] text-center top-[4832.95px] w-[101px]" data-node-id="1:338">
          <p class="leading-[30px]">{{ copy.review3.location }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[100px] justify-center leading-[0] left-[calc(66.67%+40px)] text-[#486284] text-[16px] top-[4916.45px] w-[340px]" data-node-id="1:339">
          <p class="leading-[30px]">{{ copy.review3.quote }}</p>
        </div>
        <div class="-translate-y-1/2 [word-break:break-word] absolute flex flex-col rubik font-normal h-[16px] justify-center leading-[0] left-[calc(91.67%-30px)] text-[#486284] text-[16px] top-[4821.8px] w-[24px]" data-node-id="1:340">
          <p class="leading-[30px]">{{ copy.review3.score }}</p>
        </div>
        <div class="absolute left-[calc(66.67%+51px)] size-[40px] top-[4796px]" data-node-id="1:341">
          <img alt="" class="absolute block inset-0 max-w-none size-full" src="/imgEllipse2519.svg"/>
        </div>
      </div>
    </div>
</template>
