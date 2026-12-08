<script>
import BotaoPadrao from '@/components/elementos/BotaoPadrao.vue'
import ondeEstamos from '@/dados/onde-estamos.json'
import site from '@/dados/site.json'

export default {
  name: 'SecaoOndeEstamos',
  components: { BotaoPadrao },
  data() {
    return {
      ondeEstamos,
      site,
    }
  },
  computed: {
    // Endereço em 3 linhas curtas, para não quebrar no meio no celular
    linhasEndereco() {
      const { predio, complemento, rua, bairro, cidade, uf, cep } = this.site.endereco
      return [`${predio}, ${complemento}`, `${rua} · ${bairro}`, `${cidade}/${uf} · CEP ${cep}`]
    },
  },
}
</script>

<template>
  <section id="onde-estamos" class="onde-estamos" aria-labelledby="onde-estamos-titulo">
    <div class="conteiner onde-estamos__grade">
      <div class="onde-estamos__cabecalho">
        <p v-revelar class="rotulo onde-estamos__rotulo">{{ ondeEstamos.rotulo }}</p>
        <h2 id="onde-estamos-titulo" v-revelar="2" class="onde-estamos__titulo">{{ ondeEstamos.titulo }}</h2>
      </div>
      <div v-revelar.foto class="onde-estamos__mapa">
        <iframe
          :src="ondeEstamos.mapa.embed"
          :title="ondeEstamos.mapa.titulo"
          loading="lazy"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      </div>
      <div class="onde-estamos__info">
        <ul v-revelar="3" class="onde-estamos__lista">
          <li class="onde-estamos__item">
            <FontAwesomeIcon :icon="ondeEstamos.icones.endereco" class="onde-estamos__icone" aria-hidden="true" />
            <address class="onde-estamos__endereco">
              <span v-for="linha in linhasEndereco" :key="linha" class="onde-estamos__linha">{{ linha }}</span>
            </address>
          </li>
          <li class="onde-estamos__item">
            <FontAwesomeIcon :icon="ondeEstamos.icones.horario" class="onde-estamos__icone" aria-hidden="true" />
            <span>
              {{ site.horario }}<br />
              <span class="onde-estamos__observacao">{{ ondeEstamos.observacao }}</span>
            </span>
          </li>
        </ul>
        <BotaoPadrao
          v-revelar="3"
          :href="ondeEstamos.mapa.comoChegar"
          variante="secundario"
          icone="fa-solid fa-arrow-right"
          externo
          class="onde-estamos__botao"
        >
          {{ ondeEstamos.botao }}
        </BotaoPadrao>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-onde-estamos.scss"></style>
