<template>
  <header class="hero">
    <img src="/img/file_00000000d55081f4a45b3c1ba17f8596.png" alt="" />

    <div id="the">
      <p>the</p>
    </div>
    <div class="text_left">
      <h1>Golden age</h1>
    </div>
    <div class="text_right">
      <h1>of art</h1>
    </div>
    <div class="text_right">
      <h1>of art</h1>
    </div>
  </header>
</template>

<style>
/* =========================
   HERO
========================= */
.hero {
    width: 100vw;
    height: 150vh;
    overflow: hidden;
    
}

.hero img {
    width: 100%;
    height: auto;
    object-fit: cover;
    display: block;
}

/* THE */
#the {
    font-family: "Playfair Display";
    font-size: 3.125vw; 
    position: absolute;
    left: 10%;
    top: 14%;
    transform: translateY(-50%);
    background: linear-gradient(
        180deg,
        #a3af4efc 0%,
        #6d5c2f 30%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: slideFromLeft 3s ease-out forwards;
}

/* GOLDEN AGE */
.text_left {
    font-family: "Bodoni Moda";
    font-size: 3.819vw; 
    position: absolute;
    left: 7%;
    top: 15%;
    transform: translateY(-50%);
    background: linear-gradient(
        180deg,
        #030200 0%,
        #4f4529 25%,
        #f0d594 50%,
        #5d4c2a 75%,
        #e8ca82 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: slideFromLeft 3s ease-out forwards;
}

/* OF ART */
.text_right {
    font-family: "Bodoni Moda";
    top: 38%;
    right: 26%;
    font-size: 3.819vw; 
    position: absolute;
    transform: translateY(-50%);
    background: linear-gradient(
        180deg,
        #030200 0%,
        #4f4529 25%,
        #f0d594 50%,
        #5d4c2a 75%,
        #e8ca82 100%
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: SlideFromRight 3s ease-out forwards;
}

/* =========================
   HERO ANIMATIONS
========================= */
@keyframes slideFromLeft {
    from {
        transform: translateX(-20.833vw);
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

.delay-1 {
    animation-delay: 1s;
}

.delay-2 {
    animation-delay: 5s;
}

@keyframes SlideFromRight {
    from {
        transform: translateX(20.833vw); 
    }

    to {
        opacity: 1;
        transform: translateX(0);
    }
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/* Hero */
.hero {
    width: 100%;
    height: 60vh;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 6%;
    top: 14%;
    font-size: 4.66vw;
}

.text_left {
    left: 5%;
    top: 17%;
    font-size: 4.04vw;
}

.text_right {
    right: 15%;
    top: 33%;
    font-size: 4.35vw;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/* HERO */
.hero {
    width: 100%;
    height: 60vh;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 13%;
    top: 14%;
    font-size: 3.98vw;
}

.text_left {
    left: 12%;
    top: 17%;
    font-size: 3.45vw;
}

.text_right {
    right: 20%;
    top: 33%;
    font-size: 3.71vw;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/* Hero */
.hero {
    width: 100%;
    height: 60vh;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 14%;
    top: 14%;
    font-size: 3.98vw;
}

.text_left {
    left: 14%;
    top: 17%;
    font-size: 3.45vw;
}

.text_right {
    right: 23%;
    top: 33%;
    font-size: 3.71vw;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* Hero */
.hero {
    width: 100%;
    height: 60.8vw;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 19%;
    top: 13%;
    font-size: 4vw;
}

.text_left {
    left: 19%;
    top: 17%;
    font-size: 3vw;
}

.text_right {
    right: 28%;
    top: 32%;
    font-size: 3vw;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* HERO */
.hero {
    width: 100%;
    height: 60.8vw;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 11%;
    top: 2%;
    font-size: 6vw;
}

.text_left {
    left: 10%;
    top: 9%;
    font-size: 4vw;
}

.text_right {
    right: 25%;
    top: 28%;
    font-size: 4vw;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* HERO */
.hero {
    width: 100%;
    height: 60.8vw;
    position: relative;
}

.hero img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

#the {
    left: 11%;
    top: 2%;
    font-size: 6vw;
}

.text_left {
    left: 10%;
    top: 9%;
    font-size: 4vw;
}

.text_right {
    right: 25%;
    top: 29%;
    font-size: 4vw;
}

}
</style>
