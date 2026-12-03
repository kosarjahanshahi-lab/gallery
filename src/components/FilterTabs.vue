<template>
  <section class="photo" id="photo">
    <input type="radio" name="gallery" id="all" checked />
    <label for="all">All</label>

    <input type="radio" name="gallery" id="paint" />
    <label for="paint">Paint</label>

    <input type="radio" name="gallery" id="sculping" />
    <label for="sculping">Sculping</label>

    <input type="radio" name="gallery" id="place" />
    <label for="place">Architecture</label>

    <input type="radio" name="gallery" id="clothing" />
    <label for="clothing">Clothing</label>
  </section>
</template>

<style>
/* =========================
   FILTER BUTTONS
========================= */
.photo {
    position: relative;
    z-index: 1000;
    margin-right: 27%;
    margin-top: 10%;
}

.photo input,
.photo label {
    position: relative;
    z-index: 1001;
    pointer-events: auto;
}

.photo input {
    display: none;
}

.photo label {
    cursor: pointer;
    color: #c3c0ad;
    border: 1px solid rgb(141, 135, 49);
    padding: 0.694vw 1.389vw; 
    border-radius: 2.083vw; 
    font-size: 1.389vw; 
    display: inline-block;
    margin: 1.042vw;
    transition: all 0.3s ease;
    cursor: pointer;

}

.photo label:hover {
   transform: scale(1.15);
   box-shadow: 0 0 20px rgba(255, 255, 255, 0.6);
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/*  FILTER BUTTONS */
.photo {
    width: 100%;
    margin: 15% 0 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

.photo label {
    font-size: 4.35vw;
    padding: 2.48vw 4.35vw;
    margin: 1.55vw;
}

/*  PHOTO GALLERY */
.photo label {
    border-radius: 6vw;

}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/* FILTER BUTTONS */
.photo {
    width: 100%;
    margin: 15% 0 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

.photo label {
    font-size: 3.71vw;
    padding: 2.12vw 3.71vw;
    margin: 1.33vw;
}

/* PHOTO GALLERY */
.photo label {
    border-radius: 6vw;

}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/* FILTER BUTTONS */
.photo {
    width: 100%;
    margin: 15% 0 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

.photo label {
    font-size: 3.71vw;
    padding: 2.12vw 3.71vw;
    margin: 1.33vw;
}

/*  PHOTO GALLERY */
.photo label {
    border-radius: 6vw;

}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* FILTER BUTTONS */
.photo {
    width: 100%;
    margin: 8% 0 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

.photo label {
    font-size: 2vw;
    padding: 1.2vw 2.2vw;
    margin: 1vw;
    border-radius: 3vw;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* PHOTO GALLERY */
.photo label {
    
    padding: 1.5vw; 
    border-radius: 4vw; 
    font-size: 2.7vw; 
    gap: 2vw;

}

.photo {
    position: relative;
    left: 12%;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* PHOTO GALLERY */
.photo label {
    
    padding: 1.5vw; 
    border-radius: 4vw; 
    font-size: 2.4vw; 
    gap: 2vw;

}

.photo {
    position: relative;
    left: 0;
    width: 100%;
    margin: 6vw 0 0;
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
}

}


</style>
