import { createApp } from 'vue'
import App from './App.vue'
import fontawesome from './plugins/fontawesome'
import revelar from './plugins/revelar'

// Lato (texto) — pesos usados no guia de estilo
import '@fontsource/lato/300.css'
import '@fontsource/lato/400.css'
import '@fontsource/lato/700.css'

// Marcellus (títulos) — substituta provisória da Quiche Sans Light
import '@fontsource/marcellus/400.css'

import './scss/main.scss'

// Ao recarregar, a página sempre abre no topo (o navegador não restaura a rolagem anterior)
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

// Site de página única: qualquer caminho diferente de "/" volta para a raiz (mantém a âncora, se houver)
if (location.pathname !== '/') history.replaceState(null, '', '/' + location.hash)

createApp(App).use(fontawesome).use(revelar).mount('#app')
