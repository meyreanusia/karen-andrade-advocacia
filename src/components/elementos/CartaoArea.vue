<script>
export default {
  name: 'CartaoArea',
  props: {
    /** Posição na lista, exibida como "01", "02"... */
    numero: { type: Number, required: true },
    /** Ícone do Font Awesome, ex.: "fa-solid fa-house" */
    icone: { type: String, required: true },
    titulo: { type: String, required: true },
    /** Serviços específicos do grupo */
    servicos: { type: Array, default: () => [] },
  },
  computed: {
    numeroFormatado() {
      return String(this.numero).padStart(2, '0')
    },
  },
}
</script>

<template>
  <article class="cartao-area">
    <div class="cartao-area__topo">
      <span class="cartao-area__icone">
        <FontAwesomeIcon :icon="icone" aria-hidden="true" />
      </span>
      <h3 class="cartao-area__titulo">{{ titulo }}</h3>
      <span class="cartao-area__numero" aria-hidden="true">{{ numeroFormatado }}</span>
    </div>
    <ul class="cartao-area__servicos">
      <li v-for="servico in servicos" :key="servico" class="cartao-area__servico">{{ servico }}</li>
    </ul>
  </article>
</template>

<style lang="scss" scoped src="@/scss/componentes/cartao-area.scss"></style>
