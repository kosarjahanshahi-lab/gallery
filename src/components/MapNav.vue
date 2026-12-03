<template>
  <nav class="map">
    <p class="paragragh">
      The Renaissance was one of the most important periods
      <br />
      in the history of European art and culture. Beginning
      <br />
      around the 14th century and continuing into the17th
      <br />
      century, it was a time when artists drew inspiration
      <br />
      from the art and culture of ancient Greece and Rome.
      <br />
      Greater attention was given to the human figure, nature
      <br />
      , realism, and beauty. Painting, sculpture, and architecture
      <br />
      developed significantly during this period, with techniques
      <br />
      such as perspective, light and shadow, and detailed
      <br />
      representation making artworks more realistic. Today
      <br />
      , Renaissance artworks are considered an important part
      <br />
      of the world’s artistic heritage, with many of them
      <br />
      preserved in famous museums and galleries around the world.
    </p>

    <img src="/img/angel_high_quality_transparent.gif" class="angel" alt="" />

    <ol class="list_menu">
      <li>
        <img src="/img/sun.png" class="sun" alt="" />
        <a href="#gallery_section" class="items">A Glimps into the Renaissance</a>
      </li>
      <li>
        <img src="/img/sun.png" class="sun" alt="" />
        <a href="#photo" class="items">gallery</a>
      </li>
      <li>
        <img src="/img/sun.png" class="sun" alt="" />
        <a href="#footer" class="items">A Timeless Legacy</a>
      </li>
    </ol>
  </nav>
</template>

<style>
/* =========================
   MAP SECTION (Nav / Angel / Text)
========================= */
.map {
    display: grid;
    grid-template-columns: 1fr 1.2fr 1fr;
    align-items: center;
    gap: 2.778vw; 
    position: relative;
}

/* ---- LEFT: NAV LIST ---- */
.list_menu {
    display: flex;
    flex-direction: column;
    gap: 5.556vw; 
    padding-left: 2.083vw; 
}

.list_menu li {
    display: flex;
    align-items: center;
    gap: 1.042vw; 
    list-style: none;
    direction: ltr;
}

.list_menu li:nth-child(1) {
    margin-left: 4.167vw; 
}

.list_menu li:nth-child(2) {
    margin-left: 0px;
}

.list_menu li:nth-child(3) {
    margin-left: 4.167vw; 
}

.sun {
    width: 3.819vw; 
    height: 3.819vw; 
    float: left;
    animation: slowSpin 25s linear infinite;
    flex-shrink: 0;
}

@keyframes slowSpin {
    to {
        transform: rotate(360deg);
    }
}

.items {
    color: #d6d2c0;
    text-decoration: none;
    font-size: 2.083vw; 
    letter-spacing: 0.021vw; 
    transition: color 0.4s ease, letter-spacing 0.4s ease, border-color 0.4s ease;
    border-bottom: 1px solid transparent;
    padding-bottom: 0.139vw;
}

.items:hover {
    color: #e8ca82;
    letter-spacing: 0.069vw; 
    border-bottom: 1px solid #8d8731;
}

/* ---- CENTER: ANGEL GIF ---- */
.angel {
    width: 27.778vw; 
    margin-right: 6.944vw; 
}

/* ---- RIGHT: PARAGRAPH ---- */
.paragragh {
    color: aliceblue;
    font-size: 1.042vw; 
    line-height: 1.9;
    text-align: left;
    padding-right: 2.083vw;
    max-width: 33.333vw; 

    animation: fadeUp linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 40%;
}

.paragragh::first-letter {
    font-family: "Playfair Display", serif;
    font-size: 3.5em;
    float: left;
    line-height: 0.8;
    margin-right: 0.556vw; 
    margin-top: 0.278vw;
    color: #c9a86a;
}

@keyframes fadeUp {
    from {
        opacity: 0;
        transform: translateY(2.083vw); 
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/* map */
.map {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    margin-top: 15%;
    padding: 0 6%;
}

.map > * {
    border-left: none;
    border-image: none;
}

.paragragh {
    width: 100%;
    max-width: 100%;
    padding: 0;
    text-align: right;
    font-size: 3.11vw;
    line-height: 1.8;
}

.angel {
    width: 100%;
    max-width: 62.11vw;
    height: auto;
    margin: 0;
}

.list_menu {
    width: 100%;
    padding-left: 0;
    align-items: center;
    gap: 20px;
}

.list_menu li {
    width: 100%;
    
}

.list_menu li:nth-child(2) {
    margin-left: 18.63vw;
}

.sun {
    width: 10.87vw;
    height: 10.87vw;
}

.items {
    font-size: 4.97vw;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/* Map */
.map {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    margin-top: 15%;
    padding: 0 6%;
}

.map > * {
    border-left: none;
    border-image: none;
}

.paragragh {
    width: 100%;
    max-width: 100%;
    padding: 0;
    text-align: right;
    font-size: 2.65vw;
    line-height: 1.8;
    margin-right: 23%;
}

.paragragh::first-letter {
    margin-left: 25% ;
 }

.angel {
    width: 100%;
    max-width: 53.05vw;
    height: auto;
    margin: 0;
}

.list_menu {
    width: 100%;
    padding-left: 0;
    align-items: center;
    gap: 20px;
}

.list_menu li {
    width: 100%;
    
}

.list_menu li:nth-child(2) {
    margin-left: 15.92vw;
}

.sun {
    width: 9.28vw;
    height: 9.28vw;
}

.items {
    font-size: 4.24vw;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/* Map */
.map {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    margin-top: 15%;
    padding: 0 6%;
}

.map > * {
    border-left: none;
    border-image: none;
}

.paragragh {
    width: 100%;
    max-width: 100%;
    padding: 0;
    text-align: right;
    font-size: 2.65vw;
    line-height: 1.8;
    margin-right: 25%;
}

.paragragh::first-letter {
    margin-left: 22%;

}

.angel {
    width: 100%;
    max-width: 53.05vw;
    height: auto;
    margin: 0;
}

.list_menu {
    width: 100%;
    padding-left: 0;
    align-items: center;
    gap: 20px;
}

.list_menu li {
    width: 100%;
    
}

.list_menu li:nth-child(2) {
    margin-left: 15.92vw;
}

.sun {
    width: 9.28vw;
    height: 9.28vw;
}

.items {
    font-size: 4.24vw;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* Map */
.map {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto auto;
    align-items: center;
    justify-items: center;
    gap: 4vw;
    margin-top: 20%;
    padding: 0 8%;
}

.paragragh {
    grid-column: 1 / 5;
    grid-row: 1;
    width: 80%;
    max-width: 80%;
    margin: 0 auto;
    margin-right: 15%;
    padding: 0 2vw;
    text-align: right;
    font-size: 2.3vw;
    line-height: 1.8;
    
}

.angel {
    grid-column: 1;
    grid-row: 2;
    width: 120%;
    max-width: 40vw;
    margin: 0 auto;
}

.list_menu {
    position: relative;
    right: 20%;
}

.items {
    font-size: 3vw;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* Map */
.map {
    margin-top: 10%;
}

.paragragh {
    font-size: 5vm;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* Map */
.map {
    margin-top: 10%;
}

.paragragh {
    font-size: 5vm;
}

}
</style>
