<script>
import comoTrabalhamos from '@/dados/como-trabalhamos.json'

export default {
  name: 'SecaoComoTrabalhamos',
  data() {
    return {
      comoTrabalhamos,
    }
  },
  methods: {
    numero(indice) {
      return String(indice + 1).padStart(2, '0')
    },
  },
}
</script>

<template>
  <section id="como-trabalhamos" class="como-trabalhamos" aria-labelledby="como-trabalhamos-titulo">
    <div class="conteiner">
      <div class="como-trabalhamos__cabecalho">
        <p v-revelar class="rotulo como-trabalhamos__rotulo">{{ comoTrabalhamos.rotulo }}</p>
        <h2 id="como-trabalhamos-titulo" v-revelar="2" class="como-trabalhamos__titulo">
          {{ comoTrabalhamos.titulo }}
        </h2>
      </div>
      <div v-revelar.marcar class="como-trabalhamos__trilha">
        <span class="como-trabalhamos__linha" aria-hidden="true"></span>
        <span class="como-trabalhamos__linha como-trabalhamos__linha--progresso" aria-hidden="true"></span>
        <ol class="como-trabalhamos__etapas">
          <li
            v-for="(etapa, indice) in comoTrabalhamos.etapas"
            :key="etapa.titulo"
            v-revelar="indice + 1"
            class="etapa"
            :style="{ '--i': indice }"
          >
            <span class="etapa__numero" aria-hidden="true">{{ numero(indice) }}</span>
            <h3 class="etapa__titulo">{{ etapa.titulo }}</h3>
            <span class="etapa__traco" aria-hidden="true"></span>
            <p class="etapa__texto">{{ etapa.texto }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped src="@/scss/secoes/secao-como-trabalhamos.scss"></style>
