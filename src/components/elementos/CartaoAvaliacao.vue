<script>
export default {
  name: 'CartaoAvaliacao',
  props: {
    nome: { type: String, required: true },
    texto: { type: String, required: true },
    /** Ex.: "há 2 semanas" */
    quando: { type: String, default: '' },
    /** Nota de 1 a 5 */
    estrelas: { type: Number, default: 5 },
  },
}
</script>

<template>
  <figure class="cartao-avaliacao">
    <FontAwesomeIcon icon="fa-solid fa-quote-right" class="cartao-avaliacao__aspas" aria-hidden="true" />
    <span class="cartao-avaliacao__estrelas" role="img" :aria-label="`${estrelas} de 5 estrelas`">
      <FontAwesomeIcon
        v-for="n in 5"
        :key="n"
        icon="fa-solid fa-star"
        class="cartao-avaliacao__estrela"
        :class="{ 'cartao-avaliacao__estrela--vazia': n > estrelas }"
        :style="{ '--n': n }"
        aria-hidden="true"
      />
    </span>
    <blockquote class="cartao-avaliacao__texto">{{ texto }}</blockquote>
    <figcaption class="cartao-avaliacao__autor">
      <strong>{{ nome }}</strong>
      <span class="cartao-avaliacao__origem"> · Google<template v-if="quando">, {{ quando }}</template></span>
    </figcaption>
  </figure>
</template>

<style lang="scss" scoped src="@/scss/componentes/cartao-avaliacao.scss"></style>
