<script>
export default {
  name: 'BotaoPadrao',
  props: {
    /** Com href vira <a>; sem href vira <button>. */
    href: { type: String, default: null },
    /** primario (verde) | secundario (contorno) | claro (off-white) | branco */
    variante: {
      type: String,
      default: 'primario',
      validator: (v) => ['primario', 'secundario', 'claro', 'branco'].includes(v),
    },
    /** pequeno | normal | grande */
    tamanho: {
      type: String,
      default: 'normal',
      validator: (v) => ['pequeno', 'normal', 'grande'].includes(v),
    },
    /** Ícone do Font Awesome, ex.: "fa-brands fa-whatsapp" */
    icone: { type: String, default: null },
    /** inicio | fim — no fim, o ícone desliza no hover (ex.: seta) */
    posicaoIcone: {
      type: String,
      default: 'fim',
      validator: (v) => ['inicio', 'fim'].includes(v),
    },
    /** Seta discreta no fim (além do ícone), ex.: botão de WhatsApp com seta */
    seta: { type: Boolean, default: false },
    /** Ocupa 100% da largura */
    bloco: { type: Boolean, default: false },
    /** Abre em nova aba (WhatsApp, Google, redes sociais) */
    externo: { type: Boolean, default: false },
    tipo: { type: String, default: 'button' },
  },
  computed: {
    tag() {
      return this.href ? 'a' : 'button'
    },
    atributos() {
      if (this.href) {
        return this.externo
          ? { href: this.href, target: '_blank', rel: 'noopener noreferrer' }
          : { href: this.href }
      }
      return { type: this.tipo }
    },
    classes() {
      return [
        'botao',
        `botao--${this.variante}`,
        {
          'botao--pequeno': this.tamanho === 'pequeno',
          'botao--grande': this.tamanho === 'grande',
          'botao--bloco': this.bloco,
        },
      ]
    },
  },
}
</script>

<template>
  <component :is="tag" v-bind="atributos" :class="classes">
    <FontAwesomeIcon
      v-if="icone && posicaoIcone === 'inicio'"
      :icon="icone"
      class="botao__icone"
      aria-hidden="true"
    />
    <slot />
    <FontAwesomeIcon
      v-if="icone && posicaoIcone === 'fim'"
      :icon="icone"
      class="botao__icone botao__icone--fim"
      aria-hidden="true"
    />
    <FontAwesomeIcon v-if="seta" icon="fa-solid fa-arrow-right" class="botao__seta" aria-hidden="true" />
  </component>
</template>

<style lang="scss" scoped src="@/scss/componentes/botao-padrao.scss"></style>
