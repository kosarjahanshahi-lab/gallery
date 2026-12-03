<template>
  <HeroSection />
  <CastleSection />
  <MapNav />

  <DividerLine />

  <main id="main">
    <GalleryIntro />
    <PlatoQuote />
    <FilterTabs />
    <PhotoGrid />
    <PhotoLightboxes />
  </main>

  <SiteFooter />
</template>

<style>
/* =========================
   RESET
========================= */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background-color: black;
}

html,
body {
    width: 100%;
    max-width: 100%;
    overflow-x: clip;
}
</style>
