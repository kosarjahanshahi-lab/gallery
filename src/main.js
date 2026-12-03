import { createApp } from 'vue'
import App from './App.vue'

import HeroSection from './components/HeroSection.vue'
import CastleSection from './components/CastleSection.vue'
import MapNav from './components/MapNav.vue'
import DividerLine from './components/DividerLine.vue'
import GalleryIntro from './components/GalleryIntro.vue'
import PlatoQuote from './components/PlatoQuote.vue'
import FilterTabs from './components/FilterTabs.vue'
import PhotoGrid from './components/PhotoGrid.vue'
import PhotoLightboxes from './components/PhotoLightboxes.vue'
import SiteFooter from './components/SiteFooter.vue'

const app = createApp(App)

// کامپوننت‌ها یک‌جا ثبت می‌شن تا فایل‌های .vue هیچ <script>ی لازم نداشته باشن
app.component('HeroSection', HeroSection)
app.component('CastleSection', CastleSection)
app.component('MapNav', MapNav)
app.component('DividerLine', DividerLine)
app.component('GalleryIntro', GalleryIntro)
app.component('PlatoQuote', PlatoQuote)
app.component('FilterTabs', FilterTabs)
app.component('PhotoGrid', PhotoGrid)
app.component('PhotoLightboxes', PhotoLightboxes)
app.component('SiteFooter', SiteFooter)

app.mount('#app')
