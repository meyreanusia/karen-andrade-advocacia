<script>
// SVG inline para herdar a cor do texto (currentColor):
// verde no cabeçalho, off-white no rodapé.
import logoHorizontal from '@/assets/imagens/logo/logo-horizontal.svg?raw'

export default {
  name: 'LogoMarca',
  data() {
    return { logoHorizontal }
  },
}
</script>

<template>
  <span class="logo-marca" v-html="logoHorizontal"></span>
</template>

<style lang="scss" scoped src="@/scss/componentes/logo-marca.scss"></style>
