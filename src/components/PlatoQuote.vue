<template>
  <section class="peynevesht">
    <img src="/img/Clipped_image_20260814_212955.png" id="plato" alt="" />
    <p class="pn">
      Reality is created by thr mind,we can change our reality
      <br />
      by changing our mide
      <br />
      p.l
    </p>
  </section>
</template>

<style>
/* =========================================================
   PLATO  (bust + quote beside it) - scales with the screen
========================================================= */
.peynevesht {
    display: flex;
    align-items: flex-end;
    direction: ltr;
    gap: 2vw;
    margin: 1.6vw 0 0 14.6vw;
}

#plato {
    flex: none;
    width: 10vw;
    height: auto;
    margin: 0;
}

.pn {
    margin: 0;
    color: #898460;
    direction: ltr;
    font-family: Georgia, 'Times New Roman', Times, serif;
    font-size: 1.45vw;
    line-height: 1.25;
}

/* PHONES (< 600px) */
@media (max-width: 599.98px) {

    .peynevesht {
        gap: 3vw;
        margin: 4vw 0 0 14vw;
    }

    #plato {
        width: 17vw;
    }

    .pn {
        font-size: 2.9vw;
    }
}
</style>
