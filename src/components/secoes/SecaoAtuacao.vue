<script>
import BotaoPadrao from '@/components/elementos/BotaoPadrao.vue'
import CartaoArea from '@/components/elementos/CartaoArea.vue'
import atuacao from '@/dados/atuacao.json'
import site from '@/dados/site.json'

export default {
  name: 'SecaoAtuacao',
  components: { BotaoPadrao, CartaoArea },
  data() {
    return {
      atuacao,
      site,
    }
  },
}
</script>

<template>
  <section id="atuacao" class="atuacao" aria-labelledby="atuacao-titulo">
    <div class="conteiner">
      <div class="atuacao__topo">
        <div class="atuacao__cabecalho">
          <p v-revelar class="rotulo atuacao__rotulo">{{ atuacao.rotulo }}</p>
          <h2 id="atuacao-titulo" v-revelar="2" class="atuacao__titulo">{{ atuacao.titulo }}</h2>
        </div>
        <p v-revelar="3" class="atuacao__apoio">{{ atuacao.apoio }}</p>
      </div>
      <div class="atuacao__grade">
        <CartaoArea
          v-for="(area, indice) in atuacao.areas"
          :key="area.titulo"
          v-revelar="(indice % 3) + 1"
          :numero="indice + 1"
          :icone="area.icone"
          :titulo="area.titulo"
          :servicos="area.servicos"
          class="atuacao__cartao"
        />
      </div>
      <div v-revelar class="atuacao__chamada">
        <p class="atuacao__chamada-texto">{{ atuacao.chamada.texto }}</p>
        <BotaoPadrao :href="site.whatsapp.link" :icone="atuacao.chamada.icone" externo>
          {{ atuacao.chamada.botao }}
        </BotaoPadrao>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-atuacao.scss"></style>
