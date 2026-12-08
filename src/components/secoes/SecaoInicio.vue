<script>
import BotaoPadrao from '@/components/elementos/BotaoPadrao.vue'
import ImagemProvisoria from '@/components/elementos/ImagemProvisoria.vue'
import inicio from '@/dados/inicio.json'
import site from '@/dados/site.json'

export default {
  name: 'SecaoInicio',
  components: { BotaoPadrao, ImagemProvisoria },
  data() {
    return {
      inicio,
      site,
    }
  },
}
</script>

<template>
  <section id="inicio" class="inicio">
    <div class="inicio__texto">
      <h1 class="inicio__titulo entra entra--1">{{ inicio.titulo }}</h1>
      <p class="inicio__chamada entra entra--2">{{ inicio.texto }}</p>
      <div class="inicio__acoes entra entra--3">
        <BotaoPadrao
          class="inicio__botao"
          :href="site.whatsapp.link"
          :icone="inicio.botao.icone"
          externo
        >
          {{ inicio.botao.rotulo }}
        </BotaoPadrao>
        <a class="link-sublinhado inicio__link" :href="inicio.link.destino">{{ inicio.link.rotulo }}</a>
      </div>
    </div>
    <div class="inicio__foto entra-foto" :class="{ 'inicio__foto--imagem': inicio.foto.caminho }">
      <img
        v-if="inicio.foto.caminho"
        :src="inicio.foto.caminho"
        :alt="inicio.foto.textoAlternativo"
        class="inicio__imagem"
        fetchpriority="high"
        decoding="async"
      />
      <ImagemProvisoria
        v-else
        :titulo="inicio.foto.provisoria.titulo"
        :descricao="inicio.foto.provisoria.descricao"
      />
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-inicio.scss"></style>
