import { createApp } from 'vue'
import App from './App.vue'

// Pinia for state management
import { createPinia } from 'pinia'

// Vue Router for navigation
import router from './router'

// Vuetify for UI components
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'

// Global CSS
import './assets/main.css'

const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
  },
})

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')