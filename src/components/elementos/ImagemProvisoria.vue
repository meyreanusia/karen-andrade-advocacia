<script>
// Espaço reservado de foto — some quando a imagem real for colocada.
export default {
  name: 'ImagemProvisoria',
  props: {
    titulo: { type: String, required: true },
    descricao: { type: String, default: '' },
  },
}
</script>

<template>
  <div class="imagem-provisoria" role="img" :aria-label="titulo">
    <span class="imagem-provisoria__etiqueta">
      <FontAwesomeIcon icon="fa-regular fa-camera" class="imagem-provisoria__icone" aria-hidden="true" />
      <strong>{{ titulo }}</strong>
      <span v-if="descricao">{{ descricao }}</span>
    </span>
  </div>
</template>

<style lang="scss" scoped src="@/scss/componentes/imagem-provisoria.scss"></style>
