<template>
  <div id="gallery_section">
    <h1 class="ptext">A Glimps into the Renaissance</h1>
  </div>

  <div class="filter">
    <input type="radio" name="gallery_pick" id="pick1" class="pick-radio" checked />
    <label class="about" for="pick1">
      <img src="/img/Polish_20260812_161208320.png" alt="" />
    </label>

    <input type="radio" name="gallery_pick" id="pick2" class="pick-radio" />
    <label class="about" for="pick2">
      <img src="/img/Polish_20260812_161600193.png" alt="" />
    </label>

    <input type="radio" name="gallery_pick" id="pick3" class="pick-radio" />
    <label class="about" for="pick3">
      <img src="/img/Polish_20260812_161000434.png" alt="" />
    </label>

    <input type="radio" name="gallery_pick" id="pick4" class="pick-radio" />
    <label class="about" for="pick4">
      <img src="/img/Polish_20260812_161422298.png" alt="" />
    </label>
  </div>

  <div class="side">
    <img src="/img/file_00000000acbc8246973d9f10459913f3.png" alt="" />
  </div>
</template>

<style>
#main {
    position: relative;
}

#gallery_section {
    margin: 0;
    padding: 7vw 0 0 14.5vw;
}

.ptext {
    direction: ltr;
    text-align: left;
    font-size: 5vw;
    line-height: 1.25;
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
}

.pick-radio {
    display: none;
}

.filter {
    position: relative;
    z-index: 1;
    direction: ltr;
    width: 79.5vw;
    height: 32vw;
    margin: 3.5vw 6vw 0 14.5vw;
    display: flex;
    gap: 1.1vw;
    overflow: hidden;
}

.about {
    position: relative;
    flex: 1;
    min-width: 0;
    height: 100%;
    border-radius: 2.083vw;
    overflow: hidden;
    transition: flex 0.6s ease;
}

.about img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    display: block;
}

.about:hover {
    flex: 7;
}

.side {
    position: absolute;
    top: 1vw;
    left: -5.5vw;
    height: 76vw;
    z-index: 0;
    pointer-events: none;
}

.side img {
    height: 100%;
    width: auto;
    display: block;
}

@media (max-width: 599.98px) {

    #gallery_section {
        padding: 13vw 0 0 14vw;
    }

    .ptext {
        font-size: 6.2vw;
    }

    .filter {
        width: 82vw;
        height: 80vw;
        margin: 5vw 4vw 0 14vw;
        gap: 1.3vw;
    }

    .about {
        border-radius: 5vw;
    }

    .about:hover {
        flex: 1;
    }

    .side {
        top: 4vw;
        left: -9.5vw;
        height: 104vw;
    }
}
</style>