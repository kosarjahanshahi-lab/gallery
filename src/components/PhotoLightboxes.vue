<template>
  <!-- Painting -->
  <div
    v-for="n in [10, 11, 12, 13, 14, 15, 19, 26, 33]"
    :key="'painting' + n"
    :id="'photo' + n"
    class="lightbox"
  >
    <a href="#adress" class="close">close</a>
    <img :src="'/painting/A (' + n + ').png'" alt="" />
  </div>

  <!-- Sculping -->
  <div
    v-for="n in [21, 28, 30, 31, 34, 37, 38, 7, 8]"
    :key="'sculping' + n"
    :id="'photo' + n"
    class="lightbox"
  >
    <a href="#adress" class="close">close</a>
    <img :src="'/Sculping/A (' + n + ').png'" alt="" />
  </div>

  <!-- Architecture -->
  <div
    v-for="n in [17, 18, 20, 22, 23, 24, 25, 27, 29]"
    :key="'place' + n"
    :id="'photo' + n"
    class="lightbox"
  >
    <a href="#adress" class="close">close</a>
    <img :src="'/place/A (' + n + ').png'" alt="" />
  </div>

  <!-- Clothing: [شماره, پسوند] -->
  <div
    v-for="[n, ext] in [[1, 'jpg'], [16, 'png'], [2, 'jpg'], [3, 'jpg'], [35, 'png'], [39, 'png'], [4, 'jpg'], [40, 'png'], [5, 'jpg']]"
    :key="'clothing' + n"
    :id="'photo' + n"
    class="lightbox"
  >
    <a href="#adress" class="close">close</a>
    <img :src="'/clothing/A (' + n + ').' + ext" alt="" />
  </div>
</template>

<style>
/* =========================
   LIGHTBOX
========================= */
.lightbox {
    
    position: fixed;
    z-index: 99999;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.9);
    justify-content: center;
    align-items: center;
    display: flex;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.5s ease , visibility 0.5s ease;
}

.lightbox:target {
    opacity: 1;
    visibility: visible;
}

.lightbox img {
    max-width: 90%;
    max-height: 85%;
    object-fit: contain;
    transform: scale(0.8);
    transition: transform 05s ease;
}

.lightbox:target img {
    transform: scale(1);
}

.lightbox .close {
    position: absolute;
    top: 1.736vw; 
    right: 2.431vw;
    color: white;
    font-size: 1.736vw; 
    text-decoration: none;
    cursor: pointer;
    opacity: 0;
    transition: opacity 0.5s ease;
}

.lightbox:target .close {
    opacity: 1 ;
}

.photo_check {
    display: none;
}

.photo_check:checked ~ .lightbox {
    display: flex;
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/* LIGHTBOX */
.lightbox {
    padding: 4.66vw;
}

.lightbox img {
    max-width: 95%;
    max-height: 80%;
}

.lightbox .close {
    right: 20px;
    font-size: 6.21vw;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/* LIGHTBOX */
.lightbox {
    padding: 3.98vw;
}

.lightbox img {
    max-width: 95%;
    max-height: 80%;
}

.lightbox .close {
    right: 20px;
    font-size: 5.31vw;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/*  LIGHTBOX */
.lightbox {
    padding: 3.98vw;
}

.lightbox img {
    max-width: 95%;
    max-height: 80%;
}

.lightbox .close {
    right: 20px;
    font-size: 5.31vw;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* LIGHTBOX */
.lightbox {
    padding: 3vw;
}

.lightbox .close {
    right: 3vw;
    font-size: 3vw;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* LIGHTBOX */
.lightbox {
    padding: 3vw;
}

.lightbox .close {
    right: 3vw;
    font-size: 4vw;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* LIGHTBOX */
.lightbox {
    padding: 3vw;
}

.lightbox .close {
    right: 3vw;
    font-size: 4vw;
}

}


</style>
