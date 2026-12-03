<template>
  <footer id="footer">
    <img src="/img/footre2.png" class="navar" alt="" />
    <img src="/img/fotter1.png" class="footer" alt="" />
    <p class="footext">
      Art does not simply belong to the past; it carries its spirit into the future.
      <br />
      Discover the beauty, stories, and timeless vision that continue to
      <br />
      inspire generations.
    </p>
  </footer>
</template>

<style>
/* =========================
   FOOTER Text
========================= */
.footext {
   position: absolute;
    left: 64%;
    transform: translate(-50%, -50%);
    color: aliceblue;
    font-size: 1.3vw;
    line-height: 1.9;
    text-align: center;
    margin-top: -260px;
}

/* =========================
   FOOTER
========================= */
.navar {
  transform: scale(0.65);
  position: relative;
  left: 23%;
  margin-bottom: -21%;
  margin-top: -8%;
}

.footer {
    width: 100%;
    height: 52.083vw; 
    position: relative;
    top: 30%;
}

/* =====================================================
   MOBILE S
===================================================== */
@media (min-width:0px) and (max-width: 324.98px) {

/* FOOTER */
.footer {
    width: 99.38vw;
    position: relative;
    top: -180.12vw;
    margin-bottom: -217.39vw;
}

.navar {
    transform: scale(0.1);
    position: relative;
    left: 287.27vw;
    margin-bottom: -99.38vw;
    margin-top: -93.17vw;
}

.footext {
    position: relative;
    top: 99.38vw;
}

}

/* =====================================================
   MOBILE M
===================================================== */
@media (min-width: 325px) and (max-width: 378.98px) {

/* FOOTER */
.footer {
    width: 100%;
    position: relative;
    top: -153.85vw;
    margin-bottom: -185.68vw;
}

.navar {
    position: relative;
    left: 240%;
    transform: scale(0.15);
    margin-top: -85%;
    margin-bottom: -75%;
}

.footext {
    position: relative;
    top: 84.88vw;
}

}

/* =====================================================
       MOBILE L
===================================================== */
@media (min-width: 379px) and (max-width: 428.98px) {

/* FOOTER */
.footer {
    width: 100%;
    position: relative;
    top: -153.85vw;
    margin-bottom: -185.68vw;
}

.navar {
    position: relative;
    left: 205%;
    transform: scale(0.15);
    margin-top: -75%;
    margin-bottom: -65%;
}

.footext {
    position: relative;
    top: 73vw;
}

}

/* =====================================================
   TABLET
===================================================== */
@media (min-width: 429px) and (max-width: 771.98px) {

/* Footer */
.footer {
    width: 100%;
    height: auto;
    position: relative;
    top: 0;
    margin-bottom: 0;
}

.navar {
    transform: scale(0.3);
    position: relative;
    left: 90%;
    margin-bottom: -44%;
    margin-top: -30%;
}

.footext {
    position: relative;
    left: 65%;
    transform: translate(-50%, 0);
    font-size: 1.6vw;
    margin-top: -32%;
}

}

@media (min-width: 772px) and (max-width: 1027.98px) {

/* Footer */
.footer {
    width: 100%;
    height: auto;
    position: relative;
    top: 0;
    margin-bottom: 0;
}

.navar {
    transform: scale(0.45);
    position: relative;
    left: 56%;
    margin-top: -25%;
    margin-bottom: -32%;
    
}

.footext {
    position: relative;
    left: 65%;
    transform: translate(-50%, 0);
    font-size: 1.6vw;
    margin-top: -32%;
}

}

/* =====================================================
   LAPTOP L
===================================================== */
@media (min-width: 1028px) {

/* Footer */
.footer {
    width: 100%;
    height: auto;
    position: relative;
    top: 0;
    margin-bottom: 0;
}

.navar {
    position: relative;
    left: 28.9vw;
    
}

.footext {
    position: relative;
    left: 65%;
    transform: translate(-50%, 0);
    font-size: 1.6vw;
    margin-top: -32%;
}

}


</style>
