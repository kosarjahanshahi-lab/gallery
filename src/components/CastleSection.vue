<template>
  <div class="castle">
    <img src="/img/Adobe Express - file.png" alt="" />
  </div>
</template>

<style>
/* =========================
   CASTLE
========================= */
.castle {
    overflow: visible;
}

.castle img {
    width: 76.389vw; 
    height: 76.389vw; 
    display: block;
    object-fit: contain;
    margin-top: -36vw;
    margin-right: 11vw;
    transform-origin: center;

    animation: Zoom linear both;
    animation-timeline: view();
    animation-range: entry 0% cover 60%;
}

@keyframes Zoom {
    0% {
        transform: scale(1);
    }
    100% {
        transform: scale(1.5);
    }
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/* castle */
.castle {
    display: flex;
    justify-content: center;
    overflow: visible;
}

.castle img {
    width: 90%;
    max-width: 108.7vw;
    height: auto;
    margin: 0;
    object-fit: contain;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/*  CASTLE */
.castle {
    display: flex;
    justify-content: center;
    overflow: visible;
}

.castle img {
    width: 90%;
    max-width: 92.84vw;
    height: auto;
    margin: 0;
    object-fit: contain;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/* CASTLE */
.castle {
    display: flex;
    justify-content: center;
    overflow: visible;
}

.castle img {
    width: 90%;
    max-width: 92.84vw;
    height: auto;
    margin: 0;
    object-fit: contain;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* CASTLE */
.castle {
    
    
    display: flex;
    justify-content: center;
    overflow: visible;
    margin-top: -10%;
    
}

.castle img {
    width: 90%;
    max-width: 1036px;
    height: auto;
    margin: 0;
    object-fit: contain;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* CASTLE */
.castle {
    display: flex;
    justify-content: center;
    overflow: visible;
    margin-top: -20%;
}

.castle img {
    width: 90%;
    max-width: 1440px;
    margin: 0;
    object-fit: contain;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* CASTLE */
.castle {
    display: flex;
    justify-content: center;
    overflow: visible;
    margin-top: -20%;
}

.castle img {
    width: 90%;
    max-width: none;
    margin: 0;
    object-fit: contain;
}

}
</style>
