<template>
  <section class="photo_gallery" id="adress">
    <!-- Painting -->
    <div
      v-for="n in [10, 11, 12, 13, 14, 15, 19, 26, 33]"
      :key="'painting' + n"
      class="gallery_item painting"
    >
      <a :href="'#photo' + n">
        <img :src="'/painting/A (' + n + ').png'" alt="" />
      </a>
    </div>

    <!-- Sculping -->
    <div
      v-for="n in [21, 28, 30, 31, 34, 37, 38, 7, 8]"
      :key="'sculping' + n"
      class="gallery_item sculping"
    >
      <a :href="'#photo' + n">
        <img :src="'/Sculping/A (' + n + ').png'" alt="" />
      </a>
    </div>

    <!-- Architecture -->
    <div
      v-for="n in [17, 18, 20, 22, 23, 24, 25, 27, 29]"
      :key="'place' + n"
      class="gallery_item place"
    >
      <a :href="'#photo' + n">
        <img :src="'/place/A (' + n + ').png'" alt="" />
      </a>
    </div>

    <!-- Clothing: [شماره, پسوند] -->
    <div
      v-for="[n, ext] in [[1, 'jpg'], [16, 'png'], [2, 'jpg'], [3, 'jpg'], [35, 'png'], [39, 'png'], [4, 'jpg'], [40, 'png'], [5, 'jpg']]"
      :key="'clothing' + n"
      class="gallery_item clothing"
    >
      <a :href="'#photo' + n">
        <img :src="'/clothing/A (' + n + ').' + ext" alt="" />
      </a>
    </div>
  </section>
</template>

<style>
/* =========================
   FILTER SYSTEM
========================= */
main:has(#paint:checked)
.photo_gallery
.gallery_item:not(.painting) {
    display: none;
}

main:has(#sculping:checked)
.photo_gallery
.gallery_item:not(.sculping) {
    display: none;
}

main:has(#place:checked)
.photo_gallery
.gallery_item:not(.place) {
    display: none;
}

main:has(#clothing:checked)
.photo_gallery
.gallery_item:not(.clothing) {
    display: none;
}

/* =========================
   PHOTO GALLERY
========================= */
.photo_gallery {
    display: grid;
    grid-template-columns: repeat(3, 27.778vw); 
    gap: 1.389vw; 
    margin-left: 7%;
    margin-top: 7%;
}

.gallery_item img {
    width: 27.778vw; 
    height: auto;
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

.photo_gallery {
    width: 94%;
    margin: 7% auto 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 3.11vw;
}

.gallery_item img {
    width: 100%;
    height: auto;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

.photo_gallery {
    width: 94%;
    margin: 7% auto 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.65vw;
}

.gallery_item img {
    width: 100%;
    height: auto;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

.photo_gallery {
    width: 94%;
    margin: 7% auto 0;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 2.65vw;
}

.gallery_item img {
    width: 100%;
    height: auto;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* PHOTO GALLERY */
.photo_gallery {
    width: 92%;
    margin: 6% auto 0;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1.5vw;
}

.gallery_item img {
    width: 100%;
    height: auto;
}

}
</style>
